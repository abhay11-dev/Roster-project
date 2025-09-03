import axios from "axios";

export async function fetchRoster() {
  const res = await axios.get("http://localhost:5000/api/roster");
  return res.data;
}

export async function fetchRosterExplanation(lang = "en") {
  const res = await axios.get(`http://localhost:5000/api/roster/explain?lang=${lang}`);
  return res.data;
}
