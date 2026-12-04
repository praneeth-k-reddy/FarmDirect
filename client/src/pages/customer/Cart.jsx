import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import api from '../../config/api';
import PageBackground from '../../components/PageBackground';

const Cart = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const response = await api.get('/cart');
      if (response.data.success) {
        setCart(response.data.data);
      }
    } catch (error) {
      console.error('Failed to fetch cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (itemId, newQuantity) => {
    try {
      setUpdating(true);
      const response = await api.put(`/cart/${itemId}`, { quantity: newQuantity });
      if (response.data.success) {
        setCart(response.data.data);
      }
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to update quantity');
    } finally {
      setUpdating(false);
    }
  };

  const removeItem = async (itemId) => {
    if (!confirm('Remove this item from cart?')) return;

    try {
      setUpdating(true);
      const response = await api.delete(`/cart/${itemId}`);
      if (response.data.success) {
        setCart(response.data.data);
      }
    } catch (error) {
      alert('Failed to remove item');
    } finally {
      setUpdating(false);
    }
  };

  const clearCart = async () => {
    if (!confirm('Clear all items from cart?')) return;

    try {
      setUpdating(true);
      const response = await api.delete('/cart');
      if (response.data.success) {
        setCart(response.data.data);
      }
    } catch (error) {
      alert('Failed to clear cart');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <PageBackground page="CART">
        <div className="natural-container py-16 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-forest"></div>
        </div>
      </PageBackground>
    );
  }

  if (!cart || cart.items.length === 0) {
    return (
      <PageBackground page="CART">
        <div className="natural-container py-12">
          <h1 className="text-4xl font-bold text-text-primary mb-8 font-display">Shopping Cart</h1>
          <div className="glass-card p-12 text-center">
            <div className="w-20 h-20 mx-auto mb-6 rounded-3xl bg-sage flex items-center justify-center">
              <ShoppingBag className="w-10 h-10 text-forest" strokeWidth={1.5} />
            </div>
            <h3 className="text-2xl font-semibold text-text-primary mb-2">Your cart is empty</h3>
            <p className="text-text-secondary mb-8">Add some farm-fresh products to get started</p>
            <Link to="/marketplace" className="btn-primary inline-flex items-center gap-2">
              <span>Browse Products</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </PageBackground>
    );
  }

  return (
    <PageBackground page="CART">
      <div className="natural-container py-12">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-text-primary font-display">Shopping Cart</h1>
          <button
            onClick={clearCart}
            disabled={updating}
            className="glass-light-strong px-4 py-2 rounded-xl text-red-600 font-semibold hover:scale-105 transition-all"
          >
            Clear Cart
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.items.map((item) => (
              <div key={item._id} className="card p-6">
                <div className="flex flex-col md:flex-row gap-6">
                  {/* Product Image */}
                  <Link to={`/products/${item.product._id}`} className="flex-shrink-0">
                    <img
                      src={item.product.images[0]?.url || 'https://via.placeholder.com/150'}
                      alt={item.product.name}
                      className="w-full md:w-32 h-32 object-cover rounded-lg"
                    />
                  </Link>

                  {/* Product Details */}
                  <div className="flex-1">
                    <Link to={`/products/${item.product._id}`}>
                      <h3 className="text-xl font-semibold text-text-primary mb-2 hover:text-forest">
                        {item.product.name}
                      </h3>
                    </Link>

                    <p className="text-text-secondary text-sm mb-3">
                      {item.product.farmerProfile?.farmName}
                    </p>

                    <div className="flex items-center space-x-4 mb-4">
                      <span className="text-2xl font-bold text-forest">
                        ₹{item.price}
                      </span>
                      <span className="text-text-secondary">per {item.unit}</span>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => updateQuantity(item._id, item.quantity - 1)}
                          disabled={updating || item.quantity <= (item.product.minimumOrder || 1)}
                          className="btn-outline w-8 h-8 flex items-center justify-center p-0"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="text-lg font-semibold text-text-primary min-w-[40px] text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item._id, item.quantity + 1)}
                          disabled={updating || item.quantity >= item.product.stock}
                          className="btn-outline w-8 h-8 flex items-center justify-center p-0"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeItem(item._id)}
                        disabled={updating}
                        className="text-red-600 hover:text-red-700 flex items-center space-x-1"
                      >
                        <Trash2 className="w-4 h-4" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>

                  {/* Item Total */}
                  <div className="text-right">
                    <p className="text-sm text-text-secondary mb-1">Subtotal</p>
                    <p className="text-2xl font-bold text-text-primary">
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="card p-6 sticky top-8">
              <h2 className="text-2xl font-bold text-text-primary mb-6">Order Summary</h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-text-secondary">
                  <span>Items ({cart.totalItems})</span>
                  <span>₹{cart.totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-text-secondary">
                  <span>Delivery</span>
                  <span>Calculated at checkout</span>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4 mb-6">
                <div className="flex justify-between text-xl font-bold text-text-primary">
                  <span>Total</span>
                  <span>₹{cart.totalPrice.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={() => navigate('/customer/checkout')}
                disabled={updating}
                className="w-full btn-primary py-4 text-lg flex items-center justify-center space-x-2"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <Link
                to="/marketplace"
                className="block text-center text-forest hover:text-leaf font-semibold mt-4"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </PageBackground>
  );
};

export default Cart;
