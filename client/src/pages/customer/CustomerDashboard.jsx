import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ShoppingBag, Package, Truck, CheckCircle, ArrowRight, MapPin, Star, Leaf, Sparkles, Clock, HeartHandshake, Bell } from 'lucide-react';
import { motion } from 'framer-motion';
import api from '../../config/api';
import PageBackground from '../../components/PageBackground';
import ProductCard from '../../components/ProductCard';
import { IconBox } from '../../components/Icon';

const CustomerDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalOrders: 0,
    activeOrders: 0,
    completedOrders: 0
  });
  const [recentOrders, setRecentOrders] = useState([]);
  const [recommended, setRecommended] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
    fetchRecommendations();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const ordersResponse = await api.get('/orders/my-orders?limit=5');

      if (ordersResponse.data.success) {
        const orders = ordersResponse.data.data;
        setRecentOrders(orders);
        setStats({
          totalOrders: orders.length,
          activeOrders: orders.filter(o => !['delivered', 'cancelled'].includes(o.status)).length,
          completedOrders: orders.filter(o => o.status === 'delivered').length
        });
      }
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchRecommendations = async () => {
    try {
      const response = await api.get('/products?sort=popular&limit=4');
      if (response.data.success) {
        setRecommended(response.data.data);
      }
    } catch (error) {
      console.error('Failed to fetch recommendations:', error);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: 'bg-amber-100 text-amber-800 border-amber-200',
      confirmed: 'bg-blue-100 text-blue-800 border-blue-200',
      processing: 'bg-violet-100 text-violet-800 border-violet-200',
      ready: 'bg-cyan-100 text-cyan-800 border-cyan-200',
      out_for_delivery: 'bg-orange-100 text-orange-800 border-orange-200',
      pickup_ready: 'bg-teal-100 text-teal-800 border-teal-200',
      delivered: 'bg-green-100 text-green-800 border-green-200',
      cancelled: 'bg-red-100 text-red-800 border-red-200'
    };
    return colors[status] || 'bg-sage text-forest border-sage';
  };

  const formatStatus = (status) => {
    return status.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  };

  return (
    <PageBackground page="CUSTOMER_DASHBOARD">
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
              <Sparkles className="w-4 h-4 text-forest" />
              <span className="text-sm font-semibold text-forest">Customer Dashboard</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-text-primary mb-2 font-display">
              Welcome back, {user?.name?.split(' ')[0]}
            </h1>
            <p className="text-lg text-text-secondary">Your fresh produce, straight from the farm</p>
          </div>
          <Link to="/marketplace" className="btn-primary inline-flex items-center gap-2 shrink-0">
            <ShoppingBag className="w-5 h-5" />
            <span>Browse Marketplace</span>
          </Link>
        </motion.div>

        {/* ============ STATS ============ */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          {[
            { icon: 'orders', variant: 'sage', value: stats.totalOrders, label: 'Total Orders', sub: 'All time purchases' },
            { icon: 'delivery', variant: 'forest', value: stats.activeOrders, label: 'Active Orders', sub: 'Currently in progress' },
            { icon: 'check', variant: 'sage', value: stats.completedOrders, label: 'Completed', sub: 'Successfully delivered' },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="stat-card-glass group"
            >
              <div className="flex items-center justify-between mb-4">
                <IconBox name={s.icon} variant={s.variant} size="lg" />
                <span className="text-4xl font-bold text-text-primary">{s.value}</span>
              </div>
              <h3 className="text-text-secondary font-semibold mb-0.5">{s.label}</h3>
              <p className="text-xs text-text-muted">{s.sub}</p>
            </motion.div>
          ))}
        </div>

        {/* ============ QUICK ACTIONS ============ */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { to: '/marketplace', icon: 'products', label: 'Browse Products' },
            { to: '/customer/cart', icon: 'cart', label: 'My Cart' },
            { to: '/customer/orders', icon: 'truck', label: 'Track Orders' },
            { to: '/marketplace', icon: 'reviews', label: 'Top Rated' },
          ].map((a, i) => (
            <motion.div key={a.label} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.06, duration: 0.4 }}>
              <Link to={a.to} className="glass-card !p-6 flex flex-col items-center gap-3 text-center group">
                <IconBox name={a.icon} variant="glass" size="md" />
                <p className="font-semibold text-text-primary">{a.label}</p>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-10">
          {/* ============ RECENT ORDERS ============ */}
          <div className="xl:col-span-2 glass-card p-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <IconBox name="clipboard" variant="sage" size="md" />
                <h2 className="text-xl font-bold text-text-primary font-display">Recent Orders</h2>
              </div>
              <Link
                to="/customer/orders"
                className="text-leaf hover:text-forest font-semibold flex items-center gap-1 transition-colors"
              >
                <span>View All</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {loading ? (
              <div className="space-y-3">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="h-24 bg-sage/40 rounded-2xl animate-pulse" />
                ))}
              </div>
            ) : recentOrders.length === 0 ? (
              <div className="text-center py-12">
                <IconBox name="products" variant="sage" size="xl" className="mx-auto mb-5" />
                <h3 className="text-xl font-semibold text-text-primary mb-2">No orders yet</h3>
                <p className="text-text-secondary mb-6">Start shopping to see your orders here</p>
                <Link to="/marketplace" className="btn-primary inline-flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5" />
                  <span>Start Shopping</span>
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {recentOrders.map((order) => (
                  <Link
                    key={order._id}
                    to={`/customer/orders/${order._id}`}
                    className="block p-5 bg-white/85 border border-sage/70 rounded-2xl hover:border-leaf hover:shadow-glass transition-all"
                  >
                    <div className="flex items-center justify-between mb-3 gap-4">
                      <div>
                        <p className="font-bold text-text-primary mb-0.5">Order {order.orderNumber}</p>
                        <p className="text-xs text-text-muted">
                          {new Date(order.createdAt).toLocaleDateString('en-IN', {
                            year: 'numeric', month: 'long', day: 'numeric'
                          })}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-forest">₹{order.totalPrice ?? order.totalAmount}</p>
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border mt-1 ${getStatusColor(order.status)}`}>
                          {formatStatus(order.status)}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center flex-wrap gap-x-4 gap-y-1 text-sm text-text-secondary">
                      <span className="flex items-center gap-1.5">
                        <Package className="w-4 h-4" />
                        <span>{order.items.length} items</span>
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Truck className="w-4 h-4" />
                        <span>{order.deliveryType === 'delivery' ? 'Home Delivery' : 'Farm Pickup'}</span>
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4" />
                        <span>{order.paymentMethod?.toUpperCase()}</span>
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* ============ SIDE PANELS ============ */}
          <div className="space-y-6">
            {/* Fresh picks */}
            <div className="glass-card p-7">
              <div className="flex items-center gap-3 mb-4">
                <IconBox name="leaf" variant="forest" size="md" />
                <div>
                  <h3 className="text-lg font-bold text-text-primary">Fresh Picks Today</h3>
                  <p className="text-xs text-text-secondary">Handpicked for you</p>
                </div>
              </div>
              <p className="text-text-secondary text-sm mb-5 leading-relaxed">
                Discover the freshest produce from local farmers in your area. Quality guaranteed!
              </p>
              <Link to="/marketplace" className="btn-primary w-full inline-flex items-center justify-center gap-2">
                <span>Explore Now</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Support */}
            <div className="glass-card p-7">
              <div className="flex items-center gap-3 mb-4">
                <IconBox name="community" variant="sage" size="md" />
                <div>
                  <h3 className="text-lg font-bold text-text-primary">Need Help?</h3>
                  <p className="text-xs text-text-secondary">We're here for you</p>
                </div>
              </div>
              <p className="text-text-secondary text-sm mb-5 leading-relaxed">
                Have questions? Our support team is ready to assist you with any inquiries.
              </p>
              <Link to="/contact" className="btn-secondary-glass w-full inline-flex items-center justify-center gap-2">
                <span>Contact Support</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* ============ RECOMMENDED PRODUCTS ============ */}
        {recommended.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <IconBox name="revenue" variant="sage" size="md" />
                <div>
                  <h2 className="text-2xl font-bold text-text-primary font-display">Recommended For You</h2>
                  <p className="text-sm text-text-secondary">Popular with customers like you</p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {recommended.map((product, index) => (
                <motion.div
                  key={product._id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                >
                  <ProductCard product={product} onAddToCart={() => {}} showAddToCart={false} />
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </PageBackground>
  );
};

export default CustomerDashboard;
