const mongoose = require('mongoose');

const GeoSchema = new mongoose.Schema({
  lat: { type: String, default: '' },
  lng: { type: String, default: '' }
});

const AddressSchema = new mongoose.Schema({
  street: { type: String, default: '' },
  city: { type: String, default: '' },
  zipcode: { type: String, default: '' },
  geo: { type: GeoSchema, default: () => ({}) }
});

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true },
    phone: { type: String, default: '' },
    company: { type: String, default: '' },
    address: { type: AddressSchema, default: () => ({}) },
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', UserSchema);
