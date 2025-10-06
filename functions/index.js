const functions = require('firebase-functions');
const { HfInference } = require('@huggingface/inference');
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors({ origin: true }));

const hf = new HfInference(process.env.HF_API_KEY);

app.post('/generate', async (req, res) => {
  try {
    const { prompt } = req.body;
    
    const response = await hf.textGeneration({
      model: 'mistralai/Mistral-7B-Instruct-v0.1',
      inputs: prompt,
      parameters: { max_length: 200 }
    });

    res.json({ result: response.generated_text });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

exports.api = functions.https.onRequest(app);