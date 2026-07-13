const express = require("express");
const axios = require("axios");
const movieService = require("../services/movieService");

const router = express.Router();

// Greeting words
const greetings = [
    "hi",
    "hello",
    "hey",
    "good morning",
    "good afternoon",
    "good evening",
    "hii",
    "hiii"
];

// Movie related keywords
const movieKeywords = [
    "movie",
    "movies",
    "film",
    "films",
    "recommend",
    "recommendation",
    "suggest",
    "best",
    "top",
    "action",
    "comedy",
    "horror",
    "thriller",
    "romance",
    "romantic",
    "crime",
    "drama",
    "family",
    "animation",
    "anime",
    "adventure",
    "sci-fi",
    "science fiction",
    "fantasy",
    "actor",
    "actress",
    "director",
    "netflix",
    "marvel",
    "dc"
];

// Fallback replies
function chooseMockReply() {
    const replies = [
        "🎬 Sorry, I couldn't connect to the AI right now. Try asking again.",
        "⚠️ AI service is temporarily unavailable.",
        "Please try again in a few moments."
    ];

    return replies[Math.floor(Math.random() * replies.length)];
}

router.post("/", async (req, res) => {

    try {

        const { message } = req.body;

        if (!message || message.trim() === "") {
            return res.status(400).json({
                reply: "Message is required."
            });
        }

        const text = message.trim().toLowerCase();

        // Greeting
        if (greetings.includes(text)) {

            return res.json({
                reply:
`👋 Hello!

I'm **MovieGPT**, your AI Movie Assistant.

I can help you with:

🎬 Movie Recommendations

⭐ IMDb Top Movies

🔥 Trending Movies

🎭 Movies by Genre

🎥 Movie Details

👨‍🎤 Actor Information

❓ General Questions

How can I help you today?`
            });

        }

        // Detect movie query
        const isMovieQuery = movieKeywords.some(word =>
            text.includes(word)
        );

        // Use local movie recommendation
        if (isMovieQuery) {

            try {

                const movies = await movieService.recommendMovies(message, 5);

                if (movies && movies.length > 0) {

                    return res.json({

                        reply:
`🎬 Top ${movies.length} Movie Recommendations

${movies.map((movie, index) =>
`${index + 1}. ${movie}`
).join("\n")}

🍿 Enjoy your movie!`

                    });

                }

            }

            catch (err) {

                console.log("Movie Service:", err.message);

            }

        }

        // OpenRouter AI
        const apiKey = process.env.OPENROUTER_API_KEY;

        if (!apiKey) {

            return res.json({

                reply:
"⚠️ OPENROUTER_API_KEY not found inside your .env file."

            });

        }

        const response = await axios.post(

            "https://openrouter.ai/api/v1/chat/completions",

            {

                model:
                    process.env.OPENROUTER_MODEL ||
                    "openai/gpt-3.5-turbo",

                messages: [

                    {

                        role: "system",

                        content: `You are MovieGPT.

You are a friendly AI assistant.

Rules:

1. Greet users politely.

2. Answer normal questions.

3. Recommend movies when asked.

4. Explain movie stories without spoilers.

5. Give well formatted answers.

6. Use bullet points whenever possible.

7. If someone asks about programming,
answer like ChatGPT.

8. If someone asks about science,
math,
history,
technology,
answer correctly.

9. Keep responses friendly and professional.`

                    },

                    {

                        role: "user",

                        content: message

                    }

                ],

                temperature: 0.7,

                max_tokens: Number(
                    process.env.OPENROUTER_MAX_TOKENS || 600
                )

            },

            {

                headers: {

                    Authorization: `Bearer ${apiKey}`,

                    "Content-Type": "application/json"

                },

                timeout: 20000

            }

        );

        const reply = response?.data?.choices?.[0]?.message?.content;

        if (reply) {

            return res.json({

                reply

            });

        }

        return res.json({

            reply: chooseMockReply()

        });

    }

    catch (error) {

        console.error(

            error.response?.data ||

            error.message ||

            error

        );

        const status = error.response?.status;

        if (status === 429) {

            return res.json({

                reply:
"⚠️ AI quota exceeded. Please try again later."

            });

        }

        if (status === 401 || status === 403) {

            return res.json({

                reply:
"⚠️ Invalid OpenRouter API key."

            });

        }

        if (status === 503) {

            return res.json({

                reply:
"⚠️ AI service is temporarily unavailable."

            });

        }

        return res.json({

            reply: chooseMockReply()

        });

    }

});

module.exports = router;