import mongoose from 'mongoose';

const farmerProfileSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  farmName: {
    type: String,
    required: [true, 'Please provide a farm name'],
    trim: true,
    maxlength: [100, 'Farm name cannot exceed 100 characters']
  },
  farmAddress: {
    street: String,
    city: {
      type: String,
      required: true
    },
    state: {
      type: String,
      required: true
    },
    pincode: {
      type: String,
      required: true
    },
    coordinates: {
      latitude: {
        type: Number,
        required: true
      },
      longitude: {
        type: Number,
        required: true
      }
    }
  },
  description: {
    type: String,
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  farmSize: {
    value: Number,
    unit: {
      type: String,
      enum: ['acres', 'hectares'],
      default: 'acres'
    }
  },
  farmingType: {
    type: [String],
    enum: ['organic', 'conventional', 'hydroponic', 'mixed']
  },
  certifications: [{
    name: String,
    issuedBy: String,
    issuedDate: Date,
    certificateUrl: String
  }],
  bankDetails: {
    accountHolderName: String,
    accountNumber: String,
    ifscCode: String,
    bankName: String,
    upiId: String
  },
  verificationStatus: {
    type: String,
    enum: ['pending', 'verified', 'rejected'],
    default: 'pending'
  },
  verificationDocuments: [{
    documentType: {
      type: String,
      enum: ['aadhar', 'pan', 'land_ownership', 'other']
    },
    documentUrl: String,
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],
  rating: {
    average: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    count: {
      type: Number,
      default: 0
    }
  },
  totalSales: {
    type: Number,
    default: 0
  },
  totalOrders: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Create indexes
farmerProfileSchema.index({ user: 1 });
farmerProfileSchema.index({ 'farmAddress.coordinates': '2dsphere' });
farmerProfileSchema.index({ verificationStatus: 1 });
farmerProfileSchema.index({ 'rating.average': -1 });

const FarmerProfile = mongoose.model('FarmerProfile', farmerProfileSchema);

export default FarmerProfile;
