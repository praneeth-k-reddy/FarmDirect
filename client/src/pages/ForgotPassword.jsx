import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Loader, Leaf, ArrowLeft, AlertCircle, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import api from '../config/api';
import { getBackgroundImage } from '../config/backgrounds';
import Logo from '../components/Logo';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [resetLink, setResetLink] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSent(false);
    setResetLink('');
    setLoading(true);

    try {
      const response = await api.post('/auth/forgot-password', { email });
      if (response.data.success) {
        setSent(true);
        // Development mode: link is returned directly (no email service configured)
        if (response.data.resetUrl) {
          setResetLink(response.data.resetUrl);
        }
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to process request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12 relative"
      style={{
        backgroundImage: `url(${getBackgroundImage('LOGIN')})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-forest/80 via-forest-dark/70 to-black/60"></div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-6">
            <Logo size="lg" light />
          </div>
          <h2 className="text-3xl font-bold text-white mb-2 drop-shadow-lg">Forgot Password?</h2>
          <p className="text-white/80 text-lg">Enter your email and we'll help you reset it</p>
        </div>

        {/* Form */}
        <div className="glass-light-strong p-8 rounded-3xl shadow-glass-lg">
          {error && (
            <div className="glass-dark mb-6 p-4 rounded-xl flex items-start space-x-3 border-2 border-red-400/50">
              <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-white font-medium">{error}</p>
            </div>
          )}

          {sent ? (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
              <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-sage/30 flex items-center justify-center">
                <CheckCircle className="w-9 h-9 text-leaf-fresh" />
              </div>
              <h3 className="text-xl font-bold text-forest mb-3">Reset Link Generated</h3>
              <p className="text-text-secondary text-sm mb-6">
                {resetLink
                  ? 'Email delivery is not configured in this environment, so your reset link is shown below:'
                  : 'If an account exists with this email, a reset link has been generated.'}
              </p>
              {resetLink && (
                <a
                  href={resetLink}
                  className="glass-light-strong block p-4 rounded-xl text-leaf font-semibold text-sm break-all hover:scale-105 transition-all"
                >
                  {resetLink}
                </a>
              )}
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-forest mb-2">Email Address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail className="w-5 h-5 text-forest/60" />
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="input-field-glass pl-12 text-forest placeholder-forest/50 font-medium"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full btn-primary-glass py-4 text-lg font-semibold flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader className="w-5 h-5 animate-spin" />
                    <span>Processing...</span>
                  </>
                ) : (
                  <span>Send Reset Link</span>
                )}
              </button>
            </form>
          )}

          <div className="text-center mt-8">
            <Link
              to="/login"
              className="glass-light-strong px-6 py-3 rounded-xl inline-flex items-center gap-2 text-forest font-semibold hover:scale-105 transition-all"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Login</span>
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ForgotPassword;
