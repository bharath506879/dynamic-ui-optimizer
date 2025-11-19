const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const decideRoutes = require('./routes/decide');
const rewardRoutes = require('./routes/reward');
const stateRoutes = require('./routes/state');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
app.use('/api/decide', decideRoutes);
app.use('/api/reward', rewardRoutes);
app.use('/api/state', stateRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Dynamic UI Optimizer Backend running on port ${PORT}`);
  console.log(`📊 Q-Learning Engine initialized and ready`);
});