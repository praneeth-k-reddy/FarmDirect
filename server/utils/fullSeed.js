/**
 * FULL DATABASE SEEDER
 * ---------------------
 * Connects to: mongodb://localhost:27017/farmdirect
 * Creates all collections and populates them with realistic data.
 *
 * Run:  node utils/fullSeed.js
 */
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';

import User from '../models/User.js';
import Category from '../models/Category.js';
import FarmerProfile from '../models/FarmerProfile.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import Review from '../models/Review.js';
import Payment from '../models/Payment.js';
import Notification from '../models/Notification.js';
import Cart from '../models/Cart.js';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/farmdirect';

const UNSPLASH = (id, w = 800) => `https://images.unsplash.com/${id}?w=${w}&q=85&auto=format&fit=crop`;
const img = (id, w) => ({ url: UNSPLASH(id, w), publicId: `seed/${id.split('/').pop()}` });

async function seed() {
  console.log('Connecting to MongoDB...');
  await mongoose.connect(MONGO_URI);
  console.log('Connected:', mongoose.connection.host);

  // ============ CLEAN SLATE ============
  console.log('\nClearing existing data...');
  await Promise.all([
    User.deleteMany({}),
    Category.deleteMany({}),
    FarmerProfile.deleteMany({}),
    Product.deleteMany({}),
    Order.deleteMany({}),
    Review.deleteMany({}),
    Payment.deleteMany({}),
    Notification.deleteMany({}),
    Cart.deleteMany({}),
  ]);
  console.log('All collections cleared.');

  // ============ 1. CATEGORIES ============
  console.log('\nSeeding categories...');
  const categoryData = [
    { name: 'Vegetables', description: 'Farm-fresh vegetables harvested daily', icon: '🥬', image: UNSPLASH('photo-1540420773420-3366772f4999', 600) },
    { name: 'Fruits', description: 'Seasonal fruits straight from orchards', icon: '🍎', image: UNSPLASH('photo-1619566636858-adf3ef46400b', 600) },
    { name: 'Grains', description: 'Whole grains, rice and wheat', icon: '🌾', image: UNSPLASH('photo-1574323347407-f5e1ad6d020b', 600) },
    { name: 'Pulses', description: 'Protein-rich lentils and pulses', icon: '🫘', image: UNSPLASH('photo-1587593810167-a84920ea0781', 600) },
    { name: 'Dairy', description: 'Fresh milk, ghee and more', icon: '🥛', image: UNSPLASH('photo-1563636619-e9143da7973b', 600) },
    { name: 'Organic', description: 'Certified organic produce', icon: '🌱', image: UNSPLASH('photo-1464226184884-fa280b87c399', 600) },
  ];

  const categories = await Category.create(...categoryData);
  const catByName = Object.fromEntries(categories.map(c => [c.name, c._id]));
  console.log(`  + ${categories.length} categories`);

  // ============ 2. USERS ============
  console.log('\nSeeding users...');
  const hashedPassword = await bcrypt.hash('password123', 10);

  const [admin, farmer1, farmer2, farmer3, customer1, customer2, retailer1] = await User.create(
    {
      name: 'Admin User',
      email: 'admin@farmdirect.com',
      password: 'password123',
      phone: '9000000001',
      role: 'admin',
      isVerified: true,
      address: { street: 'MG Road', city: 'Mumbai', state: 'Maharashtra', pincode: '400001' },
    },
    {
      name: 'Ramesh Patil',
      email: 'ramesh@farmdirect.com',
      password: 'password123',
      phone: '9000000002',
      role: 'farmer',
      isVerified: true,
      address: { street: 'Farm House 1', city: 'Nashik', state: 'Maharashtra', pincode: '422001', coordinates: { latitude: 19.9975, longitude: 73.7898 } },
    },
    {
      name: 'Suresh Yadav',
      email: 'suresh@farmdirect.com',
      password: 'password123',
      phone: '9000000003',
      role: 'farmer',
      isVerified: true,
      address: { street: 'Farm House 2', city: 'Nagpur', state: 'Maharashtra', pincode: '440001', coordinates: { latitude: 21.1458, longitude: 79.0882 } },
    },
    {
      name: 'Lakshmi Devi',
      email: 'lakshmi@farmdirect.com',
      password: 'password123',
      phone: '9000000004',
      role: 'farmer',
      isVerified: true,
      address: { street: 'Farm House 3', city: 'Guntur', state: 'Andhra Pradesh', pincode: '522001', coordinates: { latitude: 16.3067, longitude: 80.4365 } },
    },
    {
      name: 'Priya Sharma',
      email: 'priya@farmdirect.com',
      password: 'password123',
      phone: '9000000005',
      role: 'customer',
      isVerified: true,
      address: { street: '12 Bandra West', city: 'Mumbai', state: 'Maharashtra', pincode: '400050' },
    },
    {
      name: 'Vikram Singh',
      email: 'vikram@farmdirect.com',
      password: 'password123',
      phone: '9000000006',
      role: 'customer',
      isVerified: true,
      address: { street: '45 Sector 15', city: 'Pune', state: 'Maharashtra', pincode: '411001' },
    },
    {
      name: 'FreshMart Retail',
      email: 'retail@farmdirect.com',
      password: 'password123',
      phone: '9000000007',
      role: 'retailer',
      isVerified: true,
      address: { street: 'Retail Hub', city: 'Mumbai', state: 'Maharashtra', pincode: '400070' },
    }
  );

  console.log(`  + 7 users (admin, 3 farmers, 2 customers, 1 retailer)`);
  console.log(`    Password for all accounts: password123`);

  // ============ 3. FARMER PROFILES ============
  console.log('\nSeeding farmer profiles...');
  const [fp1, fp2, fp3] = await FarmerProfile.create(
    {
      user: farmer1._id,
      farmName: 'Green Valley Farms',
      farmAddress: { street: 'Plot 12, Panchvati', city: 'Nashik', state: 'Maharashtra', pincode: '422001', coordinates: { latitude: 19.9975, longitude: 73.7898 } },
      description: 'Family-owned farm growing organic vegetables and fruits for over 20 years. We believe in sustainable farming practices.',
      farmSize: { value: 25, unit: 'acres' },
      farmingType: ['organic', 'mixed'],
      verificationStatus: 'verified',
      rating: { average: 4.8, count: 45 },
      totalSales: 1250000,
      totalOrders: 320,
    },
    {
      user: farmer2._id,
      farmName: 'Vidarbha Grain Estate',
      farmAddress: { street: 'NH-7 Highway', city: 'Nagpur', state: 'Maharashtra', pincode: '440001', coordinates: { latitude: 21.1458, longitude: 79.0882 } },
      description: 'Largest grain producer in the region. Specializing in wheat, rice and pulses with modern storage facilities.',
      farmSize: { value: 120, unit: 'acres' },
      farmingType: ['conventional'],
      verificationStatus: 'verified',
      rating: { average: 4.6, count: 78 },
      totalSales: 4500000,
      totalOrders: 850,
    },
    {
      user: farmer3._id,
      farmName: 'Krishna Organics',
      farmAddress: { street: 'Riverside Road', city: 'Guntur', state: 'Andhra Pradesh', pincode: '522001', coordinates: { latitude: 16.3067, longitude: 80.4365 } },
      description: 'Certified organic farm producing chillies, spices and fresh produce using zero-chemical methods.',
      farmSize: { value: 40, unit: 'acres' },
      farmingType: ['organic'],
      verificationStatus: 'pending',
      rating: { average: 4.9, count: 23 },
      totalSales: 800000,
      totalOrders: 150,
    }
  );
  console.log('  + 3 farmer profiles');

  // ============ 4. PRODUCTS ============
  console.log('\nSeeding products...');
  const productData = [
    // --- Farmer 1: Green Valley Farms ---
    {
      farmer: farmer1._id, farmerProfile: fp1._id, category: catByName['Vegetables'],
      name: 'Fresh Red Tomatoes', description: 'Vine-ripened red tomatoes, naturally grown without pesticides. Perfect for salads, curries and juices.',
      images: [img('photo-1546069901-ba9599a7e63c', 800)],
      price: 40, unit: 'kg', stock: 250, minimumOrder: 2, harvestDate: new Date(Date.now() - 2 * 86400000),
      isOrganic: true, rating: { average: 4.7, count: 32 }, sold: 145, views: 1200,
    },
    {
      farmer: farmer1._id, farmerProfile: fp1._id, category: catByName['Vegetables'],
      name: 'Baby Spinach (Palak)', description: 'Tender baby spinach leaves, harvested the same morning. Rich in iron and vitamins.',
      images: [img('photo-1576045057995-568f588f82fb', 800)],
      price: 30, unit: 'kg', stock: 80, minimumOrder: 1, harvestDate: new Date(),
      isOrganic: true, rating: { average: 4.5, count: 18 }, sold: 96, views: 850,
    },
    {
      farmer: farmer1._id, farmerProfile: fp1._id, category: catByName['Fruits'],
      name: 'Alphonso Mangoes', description: 'World-famous Alphonso mangoes from Nashik orchards. Naturally ripened, sweet and aromatic.',
      images: [img('photo-1553279768-865429fa0078', 800)],
      price: 350, unit: 'dozen', stock: 60, minimumOrder: 1, harvestDate: new Date(Date.now() - 86400000),
      isOrganic: false, isSurplus: false, rating: { average: 4.9, count: 56 }, sold: 210, views: 3200,
    },
    {
      farmer: farmer1._id, farmerProfile: fp1._id, category: catByName['Organic'],
      name: 'Organic Onions', description: 'Certified organic onions grown with natural fertilizers. Strong flavor, long shelf life.',
      images: [img('photo-1580201092675-a0a6a6cafbb1', 800)],
      price: 55, unit: 'kg', stock: 400, minimumOrder: 5, harvestDate: new Date(Date.now() - 3 * 86400000),
      isOrganic: true, rating: { average: 4.4, count: 27 }, sold: 380, views: 950,
    },
    // --- Farmer 2: Vidarbha Grain Estate ---
    {
      farmer: farmer2._id, farmerProfile: fp2._id, category: catByName['Grains'],
      name: 'Premium Basmati Rice', description: 'Long-grain aged Basmati rice. Aromatic, fluffy and perfect for biryani and pulao.',
      images: [img('photo-1586201375761-83865001e31c', 800)],
      price: 120, unit: 'kg', stock: 2000, minimumOrder: 10, harvestDate: new Date(Date.now() - 30 * 86400000),
      rating: { average: 4.8, count: 91 }, sold: 2500, views: 5400,
    },
    {
      farmer: farmer2._id, farmerProfile: fp2._id, category: catByName['Grains'],
      name: 'Sharbati Wheat', description: 'Premium Sharbati wheat from Sehore region. High protein content, stone-ground quality.',
      images: [img('photo-1574323347407-f5e1ad6d020b', 800)],
      price: 45, unit: 'kg', stock: 5000, minimumOrder: 50, harvestDate: new Date(Date.now() - 45 * 86400000),
      isSurplus: true, rating: { average: 4.6, count: 64 }, sold: 4200, views: 2100,
    },
    {
      farmer: farmer2._id, farmerProfile: fp2._id, category: catByName['Pulses'],
      name: 'Toor Dal (Split Pigeon Peas)', description: 'Fresh crop Toor dal, cleaned and unpolished. Rich source of protein.',
      images: [img('photo-1587593810167-a84920ea0781', 800)],
      price: 140, unit: 'kg', stock: 800, minimumOrder: 5, harvestDate: new Date(Date.now() - 20 * 86400000),
      rating: { average: 4.5, count: 38 }, sold: 640, views: 1600,
    },
    {
      farmer: farmer2._id, farmerProfile: fp2._id, category: catByName['Grains'],
      name: 'Sona Masoori Rice', description: 'Lightweight, aromatic medium-grain rice. Ideal for daily meals and idli/dosa batter.',
      images: [img('photo-1586201375761-83865001e31c', 800)],
      price: 65, unit: 'kg', stock: 3000, minimumOrder: 25, harvestDate: new Date(Date.now() - 60 * 86400000),
      rating: { average: 4.3, count: 42 }, sold: 1800, views: 1300,
    },
    // --- Farmer 3: Krishna Organics ---
    {
      farmer: farmer3._id, farmerProfile: fp3._id, category: catByName['Vegetables'],
      name: 'Guntur Red Chillies', description: 'Famous Guntur red chillies, sun-dried and hand-picked. High spice level and vibrant color.',
      images: [img('photo-1583258292688-d0213dc5a3a8', 800)],
      price: 220, unit: 'kg', stock: 150, minimumOrder: 2, harvestDate: new Date(Date.now() - 10 * 86400000),
      isOrganic: true, rating: { average: 4.9, count: 51 }, sold: 180, views: 2900,
    },
    {
      farmer: farmer3._id, farmerProfile: fp3._id, category: catByName['Fruits'],
      name: 'Bananas (Elaichi Variety)', description: 'Sweet and aromatic Elaichi bananas. Naturally ripened without chemicals.',
      images: [img('photo-1528825871115-3581a5387919', 800)],
      price: 60, unit: 'dozen', stock: 200, minimumOrder: 1, harvestDate: new Date(Date.now() - 86400000),
      isOrganic: true, rating: { average: 4.6, count: 29 }, sold: 310, views: 1750,
    },
    {
      farmer: farmer3._id, farmerProfile: fp3._id, category: catByName['Dairy'],
      name: 'A2 Desi Cow Ghee', description: 'Hand-churned A2 ghee from grass-fed desi cows. Traditional bilona method, golden and fragrant.',
      images: [img('photo-1631452180519-c014fe946bc7', 800)],
      price: 850, unit: 'litre', stock: 40, minimumOrder: 1,
      isOrganic: true, rating: { average: 4.9, count: 67 }, sold: 92, views: 4100,
    },
    {
      farmer: farmer3._id, farmerProfile: fp3._id, category: catByName['Vegetables'],
      name: 'Organic Potatoes', description: 'Farm-fresh organic potatoes. Great for curries, fries and mash. No chemical sprouts.',
      images: [img('photo-1518977676601-b53f82aba655', 800)],
      price: 38, unit: 'kg', stock: 600, minimumOrder: 5, harvestDate: new Date(Date.now() - 5 * 86400000),
      isOrganic: true, isSurplus: true, rating: { average: 4.4, count: 35 }, sold: 520, views: 1980,
    },

    /* ============================================
       ADDITIONAL VEGETABLES
       ============================================ */
    {
      farmer: farmer1._id, farmerProfile: fp1._id, category: catByName['Vegetables'],
      name: 'Fresh Carrots', description: 'Sweet, crunchy Ooty carrots rich in beta-carotene. Ideal for salads, halwa and juices.',
      images: [img('photo-1598170845058-32b9d6a5da37', 800), img('photo-1540420773420-3366772f4999', 800)],
      price: 45, unit: 'kg', stock: 180, minimumOrder: 2, harvestDate: new Date(Date.now() - 86400000),
      isOrganic: true, rating: { average: 4.6, count: 24 }, sold: 145, views: 1100,
    },
    {
      farmer: farmer1._id, farmerProfile: fp1._id, category: catByName['Vegetables'],
      name: 'Green Broccoli', description: 'Freshly cut broccoli heads, pesticide-free. Perfect for stir-fries, soups and salads.',
      images: [img('photo-1566385101042-1a0aa0c1268c', 800), img('photo-1584270354949-c26b0d5b4a0c', 800)],
      price: 90, unit: 'kg', stock: 60, minimumOrder: 1, harvestDate: new Date(),
      isOrganic: true, rating: { average: 4.7, count: 19 }, sold: 78, views: 890,
    },
    {
      farmer: farmer1._id, farmerProfile: fp1._id, category: catByName['Vegetables'],
      name: 'Cauliflower (Phool Gobhi)', description: 'Tight, white cauliflower heads with fresh green leaves. Naturally grown.',
      images: [img('photo-1488459716781-31db52582fe9', 800)],
      price: 35, unit: 'piece', stock: 120, minimumOrder: 1, harvestDate: new Date(Date.now() - 86400000),
      rating: { average: 4.3, count: 16 }, sold: 95, views: 760,
    },
    {
      farmer: farmer1._id, farmerProfile: fp1._id, category: catByName['Vegetables'],
      name: 'Green Peas (Matar)', description: 'Sweet, plump green peas shelled from the pod. Frozen-fresh on delivery.',
      images: [img('photo-1540420773420-3366772f4999', 800)],
      price: 80, unit: 'kg', stock: 90, minimumOrder: 1, harvestDate: new Date(),
      isOrganic: true, rating: { average: 4.5, count: 21 }, sold: 112, views: 940,
    },
    {
      farmer: farmer3._id, farmerProfile: fp3._id, category: catByName['Vegetables'],
      name: 'Lady Finger (Bhindi)', description: 'Tender, young okra pods that snap cleanly. Hand-picked every morning.',
      images: [img('photo-1601039641847-7857b994d704', 800)],
      price: 50, unit: 'kg', stock: 110, minimumOrder: 1, harvestDate: new Date(),
      isOrganic: true, rating: { average: 4.4, count: 17 }, sold: 88, views: 680,
    },
    {
      farmer: farmer3._id, farmerProfile: fp3._id, category: catByName['Vegetables'],
      name: 'Purple Brinjal (Baingan)', description: 'Glossy purple brinjals, great for bharta and curries. Naturally grown.',
      images: [img('photo-1601039641847-7857b994d704', 800)],
      price: 42, unit: 'kg', stock: 95, minimumOrder: 1, harvestDate: new Date(Date.now() - 86400000),
      rating: { average: 4.2, count: 12 }, sold: 66, views: 540,
    },
    {
      farmer: farmer3._id, farmerProfile: fp3._id, category: catByName['Vegetables'],
      name: 'Garlic (Lahsun)', description: 'Pungent, large-bulb garlic with easy-peel cloves. Grown without chemicals.',
      images: [img('photo-1580201092675-a0a6a6cafbb1', 800)],
      price: 160, unit: 'kg', stock: 200, minimumOrder: 1, harvestDate: new Date(Date.now() - 7 * 86400000),
      isOrganic: true, rating: { average: 4.8, count: 29 }, sold: 210, views: 1450,
    },
    {
      farmer: farmer3._id, farmerProfile: fp3._id, category: catByName['Vegetables'],
      name: 'Fresh Ginger (Adrak)', description: 'Spicy, fibrous-free ginger rhizomes. Essential for Indian kitchens.',
      images: [img('photo-1542838132-92c53300491e', 800)],
      price: 120, unit: 'kg', stock: 150, minimumOrder: 1, harvestDate: new Date(Date.now() - 4 * 86400000),
      rating: { average: 4.6, count: 22 }, sold: 160, views: 1020,
    },
    {
      farmer: farmer1._id, farmerProfile: fp1._id, category: catByName['Vegetables'],
      name: 'Cucumber (Kheera)', description: 'Cool, crisp cucumbers with thin skin. Perfect for salads and raita.',
      images: [img('photo-1566385101042-1a0aa0c1268c', 800)],
      price: 35, unit: 'kg', stock: 140, minimumOrder: 1, harvestDate: new Date(),
      rating: { average: 4.3, count: 14 }, sold: 101, views: 620,
    },
    {
      farmer: farmer3._id, farmerProfile: fp3._id, category: catByName['Vegetables'],
      name: 'Green Chillies', description: 'Medium-hot green chillies for everyday cooking. Fresh and firm.',
      images: [img('photo-1583258292688-d0213dc5a3a8', 800)],
      price: 60, unit: 'kg', stock: 80, minimumOrder: 1, harvestDate: new Date(),
      isOrganic: true, rating: { average: 4.5, count: 18 }, sold: 130, views: 810,
    },
    {
      farmer: farmer1._id, farmerProfile: fp1._id, category: catByName['Vegetables'],
      name: 'Sweet Corn', description: 'Juicy, milky-sweet corn cobs harvested at peak freshness.',
      images: [img('photo-1551754655-cd27e38d2076', 800)],
      price: 45, unit: 'dozen', stock: 100, minimumOrder: 1, harvestDate: new Date(Date.now() - 86400000),
      rating: { average: 4.4, count: 15 }, sold: 95, views: 730,
    },
    {
      farmer: farmer1._id, farmerProfile: fp1._id, category: catByName['Vegetables'],
      name: 'Cabbage (Patta Gobhi)', description: 'Compact green cabbage heads. Great for sabzi, salads and kimchi.',
      images: [img('photo-1488459716781-31db52582fe9', 800)],
      price: 30, unit: 'piece', stock: 130, minimumOrder: 1, harvestDate: new Date(Date.now() - 2 * 86400000),
      isSurplus: true, rating: { average: 4.1, count: 11 }, sold: 85, views: 490,
    },

    /* ============================================
       ADDITIONAL FRUITS
       ============================================ */
    {
      farmer: farmer1._id, farmerProfile: fp1._id, category: catByName['Fruits'],
      name: 'Seedless Green Grapes', description: 'Crisp, sweet Thompson seedless grapes from Nashik vineyards.',
      images: [img('photo-1537640538966-79f369143f8f', 800)],
      price: 90, unit: 'kg', stock: 150, minimumOrder: 1, harvestDate: new Date(),
      rating: { average: 4.6, count: 33 }, sold: 240, views: 2600,
    },
    {
      farmer: farmer1._id, farmerProfile: fp1._id, category: catByName['Fruits'],
      name: 'Tarbooz (Watermelon)', description: 'Sweet, deep-red watermelons. Chilled, juicy and perfect for summer.',
      images: [img('photo-1587049352846-4a222e784d38', 800)],
      price: 40, unit: 'kg', stock: 300, minimumOrder: 2, harvestDate: new Date(Date.now() - 86400000),
      rating: { average: 4.4, count: 20 }, sold: 175, views: 1400,
    },
    {
      farmer: farmer1._id, farmerProfile: fp1._id, category: catByName['Fruits'],
      name: 'Anar (Pomegranate)', description: 'Ruby-red Bhagwa pomegranates with sweet, juicy arils.',
      images: [img('photo-1619566636858-adf3ef46400b', 800)],
      price: 180, unit: 'kg', stock: 90, minimumOrder: 1, harvestDate: new Date(Date.now() - 3 * 86400000),
      rating: { average: 4.8, count: 27 }, sold: 145, views: 1900,
    },
    {
      farmer: farmer3._id, farmerProfile: fp3._id, category: catByName['Fruits'],
      name: 'Nagpur Oranges', description: 'Famous Nagpur santra, sweet and tangy with thin peel and abundant juice.',
      images: [img('photo-1547514701-42782101795e', 800)],
      price: 70, unit: 'kg', stock: 250, minimumOrder: 2, harvestDate: new Date(Date.now() - 86400000),
      rating: { average: 4.7, count: 41 }, sold: 310, views: 2800,
    },
    {
      farmer: farmer1._id, farmerProfile: fp1._id, category: catByName['Fruits'],
      name: 'Kashmiri Apples', description: 'Crisp, sweet red apples from the Kashmir valley. Hand-picked at ripeness.',
      images: [img('photo-1568702846914-96b305d2aaeb', 800)],
      price: 160, unit: 'kg', stock: 200, minimumOrder: 1, harvestDate: new Date(Date.now() - 4 * 86400000),
      rating: { average: 4.6, count: 38 }, sold: 265, views: 3100,
    },
    {
      farmer: farmer3._id, farmerProfile: fp3._id, category: catByName['Fruits'],
      name: 'Papaya', description: 'Naturally ripened papaya with deep orange sweet flesh. Rich in enzymes.',
      images: [img('photo-1495195134817-aeb325a55b65', 800)],
      price: 50, unit: 'kg', stock: 180, minimumOrder: 1, harvestDate: new Date(),
      isOrganic: true, rating: { average: 4.3, count: 19 }, sold: 140, views: 980,
    },
    {
      farmer: farmer3._id, farmerProfile: fp3._id, category: catByName['Fruits'],
      name: 'Amrood (Guava)', description: 'Firm, aromatic Allahabad guavas with white sweet flesh.',
      images: [img('photo-1610348725531-843dff563e2c', 800)],
      price: 65, unit: 'kg', stock: 120, minimumOrder: 1, harvestDate: new Date(Date.now() - 86400000),
      rating: { average: 4.5, count: 16 }, sold: 98, views: 870,
    },

    /* ============================================
       ADDITIONAL GRAINS
       ============================================ */
    {
      farmer: farmer2._id, farmerProfile: fp2._id, category: catByName['Grains'],
      name: 'Jowar (Sorghum)', description: 'Gluten-free jowar, freshly milled. High-fiber ancient grain for rotis.',
      images: [img('photo-1574323347407-f5e1ad6d020b', 800)],
      price: 55, unit: 'kg', stock: 1500, minimumOrder: 10, harvestDate: new Date(Date.now() - 40 * 86400000),
      isOrganic: true, rating: { average: 4.5, count: 26 }, sold: 720, views: 1250,
    },
    {
      farmer: farmer2._id, farmerProfile: fp2._id, category: catByName['Grains'],
      name: 'Bajra (Pearl Millet)', description: 'Premium bajra for winter rotis. Rich in iron and protein.',
      images: [img('photo-1574323347407-f5e1ad6d020b', 800)],
      price: 52, unit: 'kg', stock: 1200, minimumOrder: 10, harvestDate: new Date(Date.now() - 50 * 86400000),
      rating: { average: 4.4, count: 21 }, sold: 640, views: 1080,
    },
    {
      farmer: farmer2._id, farmerProfile: fp2._id, category: catByName['Grains'],
      name: 'Ragi (Finger Millet)', description: 'Calcium-rich ragi, stone-ground. Perfect for porridge and dosas.',
      images: [img('photo-1574323347407-f5e1ad6d020b', 800)],
      price: 68, unit: 'kg', stock: 800, minimumOrder: 5, harvestDate: new Date(Date.now() - 35 * 86400000),
      isOrganic: true, rating: { average: 4.7, count: 30 }, sold: 450, views: 1600,
    },
    {
      farmer: farmer2._id, farmerProfile: fp2._id, category: catByName['Grains'],
      name: 'Yellow Maize (Makka)', description: 'Dried yellow corn kernels, ideal for flour, popcorn and cattle feed.',
      images: [img('photo-1551754655-cd27e38d2076', 800)],
      price: 32, unit: 'kg', stock: 4000, minimumOrder: 50, harvestDate: new Date(Date.now() - 55 * 86400000),
      isSurplus: true, rating: { average: 4.2, count: 18 }, sold: 2200, views: 890,
    },
    {
      farmer: farmer2._id, farmerProfile: fp2._id, category: catByName['Grains'],
      name: 'Kabuli Chana', description: 'Large, creamy Kabuli chickpeas. Perfect for chole and hummus.',
      images: [img('photo-1587593810167-a84920ea0781', 800)],
      price: 110, unit: 'kg', stock: 600, minimumOrder: 5, harvestDate: new Date(Date.now() - 25 * 86400000),
      rating: { average: 4.6, count: 34 }, sold: 580, views: 1750,
    },

    /* ============================================
       ADDITIONAL PULSES
       ============================================ */
    {
      farmer: farmer2._id, farmerProfile: fp2._id, category: catByName['Pulses'],
      name: 'Moong Dal (Yellow)', description: 'Skinless split moong, easy to digest. Light and protein-rich.',
      images: [img('photo-1587593810167-a84920ea0781', 800)],
      price: 125, unit: 'kg', stock: 500, minimumOrder: 5, harvestDate: new Date(Date.now() - 22 * 86400000),
      rating: { average: 4.5, count: 28 }, sold: 490, views: 1320,
    },
    {
      farmer: farmer2._id, farmerProfile: fp2._id, category: catByName['Pulses'],
      name: 'Chana Dal (Split Gram)', description: 'Sweet, nutty chana dal. A staple for dal dishes and sweets.',
      images: [img('photo-1587593810167-a84920ea0781', 800)],
      price: 95, unit: 'kg', stock: 700, minimumOrder: 5, harvestDate: new Date(Date.now() - 28 * 86400000),
      rating: { average: 4.4, count: 25 }, sold: 610, views: 1180,
    },
    {
      farmer: farmer2._id, farmerProfile: fp2._id, category: catByName['Pulses'],
      name: 'Urad Dal (Black Gram)', description: 'Premium urad dal for idli, dosa and dal makhani.',
      images: [img('photo-1587593810167-a84920ea0781', 800)],
      price: 135, unit: 'kg', stock: 450, minimumOrder: 5, harvestDate: new Date(Date.now() - 26 * 86400000),
      rating: { average: 4.6, count: 23 }, sold: 430, views: 1210,
    },
    {
      farmer: farmer2._id, farmerProfile: fp2._id, category: catByName['Pulses'],
      name: 'Masoor Dal (Red Lentils)', description: 'Quick-cooking red masoor dal. Everyday protein staple.',
      images: [img('photo-1587593810167-a84920ea0781', 800)],
      price: 105, unit: 'kg', stock: 550, minimumOrder: 5, harvestDate: new Date(Date.now() - 24 * 86400000),
      rating: { average: 4.3, count: 19 }, sold: 385, views: 960,
    },
    {
      farmer: farmer2._id, farmerProfile: fp2._id, category: catByName['Pulses'],
      name: 'Rajma (Kidney Beans)', description: 'Dark red Jammu rajma, thick-skinned and creamy when cooked.',
      images: [img('photo-1587593810167-a84920ea0781', 800)],
      price: 155, unit: 'kg', stock: 300, minimumOrder: 2, harvestDate: new Date(Date.now() - 30 * 86400000),
      rating: { average: 4.7, count: 31 }, sold: 265, views: 1540,
    },

    /* ============================================
       ADDITIONAL DAIRY
       ============================================ */
    {
      farmer: farmer3._id, farmerProfile: fp3._id, category: catByName['Dairy'],
      name: 'Fresh Cow Milk', description: 'Raw, farm-chilled cow milk from grass-fed desi cows. Delivered morning.',
      images: [img('photo-1563636619-e9143da7973b', 800)],
      price: 65, unit: 'litre', stock: 100, minimumOrder: 1,
      isOrganic: true, rating: { average: 4.8, count: 52 }, sold: 1400, views: 3900,
    },
    {
      farmer: farmer3._id, farmerProfile: fp3._id, category: catByName['Dairy'],
      name: 'Malai Paneer', description: 'Soft, fresh paneer made from whole A2 milk. No preservatives.',
      images: [img('photo-1631452180519-c014fe946bc7', 800)],
      price: 320, unit: 'kg', stock: 50, minimumOrder: 1,
      isOrganic: true, rating: { average: 4.9, count: 44 }, sold: 210, views: 2700,
    },
    {
      farmer: farmer3._id, farmerProfile: fp3._id, category: catByName['Dairy'],
      name: 'Dahi (Set Curd)', description: 'Thick, homemade-style set curd in clay pots. Slightly tangy, very creamy.',
      images: [img('photo-1563636619-e9143da7973b', 800)],
      price: 70, unit: 'kg', stock: 80, minimumOrder: 1,
      rating: { average: 4.6, count: 37 }, sold: 560, views: 1900,
    },

    /* ============================================
       ADDITIONAL ORGANIC
       ============================================ */
    {
      farmer: farmer3._id, farmerProfile: fp3._id, category: catByName['Organic'],
      name: 'Organic Turmeric (Haldi)', description: 'High-curcumin Lakadong turmeric, sun-dried and stone-ground.',
      images: [img('photo-1583258292688-d0213dc5a3a8', 800)],
      price: 250, unit: 'kg', stock: 100, minimumOrder: 1,
      isOrganic: true, rating: { average: 4.9, count: 48 }, sold: 190, views: 3300,
    },
    {
      farmer: farmer1._id, farmerProfile: fp1._id, category: catByName['Organic'],
      name: 'Organic Lemons (Nimbu)', description: 'Juicy, thin-skinned organic lemons. Great for juices and pickles.',
      images: [img('photo-1495195134817-aeb325a55b65', 800)],
      price: 80, unit: 'kg', stock: 120, minimumOrder: 1, harvestDate: new Date(),
      isOrganic: true, rating: { average: 4.5, count: 22 }, sold: 160, views: 1150,
    },
    {
      farmer: farmer1._id, farmerProfile: fp1._id, category: catByName['Organic'],
      name: 'Organic Capsicum', description: 'Tri-color organic capsicum (green, red, yellow). Crunchy and sweet.',
      images: [img('photo-1540420773420-3366772f4999', 800)],
      price: 85, unit: 'kg', stock: 70, minimumOrder: 1, harvestDate: new Date(Date.now() - 86400000),
      isOrganic: true, rating: { average: 4.4, count: 15 }, sold: 92, views: 780,
    },
    {
      farmer: farmer3._id, farmerProfile: fp3._id, category: catByName['Organic'],
      name: 'Organic Coriander (Dhaniya)', description: 'Fragrant, fresh coriander leaves and seeds. Farm-grown and chemical-free.',
      images: [img('photo-1566385101042-1a0aa0c1268c', 800)],
      price: 25, unit: 'kg', stock: 60, minimumOrder: 1, harvestDate: new Date(),
      isOrganic: true, rating: { average: 4.6, count: 13 }, sold: 118, views: 690,
    },
  ];

  const products = await Product.insertMany(productData);
  console.log(`  + ${products.length} products`);

  // ============ 5. ORDERS ============
  console.log('\nSeeding orders...');
  const now = Date.now();
  const orders = await Order.insertMany([
    {
      orderNumber: 'FD170000010001',
      customer: customer1._id,
      items: [
        { product: products[0]._id, name: products[0].name, quantity: 5, price: products[0].price, unit: 'kg', image: products[0].images[0].url, farmer: farmer1._id, farmerProfile: fp1._id },
        { product: products[2]._id, name: products[2].name, quantity: 1, price: products[2].price, unit: 'dozen', image: products[2].images[0].url, farmer: farmer1._id, farmerProfile: fp1._id },
      ],
      deliveryAddress: { name: 'Priya Sharma', phone: '9000000005', street: '12 Bandra West', city: 'Mumbai', state: 'Maharashtra', pincode: '400050' },
      deliveryType: 'delivery',
      paymentMethod: 'cod',
      paymentStatus: 'completed',
      itemsPrice: 5 * 40 + 350,
      deliveryCharge: 50,
      totalPrice: 5 * 40 + 350 + 50,
      status: 'delivered',
      deliveredAt: new Date(now - 5 * 86400000),
      statusHistory: [
        { status: 'pending', updatedAt: new Date(now - 7 * 86400000), note: 'Order placed' },
        { status: 'confirmed', updatedAt: new Date(now - 6 * 86400000), note: 'Farmer confirmed order', updatedBy: farmer1._id },
        { status: 'processing', updatedAt: new Date(now - 6 * 86400000), note: 'Harvesting produce', updatedBy: farmer1._id },
        { status: 'out_for_delivery', updatedAt: new Date(now - 5 * 86400000), note: 'Out with delivery agent', updatedBy: farmer1._id },
        { status: 'delivered', updatedAt: new Date(now - 5 * 86400000), note: 'Delivered successfully', updatedBy: farmer1._id },
      ],
    },
    {
      orderNumber: 'FD170000010002',
      customer: customer2._id,
      items: [
        { product: products[4]._id, name: products[4].name, quantity: 20, price: products[4].price, unit: 'kg', image: products[4].images[0].url, farmer: farmer2._id, farmerProfile: fp2._id },
      ],
      deliveryAddress: { name: 'Vikram Singh', phone: '9000000006', street: '45 Sector 15', city: 'Pune', state: 'Maharashtra', pincode: '411001' },
      deliveryType: 'pickup',
      paymentMethod: 'online',
      paymentStatus: 'completed',
      itemsPrice: 20 * 120,
      deliveryCharge: 0,
      totalPrice: 20 * 120,
      status: 'out_for_delivery',
      statusHistory: [
        { status: 'pending', updatedAt: new Date(now - 2 * 86400000), note: 'Order placed' },
        { status: 'confirmed', updatedAt: new Date(now - 2 * 86400000), updatedBy: farmer2._id },
        { status: 'out_for_delivery', updatedAt: new Date(now - 86400000), note: 'Dispatched', updatedBy: farmer2._id },
      ],
    },
    {
      orderNumber: 'FD170000010003',
      customer: customer1._id,
      items: [
        { product: products[8]._id, name: products[8].name, quantity: 3, price: products[8].price, unit: 'kg', image: products[8].images[0].url, farmer: farmer3._id, farmerProfile: fp3._id },
        { product: products[10]._id, name: products[10].name, quantity: 2, price: products[10].price, unit: 'litre', image: products[10].images[0].url, farmer: farmer3._id, farmerProfile: fp3._id },
      ],
      deliveryAddress: { name: 'Priya Sharma', phone: '9000000005', street: '12 Bandra West', city: 'Mumbai', state: 'Maharashtra', pincode: '400050' },
      deliveryType: 'delivery',
      paymentMethod: 'cod',
      paymentStatus: 'pending',
      itemsPrice: 3 * 220 + 2 * 850,
      deliveryCharge: 50,
      totalPrice: 3 * 220 + 2 * 850 + 50,
      status: 'pending',
      statusHistory: [
        { status: 'pending', updatedAt: new Date(now - 3600000), note: 'Order placed' },
      ],
    },
  ]);
  console.log(`  + ${orders.length} orders`);

  // ============ 6. REVIEWS ============
  console.log('\nSeeding reviews...');
  const reviews = await Review.create(
    {
      product: products[0]._id, farmer: farmer1._id, customer: customer1._id, order: orders[0]._id,
      rating: 5, title: 'Best tomatoes ever!', comment: 'These are the freshest tomatoes I have bought. Great organic quality, will order again!',
    },
    {
      product: products[4]._id, farmer: farmer2._id, customer: customer2._id, order: orders[1]._id,
      rating: 4, title: 'Good quality rice', comment: 'Aromatic and long grains. Slightly pricey but worth it for the quality.',
    },
    {
      product: products[8]._id, farmer: farmer3._id, customer: customer1._id, order: orders[2]._id,
      rating: 5, title: 'Authentic Guntur chillies', comment: 'Perfect spice level and great red color. Exactly what I needed for my pickles!',
    }
  );
  console.log(`  + ${reviews.length} reviews`);

  // ============ 7. PAYMENTS ============
  console.log('\nSeeding payments...');
  const payments = await Payment.insertMany([
    {
      order: orders[0]._id, user: customer1._id,
      paymentMethod: 'cod',
      amount: orders[0].totalPrice,
      currency: 'INR',
      status: 'completed',
      paidAt: new Date(now - 5 * 86400000),
    },
    {
      order: orders[1]._id, user: customer2._id,
      paymentMethod: 'online',
      amount: orders[1].totalPrice,
      currency: 'INR',
      status: 'completed',
      razorpayOrderId: 'order_seed_0002',
      razorpayPaymentId: 'pay_seed_0002',
      paidAt: new Date(now - 2 * 86400000),
    },
    {
      order: orders[2]._id, user: customer1._id,
      paymentMethod: 'cod',
      amount: orders[2].totalPrice,
      currency: 'INR',
      status: 'pending',
    },
  ]);
  console.log(`  + ${payments.length} payments`);

  // ============ 8. NOTIFICATIONS ============
  console.log('\nSeeding notifications...');
  const notifications = await Notification.insertMany([
    { user: farmer1._id, type: 'order', title: 'New order received!', message: 'You have received a new order FD170000010003. Please confirm.', relatedOrder: orders[2]._id },
    { user: customer1._id, type: 'order', title: 'Order delivered', message: 'Your order FD170000010001 has been delivered successfully.', relatedOrder: orders[0]._id },
    { user: customer2._id, type: 'order', title: 'Order on the way', message: 'Your order FD170000010002 is out for delivery.', relatedOrder: orders[1]._id },
    { user: admin._id, type: 'system', title: 'New verification request', message: 'Krishna Organics has submitted farm verification documents.' },
  ]);
  console.log(`  + ${notifications.length} notifications`);

  // ============ 9. CART (for customer 2) ============
  console.log('\nSeeding cart...');
  await Cart.create({
    user: customer2._id,
    items: [
      { product: products[1]._id, farmer: farmer1._id, farmerProfile: fp1._id, name: products[1].name, price: products[1].price, unit: products[1].unit, quantity: 2, image: products[1].images[0].url, stock: products[1].stock, minimumOrder: products[1].minimumOrder },
      { product: products[9]._id, farmer: farmer3._id, farmerProfile: fp3._id, name: products[9].name, price: products[9].price, unit: products[9].unit, quantity: 2, image: products[9].images[0].url, stock: products[9].stock, minimumOrder: products[9].minimumOrder },
    ],
  });
  console.log('  + 1 cart (Vikram Singh: spinach + bananas)');

  // ============ SUMMARY ============
  const collections = await mongoose.connection.db.listCollections().toArray();
  console.log('\n========================================');
  console.log('  DATABASE SEEDED SUCCESSFULLY!');
  console.log('========================================');
  console.log(`  Collections created: ${collections.map(c => c.name).join(', ')}`);
  console.log('\n  TEST ACCOUNTS (password: password123):');
  console.log('  --------------------------------------');
  console.log('  Admin:     admin@farmdirect.com');
  console.log('  Farmer 1:  ramesh@farmdirect.com');
  console.log('  Farmer 2:  suresh@farmdirect.com');
  console.log('  Farmer 3:  lakshmi@farmdirect.com');
  console.log('  Customer:  priya@farmdirect.com');
  console.log('  Customer:  vikram@farmdirect.com');
  console.log('  Retailer:  retail@farmdirect.com');
  console.log('========================================');

  await mongoose.disconnect();
  console.log('\nDisconnected. Done!');
}

seed().catch((err) => {
  console.error('\nSEED FAILED:', err);
  process.exit(1);
});
