const mongoose = require('mongoose');
const applicationSchema = new mongoose.Schema({
  job: String,
  resume: String
});
module.exports = mongoose.model('Application', applicationSchema);
