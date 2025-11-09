import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pkg from "pg";
import { GoogleGenerativeAI } from "@google/generative-ai";
import morgan from "morgan";
import logger from "./logger.js";

dotenv.config();
const { Pool } = pkg;

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan("combined", {
  stream: { write: (msg) => logger.info(msg.trim()) }
}));

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

app.post("/evaluate", async (req, res) => {
  try {
    const { username, businessLogic, fieldData } = req.body;

    logger.info("Received /evaluate request", { username, businessLogicLength: (businessLogic || "").length });

    if (!username || !businessLogic || !fieldData) {
      logger.warn("Bad request to /evaluate - missing fields", { username });
      return res.status(400).json({ error: "Missing required fields" });
    }

    const prompt = `
You are a business logic evaluator AI.
You will be given:
1. A business logic description.
2. A field mapping JSON.

Your task:
- Evaluate how clearly and correctly the business logic defines workflow.
- Score the logic from 0 to 10.
- Provide clear helpful feedback under 150 words.

Return ONLY valid JSON. Do NOT include backticks or code fences.

Format:
{"score": <number>, "feedback": "<text>"}

Business Logic:
${businessLogic}
z
Field Data:
${JSON.stringify(fieldData)}
`;

    logger.debug("Sending prompt to Gemini model (truncated)");
    const result = await model.generateContent(prompt);

    let responseText = result.response.text();

    responseText = responseText
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const parsed = JSON.parse(responseText);

    await pool.query(
      "INSERT INTO leaderboard (username, score) VALUES ($1, $2)",
      [username, parsed.score]
    );

    logger.info("Saved score to leaderboard", { username, score: parsed.score });

    return res.json(parsed);

  } catch (err) {
    logger.error("Error in /evaluate", { message: err.message, stack: err.stack });
    return res.status(500).json({ error: err.message });
  }
});


app.get("/leaderboard", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT username, score, created_at FROM leaderboard ORDER BY score DESC LIMIT 10"
    );
    logger.info("Leaderboard requested", { rows: result.rowCount });
    res.json(result.rows);
  } catch (err) {
    logger.error("Error fetching leaderboard", { message: err.message });
    res.status(500).json({ error: "Failed to fetch leaderboard" });
  }
});


app.listen(process.env.PORT, () => {
  logger.info(`Backend running at http://localhost:${process.env.PORT}`);
});
