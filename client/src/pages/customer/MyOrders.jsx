import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Package, Eye, Loader } from 'lucide-react';
import api from '../../config/api';
import PageBackground from '../../components/PageBackground';

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchOrders();
  }, [filter]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const params = filter !== 'all' ? `?status=${filter}` : '';
      const response = await api.get(`/orders/my-orders${params}`);
      if (response.data.success) {
        setOrders(response.data.data);
      }
    } catch (error) {
      console.error('Failed to fetch orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800',
      confirmed: 'bg-blue-100 text-blue-800',
      processing: 'bg-purple-100 text-purple-800',
      ready: 'bg-indigo-100 text-indigo-800',
      out_for_delivery: 'bg-orange-100 text-orange-800',
      delivered: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const formatStatus = (status) => {
    return status.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  if (loading) {
    return (
      <PageBackground page="ORDERS">
        <div className="natural-container py-16 flex items-center justify-center">
          <Loader className="w-12 h-12 text-forest animate-spin" />
        </div>
      </PageBackground>
    );
  }

  return (
    <PageBackground page="ORDERS">
      <div className="natural-container py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-text-primary mb-4 font-display">My Orders</h1>
          
          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {['all', 'pending', 'confirmed', 'processing', 'delivered', 'cancelled'].map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filter === status
                    ? 'bg-forest text-white'
                    : 'bg-white text-text-secondary hover:bg-sage-light'
                }`}
              >
                {status === 'all' ? 'All Orders' : formatStatus(status)}
              </button>
            ))}
          </div>
        </div>

        {/* Orders List */}
        {orders.length === 0 ? (
          <div className="card p-12 text-center">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-2xl font-semibold text-text-primary mb-2">No Orders Found</h3>
            <p className="text-text-secondary mb-6">
              {filter === 'all' 
                ? "You haven't placed any orders yet"
                : `No ${formatStatus(filter).toLowerCase()} orders`}
            </p>
            <Link to="/marketplace" className="btn-primary inline-block">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order._id} className="card p-6">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-text-primary mb-1">
                      Order #{order.orderNumber}
                    </h3>
                    <p className="text-sm text-text-secondary">
                      Placed on {new Date(order.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric'
                      })}
                    </p>
                  </div>
                  <div className="flex items-center space-x-3 mt-4 md:mt-0">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                      {formatStatus(order.status)}
                    </span>
                    <Link
                      to={`/customer/orders/${order._id}`}
                      className="btn-outline flex items-center space-x-2"
                    >
                      <Eye className="w-4 h-4" />
                      <span>View Details</span>
                    </Link>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-text-secondary mb-2">Items</p>
                      <div className="space-y-2">
                        {order.items.slice(0, 2).map((item, index) => (
                          <div key={index} className="flex items-center space-x-3">
                            <img
                              src={item.image || 'https://via.placeholder.com/50'}
                              alt={item.name}
                              className="w-12 h-12 object-cover rounded"
                            />
                            <div>
                              <p className="font-medium text-text-primary">{item.name}</p>
                              <p className="text-sm text-text-secondary">
                                Qty: {item.quantity} {item.unit}
                              </p>
                            </div>
                          </div>
                        ))}
                        {order.items.length > 2 && (
                          <p className="text-sm text-text-secondary">
                            +{order.items.length - 2} more items
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-text-secondary">Items Total:</span>
                        <span className="font-medium">₹{order.itemsPrice.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-secondary">Delivery:</span>
                        <span className="font-medium">₹{order.deliveryCharge.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-lg font-bold">
                        <span>Total:</span>
                        <span className="text-forest">₹{order.totalPrice.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-text-secondary">Payment:</span>
                        <span className={`font-medium ${
                          order.paymentStatus === 'completed' ? 'text-green-600' : 'text-yellow-600'
                        }`}>
                          {order.paymentMethod.toUpperCase()} - {formatStatus(order.paymentStatus)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </PageBackground>
  );
};

export default MyOrders;
