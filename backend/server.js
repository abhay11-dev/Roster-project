import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import dotenv from "dotenv";
import { google } from "googleapis";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();
const app = express();
app.use(cors());
app.use(bodyParser.json());

// Google Sheets setup
const auth = new google.auth.JWT(
  process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
  null,
  process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, "\n"),
  ["https://www.googleapis.com/auth/spreadsheets.readonly"]
);
const sheets = google.sheets({ version: "v4", auth });
const SPREADSHEET_ID = process.env.GOOGLE_SHEET_ID;

// Gemini setup
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// ✅ Route: fetch roster from sheet
app.get("/api/roster", async (req, res) => {
  try {
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: SPREADSHEET_ID,
      range: "Sheet1",
    });

    const rows = response.data.values;
    if (!rows || rows.length === 0) {
      return res.json({ roster: [] });
    }

    res.json({ roster: rows });
  } catch (error) {
    console.error("Error fetching sheet data:", error);
    res.status(500).json({ error: "Failed to fetch roster" });
  }
});

// ✅ Route: explain roster in given language
app.post("/api/roster/explain", async (req, res) => {
  try {
    const { language } = req.body;

    const sheetData = await sheets.spreadsheets.values.get({
      spreadsheetId: SPREADSHEET_ID,
      range: "Sheet1",
    });

    const rows = sheetData.data.values || [];
const prompt = `
You are a professional data analyst and multilingual assistant.

You are given a Google Sheet roster in JSON format. 
- The first row represents the headers (column names). 
- The following rows represent the data entries.

Here is the roster data:
${JSON.stringify(rows)}

Your tasks:
1. Begin with a concise summary of what this roster represents (e.g., employee list, student roster, etc.).
2. Provide a clear, human-friendly explanation of the data:
   - Describe each entry individually using Name and Age.
   - Highlight special or placeholder entries such as "New joinee", "Check joinee", or "New test data".
   - Point out any inconsistencies (extra spaces, unexpected characters, unusual ages, missing fields).
3. After reviewing all entries, give a structured overall interpretation of what the roster suggests.
4. Ensure the final explanation is written in natural, fluent ${language}, with complete sentences.
5. Do not use bullet points, numbering, or markdown symbols — the explanation should read like a well-written narrative.

Output requirement:
- Write in clear, professional language.
- Maintain readability for non-technical users.
- Keep the explanation factual and avoid adding extra assumptions beyond the given data.
`;



    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const result = await model.generateContent(prompt);
    const response = await result.response;
    let explanation = response.text();

    // 🧹 Cleanup unwanted markdown/characters
    explanation = explanation
      .replace(/\*\*/g, "") // remove bold markers
      .replace(/\*/g, "") // remove bullet markers
      .replace(/^\s*[-•]\s*/gm, "") // remove - or • list bullets
      .replace(/\n{2,}/g, "\n"); // normalize line breaks

    res.json({ explanation });
  } catch (error) {
    console.error("Error generating explanation:", error);
    res.status(500).json({ error: "Failed to generate explanation" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 Server running on http://localhost:${PORT}`)
);
