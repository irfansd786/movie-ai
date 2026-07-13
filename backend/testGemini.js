const { GoogleGenAI } = require("@google/genai");
require("dotenv").config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function test() {
  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash",
    contents: "What is Python?",
  });

  console.log(response);
}

test();