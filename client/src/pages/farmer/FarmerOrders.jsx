import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Package, Eye, Loader } from 'lucide-react';
import api from '../../config/api';
import PageBackground from '../../components/PageBackground';

const FarmerOrders = () => {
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
      const response = await api.get(`/orders/farmer-orders${params}`);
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

  const handleUpdateStatus = async (orderId, newStatus) => {
    try {
      await api.put(`/orders/${orderId}/status`, {
        status: newStatus,
        note: `Status updated to ${formatStatus(newStatus)}`
      });
      fetchOrders();
      alert('Order status updated successfully');
    } catch (error) {
      alert('Failed to update order status');
    }
  };

  if (loading) {
    return (
      <PageBackground page="FARMER_ORDERS">
        <div className="natural-container py-16 flex items-center justify-center">
          <Loader className="w-12 h-12 text-forest animate-spin" />
        </div>
      </PageBackground>
    );
  }

  return (
    <PageBackground page="FARMER_ORDERS">
      <div className="natural-container py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-text-primary mb-4 font-display">Incoming Orders</h1>
          
          <div className="flex flex-wrap gap-2">
            {['all', 'pending', 'confirmed', 'processing', 'ready', 'delivered'].map((status) => (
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

        {orders.length === 0 ? (
          <div className="card p-12 text-center">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-2xl font-semibold text-text-primary mb-2">No Orders Found</h3>
            <p className="text-text-secondary">
              {filter === 'all'
                ? "You haven't received any orders yet"
                : `No ${formatStatus(filter).toLowerCase()} orders`}
            </p>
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
                      Customer: {order.customer?.name}
                    </p>
                    <p className="text-sm text-text-secondary">
                      Placed on {new Date(order.createdAt).toLocaleDateString('en-IN')}
                    </p>
                  </div>
                  <div className="flex items-center space-x-3 mt-4 md:mt-0">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                      {formatStatus(order.status)}
                    </span>
                    <Link
                      to={`/farmer/orders/${order._id}`}
                      className="btn-outline flex items-center space-x-2"
                    >
                      <Eye className="w-4 h-4" />
                      <span>View</span>
                    </Link>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-sm text-text-secondary mb-2">{order.items.length} items</p>
                      <p className="text-lg font-bold text-forest">₹{order.totalPrice.toFixed(2)}</p>
                    </div>
                    
                    {order.status === 'pending' && (
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleUpdateStatus(order._id, 'confirmed')}
                          className="btn-primary"
                        >
                          Accept Order
                        </button>
                      </div>
                    )}
                    
                    {order.status === 'confirmed' && (
                      <button
                        onClick={() => handleUpdateStatus(order._id, 'processing')}
                        className="btn-primary"
                      >
                        Start Processing
                      </button>
                    )}
                    
                    {order.status === 'processing' && (
                      <button
                        onClick={() => handleUpdateStatus(order._id, 'ready')}
                        className="btn-primary"
                      >
                        Mark as Ready
                      </button>
                    )}
                    
                    {order.status === 'ready' && order.deliveryType === 'delivery' && (
                      <button
                        onClick={() => handleUpdateStatus(order._id, 'out_for_delivery')}
                        className="btn-primary"
                      >
                        Out for Delivery
                      </button>
                    )}
                    
                    {(order.status === 'out_for_delivery' || (order.status === 'ready' && order.deliveryType === 'pickup')) && (
                      <button
                        onClick={() => handleUpdateStatus(order._id, 'delivered')}
                        className="btn-primary"
                      >
                        Mark as Delivered
                      </button>
                    )}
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

export default FarmerOrders;
