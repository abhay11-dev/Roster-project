const RosterDisplay = ({ roster, explanation }) => {
  if (!roster) return null;
  return (
    <div style={{ marginTop: "2rem" }}>
      <h2>Roster</h2>
      <pre>{JSON.stringify(roster, null, 2)}</pre>
      <h2>Japanese Explanation</h2>
      <p>{explanation}</p>
    </div>
  );
};

export default RosterDisplay;
