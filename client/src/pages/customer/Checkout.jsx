import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Truck, Wallet, AlertCircle, Loader } from 'lucide-react';
import api from '../../config/api';
import { useAuth } from '../../context/AuthContext';
import PageBackground from '../../components/PageBackground';

const Checkout = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [deliveryType, setDeliveryType] = useState('delivery');
  const [paymentMethod, setPaymentMethod] = useState('cod');

  const [deliveryAddress, setDeliveryAddress] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    street: user?.address?.street || '',
    city: user?.address?.city || '',
    state: user?.address?.state || '',
    pincode: user?.address?.pincode || '',
    landmark: ''
  });

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const response = await api.get('/cart');
      if (response.data.success) {
        if (response.data.data.items.length === 0) {
          navigate('/customer/cart');
          return;
        }
        setCart(response.data.data);
      }
    } catch (error) {
      console.error('Failed to fetch cart:', error);
      navigate('/customer/cart');
    } finally {
      setLoading(false);
    }
  };

  const handleAddressChange = (e) => {
    setDeliveryAddress({
      ...deliveryAddress,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handlePlaceOrder = async () => {
    setError('');

    // Validate delivery address
    if (deliveryType === 'delivery') {
      if (!deliveryAddress.name || !deliveryAddress.phone || !deliveryAddress.street ||
          !deliveryAddress.city || !deliveryAddress.state || !deliveryAddress.pincode) {
        setError('Please fill in all required address fields');
        return;
      }

      if (deliveryAddress.phone.length !== 10) {
        setError('Please enter a valid 10-digit phone number');
        return;
      }
    }

    setSubmitting(true);

    try {
      const orderData = {
        deliveryType,
        paymentMethod,
        deliveryAddress: deliveryType === 'delivery' ? deliveryAddress : null
      };

      const response = await api.post('/orders', orderData);

      if (response.data.success) {
        const order = response.data.data;

        // Handle payment based on method
        if (paymentMethod === 'cod') {
          // Confirm COD order
          await api.post('/payments/confirm-cod', { orderId: order._id });
          navigate(`/customer/orders/${order._id}?success=true`);
        } else {
          // For online payment, create Razorpay order
          handleOnlinePayment(order);
        }
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order');
      setSubmitting(false);
    }
  };

  const handleOnlinePayment = async (order) => {
    try {
      // Create Razorpay order
      const response = await api.post('/payments/create-order', { orderId: order._id });

      if (!response.data.success) {
        throw new Error('Failed to initialize payment');
      }

      const { orderId, amount, currency, keyId } = response.data.data;

      // Check if Razorpay is loaded
      if (typeof window.Razorpay === 'undefined') {
        setError('Payment gateway not loaded. Please refresh and try again.');
        setSubmitting(false);
        return;
      }

      const options = {
        key: keyId,
        amount: amount,
        currency: currency,
        name: 'FarmDirect',
        description: `Order #${order.orderNumber}`,
        order_id: orderId,
        handler: async function (response) {
          try {
            // Verify payment
            await api.post('/payments/verify', {
              orderId: order._id,
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature
            });

            navigate(`/customer/orders/${order._id}?success=true`);
          } catch (error) {
            setError('Payment verification failed');
            setSubmitting(false);
          }
        },
        prefill: {
          name: user.name,
          email: user.email,
          contact: deliveryAddress.phone
        },
        theme: {
          color: '#16a34a'
        },
        modal: {
          ondismiss: function() {
            setSubmitting(false);
            api.post('/payments/failure', {
              orderId: order._id,
              error: 'Payment cancelled by user'
            });
          }
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      setError('Failed to initialize payment');
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <PageBackground page="CHECKOUT">
        <div className="natural-container py-16 flex items-center justify-center">
          <Loader className="w-12 h-12 text-forest animate-spin" />
        </div>
      </PageBackground>
    );
  }

  const deliveryCharge = deliveryType === 'delivery' ? 50 : 0;
  const totalAmount = (cart?.totalPrice || 0) + deliveryCharge;

  return (
    <PageBackground page="CHECKOUT">
      <div className="natural-container py-12">
        <h1 className="text-4xl font-bold text-text-primary mb-8 font-display">Checkout</h1>

        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 flex items-start space-x-3">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-red-800">{error}</p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Delivery Type */}
            <div className="card p-6">
              <div className="flex items-center space-x-2 mb-6">
                <Truck className="w-6 h-6 text-forest" />
                <h2 className="text-2xl font-bold text-text-primary">Delivery Method</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  deliveryType === 'delivery' ? 'border-forest bg-sage-light' : 'border-gray-300'
                }`}>
                  <input
                    type="radio"
                    name="deliveryType"
                    value="delivery"
                    checked={deliveryType === 'delivery'}
                    onChange={(e) => setDeliveryType(e.target.value)}
                    className="mr-3"
                  />
                  <div>
                    <div className="font-semibold">Home Delivery</div>
                    <div className="text-sm text-text-secondary">Get it delivered to your address</div>
                    <div className="text-sm text-forest font-medium mt-1">₹50 delivery charge</div>
                  </div>
                </label>

                <label className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  deliveryType === 'pickup' ? 'border-forest bg-sage-light' : 'border-gray-300'
                }`}>
                  <input
                    type="radio"
                    name="deliveryType"
                    value="pickup"
                    checked={deliveryType === 'pickup'}
                    onChange={(e) => setDeliveryType(e.target.value)}
                    className="mr-3"
                  />
                  <div>
                    <div className="font-semibold">Farm Pickup</div>
                    <div className="text-sm text-text-secondary">Collect from farmer's location</div>
                    <div className="text-sm text-green-600 font-medium mt-1">Free</div>
                  </div>
                </label>
              </div>
            </div>

            {/* Delivery Address */}
            {deliveryType === 'delivery' && (
              <div className="card p-6">
                <div className="flex items-center space-x-2 mb-6">
                  <MapPin className="w-6 h-6 text-forest" />
                  <h2 className="text-2xl font-bold text-text-primary">Delivery Address</h2>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-text-secondary mb-2">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={deliveryAddress.name}
                        onChange={handleAddressChange}
                        className="input-field"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={deliveryAddress.phone}
                        onChange={handleAddressChange}
                        className="input-field"
                        maxLength="10"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Street Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="street"
                      value={deliveryAddress.street}
                      onChange={handleAddressChange}
                      className="input-field"
                      placeholder="House no., Building name, Street"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        City <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="city"
                        value={deliveryAddress.city}
                        onChange={handleAddressChange}
                        className="input-field"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        State <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="state"
                        value={deliveryAddress.state}
                        onChange={handleAddressChange}
                        className="input-field"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Pincode <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="pincode"
                        value={deliveryAddress.pincode}
                        onChange={handleAddressChange}
                        className="input-field"
                        maxLength="6"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Landmark (Optional)
                    </label>
                    <input
                      type="text"
                      name="landmark"
                      value={deliveryAddress.landmark}
                      onChange={handleAddressChange}
                      className="input-field"
                      placeholder="Nearby landmark"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Payment Method */}
            <div className="card p-6">
              <div className="flex items-center space-x-2 mb-6">
                <Wallet className="w-6 h-6 text-forest" />
                <h2 className="text-2xl font-bold text-text-primary">Payment Method</h2>
              </div>

              <div className="space-y-4">
                <label className={`flex items-start p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  paymentMethod === 'cod' ? 'border-forest bg-sage-light' : 'border-gray-300'
                }`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={paymentMethod === 'cod'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="mr-3 mt-1"
                  />
                  <div>
                    <div className="font-semibold">Cash on Delivery</div>
                    <div className="text-sm text-text-secondary">Pay when you receive the product</div>
                  </div>
                </label>

                <label className={`flex items-start p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  paymentMethod === 'online' ? 'border-forest bg-sage-light' : 'border-gray-300'
                }`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="online"
                    checked={paymentMethod === 'online'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="mr-3 mt-1"
                  />
                  <div>
                    <div className="font-semibold">Online Payment</div>
                    <div className="text-sm text-text-secondary">Pay securely via Razorpay (Cards, UPI, Netbanking)</div>
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="card p-6 sticky top-8">
              <h2 className="text-2xl font-bold text-text-primary mb-6">Order Summary</h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-text-secondary">
                  <span>Items ({cart?.totalItems})</span>
                  <span>₹{cart?.totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-text-secondary">
                  <span>Delivery Charge</span>
                  <span>₹{deliveryCharge.toFixed(2)}</span>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4 mb-6">
                <div className="flex justify-between text-xl font-bold text-text-primary">
                  <span>Total Amount</span>
                  <span>₹{totalAmount.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={handlePlaceOrder}
                disabled={submitting}
                className="w-full btn-primary py-4 text-lg"
              >
                {submitting ? 'Processing...' : 'Place Order'}
              </button>

              <p className="text-xs text-text-muted text-center mt-4">
                By placing this order, you agree to our Terms & Conditions
              </p>
            </div>
          </div>
        </div>
      </div>
    </PageBackground>
  );
};

export default Checkout;
