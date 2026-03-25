const express = require('express');
const axios = require('axios');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.post('/ask', async (req, res) => {
  const { text } = req.body;
  if (!text) {
    return res.status(400).json({ error: 'Text is required' });
  }

  try {
    // Get settings from local storage or default
    const settings = {
      systemPrompt: 'You are a helpful AI assistant.',
      behavior: 'Helpful',
      restrictions: 'None',
      context: 'General',
      model: 'mistral'
    }; // In real app, fetch from DB or file

    const response = await axios.post(process.env.N8N_WEBHOOK_URL || 'http://localhost:5678/webhook/ai', {
      text,
      settings
    });

    res.json({ answer: response.data.answer });
  } catch (error) {
    console.error('Error calling n8n:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});