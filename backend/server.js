
const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// Sample event data
const events = [
  {
    id: 1,
    name: 'Rhythm Rush',
    category: 'Music',
    description: 'Experience the magic of music and live performances.'
  },
  {
    id: 2,
    name: 'Code Clash',
    category: 'Technology',
    description: 'Challenge your coding and problem-solving skills.'
  },
  {
    id: 3,
    name: 'Artopia',
    category: 'Arts',
    description: 'Celebrate creativity, art and imagination.'
  }
];

// Welcome API
app.get('/', (req, res) => {
  res.send('Welcome to Festora API!');
});

// Get all events
app.get('/api/events', (req, res) => {
  res.json(events);
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Festora backend running on port ${PORT}`);
});
