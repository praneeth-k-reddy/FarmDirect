import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Plus, ArrowRight, Sprout, Sun, Boxes, Bell, Clock, Leaf, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import api from '../../config/api';
import PageBackground from '../../components/PageBackground';
import { IconBox } from '../../components/Icon';

const FarmerDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [hasProfile, setHasProfile] = useState(false);

  useEffect(() => {
    fetchFarmerData();
  }, []);

  const fetchFarmerData = async () => {
    try {
      const [profileResponse, statsResponse] = await Promise.all([
        api.get('/farmer/profile').catch(() => ({ data: { success: false } })),
        api.get('/farmer/stats').catch(() => ({ data: { success: false } }))
      ]);

      if (profileResponse.data.success) {
        setHasProfile(true);
      }

      if (statsResponse.data.success) {
        setStats(statsResponse.data.data);
      }
    } catch (error) {
      console.error('Error fetching farmer data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <PageBackground page="FARMER_DASHBOARD">
        <div className="natural-container py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">
            {[...Array(4)].map((_, i) => <div key={i} className="stat-card-glass h-36 animate-pulse" />)}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="glass-card h-80 animate-pulse" />
            <div className="glass-card h-80 animate-pulse" />
          </div>
        </div>
      </PageBackground>
    );
  }

  const statCards = [
    { icon: 'products', label: 'Total Products', sub: 'Listed on marketplace', value: stats?.totalProducts || 0, variant: 'sage' },
    { icon: 'clock', label: 'Pending Orders', sub: 'Awaiting your action', value: stats?.pendingOrders || 0, variant: 'forest' },
    { icon: 'orders', label: 'Total Orders', sub: 'All time sales', value: stats?.totalOrders || 0, variant: 'sage' },
    { icon: 'rupee', label: 'Total Revenue', sub: 'Earnings to date', value: `₹${stats?.totalRevenue || 0}`, variant: 'forest' },
  ];

  const tips = [
    { icon: 'view', title: 'Add Quality Photos', text: 'Products with clear, high-quality photos get 3x more orders' },
    { icon: 'inventory', title: 'Update Stock Daily', text: 'Keep your inventory updated to avoid order cancellations' },
    { icon: 'leaf', title: 'Mark Organic Products', text: 'Organic products receive premium prices and more visibility' },
    { icon: 'clock', title: 'Fast Response', text: 'Respond to orders within 24 hours for better customer ratings' },
  ];

  return (
    <PageBackground page="FARMER_DASHBOARD">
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
              <Sprout className="w-4 h-4 text-forest" />
              <span className="text-sm font-semibold text-forest">Farmer Workspace</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-text-primary mb-2 font-display">
              Welcome, {user?.name?.split(' ')[0]}
            </h1>
            <p className="text-lg text-text-secondary">Your farm business at a glance</p>
          </div>
          <Link to="/farmer/products/add" className="btn-primary inline-flex items-center gap-2 shrink-0">
            <Plus className="w-5 h-5" />
            <span>Add New Product</span>
          </Link>
        </motion.div>

        {/* Profile Setup Alert */}
        {!hasProfile && (
          <div className="glass-card p-6 mb-8 !border-amber-200 !bg-amber-50/85">
            <div className="flex items-start gap-4">
              <IconBox name="alert" variant="sage" size="md" />
              <div className="flex-1">
                <h3 className="text-lg font-bold text-text-primary mb-1">Complete Your Farmer Profile</h3>
                <p className="text-text-secondary text-sm mb-4">
                  Set up your farm profile to start selling products and receiving orders from customers.
                </p>
                <Link to="/farmer/profile" className="btn-primary inline-flex items-center gap-2">
                  <span>Complete Profile</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* ============ STATS ============ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {statCards.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="stat-card-glass group"
            >
              <div className="flex items-center justify-between mb-4">
                <IconBox name={s.icon} variant={s.variant} size="lg" />
                <span className="text-3xl font-bold text-text-primary">{s.value}</span>
              </div>
              <h3 className="text-text-secondary font-semibold mb-0.5">{s.label}</h3>
              <p className="text-xs text-text-muted">{s.sub}</p>
            </motion.div>
          ))}
        </div>

        {/* ============ QUICK ACTIONS ============ */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { to: '/farmer/products/add', icon: 'addProduct', label: 'Add Product' },
            { to: '/farmer/products', icon: 'products', label: 'My Products' },
            { to: '/farmer/orders', icon: 'orders', label: 'Orders' },
            { to: '/farmer/profile', icon: 'profile', label: 'Farm Profile' },
          ].map((a, i) => (
            <motion.div key={a.label} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.06, duration: 0.4 }}>
              <Link to={a.to} className="glass-card !p-6 flex flex-col items-center gap-3 text-center group">
                <IconBox name={a.icon} variant="glass" size="md" />
                <p className="font-semibold text-text-primary">{a.label}</p>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* ============ TWO COLUMNS ============ */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
          {/* Recent Activity */}
          <div className="glass-card p-8">
            <div className="flex items-center gap-3 mb-6">
              <IconBox name="analytics" variant="sage" size="md" />
              <div>
                <h2 className="text-xl font-bold text-text-primary font-display">Business Summary</h2>
                <p className="text-xs text-text-secondary">Your farm performance</p>
              </div>
            </div>

            {stats?.totalProducts > 0 ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between p-4 bg-white/85 border border-sage/70 rounded-2xl">
                  <div className="flex items-center gap-3">
                    <IconBox name="products" variant="sage" size="sm" />
                    <div>
                      <p className="font-semibold text-text-primary">Products Listed</p>
                      <p className="text-xs text-text-muted">Active on marketplace</p>
                    </div>
                  </div>
                  <span className="text-xl font-bold text-forest">{stats.totalProducts}</span>
                </div>

                {stats.totalOrders > 0 && (
                  <div className="flex items-center justify-between p-4 bg-white/85 border border-sage/70 rounded-2xl">
                    <div className="flex items-center gap-3">
                      <IconBox name="orders" variant="sage" size="sm" />
                      <div>
                        <p className="font-semibold text-text-primary">Total Sales</p>
                        <p className="text-xs text-text-muted">Orders received</p>
                      </div>
                    </div>
                    <span className="text-xl font-bold text-forest">{stats.totalOrders}</span>
                  </div>
                )}

                {stats.totalRevenue > 0 && (
                  <div className="flex items-center justify-between p-4 bg-white/85 border border-sage/70 rounded-2xl">
                    <div className="flex items-center gap-3">
                      <IconBox name="rupee" variant="forest" size="sm" />
                      <div>
                        <p className="font-semibold text-text-primary">Revenue Earned</p>
                        <p className="text-xs text-text-muted">Total earnings</p>
                      </div>
                    </div>
                    <span className="text-xl font-bold text-forest">₹{stats.totalRevenue}</span>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-10">
                <IconBox name="addProduct" variant="sage" size="xl" className="mx-auto mb-5" />
                <h3 className="text-lg font-semibold text-text-primary mb-2">No Products Yet</h3>
                <p className="text-text-secondary mb-6 text-sm">Start by adding your first product to the marketplace</p>
                <Link to="/farmer/products/add" className="btn-primary inline-flex items-center gap-2">
                  <Plus className="w-5 h-5" />
                  <span>Add Your First Product</span>
                </Link>
              </div>
            )}
          </div>

          {/* Tips */}
          <div className="glass-card p-8">
            <div className="flex items-center gap-3 mb-6">
              <IconBox name="leaf" variant="forest" size="md" />
              <div>
                <h2 className="text-xl font-bold text-text-primary font-display">Farmer Tips</h2>
                <p className="text-xs text-text-secondary">Grow your business</p>
              </div>
            </div>

            <div className="space-y-3">
              {tips.map((tip) => (
                <div key={tip.title} className="p-4 bg-white/85 border border-sage/70 rounded-2xl flex items-start gap-3 group">
                  <IconBox name={tip.icon} variant="glass" size="sm" />
                  <div>
                    <h3 className="font-semibold text-text-primary text-sm mb-0.5">{tip.title}</h3>
                    <p className="text-xs text-text-secondary leading-relaxed">{tip.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ============ VERIFY BANNER ============ */}
        <div className="glass-card p-8 md:p-12 text-center bg-gradient-green-bg !bg-none relative overflow-hidden">
          <div className="absolute inset-0 gradient-green-bg opacity-95" />
          <div className="relative">
            <IconBox name="shield" variant="white" size="xl" className="mx-auto mb-5 !bg-white/15 !border-white/30" />
            <h2 className="text-2xl md:text-3xl font-bold mb-3 font-display text-white">
              Get Your Farm Verified
            </h2>
            <p className="text-lg text-white/90 mb-7 max-w-2xl mx-auto">
              Verified farmers get a trust badge, higher visibility, and 50% more orders on average
            </p>
            <Link to="/farmer/profile" className="btn-secondary !bg-white !text-forest !border-white">
              Apply for Verification
            </Link>
          </div>
        </div>
      </div>
    </PageBackground>
  );
};

export default FarmerDashboard;
