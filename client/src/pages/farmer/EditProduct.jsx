import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Save, Upload, X, AlertCircle, Loader, PackageCheck } from 'lucide-react';
import api from '../../config/api';
import PageBackground from '../../components/PageBackground';

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [categories, setCategories] = useState([]);
  const [selectedImages, setSelectedImages] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [existingImages, setExistingImages] = useState([]);
  const [removedExisting, setRemovedExisting] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    price: '',
    unit: 'kg',
    stock: '',
    minimumOrder: '1',
    harvestDate: '',
    isSurplus: false,
    isOrganic: false,
    status: 'active'
  });

  useEffect(() => {
    fetchCategories();
    fetchProduct();
  }, [id]);

  const fetchCategories = async () => {
    try {
      const response = await api.get('/categories');
      if (response.data.success) {
        setCategories(response.data.data);
      }
    } catch (err) {
      console.error('Failed to fetch categories:', err);
    }
  };

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/products/${id}`);
      if (response.data.success) {
        const p = response.data.data;
        setFormData({
          name: p.name || '',
          description: p.description || '',
          category: p.category?._id || '',
          price: String(p.price ?? ''),
          unit: p.unit || 'kg',
          stock: String(p.stock ?? ''),
          minimumOrder: String(p.minimumOrder || 1),
          harvestDate: p.harvestDate ? new Date(p.harvestDate).toISOString().split('T')[0] : '',
          isSurplus: !!p.isSurplus,
          isOrganic: !!p.isOrganic,
          status: p.status || 'active'
        });
        setExistingImages(p.images || []);
      }
    } catch (err) {
      setError('Failed to load product. It may not exist or you may not have access.');
      console.error('Failed to fetch product:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
    setError('');
  };

  const handleImageSelect = (e) => {
    const files = Array.from(e.target.files);

    if (files.length + selectedImages.length > 5) {
      setError('You can upload maximum 5 images');
      return;
    }

    const validFiles = files.filter(file => {
      if (!file.type.startsWith('image/')) {
        setError('Please select only image files');
        return false;
      }
      if (file.size > 5 * 1024 * 1024) {
        setError('Each image must be less than 5MB');
        return false;
      }
      return true;
    });

    setSelectedImages([...selectedImages, ...validFiles]);

    validFiles.forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreviews(prev => [...prev, reader.result]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeNewImage = (index) => {
    setSelectedImages(selectedImages.filter((_, i) => i !== index));
    setImagePreviews(imagePreviews.filter((_, i) => i !== index));
  };

  const removeExistingImage = (index) => {
    const updated = existingImages.filter((_, i) => i !== index);
    setExistingImages(updated);
    setRemovedExisting(updated.length === 0);
  };

  const uploadImages = async () => {
    if (selectedImages.length === 0) return [];

    setUploading(true);
    const data = new FormData();
    selectedImages.forEach(image => data.append('images', image));

    try {
      const response = await api.post('/upload/multiple', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (response.data.success) {
        return response.data.data;
      }
    } catch (err) {
      throw new Error('Failed to upload images');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.name || !formData.description || !formData.category || !formData.price || !formData.stock) {
      setError('Please fill in all required fields');
      return;
    }

    if (parseFloat(formData.price) <= 0) {
      setError('Price must be greater than 0');
      return;
    }

    if (parseInt(formData.stock) < 0) {
      setError('Stock cannot be negative');
      return;
    }

    setSaving(true);

    try {
      // If new images are uploaded, they replace the old ones;
      // otherwise keep existing images (or empty if user removed all)
      let images = existingImages;
      if (selectedImages.length > 0) {
        const uploaded = await uploadImages();
        images = uploaded;
      }

      const payload = {
        ...formData,
        images,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock),
        minimumOrder: parseInt(formData.minimumOrder),
        harvestDate: formData.harvestDate || undefined
      };

      const response = await api.put(`/products/${id}`, payload);

      if (response.data.success) {
        navigate('/farmer/products');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update product');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <PageBackground page="ADD_PRODUCT">
        <div className="natural-container py-16 flex items-center justify-center">
          <Loader className="w-12 h-12 text-forest animate-spin" />
        </div>
      </PageBackground>
    );
  }

  return (
    <PageBackground page="ADD_PRODUCT">
      <div className="natural-container max-w-4xl py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-text-primary mb-2 font-display">Edit Product</h1>
          <p className="text-lg text-text-secondary">Update your product listing</p>
        </div>

        {error && (
          <div className="mb-6 bg-red-50/90 border-2 border-red-200 rounded-2xl p-4 flex items-start space-x-3">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-red-800 font-medium">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <div className="card p-6">
            <h2 className="text-2xl font-bold text-text-primary mb-6">Basic Information</h2>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-text-secondary mb-2">
                  Product Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="input-field"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-text-secondary mb-2">
                  Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="4"
                  className="input-field resize-none"
                  required
                ></textarea>
              </div>

              <div>
                <label className="block text-sm font-semibold text-text-secondary mb-2">
                  Category <span className="text-red-500">*</span>
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="input-field"
                  required
                >
                  <option value="">Select a category</option>
                  {categories.map(cat => (
                    <option key={cat._id} value={cat._id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Pricing & Stock */}
          <div className="card p-6">
            <h2 className="text-2xl font-bold text-text-primary mb-6">Pricing & Stock</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-text-secondary mb-2">
                  Price (₹) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  className="input-field"
                  step="0.01"
                  min="0"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-text-secondary mb-2">
                  Unit <span className="text-red-500">*</span>
                </label>
                <select
                  name="unit"
                  value={formData.unit}
                  onChange={handleChange}
                  className="input-field"
                  required
                >
                  <option value="kg">Kilogram (kg)</option>
                  <option value="gram">Gram (g)</option>
                  <option value="litre">Litre (L)</option>
                  <option value="ml">Millilitre (ml)</option>
                  <option value="piece">Piece</option>
                  <option value="dozen">Dozen</option>
                  <option value="quintal">Quintal</option>
                  <option value="ton">Ton</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-text-secondary mb-2">
                  Available Stock <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  name="stock"
                  value={formData.stock}
                  onChange={handleChange}
                  className="input-field"
                  min="0"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-text-secondary mb-2">
                  Minimum Order
                </label>
                <input
                  type="number"
                  name="minimumOrder"
                  value={formData.minimumOrder}
                  onChange={handleChange}
                  className="input-field"
                  min="1"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-text-secondary mb-2">
                  Harvest Date
                </label>
                <input
                  type="date"
                  name="harvestDate"
                  value={formData.harvestDate}
                  onChange={handleChange}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-text-secondary mb-2">
                  Listing Status
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="input-field"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            </div>
          </div>

          {/* Images */}
          <div className="card p-6">
            <h2 className="text-2xl font-bold text-text-primary mb-6">Product Images</h2>

            {/* Existing images */}
            {existingImages.length > 0 && (
              <div className="mb-6">
                <p className="text-sm font-semibold text-text-secondary mb-3">Current Images</p>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  {existingImages.map((image, index) => (
                    <div key={index} className="relative group">
                      <img
                        src={image.url}
                        alt={`Current ${index + 1}`}
                        className="w-full h-32 object-cover rounded-xl"
                      />
                      <button
                        type="button"
                        onClick={() => removeExistingImage(index)}
                        className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* New uploads */}
            <div className="border-2 border-dashed border-sage rounded-2xl p-6 text-center bg-sage-soft/40">
              <input
                type="file"
                id="images"
                multiple
                accept="image/*"
                onChange={handleImageSelect}
                className="hidden"
              />
              <label htmlFor="images" className="cursor-pointer">
                <Upload className="w-12 h-12 text-text-muted mx-auto mb-3" />
                <p className="text-text-secondary mb-1 font-medium">
                  {existingImages.length > 0 ? 'Upload new images (replaces current)' : 'Click to upload images'}
                </p>
                <p className="text-sm text-text-muted">Maximum 5 images, each up to 5MB</p>
              </label>
            </div>

            {imagePreviews.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-4">
                {imagePreviews.map((preview, index) => (
                  <div key={index} className="relative group">
                    <img
                      src={preview}
                      alt={`Preview ${index + 1}`}
                      className="w-full h-32 object-cover rounded-xl"
                    />
                    <button
                      type="button"
                      onClick={() => removeNewImage(index)}
                      className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Options */}
          <div className="card p-6">
            <h2 className="text-2xl font-bold text-text-primary mb-6">Additional Options</h2>

            <div className="space-y-4">
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="isOrganic"
                  checked={formData.isOrganic}
                  onChange={handleChange}
                  className="w-5 h-5 rounded text-forest focus:ring-leaf"
                />
                <div>
                  <span className="font-semibold text-text-primary">Organic Product</span>
                  <p className="text-sm text-text-secondary">Mark this product as organically grown</p>
                </div>
              </label>

              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="isSurplus"
                  checked={formData.isSurplus}
                  onChange={handleChange}
                  className="w-5 h-5 rounded text-forest focus:ring-leaf"
                />
                <div>
                  <span className="font-semibold text-text-primary">Surplus Stock</span>
                  <p className="text-sm text-text-secondary">Mark as surplus to get more visibility</p>
                </div>
              </label>
            </div>
          </div>

          {/* Submit */}
          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={() => navigate('/farmer/products')}
              className="btn-outline"
              disabled={saving || uploading}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving || uploading}
              className="btn-primary flex items-center space-x-2"
            >
              {(saving || uploading) ? (
                <>
                  <Loader className="w-5 h-5 animate-spin" />
                  <span>{uploading ? 'Uploading Images...' : 'Saving Changes...'}</span>
                </>
              ) : (
                <>
                  <PackageCheck className="w-5 h-5" />
                  <span>Save Changes</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </PageBackground>
  );
};

export default EditProduct;
