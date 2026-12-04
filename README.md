# FarmDirect - Agricultural Marketplace 🌾

**A complete MERN stack e-commerce platform connecting Indian farmers directly with customers**

[![Status](https://img.shields.io/badge/Status-85%25%20Complete-yellow)](./FINAL_PROJECT_SUMMARY.md)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![MERN](https://img.shields.io/badge/Stack-MERN-green)](https://www.mongodb.com/mern-stack)

---

## 📖 Quick Links

- [Project Status & Features](./FINAL_PROJECT_SUMMARY.md) - Comprehensive feature list
- [Quick Start Guide](./QUICK_START.md) - Get running in 5 minutes
- [Development Status](./PROJECT_STATUS.md) - Detailed progress tracking

---

## 🎯 Project Overview

FarmDirect is a full-stack agricultural marketplace that solves real problems faced by Indian farmers and customers:

### Problems Solved
- **For Farmers:** Direct market access, fair prices, easy inventory management
- **For Customers:** Fresh produce, transparent pricing, farm traceability
- **For Platform:** Automated operations, secure payments, real-time updates

### Key Features
✅ **Complete E-commerce Flow** - Browse → Cart → Checkout → Payment → Delivery  
✅ **Multi-Role System** - Customer, Farmer, Retailer, Admin  
✅ **Payment Integration** - Razorpay (COD + Online payments)  
✅ **Real-time Updates** - Order status tracking  
✅ **Image Management** - Cloudinary cloud storage  
✅ **Inventory Management** - Automatic stock updates  
✅ **Order Management** - Complete workflow with 7 status states  

---

## 🚀 Technology Stack

### Frontend
- **React** (v18.2) + **Vite** - Fast modern development
- **Tailwind CSS** - Utility-first styling
- **React Router DOM** - Client-side routing
- **Axios** - HTTP requests with interceptors
- **Lucide React** - Beautiful icons
- **Socket.IO Client** - Real-time notifications
- **date-fns** - Date formatting

### Backend
- **Node.js** + **Express.js** - RESTful API server
- **MongoDB** + **Mongoose** - Database with ODM
- **JWT** - Secure authentication
- **bcryptjs** - Password hashing
- **Multer** - File upload handling
- **Cloudinary** - Image hosting
- **Razorpay** - Payment gateway
- **Socket.IO** - WebSocket server

### Infrastructure
- **MongoDB** - Local or MongoDB Atlas
- **Cloudinary** - CDN for product images
- **Razorpay** - Payment processing (test mode)

---

## 📊 Current Status: **85% Complete**

### ✅ Fully Functional Phases

**Phase 1: Authentication (100%)** - User registration, login, role-based access  
**Phase 2: Farmer & Products (100%)** - Profiles, product CRUD, Cloudinary upload  
**Phase 3: Marketplace & Cart (100%)** - Search, filters, shopping cart  
**Phase 4: Orders & Payments (100%)** - Complete checkout, Razorpay, order tracking  

### ⚠️ Partially Complete

**Phase 5: Advanced Features (50%)** - Backend APIs ready, frontend UI incomplete
- ✅ Notifications API
- ✅ Reviews API  
- ✅ Admin APIs
- ❌ Frontend UI components

### ❌ Not Started

**Phase 6: Testing & Deployment (0%)** - Automated tests, production deployment

> **See [FINAL_PROJECT_SUMMARY.md](./FINAL_PROJECT_SUMMARY.md) for complete feature breakdown**

---

## 📋 Prerequisites

- **Node.js** v18+ ([Download](https://nodejs.org/))
- **MongoDB** v6+ ([Download](https://www.mongodb.com/try/download/community))
- **npm** or **yarn** package manager

---

## 🛠️ Installation & Setup

### Quick Start (5 minutes)

```bash
# 1. Clone the repository
git clone <repository-url>
cd agri

# 2. Install backend dependencies
cd server
npm install

# 3. Install frontend dependencies  
cd ../client
npm install

# 4. Create environment file
cd ../server
copy .env.example .env  # Windows
# OR
cp .env.example .env    # Linux/Mac
```

### Environment Configuration

**Minimum Required (.env):**
**Minimum Required (.env):**
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/farmdirect
JWT_SECRET=your_very_secure_jwt_secret_key_here_change_in_production
JWT_EXPIRE=30d
FRONTEND_URL=http://localhost:5173
```

**Full Configuration (with Cloudinary & Razorpay):**
```env
PORT=5000
NODE_ENV=development

# Database
MONGO_URI=mongodb://localhost:27017/farmdirect

# JWT Authentication
JWT_SECRET=your_very_secure_jwt_secret_key_here_change_in_production
JWT_EXPIRE=30d

# Cloudinary (for image uploads)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Razorpay (for payments)
RAZORPAY_KEY_ID=your_razorpay_test_key_id
RAZORPAY_KEY_SECRET=your_razorpay_test_key_secret

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:5173
```

### Database Seeding

Seed the database with sample categories and an admin user:

```bash
cd server
npm run seed
```

**Default Admin Credentials:**
- Email: `admin@farmdirect.com`
- Password: `admin123`

### Start the Application

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```
Server runs on: `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd client  
npm run dev
```
Client runs on: `http://localhost:5173`

**Open your browser:** Navigate to `http://localhost:5173`

---

## 👥 User Roles & Capabilities

### Customer
- Browse products with advanced search/filters
- Add items to cart
- Complete checkout with multiple payment options
- Track orders in real-time
- View order history
- Cancel orders

### Farmer
- Create detailed farm profile
- Add products with multiple images
- Manage inventory (stock, pricing)
- Receive and manage customer orders
- Update order status (7-stage workflow)
- View sales statistics

### Retailer
- Browse products
- View dashboard
- ⚠️ Bulk ordering (planned, not implemented)

### Admin
- Login and view dashboard
- ⚠️ User management (backend ready, UI incomplete)
- ⚠️ Farmer verification (backend ready, UI incomplete)
- ⚠️ Analytics (backend ready, UI incomplete)

---

## 🎨 Screenshots & Demo

### For Customers
1. **Browse Marketplace** - Search, filter by category/price, sort options
2. **Product Details** - Image gallery, farmer info, add to cart
3. **Shopping Cart** - Update quantities, real-time totals
4. **Checkout** - Delivery address, payment method selection
5. **Order Tracking** - Real-time status updates with timeline

### For Farmers
1. **Dashboard** - Sales statistics, product count, revenue
2. **Add Products** - Multi-image upload, pricing, stock management
3. **Manage Products** - View all products, delete items
4. **Order Management** - View incoming orders, update status
5. **Profile** - Farm details, location, bank information

---

## 📂 Project Structure

```
agri/
├── server/                  # Backend (Node.js + Express)
│   ├── config/             # Database, Cloudinary, Razorpay config
│   ├── controllers/        # Business logic (11 controllers)
│   ├── middleware/         # Auth, upload, error handling
│   ├── models/             # Mongoose schemas (9 models)
│   ├── routes/             # API endpoints
│   ├── utils/              # Helper functions
│   ├── seed.js             # Database seeder
│   └── server.js           # Entry point
│
├── client/                  # Frontend (React + Vite)
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── context/        # Auth & Notification contexts
│   │   ├── pages/          # Route pages (19 pages)
│   │   │   ├── customer/   # Customer pages (5)
│   │   │   ├── farmer/     # Farmer pages (5)
│   │   │   ├── admin/      # Admin pages (1)
│   │   │   └── retailer/   # Retailer pages (1)
│   │   ├── config/         # API configuration
│   │   └── main.jsx        # Entry point
│   └── index.html
│
├── docs/                    # Documentation
│   ├── FINAL_PROJECT_SUMMARY.md    # Comprehensive feature list
│   ├── PROJECT_STATUS.md           # Detailed progress
│   ├── QUICK_START.md              # 5-minute setup
│   ├── PHASE_1_SUMMARY.md          # Phase 1 details
│   ├── PHASE_3_COMPLETE.md         # Phase 3 details
│   ├── PHASE_4_COMPLETE.md         # Phase 4 details
│   └── PHASE_5_PLAN.md             # Phase 5 roadmap
│
└── README.md                # This file
```

---

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Products
- `GET /api/products` - Get all products (with search/filters)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (farmer only)
- `DELETE /api/products/:id` - Delete product (farmer only)

### Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart` - Add item to cart
- `PUT /api/cart` - Update cart item quantity
- `DELETE /api/cart/:productId` - Remove item from cart

### Orders
- `POST /api/orders` - Place order
- `GET /api/orders/my-orders` - Get customer orders
- `GET /api/orders/farmer-orders` - Get farmer orders
- `PUT /api/orders/:id/status` - Update order status
- `PUT /api/orders/:id/cancel` - Cancel order

### Payments
- `POST /api/payments/create` - Create Razorpay order
- `POST /api/payments/verify` - Verify payment
- `POST /api/payments/cod-confirm` - Confirm COD payment

### Farmers
- `GET /api/farmer/profile` - Get farmer profile
- `POST /api/farmer/profile` - Create/update profile
- `GET /api/farmer/stats` - Get farmer statistics

### Admin (Backend Ready)
- `GET /api/admin/stats` - Platform statistics
- `GET /api/admin/users` - Get all users
- `PUT /api/admin/users/:id/status` - Update user status
- `GET /api/admin/verifications` - Pending verifications
- `PUT /api/admin/verifications/:id` - Verify farmer

### Notifications (Backend Ready)
- `GET /api/notifications` - Get user notifications
- `GET /api/notifications/unread-count` - Unread count
- `PUT /api/notifications/:id` - Mark as read
- `DELETE /api/notifications/:id` - Delete notification

### Reviews (Backend Ready)
- `GET /api/reviews/product/:id` - Get product reviews
- `POST /api/reviews` - Create review (delivered orders only)
- `PUT /api/reviews/:id/respond` - Farmer response

> **Full API documentation:** See individual controller files in `server/controllers/`

---

## 🧪 Testing

### Manual Testing Workflow

**1. Register Users:**
```bash
# Register a farmer
# Register a customer  
# Use seeded admin: admin@farmdirect.com / admin123
```

**2. Farmer Workflow:**
- Create farmer profile
- Add products with images
- View dashboard

**3. Customer Workflow:**
- Browse marketplace
- Add products to cart
- Complete checkout
- Make payment (Razorpay test card)
- Track order

**4. Farmer Order Management:**
- View incoming order
- Update status through workflow
- Mark as delivered

**Test Payment Cards (Razorpay):**
- Card: `4111 1111 1111 1111`
- CVV: Any 3 digits
- Expiry: Any future date

### Automated Testing
⚠️ **Not implemented yet** (Phase 6)

---

## 🚀 Deployment Guide

### Backend Deployment (Railway/Render)

1. **Prepare environment:**
   - Set up MongoDB Atlas
   - Get production Cloudinary credentials
   - Configure Razorpay live mode (when ready)

2. **Deploy to Railway:**
   ```bash
   # Install Railway CLI
   npm i -g @railway/cli
   
   # Login and deploy
   railway login
   railway init
   railway up
   ```

3. **Set environment variables** in Railway dashboard

### Frontend Deployment (Vercel/Netlify)

1. **Build the app:**
   ```bash
   cd client
   npm run build
   ```

2. **Deploy to Vercel:**
   ```bash
   # Install Vercel CLI
   npm i -g vercel
   
   # Deploy
   vercel
   ```

3. **Update API URL:** Change `VITE_API_URL` to your backend URL

### Post-Deployment
- Update CORS settings in backend
- Test payment flow with real Razorpay account
- Set up custom domain
- Configure SSL certificates
- Monitor logs and performance

---

## 🤝 Contributing

This is a learning/portfolio project. Contributions are welcome!

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **React** community for excellent documentation
- **MongoDB** for flexible database solution
- **Cloudinary** for image management
- **Razorpay** for payment integration
- **Lucide React** for beautiful icons
- **Tailwind CSS** for rapid UI development

---

## 📧 Contact & Support

- **Project Issues:** Open an issue on GitHub
- **Documentation:** See `/docs` folder for detailed guides
- **Questions:** Check QUICK_START.md and PROJECT_STATUS.md

---

## 🎯 Roadmap

### Completed ✅
- [x] User authentication system
- [x] Farmer profiles and product management
- [x] Marketplace with search/filters
- [x] Shopping cart functionality
- [x] Complete order processing
- [x] Payment integration (Razorpay)
- [x] Order tracking
- [x] Inventory management
- [x] Phase 5 backend APIs

### In Progress ⚠️
- [ ] Notification UI components
- [ ] Review/rating UI
- [ ] Complete admin dashboard

### Planned 📅
- [ ] Location-based farmer discovery (maps)
- [ ] Retailer bulk ordering
- [ ] Group buying feature
- [ ] Price comparison
- [ ] Surplus alerts
- [ ] Automated testing
- [ ] Performance optimization
- [ ] Production deployment

---

## 📚 Additional Documentation

- **[FINAL_PROJECT_SUMMARY.md](./FINAL_PROJECT_SUMMARY.md)** - Complete feature breakdown, strengths, limitations
- **[PROJECT_STATUS.md](./PROJECT_STATUS.md)** - Detailed progress tracking
- **[QUICK_START.md](./QUICK_START.md)** - Get running in 5 minutes
- **[PHASE_4_COMPLETE.md](./PHASE_4_COMPLETE.md)** - Order system documentation
- **[PHASE_5_PLAN.md](./PHASE_5_PLAN.md)** - Advanced features roadmap

---

**Built with ❤️ for Indian farmers and customers**

**Version:** 1.0 (MVP Complete)  
**Status:** 85% Complete - Functional E-commerce Platform  
**Last Updated:** December 2024

---
sudo systemctl start mongod
# OR
mongod
```

### 5. Run the Application

**Terminal 1 - Backend Server:**
```bash
cd server
npm run dev
```
Server will run on http://localhost:5000

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```
Client will run on http://localhost:5173

## 👥 User Roles

The application supports 4 user roles:

1. **Customer** - Browse and purchase products
2. **Farmer** - Sell agricultural products
3. **Retailer** - Purchase products in bulk
4. **Admin** - Manage platform operations

## 🎯 Phase 1 Features (Completed)

✅ Project architecture setup  
✅ MongoDB database configuration  
✅ User authentication (register/login)  
✅ JWT-based authorization  
✅ Role-based access control  
✅ Responsive landing page  
✅ User dashboards for all roles  
✅ Protected routes  
✅ Error handling middleware  
✅ Professional UI with Tailwind CSS  

## 📱 Pages Implemented (Phase 1)

### Public Pages
- Home Page - Hero section, features, categories, testimonials
- Login Page - User authentication
- Register Page - User registration with role selection
- About Page - Platform information
- Contact Page - Contact form
- Marketplace - Product browsing (placeholder)

### Dashboard Pages
- Customer Dashboard
- Farmer Dashboard
- Retailer Dashboard
- Admin Dashboard

## 🔐 Demo Credentials (Will be added in Phase 2)

After running the seed script in Phase 2, you can use:
- **Admin:** admin@farmdirect.com / admin123
- **Farmer:** farmer@example.com / farmer123
- **Customer:** customer@example.com / customer123
- **Retailer:** retailer@example.com / retailer123

## 📁 Project Structure

```
agri/
├── server/                 # Backend application
│   ├── config/            # Configuration files
│   ├── controllers/       # Route controllers
│   ├── middleware/        # Custom middleware
│   ├── models/           # MongoDB models
│   ├── routes/           # API routes
│   ├── utils/            # Utility functions
│   └── server.js         # Entry point
│
├── client/                # Frontend application
│   ├── public/           # Static files
│   ├── src/
│   │   ├── components/   # Reusable components
│   │   ├── context/      # React context
│   │   ├── pages/        # Page components
│   │   ├── config/       # Configuration
│   │   ├── App.jsx       # Main app component
│   │   └── main.jsx      # Entry point
│   └── index.html
│
└── README.md
```

## 🔄 Development Workflow

### Git Workflow (Recommended)
```bash
# Create a new branch for each feature
git checkout -b feature/phase-2-products

# After completing work
git add .
git commit -m "feat: implement product management"
git push origin feature/phase-2-products
```

### Code Quality
- Follow ESLint rules (will be configured)
- Use meaningful variable names
- Comment complex logic
- Keep functions small and focused

## 🧪 Testing

Testing will be added in Phase 6:
- Unit tests for utilities
- Integration tests for API endpoints
- E2E tests for critical user flows

## 🚀 Upcoming Phases

### Phase 2: Product Management
- Farmer profile completion
- Product CRUD operations
- Image upload with Cloudinary
- Product categories

### Phase 3: Marketplace & Cart
- Product listing and search
- Filtering and sorting
- Shopping cart
- Checkout process

### Phase 4: Order Management
- Order placement
- Inventory management
- Order tracking
- Payment integration

### Phase 5: Advanced Features
- Admin dashboard functionality
- Farmer verification
- Real-time notifications
- Analytics

### Phase 6: Testing & Deployment
- Comprehensive testing
- Performance optimization
- Production deployment
- Documentation

## 🐛 Known Issues

None at the moment. Report issues as you find them!

## 📝 API Endpoints (Phase 1)

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)
- `PUT /api/auth/profile` - Update profile (Protected)
- `PUT /api/auth/password` - Update password (Protected)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Built as a comprehensive MERN stack learning project.

## 🙏 Acknowledgments

- React.js team for the amazing library
- Tailwind CSS for the utility-first CSS framework
- MongoDB team for the database
- Express.js team for the backend framework

---

**Note:** This is Phase 1 of the FarmDirect project. More features will be added in subsequent phases.

For questions or support, please contact: support@farmdirect.com
