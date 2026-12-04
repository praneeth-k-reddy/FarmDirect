import { Link } from 'react-router-dom';
import { ShoppingCart, MapPin, Sprout, Star, Leaf, Boxes } from 'lucide-react';

const ProductCard = ({ product, onAddToCart, showAddToCart = true }) => {
  const fallbackImage = 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=600&q=80';
  const productImage =
    product.images && product.images.length > 0 ? product.images[0].url : fallbackImage;
  const inStock = product.stock > 0;
  const isLowStock = inStock && product.stock <= (product.minimumOrder || 1) * 3;

  return (
    <div className="glass-card group overflow-hidden !p-0 flex flex-col">
      {/* Product Image */}
      <Link to={`/products/${product._id}`} className="block relative overflow-hidden">
        <div className="relative h-52 bg-sage-light">
          <img
            src={productImage}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            onError={(e) => {
              e.target.src = fallbackImage;
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
        </div>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isOrganic && (
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-white/85 backdrop-blur-sm text-forest border border-white/60 shadow-glass-sm">
              <Leaf className="w-3 h-3" />
              Organic
            </span>
          )}
          {product.isSurplus && (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-amber-100/90 text-amber-800 border border-amber-200">
              Surplus
            </span>
          )}
          {!inStock && (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-red-100/90 text-red-700 border border-red-200">
              Out of Stock
            </span>
          )}
        </div>

        {/* Category Badge */}
        <div className="absolute top-3 right-3">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-forest/85 backdrop-blur-sm text-white shadow-glass-sm">
            {product.category?.name || 'Product'}
          </span>
        </div>
      </Link>

      {/* Product Details */}
      <div className="p-5 flex flex-col flex-grow">
        {/* Name + rating */}
        <div className="flex items-start justify-between gap-2 mb-1">
          <Link to={`/products/${product._id}`}>
            <h3 className="text-lg font-bold text-text-primary leading-snug hover:text-forest transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>
          {product.rating?.average > 0 && (
            <span className="inline-flex items-center gap-1 shrink-0 text-sm font-semibold text-text-primary bg-sage-soft px-2 py-0.5 rounded-full">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              {product.rating.average.toFixed(1)}
            </span>
          )}
        </div>

        {/* Farmer + location */}
        <div className="flex items-center gap-3 mb-4 pb-4 border-b border-sage/70">
          <div className="w-8 h-8 bg-sage rounded-full flex items-center justify-center shrink-0">
            <Sprout className="w-4 h-4 text-forest" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-text-primary truncate">
              {product.farmerProfile?.farmName || product.farmer?.name || 'Local Farmer'}
            </p>
            {product.farmerProfile?.farmAddress && (
              <div className="flex items-center text-xs text-text-muted">
                <MapPin className="w-3 h-3 mr-1 shrink-0" />
                <span className="truncate">
                  {product.farmerProfile.farmAddress.city}, {product.farmerProfile.farmAddress.state}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Price + stock */}
        <div className="flex items-end justify-between mb-4 mt-auto">
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-bold text-forest">₹{product.price}</span>
            <span className="text-sm text-text-secondary">/ {product.unit}</span>
          </div>
          <div className="flex items-center gap-1 text-xs font-semibold">
            <Boxes className="w-3.5 h-3.5 text-text-muted" />
            <span className={isLowStock ? 'text-amber-600' : inStock ? 'text-leaf' : 'text-red-600'}>
              {inStock ? `${product.stock} left` : 'None'}
            </span>
          </div>
        </div>

        {/* CTA */}
        {showAddToCart && inStock && (
          <button
            onClick={() => onAddToCart && onAddToCart(product)}
            className="w-full btn-primary flex items-center justify-center gap-2 group/btn"
          >
            <ShoppingCart className="w-4 h-4 transition-transform duration-300 group-hover/btn:-rotate-12" />
            <span>Add to Cart</span>
          </button>
        )}
        {showAddToCart && !inStock && (
          <button
            disabled
            className="w-full bg-gray-200/80 text-gray-500 px-6 py-3 rounded-xl font-medium cursor-not-allowed"
          >
            Out of Stock
          </button>
        )}
        {!showAddToCart && (
          <Link
            to={`/products/${product._id}`}
            className="w-full btn-secondary flex items-center justify-center gap-2"
          >
            <span>View Details</span>
          </Link>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
