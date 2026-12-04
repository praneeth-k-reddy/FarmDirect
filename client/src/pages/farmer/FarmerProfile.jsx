import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save, MapPin, Building, FileText, AlertCircle } from 'lucide-react';
import api from '../../config/api';
import PageBackground from '../../components/PageBackground';

const FarmerProfile = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [existingProfile, setExistingProfile] = useState(null);

  const [formData, setFormData] = useState({
    farmName: '',
    farmAddress: {
      street: '',
      city: '',
      state: '',
      pincode: '',
      coordinates: {
        latitude: '',
        longitude: ''
      }
    },
    description: '',
    farmSize: {
      value: '',
      unit: 'acres'
    },
    farmingType: [],
    bankDetails: {
      accountHolderName: '',
      accountNumber: '',
      ifscCode: '',
      bankName: '',
      upiId: ''
    }
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await api.get('/farmer/profile');
      if (response.data.success) {
        setExistingProfile(response.data.data);
        setFormData({
          farmName: response.data.data.farmName || '',
          farmAddress: response.data.data.farmAddress || {
            street: '',
            city: '',
            state: '',
            pincode: '',
            coordinates: { latitude: '', longitude: '' }
          },
          description: response.data.data.description || '',
          farmSize: response.data.data.farmSize || { value: '', unit: 'acres' },
          farmingType: response.data.data.farmingType || [],
          bankDetails: response.data.data.bankDetails || {
            accountHolderName: '',
            accountNumber: '',
            ifscCode: '',
            bankName: '',
            upiId: ''
          }
        });
      }
    } catch (err) {
      // Profile doesn't exist yet, that's okay
      console.log('No existing profile found');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name.startsWith('farmAddress.')) {
      const field = name.split('.')[1];
      setFormData({
        ...formData,
        farmAddress: {
          ...formData.farmAddress,
          [field]: value
        }
      });
    } else if (name.startsWith('bankDetails.')) {
      const field = name.split('.')[1];
      setFormData({
        ...formData,
        bankDetails: {
          ...formData.bankDetails,
          [field]: value
        }
      });
    } else if (name === 'farmSize.value') {
      setFormData({
        ...formData,
        farmSize: {
          ...formData.farmSize,
          value: value
        }
      });
    } else {
      setFormData({
        ...formData,
        [name]: value
      });
    }
    setError('');
  };

  const handleFarmingTypeChange = (type) => {
    const types = [...formData.farmingType];
    const index = types.indexOf(type);

    if (index > -1) {
      types.splice(index, 1);
    } else {
      types.push(type);
    }

    setFormData({
      ...formData,
      farmingType: types
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Validation
    if (!formData.farmName || !formData.farmAddress.city || !formData.farmAddress.state || !formData.farmAddress.pincode) {
      setError('Please fill in all required farm details');
      return;
    }

    setLoading(true);

    try {
      const response = await api.post('/farmer/profile', formData);

      if (response.data.success) {
        setSuccess('Farmer profile saved successfully!');
        setTimeout(() => {
          navigate('/farmer/dashboard');
        }, 2000);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageBackground page="FARMER_PROFILE">
      <div className="natural-container max-w-4xl py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-text-primary mb-2 font-display">Farmer Profile</h1>
          <p className="text-lg text-text-secondary">
            {existingProfile ? 'Update your farm information' : 'Complete your profile to start selling'}
          </p>
        </div>

        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 flex items-start space-x-3">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-red-800">{error}</p>
          </div>
        )}

        {success && (
          <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4">
            <p className="text-sm text-green-800">{success}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Farm Details Section */}
          <div className="card p-6">
            <div className="flex items-center space-x-2 mb-6">
              <Building className="w-6 h-6 text-forest" />
              <h2 className="text-2xl font-bold text-text-primary">Farm Details</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Farm Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="farmName"
                  value={formData.farmName}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="Enter your farm name"
                  required
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Farm Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="4"
                  className="input-field resize-none"
                  placeholder="Describe your farm, farming practices, and products..."
                ></textarea>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Farm Size
                </label>
                <div className="flex space-x-2">
                  <input
                    type="number"
                    name="farmSize.value"
                    value={formData.farmSize.value}
                    onChange={handleChange}
                    className="input-field flex-1"
                    placeholder="Enter size"
                    step="0.1"
                    min="0"
                  />
                  <select
                    value={formData.farmSize.unit}
                    onChange={(e) => setFormData({
                      ...formData,
                      farmSize: { ...formData.farmSize, unit: e.target.value }
                    })}
                    className="input-field w-32"
                  >
                    <option value="acres">Acres</option>
                    <option value="hectares">Hectares</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Farming Type
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {['organic', 'conventional', 'hydroponic', 'mixed'].map((type) => (
                    <label key={type} className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.farmingType.includes(type)}
                        onChange={() => handleFarmingTypeChange(type)}
                        className="rounded text-primary-600 focus:ring-primary-500"
                      />
                      <span className="text-sm text-text-secondary capitalize">{type}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Farm Location Section */}
          <div className="card p-6">
            <div className="flex items-center space-x-2 mb-6">
              <MapPin className="w-6 h-6 text-forest" />
              <h2 className="text-2xl font-bold text-text-primary">Farm Location</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Street Address
                </label>
                <input
                  type="text"
                  name="farmAddress.street"
                  value={formData.farmAddress.street}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="Enter street address"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  City <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="farmAddress.city"
                  value={formData.farmAddress.city}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="Enter city"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  State <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="farmAddress.state"
                  value={formData.farmAddress.state}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="Enter state"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Pincode <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="farmAddress.pincode"
                  value={formData.farmAddress.pincode}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="6-digit pincode"
                  maxLength="6"
                  required
                />
              </div>
            </div>
          </div>

          {/* Bank Details Section */}
          <div className="card p-6">
            <div className="flex items-center space-x-2 mb-6">
              <FileText className="w-6 h-6 text-forest" />
              <h2 className="text-2xl font-bold text-text-primary">Bank Details (Optional)</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Account Holder Name
                </label>
                <input
                  type="text"
                  name="bankDetails.accountHolderName"
                  value={formData.bankDetails.accountHolderName}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="Enter account holder name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Account Number
                </label>
                <input
                  type="text"
                  name="bankDetails.accountNumber"
                  value={formData.bankDetails.accountNumber}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="Enter account number"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  IFSC Code
                </label>
                <input
                  type="text"
                  name="bankDetails.ifscCode"
                  value={formData.bankDetails.ifscCode}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="Enter IFSC code"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Bank Name
                </label>
                <input
                  type="text"
                  name="bankDetails.bankName"
                  value={formData.bankDetails.bankName}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="Enter bank name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  UPI ID
                </label>
                <input
                  type="text"
                  name="bankDetails.upiId"
                  value={formData.bankDetails.upiId}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="yourname@upi"
                />
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={() => navigate('/farmer/dashboard')}
              className="btn-outline"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="btn-primary flex items-center space-x-2"
            >
              <Save className="w-5 h-5" />
              <span>{loading ? 'Saving...' : 'Save Profile'}</span>
            </button>
          </div>
        </form>
      </div>
    </PageBackground>
  );
};

export default FarmerProfile;
