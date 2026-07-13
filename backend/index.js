const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const moviesRouter = require("./routes/movies");
const chatRouter = require("./routes/chats");

app.use("/api/movies", moviesRouter);
app.use("/api/chat", chatRouter);

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Movie AI Backend Running 🚀"
    });
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log('GEMINI_MODEL:', process.env.GEMINI_MODEL || '<unset>');
});