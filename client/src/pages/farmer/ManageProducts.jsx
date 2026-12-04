import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit, Trash2, Eye, Package, AlertCircle } from 'lucide-react';
import api from '../../config/api';
import PageBackground from '../../components/PageBackground';

const ManageProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteModal, setDeleteModal] = useState({ show: false, productId: null });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await api.get('/products/farmer/my-products');
      if (response.data.success) {
        setProducts(response.data.data);
      }
    } catch (err) {
      setError('Failed to fetch products');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (productId) => {
    try {
      const response = await api.delete(`/products/${productId}`);
      if (response.data.success) {
        setProducts(products.filter(p => p._id !== productId));
        setDeleteModal({ show: false, productId: null });
      }
    } catch (err) {
      setError('Failed to delete product');
      console.error(err);
    }
  };

  const getStatusBadge = (status) => {
    const styles = {
      active: 'bg-green-100 text-green-800',
      inactive: 'bg-gray-100 text-gray-800',
      out_of_stock: 'bg-red-100 text-red-800'
    };

    return (
      <span className={`px-3 py-1 rounded-full text-xs font-medium ${styles[status]}`}>
        {status.replace('_', ' ').toUpperCase()}
      </span>
    );
  };

  if (loading) {
    return (
      <PageBackground page="MANAGE_PRODUCTS">
        <div className="natural-container py-16 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-forest mx-auto mb-4"></div>
            <p className="text-text-secondary">Loading products...</p>
          </div>
        </div>
      </PageBackground>
    );
  }

  return (
    <PageBackground page="MANAGE_PRODUCTS">
      <div className="natural-container py-12">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-text-primary mb-2 font-display">Manage Products</h1>
            <p className="text-lg text-text-secondary">
              {products.length} {products.length === 1 ? 'product' : 'products'} listed
            </p>
          </div>
          <Link to="/farmer/products/add" className="btn-primary flex items-center space-x-2">
            <Plus className="w-5 h-5" />
            <span>Add Product</span>
          </Link>
        </div>

        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 flex items-start space-x-3">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-red-800">{error}</p>
          </div>
        )}

        {/* Products List */}
        {products.length === 0 ? (
          <div className="card p-12 text-center">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-text-primary mb-2">No Products Yet</h3>
            <p className="text-text-secondary mb-6">Start by adding your first product</p>
            <Link to="/farmer/products/add" className="btn-primary inline-flex items-center space-x-2">
              <Plus className="w-5 h-5" />
              <span>Add Your First Product</span>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {products.map((product) => (
              <div key={product._id} className="card p-6 hover:shadow-lg transition-shadow">
                <div className="flex flex-col md:flex-row gap-6">
                  {/* Product Image */}
                  <div className="flex-shrink-0">
                    <img
                      src={product.images[0]?.url || 'https://via.placeholder.com/200'}
                      alt={product.name}
                      className="w-full md:w-48 h-48 object-cover rounded-lg"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="text-2xl font-bold text-text-primary mb-1">{product.name}</h3>
                        <p className="text-text-secondary line-clamp-2">{product.description}</p>
                      </div>
                      {getStatusBadge(product.status)}
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div>
                        <p className="text-sm text-text-secondary">Price</p>
                        <p className="text-lg font-semibold text-text-primary">
                          ₹{product.price}/{product.unit}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-text-secondary">Stock</p>
                        <p className="text-lg font-semibold text-text-primary">
                          {product.stock} {product.unit}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-text-secondary">Category</p>
                        <p className="text-lg font-semibold text-text-primary">
                          {product.category?.name || 'N/A'}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-text-secondary">Views</p>
                        <p className="text-lg font-semibold text-text-primary">{product.views}</p>
                      </div>
                    </div>

                    {/* Product Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {product.isOrganic && (
                        <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                          Organic
                        </span>
                      )}
                      {product.isSurplus && (
                        <span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-xs font-medium">
                          Surplus
                        </span>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap gap-3">
                      <Link
                        to={`/products/${product._id}`}
                        className="btn-outline flex items-center space-x-2 text-sm"
                      >
                        <Eye className="w-4 h-4" />
                        <span>View</span>
                      </Link>
                      <Link
                        to={`/farmer/products/edit/${product._id}`}
                        className="btn-outline flex items-center space-x-2 text-sm"
                      >
                        <Edit className="w-4 h-4" />
                        <span>Edit</span>
                      </Link>
                      <button
                        onClick={() => setDeleteModal({ show: true, productId: product._id })}
                        className="bg-red-50 text-red-600 border-2 border-red-200 px-4 py-2 rounded-lg font-medium hover:bg-red-100 transition-colors flex items-center space-x-2 text-sm"
                      >
                        <Trash2 className="w-4 h-4" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {deleteModal.show && (
          <div className="fixed inset-0 bg-forest-dark/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="glass-modal max-w-md w-full">
              <h3 className="text-xl font-bold text-text-primary mb-4">Confirm Delete</h3>
              <p className="text-text-secondary mb-6">
                Are you sure you want to delete this product? This action cannot be undone.
              </p>
              <div className="flex justify-end space-x-4">
                <button
                  onClick={() => setDeleteModal({ show: false, productId: null })}
                  className="btn-outline"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleDelete(deleteModal.productId)}
                  className="bg-red-600 text-white px-6 py-2 rounded-xl font-medium hover:bg-red-700 transition-colors shadow-glass-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </PageBackground>
  );
};

export default ManageProducts;
