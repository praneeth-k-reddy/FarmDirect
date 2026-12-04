import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Category from '../models/Category.js';
import connectDB from '../config/db.js';

dotenv.config();

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data
    console.log('Clearing existing data...');
    await User.deleteMany({});
    await Category.deleteMany({});

    // Create admin user
    console.log('Creating admin user...');
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@farmdirect.com',
      password: 'admin123',
      role: 'admin',
      phone: '9876543210',
      isVerified: true,
      address: {
        city: 'New Delhi',
        state: 'Delhi',
        pincode: '110001'
      }
    });

    // Create farmer user
    console.log('Creating farmer user...');
    const farmer = await User.create({
      name: 'Rajesh Kumar',
      email: 'farmer@example.com',
      password: 'farmer123',
      role: 'farmer',
      phone: '9876543211',
      isVerified: true,
      address: {
        city: 'Pune',
        state: 'Maharashtra',
        pincode: '411001'
      }
    });

    // Create customer user
    console.log('Creating customer user...');
    const customer = await User.create({
      name: 'Priya Sharma',
      email: 'customer@example.com',
      password: 'customer123',
      role: 'customer',
      phone: '9876543212',
      address: {
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400001'
      }
    });

    // Create retailer user
    console.log('Creating retailer user...');
    const retailer = await User.create({
      name: 'Wholesale Traders',
      email: 'retailer@example.com',
      password: 'retailer123',
      role: 'retailer',
      phone: '9876543213',
      address: {
        city: 'Bangalore',
        state: 'Karnataka',
        pincode: '560001'
      }
    });

    // Create categories
    console.log('Creating categories...');
    const categories = await Category.insertMany([
      {
        name: 'Vegetables',
        description: 'Fresh vegetables directly from farms',
        icon: '🥬'
      },
      {
        name: 'Fruits',
        description: 'Fresh seasonal fruits',
        icon: '🍎'
      },
      {
        name: 'Grains',
        description: 'Rice, wheat, and other grains',
        icon: '🌾'
      },
      {
        name: 'Dairy',
        description: 'Milk and dairy products',
        icon: '🥛'
      },
      {
        name: 'Spices',
        description: 'Fresh and dried spices',
        icon: '🌶️'
      },
      {
        name: 'Pulses',
        description: 'Lentils and legumes',
        icon: '🫘'
      }
    ]);

    console.log('✅ Seed data created successfully!');
    console.log('\n📧 Demo Credentials:');
    console.log('Admin: admin@farmdirect.com / admin123');
    console.log('Farmer: farmer@example.com / farmer123');
    console.log('Customer: customer@example.com / customer123');
    console.log('Retailer: retailer@example.com / retailer123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
