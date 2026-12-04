import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Menu, X, User, ShoppingCart, LogOut, LayoutDashboard } from 'lucide-react';
import api from '../config/api';
import NotificationBell from './NotificationBell';
import Logo from './Logo';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const { user, isAuthenticated, logout, isCustomer } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isCustomer) {
      fetchCartCount();
    }
  }, [isCustomer]);

  const fetchCartCount = async () => {
    try {
      const response = await api.get('/cart');
      if (response.data.success) {
        setCartCount(response.data.data.totalItems || 0);
      }
    } catch (error) {
      console.error('Failed to fetch cart count:', error);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getDashboardLink = () => {
    if (!user) return '/';
    
    switch (user.role) {
      case 'admin':
        return '/admin/dashboard';
      case 'farmer':
        return '/farmer/dashboard';
      case 'retailer':
        return '/retailer/dashboard';
      case 'customer':
      default:
        return '/customer/dashboard';
    }
  };

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${
      scrolled ? 'glass-navbar shadow-glass-lg' : 'glass-navbar shadow-glass'
    }`}>
      <div className="natural-container">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="hover:opacity-90 transition-opacity duration-200">
            <Logo size="md" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className="text-text-primary hover:text-forest font-semibold transition-colors duration-200 relative group px-2 py-1"
            >
              Home
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-forest rounded-full group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link 
              to="/marketplace" 
              className="text-text-primary hover:text-forest font-semibold transition-colors duration-200 relative group px-2 py-1"
            >
              Marketplace
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-forest rounded-full group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link 
              to="/about" 
              className="text-text-primary hover:text-forest font-semibold transition-colors duration-200 relative group px-2 py-1"
            >
              About Us
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-forest rounded-full group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link 
              to="/contact" 
              className="text-text-primary hover:text-forest font-semibold transition-colors duration-200 relative group px-2 py-1"
            >
              Contact
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-forest rounded-full group-hover:w-full transition-all duration-300"></span>
            </Link>
          </div>

          {/* Right Side Actions */}
          <div className="hidden md:flex items-center space-x-4">
            {isAuthenticated ? (
              <>
                {/* Notification Bell */}
                <div className="glass-light px-3 py-2 rounded-xl">
                  <NotificationBell />
                </div>

                {user.role === 'customer' && (
                  <Link to="/customer/cart" className="relative glass-light px-3 py-2 rounded-xl hover:scale-110 transition-all duration-300">
                    <ShoppingCart className="w-6 h-6 text-forest" />
                    {cartCount > 0 && (
                      <span className="absolute -top-2 -right-2 bg-leaf text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-pulse shadow-glass">
                        {cartCount > 9 ? '9+' : cartCount}
                      </span>
                    )}
                  </Link>
                )}
                
                <Link
                  to={getDashboardLink()}
                  className="glass-light-strong px-4 py-2 rounded-xl hover:scale-105 transition-all duration-300 flex items-center space-x-2"
                >
                  <LayoutDashboard className="w-5 h-5 text-forest" />
                  <span className="font-semibold text-forest">Dashboard</span>
                </Link>

                <div className="flex items-center space-x-3 pl-4 border-l-2 border-white/30">
                  <div className="flex items-center space-x-2 glass-light px-3 py-2 rounded-xl">
                    <div className="w-9 h-9 bg-gradient-green-bg rounded-full flex items-center justify-center shadow-glass">
                      <User className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-sm font-semibold text-forest">{user.name}</span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="glass-light hover:glass-light-strong p-2 rounded-xl text-red-600 hover:scale-110 transition-all duration-300"
                    title="Logout"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="glass-light px-5 py-2 rounded-xl font-semibold text-forest hover:scale-105 transition-all duration-300">
                  Login
                </Link>
                <Link to="/register" className="btn-primary-glass">
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden glass-light p-2 rounded-xl text-forest hover:scale-110 transition-all duration-300"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-6 border-t border-white/30 glass-light-strong rounded-b-2xl mt-2">
            <div className="flex flex-col space-y-4 px-4">
              <Link
                to="/"
                className="text-forest hover:text-forest-light font-semibold transition-colors p-2 rounded-xl hover:bg-white/20"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/marketplace"
                className="text-forest hover:text-forest-light font-semibold transition-colors p-2 rounded-xl hover:bg-white/20"
                onClick={() => setIsMenuOpen(false)}
              >
                Marketplace
              </Link>
              <Link
                to="/about"
                className="text-forest hover:text-forest-light font-semibold transition-colors p-2 rounded-xl hover:bg-white/20"
                onClick={() => setIsMenuOpen(false)}
              >
                About Us
              </Link>
              <Link
                to="/contact"
                className="text-forest hover:text-forest-light font-semibold transition-colors p-2 rounded-xl hover:bg-white/20"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>

              {isAuthenticated ? (
                <>
                  {user.role === 'customer' && (
                    <Link
                      to="/customer/cart"
                      className="text-forest hover:text-forest-light font-semibold flex items-center space-x-2 transition-colors p-2 rounded-xl hover:bg-white/20"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <ShoppingCart className="w-5 h-5" />
                      <span>Cart {cartCount > 0 && `(${cartCount})`}</span>
                    </Link>
                  )}
                  <Link
                    to={getDashboardLink()}
                    className="text-forest hover:text-forest-light font-semibold flex items-center space-x-2 transition-colors p-2 rounded-xl hover:bg-white/20"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <LayoutDashboard className="w-5 h-5" />
                    <span>Dashboard</span>
                  </Link>
                  <div className="pt-4 border-t border-white/30">
                    <p className="text-sm text-forest mb-3 px-2">Logged in as: <span className="font-bold">{user.name}</span></p>
                    <button
                      onClick={() => {
                        handleLogout();
                        setIsMenuOpen(false);
                      }}
                      className="text-red-600 hover:text-red-700 font-semibold flex items-center space-x-2 p-2 rounded-xl hover:bg-red-50/50 w-full"
                    >
                      <LogOut className="w-5 h-5" />
                      <span>Logout</span>
                    </button>
                  </div>
                </>
              ) : (
                <div className="pt-4 border-t border-white/30 space-y-3">
                  <Link
                    to="/login"
                    className="block text-center glass-light-strong py-3 rounded-xl font-semibold text-forest hover:scale-105 transition-all duration-300"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="block text-center btn-primary w-full"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Get Started
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
