require("dotenv").config();

const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function askGemini(question, movies = []) {
  try {
    // Send only the first 100 movies to keep the prompt smaller
    const movieContext = movies
      .slice(0, 100)
      .map(
        (movie) => `
Title: ${movie.title}
Overview: ${movie.overview}
Genres: ${
          Array.isArray(movie.genres)
            ? movie.genres.map((g) => g.name).join(", ")
            : ""
        }
Rating: ${movie.vote_average}
Release: ${movie.release_date}
`
      )
      .join("\n");

    const prompt = `
You are MovieAI, an intelligent movie assistant.

Rules:
- Answer ONLY movie-related questions.
- Use the movie database below whenever possible.
- If the answer isn't available in the database, answer using your movie knowledge.
- Keep answers short, helpful, and well formatted.

========================
MOVIE DATABASE
========================

${movieContext}

========================
USER QUESTION
========================

${question}
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    return response.text;
  } catch (err) {
    console.error("Gemini Error:", err);

    return "Sorry, I couldn't generate a response right now.";
  }
}

module.exports = {
  askGemini,
};