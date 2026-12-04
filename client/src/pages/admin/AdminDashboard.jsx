import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Users, Package, ShoppingBag, IndianRupee, UserCheck, TrendingUp, Eye, ArrowRight, ClipboardList } from 'lucide-react';
import { motion } from 'framer-motion';
import api from '../../config/api';
import PageBackground from '../../components/PageBackground';
import { IconBox } from '../../components/Icon';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [pendingVerifications, setPendingVerifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      const [statsRes, ordersRes, verificationsRes] = await Promise.all([
        api.get('/admin/stats').catch(() => ({ data: { success: false } })),
        api.get('/admin/orders?limit=5').catch(() => ({ data: { success: false, data: [] } })),
        api.get('/admin/verifications').catch(() => ({ data: { success: false, data: [] } }))
      ]);

      if (statsRes.data.success) setStats(statsRes.data.data);
      if (ordersRes.data.success) setRecentOrders(ordersRes.data.data);
      if (verificationsRes.data.success) setPendingVerifications(verificationsRes.data.data);
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const statusChip = (status) => {
    const map = {
      delivered: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800',
      pending: 'bg-amber-100 text-amber-800',
      confirmed: 'bg-blue-100 text-blue-800',
      processing: 'bg-violet-100 text-violet-800',
      out_for_delivery: 'bg-orange-100 text-orange-800',
    };
    return map[status] || 'bg-sage text-forest';
  };

  if (loading) {
    return (
      <PageBackground page="ADMIN_DASHBOARD">
        <div className="natural-container py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">
            {[...Array(4)].map((_, i) => <div key={i} className="stat-card-glass h-36 animate-pulse" />)}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="glass-card h-96 animate-pulse" />
            <div className="glass-card h-96 animate-pulse" />
          </div>
        </div>
      </PageBackground>
    );
  }

  const statCards = [
    { icon: 'customers', label: 'Total Users', value: stats?.users?.total ?? 0, sub: `${stats?.users?.customers ?? 0} customers · ${stats?.users?.farmers ?? 0} farmers`, variant: 'sage' },
    { icon: 'farmers', label: 'Verified Farmers', value: stats?.verifiedFarmers ?? 0, sub: `${stats?.pendingVerifications ?? 0} pending review`, variant: 'forest' },
    { icon: 'products', label: 'Total Products', value: stats?.products?.total ?? 0, sub: `${stats?.products?.active ?? 0} active listings`, variant: 'sage' },
    { icon: 'orders', label: 'Total Orders', value: stats?.orders?.total ?? 0, sub: `${stats?.orders?.pending ?? 0} pending · ${stats?.orders?.delivered ?? 0} delivered`, variant: 'forest' },
  ];

  return (
    <PageBackground page="ADMIN_DASHBOARD">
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
              <Shield className="w-4 h-4 text-forest" />
              <span className="text-sm font-semibold text-forest">Admin Control Center</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-text-primary mb-2 font-display">
              Platform Overview
            </h1>
            <p className="text-lg text-text-secondary">Users, orders, revenue and verifications at a glance</p>
          </div>
          {pendingVerifications.length > 0 && (
            <Link to="/admin/verifications" className="btn-primary inline-flex items-center gap-2 shrink-0">
              <UserCheck className="w-5 h-5" />
              <span>{pendingVerifications.length} Verifications</span>
            </Link>
          )}
        </motion.div>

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

        {/* ============ REVENUE ============ */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="glass-card p-7 relative overflow-hidden bg-gradient-green-bg !bg-none"
          >
            <div className="absolute inset-0 gradient-green-bg opacity-95" />
            <div className="relative flex items-center justify-between mb-3">
              <h3 className="text-base font-semibold text-white/90">Total Revenue</h3>
              <IndianRupee className="w-6 h-6 text-white/80" />
            </div>
            <p className="text-3xl font-bold text-white">₹{(stats?.revenue?.total ?? 0).toLocaleString('en-IN')}</p>
            <p className="text-sm text-white/80 mt-2">From delivered orders, all time</p>
          </motion.div>

          <div className="glass-card p-7">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-semibold text-text-secondary">Avg Order Value</h3>
              <IconBox name="analytics" variant="sage" size="sm" />
            </div>
            <p className="text-3xl font-bold text-forest">₹{(stats?.revenue?.averageOrderValue ?? 0).toLocaleString('en-IN')}</p>
            <p className="text-sm text-text-muted mt-2">Across delivered orders</p>
          </div>

          <div className="glass-card p-7">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-semibold text-text-secondary">Delivery Rate</h3>
              <IconBox name="revenue" variant="sage" size="sm" />
            </div>
            <p className="text-3xl font-bold text-forest">
              {stats?.orders?.total
                ? Math.round((stats.orders.delivered / stats.orders.total) * 100)
                : 0}%
            </p>
            <p className="text-sm text-text-muted mt-2">{stats?.orders?.delivered ?? 0} of {stats?.orders?.total ?? 0} orders</p>
          </div>
        </div>

        {/* ============ TWO COLUMNS ============ */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-10">
          {/* Recent Orders */}
          <div className="glass-card p-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <IconBox name="clipboard" variant="sage" size="md" />
                <h2 className="text-xl font-bold text-text-primary font-display">Recent Orders</h2>
              </div>
              <span className="text-sm text-text-muted font-medium">
                {recentOrders.length} latest
              </span>
            </div>

            {recentOrders.length === 0 ? (
              <div className="text-center py-10">
                <IconBox name="orders" variant="sage" size="xl" className="mx-auto mb-4" />
                <p className="text-text-secondary">No orders yet</p>
              </div>
            ) : (
              <div className="space-y-3">
                {recentOrders.map((order) => (
                  <div key={order._id} className="flex items-center justify-between p-4 bg-white/85 border border-sage/70 rounded-2xl gap-4">
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-text-primary truncate">{order.orderNumber}</p>
                      <p className="text-sm text-text-secondary truncate">{order.customer?.name || 'Customer'}</p>
                      <p className="text-xs text-text-muted mt-0.5">
                        {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-bold text-forest">₹{order.totalPrice?.toLocaleString('en-IN')}</p>
                      <span className={`inline-block px-2.5 py-1 text-xs font-semibold rounded-full mt-1 ${statusChip(order.status)}`}>
                        {order.status?.replace(/_/g, ' ')}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Pending Verifications */}
          <div className="glass-card p-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <IconBox name="farmers" variant="forest" size="md" />
                <h2 className="text-xl font-bold text-text-primary font-display">Pending Verifications</h2>
                {pendingVerifications.length > 0 && (
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-red-100 text-red-800">
                    {pendingVerifications.length}
                  </span>
                )}
              </div>
              <Link
                to="/admin/verifications"
                className="text-leaf hover:text-forest font-semibold text-sm flex items-center gap-1 transition-colors"
              >
                <span>View All</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {pendingVerifications.length === 0 ? (
              <div className="text-center py-10">
                <IconBox name="check" variant="sage" size="xl" className="mx-auto mb-4" />
                <p className="text-text-secondary">No pending verifications — all caught up</p>
              </div>
            ) : (
              <div className="space-y-3">
                {pendingVerifications.slice(0, 5).map((farmer) => (
                  <div key={farmer._id} className="flex items-center justify-between p-4 bg-amber-50/80 border border-amber-200 rounded-2xl gap-4">
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-text-primary truncate">{farmer.farmName}</p>
                      <p className="text-sm text-text-secondary truncate">{farmer.user?.name}</p>
                      <p className="text-xs text-text-muted mt-0.5">
                        {farmer.farmAddress?.city}, {farmer.farmAddress?.state}
                      </p>
                    </div>
                    <Link
                      to="/admin/verifications"
                      className="btn-primary !py-2 !px-4 text-sm flex items-center gap-1.5 shrink-0"
                    >
                      <Eye className="w-4 h-4" />
                      <span>Review</span>
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* ============ QUICK ACTIONS ============ */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            { to: '/admin/users', icon: 'customers', title: 'Manage Users', desc: 'View, filter and manage all accounts' },
            { to: '/admin/verifications', icon: 'farmers', title: 'Verifications', desc: 'Review farmer verification requests' },
            { to: '/marketplace', icon: 'products', title: 'Marketplace', desc: 'Browse the live product catalog' },
          ].map((a, i) => (
            <motion.div key={a.title} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.06, duration: 0.4 }}>
              <Link to={a.to} className="glass-card !p-6 flex items-start gap-4 group">
                <IconBox name={a.icon} variant="glass" size="md" />
                <div>
                  <h3 className="font-bold text-text-primary">{a.title}</h3>
                  <p className="text-sm text-text-secondary mt-1">{a.desc}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </PageBackground>
  );
};

export default AdminDashboard;
