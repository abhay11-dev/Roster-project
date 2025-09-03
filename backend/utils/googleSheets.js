const { google } = require("googleapis");

const auth = new google.auth.JWT(
  process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
  null,
  process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, "\n"),
  ["https://www.googleapis.com/auth/spreadsheets.readonly"]
);

const sheets = google.sheets({ version: "v4", auth });

async function getRoster() {
  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: process.env.GOOGLE_SHEET_ID,
    range: "Sheet1!A:B" // adjust your sheet and range
  });

  const rows = response.data.values;
  if (!rows || rows.length === 0) return [];

  return rows.map(([name, shift]) => ({ name, shift }));
}

module.exports = { getRoster };
