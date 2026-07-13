const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function generateMovieResponse(message) {
  const text = message.toLowerCase().trim();

  // -----------------------------
  // Detect recommendation intent
  // -----------------------------
  const wantsRecommendation =
    text.includes("recommend") ||
    text.includes("suggest") ||
    text.includes("best") ||
    text.includes("top") ||
    text.includes("list");

  // -----------------------------
  // Detect movie genre
  // -----------------------------
  const genres = [
    "sci fi",
    "sci-fi",
    "science fiction",
    "horror",
    "action",
    "comedy",
    "romance",
    "thriller",
    "drama",
    "crime",
    "adventure",
    "fantasy",
    "animation",
    "mystery",
    "family",
    "war",
    "western",
    "documentary",
    "biography",
    "history",
    "sport",
    "musical",
    "music"
  ];

  let genre = null;

  for (const g of genres) {
    if (text.includes(g)) {
      genre = g;
      break;
    }
  }

  let prompt = "";

  // ==========================================================
  // CASE 1 : Recommend Movies
  // ==========================================================

  if (wantsRecommendation && genre) {

    prompt = `
You are Movie AI.

The user asked:

"${message}"

Return ONLY a numbered list.

Format:

Top ${genre} Movies

1. Movie Name (Year) ⭐ IMDb
2. Movie Name (Year) ⭐ IMDb
3. Movie Name (Year) ⭐ IMDb
4. Movie Name (Year) ⭐ IMDb
5. Movie Name (Year) ⭐ IMDb

Rules:
- Recommend REAL movies only.
- No descriptions.
- No introductions.
- No paragraphs.
- No bullet points.
- No extra text.
`;

  }

  // ==========================================================
  // CASE 2 : Explain Genre
  // ==========================================================

  else if (genre) {

    prompt = `
Explain "${genre}" movies.

Reply in ONLY TWO short sentences.

Example:

Sci-Fi movies are films based on futuristic science,
space exploration, advanced technology,
robots, aliens or time travel.

They often combine adventure,
action, mystery and imagination.

Do NOT recommend movies.
`;

  }

  // ==========================================================
  // CASE 3 : Everything Else
  // ==========================================================

  else {

    prompt = `
You are Movie AI.

Answer the following user question briefly.

User:
${message}

Keep the answer under 80 words.
`;

  }

  try {

    console.log("==================================");
    console.log("USER:", message);
    console.log("GENRE:", genre);
    console.log("RECOMMEND:", wantsRecommendation);
    console.log("==================================");

    const model = process.env.GEMINI_MODEL || "gemini-3.5-flash";

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });

    // Some SDK responses may nest the text differently; prefer `response.text` but
    // fall back safely to other known shapes.
    if (response && typeof response.text === 'string') return response.text;
    if (response && response.output && typeof response.output[0]?.content?.[0]?.text === 'string') {
      return response.output[0].content[0].text;
    }

    return JSON.stringify(response);

  } catch (err) {

    console.error("========== GEMINI ERROR ==========");
    console.error(err);

    throw err;

  }

}

module.exports = {
  generateMovieResponse,
};