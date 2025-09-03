const GenerateButton = ({ onClick, loading }) => (
  <button onClick={onClick} disabled={loading}>
    {loading ? "Generating..." : "Generate Roster"}
  </button>
);

export default GenerateButton;
