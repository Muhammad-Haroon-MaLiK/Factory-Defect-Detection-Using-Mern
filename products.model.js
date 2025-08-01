const mongoose = require('mongoose');

const DefectSchema = new mongoose.Schema({
  defectType: { type: String, required: true },  // e.g., "scratch", "dent", "color mismatch"
  severity: { type: String, enum: ['minor', 'major', 'critical'], required: true },
  description: { type: String },
  detectedAt: { type: Date, default: Date.now },
  detectedBy: { type: String }, // e.g., "inspector_1", "camera_system_A"
  images: [String], // URLs or paths to defect images (if available)
});

const ProductSchema = new mongoose.Schema({
  productId: { type: String, unique: true, required: true }, // Unique product serial or code
  name: { type: String, required: true },
  category: { type: String },
  batchNumber: { type: String, required: true },
  productionDate: { type: Date, required: true },

  // Physical characteristics
  dimensions: {
    length: Number, // in mm/cm/inches
    width: Number,
    height: Number,
  },
  weight: Number, // in grams or kg
  color: String,
  material: String,

  // Quality control data
  inspected: { type: Boolean, default: false },
  inspectionDate: { type: Date },
  passedQC: { type: Boolean },
  
  defects: [DefectSchema],

  status: { 
    type: String, 
    enum: ['pending', 'pass', 'fail', 'repaired', 'discarded'], 
    default: 'pending' 
  },

  repairNotes: { type: String },

  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

// Middleware to update updatedAt
ProductSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Product', ProductSchema);