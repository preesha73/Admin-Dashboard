const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/admin-dashboard', { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/admin', require('./middleware/auth').auth, require('./routes/admin'));

// Public analytics endpoint (no auth required)
app.get('/api/analytics', (req, res) => {
  // Return sample data for testing
  const sampleData = [
    { date: new Date('2025-12-25'), activeUsers: 150, signUps: 20, sales: 750 },
    { date: new Date('2025-12-26'), activeUsers: 180, signUps: 25, sales: 900 },
    { date: new Date('2025-12-27'), activeUsers: 220, signUps: 30, sales: 1100 },
    { date: new Date('2025-12-28'), activeUsers: 250, signUps: 35, sales: 1250 },
    { date: new Date('2025-12-29'), activeUsers: 280, signUps: 40, sales: 1400 }
  ];
  res.json(sampleData);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));