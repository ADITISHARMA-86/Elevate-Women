const mongoose = require('mongoose');
const helpSchema = new mongoose.Schema({
  issue: String,
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('HelpRequest', helpSchema);
