const mongoose = require('mongoose');

const AnalyticsSchema = new mongoose.Schema({
  date: { type: Date, default: Date.now },
  activeUsers: { type: Number, default: 0 },
  signUps: { type: Number, default: 0 },
  sales: { type: Number, default: 0 }
});

module.exports = mongoose.model('Analytics', AnalyticsSchema);