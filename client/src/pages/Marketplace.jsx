import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { Search, SlidersHorizontal, X, Package, Store, Leaf } from 'lucide-react';
import { motion } from 'framer-motion';
import api from '../config/api';
import { useAuth } from '../context/AuthContext';
import ProductCard from '../components/ProductCard';
import PageBackground from '../components/PageBackground';

const Marketplace = () => {
  const { isCustomer, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [sortBy, setSortBy] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    fetchCategories();
    fetchProducts();
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [searchQuery, selectedCategory, sortBy]);

  const fetchCategories = async () => {
    try {
      const response = await api.get('/categories');
      if (response.data.success) {
        setCategories(response.data.data);
      }
    } catch (error) {
      console.error('Failed to fetch categories:', error);
    }
  };

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();

      if (searchQuery) params.append('search', searchQuery);
      if (selectedCategory) params.append('category', selectedCategory);
      if (sortBy) params.append('sort', sortBy);
      if (priceRange.min) params.append('minPrice', priceRange.min);
      if (priceRange.max) params.append('maxPrice', priceRange.max);

      const response = await api.get(`/products?${params.toString()}`);
      if (response.data.success) {
        setProducts(response.data.data);
      }
    } catch (error) {
      console.error('Failed to fetch products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async (product) => {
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
        quantity: product.minimumOrder || 1
      });
      alert('Added to cart successfully!');
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to add to cart');
    }
  };

  const applyFilters = () => {
    fetchProducts();
    setShowFilters(false);
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('');
    setPriceRange({ min: '', max: '' });
    setSortBy('');
    fetchProducts();
  };

  const activeCategory = categories.find(c => c._id === selectedCategory);

  return (
    <PageBackground page="MARKETPLACE">
      <div className="natural-container py-10">
        {/* ============ HEADER ============ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass-light-strong p-8 mb-8"
        >
          <div className="inline-flex items-center gap-2 bg-sage-soft px-4 py-2 rounded-full mb-4">
            <Store className="w-4 h-4 text-forest" />
            <span className="text-sm font-semibold text-forest">
              {products.length} fresh products available
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-3 font-display">
            {activeCategory ? `${activeCategory.name} ` : ''}Marketplace
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl">
            Farm-fresh produce from verified local farmers. Transparent prices, guaranteed quality.
          </p>
        </motion.div>

        {/* ============ SEARCH & FILTER BAR ============ */}
        <div className="glass-form p-5 mb-8">
          <div className="flex flex-col lg:flex-row gap-3">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="w-5 h-5 text-text-muted absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search for tomatoes, rice, mangoes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-field-glass pl-12"
              />
            </div>

            {/* Category Filter */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="input-field-glass lg:w-52"
            >
              <option value="">All Categories</option>
              {categories.map(cat => (
                <option key={cat._id} value={cat._id}>
                  {cat.name}
                </option>
              ))}
            </select>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="input-field-glass lg:w-48"
            >
              <option value="">Sort By</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
              <option value="popular">Most Popular</option>
            </select>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="btn-secondary-glass flex items-center justify-center gap-2"
            >
              <SlidersHorizontal className="w-5 h-5" />
              <span>Filters</span>
            </button>
          </div>

          {/* Advanced Filter Panel */}
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-5 pt-5 border-t border-sage/70 overflow-hidden"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                <div>
                  <label className="block text-sm font-semibold text-text-primary mb-2">
                    Price Range (₹)
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      type="number"
                      placeholder="Min"
                      value={priceRange.min}
                      onChange={(e) => setPriceRange({ ...priceRange, min: e.target.value })}
                      className="input-field-glass"
                    />
                    <span className="text-text-secondary font-medium">to</span>
                    <input
                      type="number"
                      placeholder="Max"
                      value={priceRange.max}
                      onChange={(e) => setPriceRange({ ...priceRange, max: e.target.value })}
                      className="input-field-glass"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <button
                  onClick={clearFilters}
                  className="text-text-muted hover:text-forest font-semibold flex items-center gap-2 transition-colors"
                >
                  <X className="w-4 h-4" />
                  <span>Clear All</span>
                </button>
                <button onClick={applyFilters} className="btn-primary">
                  Apply Filters
                </button>
              </div>
            </motion.div>
          )}
        </div>

        {/* ============ CATEGORY PILLS ============ */}
        <div className="flex flex-wrap gap-2.5 mb-8">
          <button
            onClick={() => setSelectedCategory('')}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
              !selectedCategory
                ? 'bg-forest text-white shadow-glass'
                : 'bg-white/85 backdrop-blur-sm text-forest border border-sage hover:bg-sage-soft'
            }`}
          >
            All Products
          </button>
          {categories.map(cat => (
            <button
              key={cat._id}
              onClick={() => setSelectedCategory(cat._id)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                selectedCategory === cat._id
                  ? 'bg-forest text-white shadow-glass'
                  : 'bg-white/85 backdrop-blur-sm text-forest border border-sage hover:bg-sage-soft'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* ============ RESULTS ============ */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-text-secondary font-medium">
            {loading ? 'Loading...' : `Showing ${products.length} products`}
          </p>
          {(searchQuery || selectedCategory || sortBy || priceRange.min || priceRange.max) && (
            <button
              onClick={clearFilters}
              className="text-sm text-leaf hover:text-forest font-semibold transition-colors"
            >
              Clear all filters
            </button>
          )}
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="glass-card !p-0 overflow-hidden animate-pulse">
                <div className="h-52 bg-sage/60" />
                <div className="p-5 space-y-3">
                  <div className="h-5 bg-sage/60 rounded w-3/4" />
                  <div className="h-4 bg-sage/50 rounded w-1/2" />
                  <div className="h-3 bg-sage/40 rounded w-2/3" />
                  <div className="h-10 bg-sage/50 rounded-xl w-full" />
                </div>
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="glass-card p-16 text-center">
            <div className="w-20 h-20 mx-auto mb-6 rounded-3xl bg-sage flex items-center justify-center">
              <Package className="w-10 h-10 text-forest" strokeWidth={1.5} />
            </div>
            <h3 className="text-2xl font-bold text-text-primary mb-3">No products found</h3>
            <p className="text-text-secondary mb-8 max-w-md mx-auto">
              We couldn't find any products matching your search. Try adjusting your filters or search terms.
            </p>
            <button onClick={clearFilters} className="btn-primary">
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product, index) => (
              <motion.div
                key={product._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.4) }}
              >
                <ProductCard
                  product={product}
                  onAddToCart={handleAddToCart}
                  showAddToCart={isCustomer}
                />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </PageBackground>
  );
};

export default Marketplace;
