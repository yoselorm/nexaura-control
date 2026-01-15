const mongoose = require('mongoose');

const OrganisationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Organisation name is required'],
    trim: true
  },
  orgCode: {
    type: String,
    required: [true, 'Organisation code is required'],
    unique: true,
    uppercase: true,
    trim: true
  },
  logo: {
    type: String, // Base64 string
    default: null
  },
  description: {
    type: String,
    default: ''
  },
  year: {
    type: Number,
    default: () => new Date().getFullYear()
  },
  linkUrl: {
    type: String,
    default: null
  },
  contactPerson: {
    type: String,
    default: null
  },
  email: {
    type: String,
    default: null,
    lowercase: true,
    trim: true
  },
  phone: {
    type: String,
    default: null
  },
  services: [{
    service: {
      type: String,
      required: true
    }
  }],
  media: [{
    mediaType: {
      type: String,
      enum: ['Picture', 'Document'],
      required: true
    },
    url: {
      type: String, // Base64 string
      required: true
    },
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],
  status: {
    type: String,
    enum: ['Active', 'Inactive', 'Draft'],
    default: 'Active'
  }
}, {
  timestamps: true
});

// Index for faster queries
// OrganisationSchema.index({ orgCode: 1 });
OrganisationSchema.index({ status: 1 });

module.exports = mongoose.model('Organisation', OrganisationSchema);