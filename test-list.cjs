const { GoogleGenAI } = require("@google/genai");
require("dotenv").config();

async function listModels() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.log("No API key");
    return;
  }
  const client = new GoogleGenAI({ apiKey });
  try {
    const modelsResponse = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
    const data = await modelsResponse.json();
    console.log(data.models.map(m => m.name).join("\n"));
  } catch (e) {
    console.log(`❌ failed: ${e.message}`);
  }
}
listModels();
