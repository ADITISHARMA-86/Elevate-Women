const express = require('express');
const mongoose = require('mongoose');
const multer = require('multer');
const dotenv = require('dotenv');
const path = require('path');
const Application = require('./models/Application');
const ForumMessage = require('./models/ForumMessage');
const HelpRequest = require('./models/HelpRequest');

dotenv.config();
const app = express();
const upload = multer({ dest: 'uploads/' });

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// MongoDB connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log('MongoDB connected'))
  .catch(err => console.error(err));
 
  
// Routes
app.post('/apply', upload.single('resume'), async (req, res) => {
  const { job } = req.body;
  const resume = req.file.filename;
  await Application.create({ job, resume });
  res.send('Application submitted');
});

app.post('/forum', async (req, res) => {
  const { message } = req.body;
  await ForumMessage.create({ message });
  res.send('Message posted');
});

app.post('/report', async (req, res) => {
  const { issue } = req.body;
  await HelpRequest.create({ issue });
  res.send('Help request submitted');
});

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});
app.post('/report', async (req, res) => {
  const { name, issue } = req.body;
  if (!name || !issue) {
    return res.status(400).send('All fields are required.');
  }
  try {
    await HelpRequest.create({ name, issue });
    res.send(`
      <h2>Thank you, ${name}!</h2>
      <p>Your issue has been received. We'll take appropriate action.</p>
      <a href="/">Back to Home</a>
    `);
  } catch (err) {
    res.status(500).send('Something went wrong.');
  }
});
app.use(express.static('public'));
