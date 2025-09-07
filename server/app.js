const express = require('express');
const bodyParser = require('body-parser');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger.json');
const { initDb } = require('./db');
const { getMatchedUsers, addMatch, resetMatches } = require('./matches');

const app = express();
const PORT = process.env.PORT || 3000;

// CORS middleware - most permissive configuration
app.use((req, res, next) => {
  // Allow requests from any origin
  res.setHeader('Access-Control-Allow-Origin', '*');
  
  // Request methods you wish to allow
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, PATCH, DELETE');
  
  // Request headers you wish to allow
  res.setHeader('Access-Control-Allow-Headers', 'X-Requested-With,content-type,Authorization');
  
  // Set to true if you need the website to include cookies in the requests
  res.setHeader('Access-Control-Allow-Credentials', true);
  
  // Handle preflight OPTIONS requests
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  
  next();
});

app.use(bodyParser.json());
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

initDb();

app.get('/api/matches', (req, res) => {
  getMatchedUsers((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ results, info: { results: results.length, page: 1, version: "1.4" } });
  });
});

app.post('/api/matches', (req, res) => {
  // Support both full user object or just user_id
  if (!req.body || (Object.keys(req.body).length === 0)) {
    return res.status(400).json({ error: 'Request body is required' });
  }
  
  addMatch(req.body, (err, result) => {
    if (err) {
      if (err.message === 'User not found') return res.status(404).json({ error: err.message });
      return res.status(500).json({ error: err.message });
    }
    res.json(result);
  });
});

app.delete('/api/matches/reset', (req, res) => {
  resetMatches((err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true, message: 'All matches have been reset' });
  });
});

// Test endpoint for CORS
app.get('/api/test-cors', (req, res) => {
  res.json({ message: 'CORS is working!' });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
