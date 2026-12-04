/**
 * AGRICULTURAL BACKGROUND IMAGES CONFIGURATION
 * 
 * High-quality real photographs from Unsplash
 * Each page has its own unique relevant agricultural background
 */

const BACKGROUNDS = {
  // ==========================================
  // PUBLIC PAGES
  // ==========================================
  
  HOME: {
    hero: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1920&q=85',
    // Indian farmer working in lush green agricultural field
    
    featured: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1920&q=85',
    // Fresh fruits and vegetables market
    
    categories: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920&q=85',
    // Green agricultural landscape with crops
  },

  MARKETPLACE: {
    main: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=1920&q=85',
    // Fresh vegetable and fruit market display
    
    fallback: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=1920&q=85',
  },

  PRODUCT_DETAIL: {
    main: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=1920&q=85',
    // Fresh vegetables and produce close-up
  },

  LOGIN: {
    main: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=1920&q=85',
    // Beautiful green paddy field with farmer
  },

  REGISTER: {
    main: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=1920&q=85',
    // Agricultural landscape with farming activity
  },

  ABOUT: {
    main: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1920&q=85',
    // Rural farming environment with green fields
  },

  CONTACT: {
    main: 'https://images.unsplash.com/photo-1595855759920-86582396756a?w=1920&q=85',
    // Agricultural community scene
  },

  // ==========================================
  // CUSTOMER PAGES
  // ==========================================

  CUSTOMER_DASHBOARD: {
    main: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=1920&q=85',
    // Fresh vegetable farming - tomatoes, greens
  },

  CART: {
    main: 'https://images.unsplash.com/photo-1610348725531-843dff563e2c?w=1920&q=85',
    // Fresh produce basket
  },

  CHECKOUT: {
    main: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=1920&q=85',
    // Fruits and vegetables arrangement
  },

  ORDERS: {
    main: 'https://images.unsplash.com/photo-1495195134817-aeb325a55b65?w=1920&q=85',
    // Fresh vegetables delivery scene
  },

  // ==========================================
  // FARMER PAGES
  // ==========================================

  FARMER_DASHBOARD: {
    main: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1920&q=85',
    // Green agricultural field with crops growing
  },

  FARMER_PROFILE: {
    main: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920&q=85',
    // Agricultural landscape panorama
  },

  ADD_PRODUCT: {
    main: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1920&q=85',
    // Fresh produce display
  },

  MANAGE_PRODUCTS: {
    main: 'https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?w=1920&q=85',
    // Farmers market with various products
  },

  FARMER_ORDERS: {
    main: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=1920&q=85',
    // Farm harvest and packaging
  },

  // ==========================================
  // RETAILER PAGES
  // ==========================================

  RETAILER_DASHBOARD: {
    main: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=1920&q=85',
    // Wholesale vegetable market
  },

  // ==========================================
  // ADMIN PAGES
  // ==========================================

  ADMIN_DASHBOARD: {
    main: 'https://images.unsplash.com/photo-1515150144380-bca9f1650ed9?w=1920&q=85',
    // Professional agricultural landscape
  },

  ADMIN_USERS: {
    main: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1920&q=85',
    // Farming community
  },

  ADMIN_VERIFICATIONS: {
    main: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=1920&q=85',
    // Agricultural field inspection
  },

  // ==========================================
  // CATEGORY IMAGES
  // ==========================================

  CATEGORIES: {
    vegetables: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800&q=85',
    fruits: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=800&q=85',
    grains: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800&q=85',
    pulses: 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=800&q=85',
    dairy: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=800&q=85',
    organic: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&q=85',
  },

  // ==========================================
  // PRODUCT FALLBACK IMAGES
  // ==========================================

  PRODUCTS: {
    vegetables: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&q=85',
    fruits: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=600&q=85',
    grains: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600&q=85',
    generic: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=600&q=85',
  },

  // ==========================================
  // FARMER PROFILE IMAGES
  // ==========================================

  FARMERS: {
    working: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&q=85',
    field: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=85',
    harvest: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=600&q=85',
  },

  // ==========================================
  // DEFAULT FALLBACK
  // ==========================================

  DEFAULT: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1920&q=85',
};

/**
 * Get background image URL for a specific page
 * @param {string} page - Page identifier (e.g., 'HOME', 'MARKETPLACE')
 * @param {string} section - Optional section within page (e.g., 'hero', 'featured')
 * @returns {string} Background image URL
 */
export const getBackgroundImage = (page, section = 'main') => {
  if (BACKGROUNDS[page] && BACKGROUNDS[page][section]) {
    return BACKGROUNDS[page][section];
  }
  
  if (BACKGROUNDS[page] && BACKGROUNDS[page].main) {
    return BACKGROUNDS[page].main;
  }
  
  return BACKGROUNDS.DEFAULT;
};

/**
 * Get category image URL
 * @param {string} category - Category name
 * @returns {string} Category image URL
 */
export const getCategoryImage = (category) => {
  const categoryKey = category.toLowerCase();
  return BACKGROUNDS.CATEGORIES[categoryKey] || BACKGROUNDS.CATEGORIES.organic;
};

/**
 * Get product fallback image based on category
 * @param {string} category - Product category
 * @returns {string} Product image URL
 */
export const getProductFallbackImage = (category) => {
  const categoryKey = category?.toLowerCase();
  return BACKGROUNDS.PRODUCTS[categoryKey] || BACKGROUNDS.PRODUCTS.generic;
};

/**
 * Get farmer profile image
 * @param {string} type - Type of farmer image ('working', 'field', 'harvest')
 * @returns {string} Farmer image URL
 */
export const getFarmerImage = (type = 'working') => {
  return BACKGROUNDS.FARMERS[type] || BACKGROUNDS.FARMERS.working;
};

export default BACKGROUNDS;
