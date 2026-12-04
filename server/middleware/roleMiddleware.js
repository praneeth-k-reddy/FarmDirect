// Restrict access based on user roles
export const restrictTo = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      res.status(401);
      throw new Error('Not authenticated');
    }

    if (!roles.includes(req.user.role)) {
      res.status(403);
      throw new Error(`Access denied. ${roles.join(' or ')} role required`);
    }

    next();
  };
};

// Check if user is farmer
export const isFarmer = (req, res, next) => {
  if (!req.user || req.user.role !== 'farmer') {
    res.status(403);
    throw new Error('Access denied. Farmer role required');
  }
  next();
};

// Check if user is customer
export const isCustomer = (req, res, next) => {
  if (!req.user || req.user.role !== 'customer') {
    res.status(403);
    throw new Error('Access denied. Customer role required');
  }
  next();
};

// Check if user is admin
export const isAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Access denied. Admin role required');
  }
  next();
};

// Check if user is retailer
export const isRetailer = (req, res, next) => {
  if (!req.user || req.user.role !== 'retailer') {
    res.status(403);
    throw new Error('Access denied. Retailer role required');
  }
  next();
};
