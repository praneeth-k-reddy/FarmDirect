import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Lock, Phone, MapPin, Loader, Leaf, ArrowRight, AlertCircle, CheckCircle2, Tractor, ShoppingBag, Building } from 'lucide-react';
import { motion } from 'framer-motion';
import { getBackgroundImage } from '../config/backgrounds';
import Logo from '../components/Logo';
import GoogleAuthButton from '../components/GoogleAuthButton';

const Register = () => {
  const [searchParams] = useSearchParams();
  const roleFromUrl = searchParams.get('role');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    role: roleFromUrl || 'customer',
    address: {
      city: '',
      state: '',
      pincode: ''
    }
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const roles = [
    {
      value: 'customer',
      label: 'Customer',
      icon: <ShoppingBag className="w-6 h-6" />,
      description: 'Buy fresh produce directly from farmers'
    },
    {
      value: 'farmer',
      label: 'Farmer',
      icon: <Tractor className="w-6 h-6" />,
      description: 'Sell your products directly to customers'
    },
    {
      value: 'retailer',
      label: 'Retailer',
      icon: <Building className="w-6 h-6" />,
      description: 'Purchase products in bulk for resale'
    }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name.startsWith('address.')) {
      const addressField = name.split('.')[1];
      setFormData({
        ...formData,
        address: {
          ...formData.address,
          [addressField]: value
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!formData.name || !formData.email || !formData.password) {
      setError('Please fill in all required fields');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.phone && formData.phone.length !== 10) {
      setError('Please enter a valid 10-digit phone number');
      return;
    }

    setLoading(true);

    try {
      const result = await register(formData);
      
      if (result.success) {
        // Navigate based on role
        switch (formData.role) {
          case 'farmer':
            navigate('/farmer/profile');
            break;
          case 'retailer':
            navigate('/retailer/dashboard');
            break;
          case 'customer':
          default:
            navigate('/customer/dashboard');
        }
      } else {
        setError(result.message || 'Registration failed. Please try again.');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12 relative"
      style={{
        backgroundImage: `url(${getBackgroundImage('REGISTER')})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/75 via-forest-dark/70 to-black/70"></div>

      {/* Register Glass Container */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-2xl"
      >
        {/* Logo and Title */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-6">
            <Logo size="lg" light />
          </div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
            <h2 className="text-3xl font-bold text-white mb-2 drop-shadow-lg">Create Your Account</h2>
            <p className="text-white/80 text-lg">Join our farming community today</p>
          </motion.div>
        </div>

        {/* Glass Register Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="glass-light-strong p-8 rounded-3xl shadow-glass-lg"
        >
          {/* Error Alert */}
          {error && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-dark mb-6 p-4 rounded-xl flex items-start space-x-3 border-2 border-red-400/50"
            >
              <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-white font-medium">{error}</p>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Role Selection */}
            <div>
              <label className="block text-sm font-semibold text-forest mb-3">
                Select Your Role
              </label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {roles.map((role) => (
                  <label
                    key={role.value}
                    className={`glass-card p-4 cursor-pointer transition-all duration-300 hover:scale-105 ${
                      formData.role === role.value
                        ? 'ring-2 ring-forest shadow-glass-lg bg-sage/30'
                        : ''
                    }`}
                  >
                    <input
                      type="radio"
                      name="role"
                      value={role.value}
                      checked={formData.role === role.value}
                      onChange={handleChange}
                      className="sr-only"
                    />
                    <div className="flex flex-col items-center text-center space-y-2">
                      <div className={`p-3 rounded-xl ${
                        formData.role === role.value
                          ? 'bg-forest text-white'
                          : 'bg-sage text-forest'
                      }`}>
                        {role.icon}
                      </div>
                      <div>
                        <div className="font-bold text-forest">{role.label}</div>
                        <div className="text-xs text-text-secondary mt-1">{role.description}</div>
                      </div>
                      {formData.role === role.value && (
                        <CheckCircle2 className="w-5 h-5 text-forest" />
                      )}
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Personal Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-forest mb-2">
                  Full Name *
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <User className="w-5 h-5 text-forest/60" />
                  </div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="input-field-glass pl-12 text-forest placeholder-forest/50 font-medium"
                    placeholder="John Doe"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-forest mb-2">
                  Email Address *
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail className="w-5 h-5 text-forest/60" />
                  </div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="input-field-glass pl-12 text-forest placeholder-forest/50 font-medium"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
            </div>

            {/* Password Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Password */}
              <div>
                <label className="block text-sm font-semibold text-forest mb-2">
                  Password *
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="w-5 h-5 text-forest/60" />
                  </div>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="input-field-glass pl-12 text-forest placeholder-forest/50 font-medium"
                    placeholder="••••••••"
                    minLength="6"
                  />
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-sm font-semibold text-forest mb-2">
                  Confirm Password *
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="w-5 h-5 text-forest/60" />
                  </div>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                    className="input-field-glass pl-12 text-forest placeholder-forest/50 font-medium"
                    placeholder="••••••••"
                  />
                </div>
              </div>
            </div>

            {/* Contact & Location */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Phone */}
              <div>
                <label className="block text-sm font-semibold text-forest mb-2">
                  Phone Number
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Phone className="w-5 h-5 text-forest/60" />
                  </div>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="input-field-glass pl-12 text-forest placeholder-forest/50 font-medium"
                    placeholder="9876543210"
                    maxLength="10"
                  />
                </div>
              </div>

              {/* City */}
              <div>
                <label className="block text-sm font-semibold text-forest mb-2">
                  City
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <MapPin className="w-5 h-5 text-forest/60" />
                  </div>
                  <input
                    type="text"
                    name="address.city"
                    value={formData.address.city}
                    onChange={handleChange}
                    className="input-field-glass pl-12 text-forest placeholder-forest/50 font-medium"
                    placeholder="Mumbai"
                  />
                </div>
              </div>
            </div>

            {/* State & Pincode */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* State */}
              <div>
                <label className="block text-sm font-semibold text-forest mb-2">
                  State
                </label>
                <input
                  type="text"
                  name="address.state"
                  value={formData.address.state}
                  onChange={handleChange}
                  className="input-field-glass text-forest placeholder-forest/50 font-medium"
                  placeholder="Maharashtra"
                />
              </div>

              {/* Pincode */}
              <div>
                <label className="block text-sm font-semibold text-forest mb-2">
                  Pincode
                </label>
                <input
                  type="text"
                  name="address.pincode"
                  value={formData.address.pincode}
                  onChange={handleChange}
                  className="input-field-glass text-forest placeholder-forest/50 font-medium"
                  placeholder="400001"
                  maxLength="6"
                />
              </div>
            </div>

            {/* Terms & Conditions */}
            <div className="glass-light p-4 rounded-xl">
              <label className="flex items-start space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  required
                  className="mt-1 w-5 h-5 rounded border-forest/30 text-forest focus:ring-forest"
                />
                <span className="text-sm text-forest font-medium">
                  I agree to the{' '}
                  <Link to="/terms" className="font-bold text-forest-light hover:text-leaf">
                    Terms & Conditions
                  </Link>{' '}
                  and{' '}
                  <Link to="/privacy" className="font-bold text-forest-light hover:text-leaf">
                    Privacy Policy
                  </Link>
                </span>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary-glass py-4 text-lg font-semibold flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader className="w-5 h-5 animate-spin" />
                  <span>Creating Account...</span>
                </>
              ) : (
                <>
                  <span>Create Account</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>

            {/* Divider */}
            <div className="relative my-2">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-sage/60"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white/90 rounded-full text-text-secondary font-medium">
                  Or sign up with
                </span>
              </div>
            </div>

            {/* Google Sign Up */}
            <GoogleAuthButton
              role={formData.role}
              label="Sign up with Google"
              light
            />
          </form>

          {/* Login Link */}
          <p className="text-center mt-6 text-forest font-medium">
            Already have an account?{' '}
            <Link 
              to="/login" 
              className="font-bold text-forest-light hover:text-leaf transition-colors"
            >
              Login Here
            </Link>
          </p>
        </motion.div>

        {/* Back to Home */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-8"
        >
          <Link 
            to="/" 
            className="glass-light-strong px-6 py-3 rounded-xl inline-flex items-center space-x-2 text-white font-semibold hover:scale-105 transition-all duration-300"
          >
            <Leaf className="w-5 h-5" />
            <span>Back to Home</span>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Register;
