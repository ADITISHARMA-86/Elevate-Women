const mongoose = require('mongoose');
const forumSchema = new mongoose.Schema({
  message: String,
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('ForumMessage', forumSchema);
