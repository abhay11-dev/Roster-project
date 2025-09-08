import axios from "axios";

export async function fetchRoster() {
  const res = await axios.get("http://localhost:5000/api/roster");
  return res.data.roster;
}

export async function fetchRosterExplanation(lang = "en") {
  const res = await axios.post("http://localhost:5000/api/roster/explain", {
    language: lang,
  });
  return res.data;
}
