import { useState, useEffect } from 'react';
import { Check, X, MapPin, Phone, Mail, Calendar, Loader, Shield, Sprout, Building, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../../config/api';
import PageBackground from '../../components/PageBackground';
import { IconBox } from '../../components/Icon';

const FarmerVerifications = () => {
  const [verifications, setVerifications] = useState([]);
  const [loading, setLoading]     = useState(true);
  const [processing, setProcessing] = useState(null); // stores _id being processed
  const [expanded, setExpanded]   = useState({});     // which cards are expanded
  const [toast, setToast]         = useState(null);   // { msg, type }

  useEffect(() => { fetchVerifications(); }, []);

  const fetchVerifications = async () => {
    try {
      setLoading(true);
      const res = await api.get('/admin/verifications');
      if (res.data.success) setVerifications(res.data.data);
    } catch (err) {
      console.error('Failed to fetch verifications:', err);
    } finally {
      setLoading(false);
    }
  };

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  const handleVerification = async (farmerId, status) => {
    const label = status === 'verified' ? 'approve' : 'reject';
    if (!window.confirm(`Are you sure you want to ${label} this farmer?`)) return;

    setProcessing(farmerId);
    try {
      const res = await api.put(`/admin/verifications/${farmerId}`, { status });
      if (res.data.success) {
        showToast(
          status === 'verified'
            ? '✅ Farmer verified successfully!'
            : '❌ Farmer verification rejected.',
          status === 'verified' ? 'success' : 'error'
        );
        fetchVerifications();
      }
    } catch (err) {
      showToast(err.response?.data?.message || `Failed to ${label} farmer`, 'error');
    } finally {
      setProcessing(null);
    }
  };

  const toggleExpand = (id) =>
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }));

  /* ─── Loading skeleton ─── */
  if (loading) {
    return (
      <PageBackground page="ADMIN_VERIFICATIONS">
        <div className="natural-container py-16 flex items-center justify-center">
          <div className="glass-card p-10 flex flex-col items-center gap-4">
            <Loader className="w-10 h-10 text-forest animate-spin" />
            <p className="text-text-secondary font-medium">Loading verification requests…</p>
          </div>
        </div>
      </PageBackground>
    );
  }

  return (
    <PageBackground page="ADMIN_VERIFICATIONS">
      <div className="natural-container py-10">

        {/* ── TOAST ── */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={`fixed top-24 right-6 z-50 px-6 py-4 rounded-2xl shadow-glass-lg font-semibold text-white text-sm ${
                toast.type === 'success' ? 'bg-forest' : 'bg-red-600'
              }`}
            >
              {toast.msg}
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── HEADER ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="glass-card p-8 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4"
        >
          <div className="flex items-center gap-4">
            <IconBox name="farmers" variant="forest" size="lg" />
            <div>
              <h1 className="text-3xl font-bold text-text-primary font-display">Farmer Verifications</h1>
              <p className="text-text-secondary mt-1">
                {verifications.length === 0
                  ? 'All caught up — no pending requests'
                  : `${verifications.length} farmer${verifications.length > 1 ? 's' : ''} awaiting review`}
              </p>
            </div>
          </div>
          {verifications.length > 0 && (
            <span className="inline-flex items-center gap-2 bg-amber-100 text-amber-800 font-bold px-4 py-2 rounded-full text-sm border border-amber-200">
              <Shield className="w-4 h-4" />
              {verifications.length} Pending
            </span>
          )}
        </motion.div>

        {/* ── EMPTY STATE ── */}
        {verifications.length === 0 && (
          <div className="glass-card p-16 text-center">
            <div className="w-20 h-20 mx-auto mb-6 rounded-3xl bg-sage flex items-center justify-center">
              <Check className="w-10 h-10 text-forest" strokeWidth={2.5} />
            </div>
            <h3 className="text-2xl font-bold text-text-primary mb-2">All Caught Up!</h3>
            <p className="text-text-secondary">No pending farmer verification requests at the moment.</p>
          </div>
        )}

        {/* ── VERIFICATION CARDS ── */}
        <div className="space-y-6">
          {verifications.map((farmer, idx) => {
            const isExpanded = !!expanded[farmer._id];
            const isProcessing = processing === farmer._id;

            return (
              <motion.div
                key={farmer._id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="glass-card !p-0 overflow-hidden"
              >
                {/* ── Card header row ── */}
                <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  {/* Farm identity */}
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-forest-light to-leaf flex items-center justify-center shrink-0 shadow-glass">
                      <Sprout className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-text-primary">{farmer.farmName}</h3>
                      <p className="text-text-secondary text-sm">{farmer.user?.name}</p>
                      <div className="flex flex-wrap gap-4 mt-2 text-sm text-text-secondary">
                        {farmer.user?.email && (
                          <a href={`mailto:${farmer.user.email}`}
                            className="flex items-center gap-1.5 hover:text-forest transition-colors">
                            <Mail className="w-3.5 h-3.5" />{farmer.user.email}
                          </a>
                        )}
                        {farmer.user?.phone && (
                          <a href={`tel:${farmer.user.phone}`}
                            className="flex items-center gap-1.5 hover:text-forest transition-colors">
                            <Phone className="w-3.5 h-3.5" />{farmer.user.phone}
                          </a>
                        )}
                        {farmer.farmAddress?.city && (
                          <span className="flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5" />
                            {farmer.farmAddress.city}, {farmer.farmAddress.state}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right: status + actions */}
                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <span className="bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1.5 rounded-full border border-amber-200">
                      Pending Review
                    </span>

                    <button
                      onClick={() => handleVerification(farmer._id, 'verified')}
                      disabled={isProcessing}
                      className="btn-primary flex items-center gap-2 !py-2.5 !px-5 disabled:opacity-50"
                    >
                      {isProcessing ? <Loader className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                      <span>Approve</span>
                    </button>

                    <button
                      onClick={() => handleVerification(farmer._id, 'rejected')}
                      disabled={isProcessing}
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-50 text-red-700 border border-red-200 font-semibold text-sm hover:bg-red-100 transition-all disabled:opacity-50"
                    >
                      {isProcessing ? <Loader className="w-4 h-4 animate-spin" /> : <X className="w-4 h-4" />}
                      <span>Reject</span>
                    </button>

                    <button
                      onClick={() => toggleExpand(farmer._id)}
                      className="p-2.5 rounded-xl bg-sage/70 text-forest hover:bg-sage transition-all"
                      title={isExpanded ? 'Hide details' : 'View details'}
                    >
                      {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                {/* ── Expanded details ── */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden border-t border-sage/60"
                    >
                      <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                        {/* Farm details */}
                        <div className="space-y-4">
                          <h4 className="text-sm font-bold text-text-primary uppercase tracking-wider flex items-center gap-2">
                            <Sprout className="w-4 h-4 text-forest" /> Farm Details
                          </h4>

                          {farmer.farmSize?.value && (
                            <div className="p-4 bg-white/85 rounded-xl border border-sage/60">
                              <p className="text-xs text-text-muted mb-1">Farm Size</p>
                              <p className="font-semibold text-text-primary">
                                {farmer.farmSize.value} {farmer.farmSize.unit || 'acres'}
                              </p>
                            </div>
                          )}

                          {farmer.farmingType?.length > 0 && (
                            <div className="p-4 bg-white/85 rounded-xl border border-sage/60">
                              <p className="text-xs text-text-muted mb-2">Farming Type</p>
                              <div className="flex flex-wrap gap-2">
                                {farmer.farmingType.map(t => (
                                  <span key={t} className="bg-sage text-forest text-xs font-semibold px-3 py-1 rounded-full capitalize">
                                    {t}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          {farmer.description && (
                            <div className="p-4 bg-white/85 rounded-xl border border-sage/60">
                              <p className="text-xs text-text-muted mb-1">Description</p>
                              <p className="text-sm text-text-secondary leading-relaxed">{farmer.description}</p>
                            </div>
                          )}

                          <div className="p-4 bg-white/85 rounded-xl border border-sage/60">
                            <p className="text-xs text-text-muted mb-1 flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5" /> Submitted
                            </p>
                            <p className="font-semibold text-text-primary">
                              {new Date(farmer.createdAt).toLocaleDateString('en-IN', {
                                day: 'numeric', month: 'long', year: 'numeric'
                              })}
                            </p>
                          </div>
                        </div>

                        {/* Address */}
                        <div className="space-y-4">
                          <h4 className="text-sm font-bold text-text-primary uppercase tracking-wider flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-forest" /> Farm Location
                          </h4>
                          <div className="p-4 bg-white/85 rounded-xl border border-sage/60 space-y-1 text-sm text-text-secondary">
                            {farmer.farmAddress?.street && <p>{farmer.farmAddress.street}</p>}
                            <p>{farmer.farmAddress?.city}, {farmer.farmAddress?.state}</p>
                            {farmer.farmAddress?.pincode && <p className="font-medium text-text-primary">PIN: {farmer.farmAddress.pincode}</p>}
                          </div>
                        </div>

                        {/* Bank details */}
                        <div className="space-y-4">
                          <h4 className="text-sm font-bold text-text-primary uppercase tracking-wider flex items-center gap-2">
                            <Building className="w-4 h-4 text-forest" /> Bank Details
                          </h4>
                          <div className="p-4 bg-white/85 rounded-xl border border-sage/60 space-y-3 text-sm">
                            {farmer.bankDetails?.accountHolderName && (
                              <div>
                                <p className="text-xs text-text-muted">Account Holder</p>
                                <p className="font-semibold text-text-primary">{farmer.bankDetails.accountHolderName}</p>
                              </div>
                            )}
                            {farmer.bankDetails?.bankName && (
                              <div>
                                <p className="text-xs text-text-muted">Bank</p>
                                <p className="font-semibold text-text-primary">{farmer.bankDetails.bankName}</p>
                              </div>
                            )}
                            {farmer.bankDetails?.ifscCode && (
                              <div>
                                <p className="text-xs text-text-muted">IFSC Code</p>
                                <p className="font-semibold text-text-primary font-mono">{farmer.bankDetails.ifscCode}</p>
                              </div>
                            )}
                            {farmer.bankDetails?.accountNumber && (
                              <div>
                                <p className="text-xs text-text-muted">Account Number</p>
                                <p className="font-semibold text-text-primary font-mono">
                                  {'•'.repeat(farmer.bankDetails.accountNumber.length - 4)}
                                  {farmer.bankDetails.accountNumber.slice(-4)}
                                </p>
                              </div>
                            )}
                            {farmer.bankDetails?.upiId && (
                              <div>
                                <p className="text-xs text-text-muted">UPI ID</p>
                                <p className="font-semibold text-text-primary">{farmer.bankDetails.upiId}</p>
                              </div>
                            )}
                            {!farmer.bankDetails?.accountHolderName && (
                              <p className="text-text-muted text-xs italic">No bank details provided</p>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Contact action */}
                      <div className="px-6 pb-6">
                        <a
                          href={`mailto:${farmer.user?.email}`}
                          className="inline-flex items-center gap-2 btn-outline !py-2.5 !px-5"
                        >
                          <Mail className="w-4 h-4" />
                          <span>Email Farmer</span>
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </PageBackground>
  );
};

export default FarmerVerifications;
