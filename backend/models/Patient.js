const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  middleName: String,
  gender: String,
  dob: Date,

  address: String,
  zip: String,
  city: String,
  state: String,

  phone: String,
  email: String,
  contactType: String,

  insuranceName: String,
  policyNo: String,
  group: String,
  serviceCode: String,
  relation: String,
  validFrom: Date,
  validTo: Date,
}, { timestamps: true });

module.exports = mongoose.model('Patient', patientSchema);
