
const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  company: String,
  status: String,
  assignedTo: String,
  interactions: [{
    type: { type: String },
    note: String,
    date: { type: Date, default: Date.now }
  }]
});

module.exports = mongoose.model('Customer', customerSchema);
