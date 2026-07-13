const { generateMovieResponse } = require("../services/geminiService");

const chat = async (req, res) => {
  try {
    const { message } = req.body;

    console.log("Message:", message);

    const reply = await generateMovieResponse(message);

    res.json({ reply });

  } catch (err) {
    console.error("===== BACKEND ERROR =====");
    console.error(err);
    console.error(err.stack);

    res.status(500).json({
      reply: err.message,
    });
  }
};

module.exports = { chat };