import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ShoppingCart, Minus, Plus, MapPin, Sprout, Calendar, Package, ArrowLeft, Boxes, Leaf, Award, Truck } from 'lucide-react';
import { motion } from 'framer-motion';
import api from '../config/api';
import { useAuth } from '../context/AuthContext';
import ReviewSection from '../components/ReviewSection';
import PageBackground from '../components/PageBackground';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isCustomer, isAuthenticated } = useAuth();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  const FALLBACK = 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1000&q=85';

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/products/${id}`);
      if (response.data.success) {
        setProduct(response.data.data);
        setQuantity(response.data.data.minimumOrder || 1);
      }
    } catch (error) {
      console.error('Failed to fetch product:', error);
      alert('Product not found');
      navigate('/marketplace');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      alert('Please login to add items to cart');
      navigate('/login');
      return;
    }

    if (!isCustomer) {
      alert('Only customers can add items to cart');
      return;
    }

    try {
      await api.post('/cart', {
        productId: product._id,
        quantity
      });
      alert('Added to cart successfully!');
      navigate('/customer/cart');
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to add to cart');
    }
  };

  const incrementQuantity = () => {
    if (quantity < product.stock) setQuantity(quantity + 1);
  };

  const decrementQuantity = () => {
    if (quantity > product.minimumOrder) setQuantity(quantity - 1);
  };

  if (loading) {
    return (
      <PageBackground page="PRODUCT_DETAIL">
        <div className="natural-container py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="glass-card h-[480px] animate-pulse" />
            <div className="space-y-4">
              <div className="glass-card h-12 w-3/4 animate-pulse" />
              <div className="glass-card h-8 w-1/3 animate-pulse" />
              <div className="glass-card h-64 animate-pulse" />
              <div className="glass-card h-40 animate-pulse" />
            </div>
          </div>
        </div>
      </PageBackground>
    );
  }

  if (!product) {
    return (
      <PageBackground page="PRODUCT_DETAIL">
        <div className="natural-container py-24 flex items-center justify-center">
          <div className="glass-card p-12 text-center max-w-md">
            <div className="w-20 h-20 mx-auto mb-6 rounded-3xl bg-sage flex items-center justify-center">
              <Package className="w-10 h-10 text-forest" strokeWidth={1.5} />
            </div>
            <h2 className="text-2xl font-bold text-text-primary mb-6">Product Not Found</h2>
            <Link to="/marketplace" className="btn-primary inline-flex items-center gap-2">
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Marketplace</span>
            </Link>
          </div>
        </div>
      </PageBackground>
    );
  }

  return (
    <PageBackground page="PRODUCT_DETAIL">
      <div className="natural-container py-10">
        {/* Back */}
        <button
          onClick={() => navigate('/marketplace')}
          className="glass-light-strong inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-forest font-semibold mb-8 hover:scale-105 transition-all duration-300"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Marketplace
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* ============ IMAGE GALLERY ============ */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="glass-card !p-3 overflow-hidden mb-4">
              <img
                src={product.images[selectedImage]?.url || FALLBACK}
                alt={product.name}
                className="w-full h-[420px] lg:h-[520px] object-cover rounded-2xl"
                onError={(e) => { e.target.src = FALLBACK; }}
              />
            </div>

            {product.images.length > 1 && (
              <div className="grid grid-cols-5 gap-3">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                      selectedImage === index
                        ? 'border-leaf ring-2 ring-leaf/30 scale-105'
                        : 'border-white/60 hover:border-sage opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img src={image.url} alt={`${product.name} ${index + 1}`} className="w-full h-20 object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3 mt-4">
              <div className="glass-card !p-4 flex flex-col items-center gap-2 text-center group">
                <div className="w-10 h-10 rounded-xl bg-sage flex items-center justify-center transition-transform group-hover:scale-110">
                  <Truck className="w-5 h-5 text-forest" />
                </div>
                <span className="text-xs font-semibold text-text-primary">Fast Delivery</span>
              </div>
              <div className="glass-card !p-4 flex flex-col items-center gap-2 text-center group">
                <div className="w-10 h-10 rounded-xl bg-sage flex items-center justify-center transition-transform group-hover:scale-110">
                  <Award className="w-5 h-5 text-forest" />
                </div>
                <span className="text-xs font-semibold text-text-primary">Quality Checked</span>
              </div>
              <div className="glass-card !p-4 flex flex-col items-center gap-2 text-center group">
                <div className="w-10 h-10 rounded-xl bg-sage flex items-center justify-center transition-transform group-hover:scale-110">
                  <Leaf className="w-5 h-5 text-forest" />
                </div>
                <span className="text-xs font-semibold text-text-primary">Farm Fresh</span>
              </div>
            </div>
          </motion.div>

          {/* ============ DETAILS ============ */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-5"
          >
            <div className="glass-card p-8">
              {/* Badges */}
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="badge-green">{product.category?.name}</span>
                {product.isOrganic && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-sage-soft text-forest border border-sage">
                    <Leaf className="w-3 h-3" /> Organic
                  </span>
                )}
                {product.isSurplus && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-amber-100/90 text-amber-800 border border-amber-200">
                    Surplus Stock
                  </span>
                )}
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-text-primary mb-4 font-display">
                {product.name}
              </h1>

              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-5xl font-bold text-forest">₹{product.price}</span>
                <span className="text-lg text-text-secondary font-medium">per {product.unit}</span>
              </div>

              {/* Stats grid */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="flex items-center gap-3 p-3.5 bg-sage-soft/80 rounded-xl">
                  <div className="w-10 h-10 bg-leaf/15 rounded-xl flex items-center justify-center shrink-0">
                    <Boxes className="w-5 h-5 text-forest" />
                  </div>
                  <div>
                    <p className="text-xs text-text-secondary font-medium">Available Stock</p>
                    <p className="text-lg font-bold text-text-primary">{product.stock} {product.unit}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3.5 bg-sage-soft/80 rounded-xl">
                  <div className="w-10 h-10 bg-forest/10 rounded-xl flex items-center justify-center shrink-0">
                    <Package className="w-5 h-5 text-forest" />
                  </div>
                  <div>
                    <p className="text-xs text-text-secondary font-medium">Min. Order</p>
                    <p className="text-lg font-bold text-text-primary">{product.minimumOrder} {product.unit}</p>
                  </div>
                </div>
                {product.harvestDate && (
                  <div className="flex items-center gap-3 p-3.5 bg-sage-soft/80 rounded-xl col-span-2">
                    <div className="w-10 h-10 bg-leaf/15 rounded-xl flex items-center justify-center shrink-0">
                      <Calendar className="w-5 h-5 text-forest" />
                    </div>
                    <div>
                      <p className="text-xs text-text-secondary font-medium">Harvest Date</p>
                      <p className="text-base font-bold text-text-primary">
                        {new Date(product.harvestDate).toLocaleDateString('en-IN', {
                          year: 'numeric', month: 'long', day: 'numeric'
                        })}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Description */}
              <div className="border-t border-sage/70 pt-5 mb-6">
                <h3 className="text-base font-bold text-text-primary mb-2">About this product</h3>
                <p className="text-text-secondary leading-relaxed">{product.description}</p>
              </div>

              {/* Quantity + CTA */}
              {product.stock > 0 ? (
                <>
                  <div className="mb-5 p-5 bg-sage-soft/80 rounded-2xl border border-sage/60">
                    <label className="block text-sm font-semibold text-text-primary mb-3">
                      Select Quantity ({product.unit})
                    </label>
                    <div className="flex items-center gap-4">
                      <button
                        onClick={decrementQuantity}
                        className="w-12 h-12 rounded-xl bg-white border-2 border-sage flex items-center justify-center text-forest hover:border-forest hover:scale-105 transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-glass-sm"
                        disabled={quantity <= product.minimumOrder}
                      >
                        <Minus className="w-5 h-5" />
                      </button>
                      <span className="text-3xl font-bold text-text-primary min-w-[80px] text-center">
                        {quantity}
                      </span>
                      <button
                        onClick={incrementQuantity}
                        className="w-12 h-12 rounded-xl bg-white border-2 border-sage flex items-center justify-center text-forest hover:border-forest hover:scale-105 transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-glass-sm"
                        disabled={quantity >= product.stock}
                      >
                        <Plus className="w-5 h-5" />
                      </button>
                    </div>
                    <p className="text-lg font-bold text-forest mt-4">
                      Total: ₹{(product.price * quantity).toFixed(2)}
                    </p>
                  </div>

                  {isCustomer ? (
                    <button
                      onClick={handleAddToCart}
                      className="w-full btn-primary py-4 text-lg flex items-center justify-center gap-3 group"
                    >
                      <ShoppingCart className="w-6 h-6 transition-transform duration-300 group-hover:-rotate-12" />
                      <span>Add to Cart</span>
                    </button>
                  ) : (
                    <div className="text-center p-5 bg-amber-50/90 rounded-2xl border border-amber-200">
                      <p className="text-amber-800 font-semibold mb-3">
                        {!isAuthenticated ? 'Login as a customer to purchase' : 'Only customers can purchase'}
                      </p>
                      {!isAuthenticated && (
                        <Link to="/login" className="btn-primary inline-block">Login Now</Link>
                      )}
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center p-6 bg-red-50/90 rounded-2xl border border-red-200">
                  <p className="text-red-800 font-bold text-lg">Out of Stock</p>
                  <p className="text-red-600 text-sm mt-1">This product is currently unavailable</p>
                </div>
              )}
            </div>

            {/* ============ FARMER CARD ============ */}
            {product.farmerProfile && (
              <div className="glass-card p-7">
                <h3 className="text-lg font-bold text-text-primary mb-5 flex items-center gap-2">
                  <Sprout className="w-5 h-5 text-leaf" />
                  Grown By
                </h3>
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-forest to-leaf rounded-2xl flex items-center justify-center shrink-0 shadow-glass">
                    <Sprout className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-bold text-text-primary">
                      {product.farmerProfile.farmName}
                    </h4>
                    <p className="text-text-secondary text-sm mb-2">{product.farmer?.name}</p>
                    <div className="flex items-center text-text-secondary text-sm mb-3">
                      <MapPin className="w-4 h-4 mr-1.5 text-leaf" />
                      <span>
                        {product.farmerProfile.farmAddress.city}, {product.farmerProfile.farmAddress.state}
                      </span>
                    </div>
                    {product.farmerProfile.description && (
                      <p className="text-sm text-text-secondary leading-relaxed">
                        {product.farmerProfile.description}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {/* Reviews */}
        <div className="mt-10">
          <ReviewSection productId={product._id} />
        </div>
      </div>
    </PageBackground>
  );
};

export default ProductDetail;
