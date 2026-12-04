import { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { Package, MapPin, Truck, Wallet, Calendar, ArrowLeft, CheckCircle } from 'lucide-react';
import api from '../../config/api';
import PageBackground from '../../components/PageBackground';

const OrderDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const success = searchParams.get('success');

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const fetchOrder = async () => {
    try {
      const response = await api.get(`/orders/${id}`);
      if (response.data.success) {
        setOrder(response.data.data);
      }
    } catch (error) {
      console.error('Failed to fetch order:', error);
      navigate('/customer/orders');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      confirmed: 'bg-blue-100 text-blue-800 border-blue-200',
      processing: 'bg-purple-100 text-purple-800 border-purple-200',
      ready: 'bg-indigo-100 text-indigo-800 border-indigo-200',
      out_for_delivery: 'bg-orange-100 text-orange-800 border-orange-200',
      delivered: 'bg-green-100 text-green-800 border-green-200',
      cancelled: 'bg-red-100 text-red-800 border-red-200'
    };
    return colors[status] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const formatStatus = (status) => {
    return status.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  const handleCancelOrder = async () => {
    const reason = window.prompt('Please enter a reason for cancelling this order (optional):') || '';
    if (!window.confirm('Are you sure you want to cancel this order?')) return;

    try {
      const response = await api.put(`/orders/${order._id}/cancel`, { reason });
      if (response.data.success) {
        alert('Order cancelled successfully. Stock has been restored.');
        fetchOrder();
      }
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to cancel order');
    }
  };

  if (loading) {
    return (
      <PageBackground page="ORDERS">
        <div className="natural-container py-16 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-forest"></div>
        </div>
      </PageBackground>
    );
  }

  return (
    <PageBackground page="ORDERS">
      <div className="natural-container py-12">
        <button
          onClick={() => navigate('/customer/orders')}
          className="glass-light-strong inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-forest font-semibold mb-6 hover:scale-105 transition-all">
          <ArrowLeft className="w-4 h-4" />
          Back to Orders
        </button>

        {success && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-6 flex items-center space-x-4">
            <CheckCircle className="w-8 h-8 text-green-600 flex-shrink-0" />
            <div>
              <h3 className="text-lg font-semibold text-green-900">Order Placed Successfully!</h3>
              <p className="text-green-800">Your order has been received and is being processed.</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Order Info */}
            <div className="card p-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h1 className="text-2xl font-bold text-text-primary mb-2">
                    Order #{order.orderNumber}
                  </h1>
                  <p className="text-text-secondary">
                    Placed on {new Date(order.createdAt).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
                <span className={`px-4 py-2 rounded-full text-sm font-medium border-2 ${getStatusColor(order.status)}`}>
                  {formatStatus(order.status)}
                </span>
              </div>

              {/* Status Timeline */}
              <div className="border-t border-gray-200 pt-6">
                <h3 className="font-semibold text-text-primary mb-4">Order Status History</h3>
                <div className="space-y-3">
                  {order.statusHistory.map((history, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className={`w-3 h-3 rounded-full mt-1 ${
                        index === order.statusHistory.length - 1 ? 'bg-forest' : 'bg-gray-300'
                      }`}></div>
                      <div>
                        <p className="font-medium text-text-primary">{formatStatus(history.status)}</p>
                        <p className="text-sm text-text-secondary">
                          {new Date(history.updatedAt).toLocaleString('en-IN')}
                        </p>
                        {history.note && <p className="text-sm text-text-muted italic">{history.note}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Order Items */}
            <div className="card p-6">
              <h3 className="text-xl font-bold text-text-primary mb-4">Order Items</h3>
              <div className="space-y-4">
                {order.items.map((item, index) => (
                  <div key={index} className="flex items-center space-x-4 pb-4 border-b border-gray-200 last:border-0">
                    <img
                      src={item.image || 'https://via.placeholder.com/80'}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h4 className="font-semibold text-text-primary">{item.name}</h4>
                      <p className="text-sm text-text-secondary">Qty: {item.quantity} {item.unit}</p>
                      <p className="text-sm text-text-secondary">₹{item.price} per {item.unit}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-text-primary">₹{(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Delivery Address */}
            {order.deliveryType === 'delivery' && order.deliveryAddress && (
              <div className="card p-6">
                <div className="flex items-center space-x-2 mb-4">
                  <MapPin className="w-5 h-5 text-forest" />
                  <h3 className="text-xl font-bold text-text-primary">Delivery Address</h3>
                </div>
                <div className="bg-sage-light p-4 rounded-lg">
                  <p className="font-semibold text-text-primary">{order.deliveryAddress.name}</p>
                  <p className="text-text-secondary">{order.deliveryAddress.phone}</p>
                  <p className="text-text-secondary mt-2">
                    {order.deliveryAddress.street}, {order.deliveryAddress.city}
                  </p>
                  <p className="text-text-secondary">
                    {order.deliveryAddress.state} - {order.deliveryAddress.pincode}
                  </p>
                  {order.deliveryAddress.landmark && (
                    <p className="text-text-muted text-sm mt-1">
                      Landmark: {order.deliveryAddress.landmark}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="card p-6 sticky top-8">
              <h3 className="text-xl font-bold text-text-primary mb-4">Order Summary</h3>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-text-secondary">
                  <span>Items Total</span>
                  <span>₹{order.itemsPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-text-secondary">
                  <span>Delivery Charge</span>
                  <span>₹{order.deliveryCharge.toFixed(2)}</span>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4 mb-6">
                <div className="flex justify-between text-xl font-bold text-text-primary">
                  <span>Total</span>
                  <span>₹{order.totalPrice.toFixed(2)}</span>
                </div>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex items-center space-x-2 text-text-secondary">
                  <Wallet className="w-4 h-4" />
                  <span>Payment: {order.paymentMethod.toUpperCase()}</span>
                </div>
                <div className="flex items-center space-x-2 text-text-secondary">
                  <Package className="w-4 h-4" />
                  <span>Payment Status: {formatStatus(order.paymentStatus)}</span>
                </div>
                <div className="flex items-center space-x-2 text-text-secondary">
                  <Truck className="w-4 h-4" />
                  <span>Delivery: {formatStatus(order.deliveryType)}</span>
                </div>
              </div>

              {order.status === 'pending' && (
                <button
                  onClick={handleCancelOrder}
                  className="w-full btn-outline mt-6 hover:!border-red-500 hover:!text-red-600"
                >
                  Cancel Order
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </PageBackground>
  );
};

export default OrderDetail;
