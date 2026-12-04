import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Package, FileText, Store, ArrowRight, Info } from 'lucide-react';
import { motion } from 'framer-motion';
import PageBackground from '../../components/PageBackground';
import { IconBox } from '../../components/Icon';

const RetailerDashboard = () => {
  const { user } = useAuth();

  return (
    <PageBackground page="RETAILER_DASHBOARD">
      <div className="natural-container py-10">
        {/* ============ WELCOME ============ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass-card p-8 md:p-10 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div>
            <div className="inline-flex items-center gap-2 bg-sage-soft/90 px-4 py-1.5 rounded-full mb-3">
              <Store className="w-4 h-4 text-forest" />
              <span className="text-sm font-semibold text-forest">Retailer Workspace</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-text-primary mb-2 font-display">
              Welcome, {user?.name}
            </h1>
            <p className="text-lg text-text-secondary">Manage your bulk orders and quotations</p>
          </div>
          <Link to="/marketplace" className="btn-primary inline-flex items-center gap-2 shrink-0">
            <Package className="w-5 h-5" />
            <span>Browse Products</span>
          </Link>
        </motion.div>

        {/* ============ FEATURE NOTICE ============ */}
        <div className="glass-card p-6 mb-8 !border-sage !bg-sage-soft/80">
          <div className="flex items-start gap-4">
            <IconBox name="info" variant="sage" size="md" />
            <div className="flex-1">
              <h3 className="text-lg font-bold text-text-primary mb-1">Bulk ordering is coming soon</h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                Quotation management and bulk order tools are under development. Meanwhile, you can
                browse the full marketplace and contact farmers directly for bulk pricing through
                product pages.
              </p>
            </div>
          </div>
        </div>

        {/* ============ STATS (placeholders until backend lands) ============ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {[
            { icon: 'orders', label: 'Bulk Orders', value: '—' },
            { icon: 'document', label: 'Quotations', value: '—' },
            { icon: 'check', label: 'Completed', value: '—' },
            { icon: 'farmers', label: 'Farmers', value: '—' },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="stat-card-glass group"
            >
              <div className="flex items-center justify-between mb-4">
                <IconBox name={s.icon} variant={i % 2 ? 'sage' : 'forest'} size="lg" />
                <span className="text-3xl font-bold text-text-muted">{s.value}</span>
              </div>
              <h3 className="text-text-secondary font-semibold mb-0.5">{s.label}</h3>
              <p className="text-xs text-text-muted">Available with bulk ordering</p>
            </motion.div>
          ))}
        </div>

        {/* ============ RECENT ORDERS PLACEHOLDER ============ */}
        <div className="glass-card p-10 text-center mb-10">
          <IconBox name="orders" variant="sage" size="xl" className="mx-auto mb-6" />
          <h3 className="text-xl font-semibold text-text-primary mb-2">No bulk orders yet</h3>
          <p className="text-text-secondary mb-8 max-w-md mx-auto">
            Once bulk ordering launches, your wholesale purchase history will appear here. For now,
            explore products and reach out to farmers directly.
          </p>
          <Link to="/marketplace" className="btn-primary inline-flex items-center gap-2">
            <span>Explore Marketplace</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        {/* ============ HOW BULK BUYING WILL WORK ============ */}
        <div className="glass-card p-8">
          <div className="flex items-center gap-3 mb-6">
            <IconBox name="analytics" variant="sage" size="md" />
            <div>
              <h2 className="text-xl font-bold text-text-primary font-display">How Bulk Buying Will Work</h2>
              <p className="text-xs text-text-secondary">Planned workflow</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { icon: 'search', title: '1. Find Suppliers', text: 'Browse verified farmers and filter by category, price, and location' },
              { icon: 'document', title: '2. Request Quotation', text: 'Send bulk quantity requests and receive transparent farmer quotes' },
              { icon: 'truck', title: '3. Order & Track', text: 'Confirm the best quote and track delivery from farm to your store' },
            ].map((step) => (
              <div key={step.title} className="p-5 bg-white/85 border border-sage/70 rounded-2xl flex items-start gap-3">
                <IconBox name={step.icon} variant="glass" size="sm" />
                <div>
                  <h3 className="font-semibold text-text-primary text-sm mb-1">{step.title}</h3>
                  <p className="text-xs text-text-secondary leading-relaxed">{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageBackground>
  );
};

export default RetailerDashboard;
