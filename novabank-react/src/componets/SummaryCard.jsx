function SummaryCard({ label, amount, accentColor }) {
  console.log(`Rendering SummaryCard for ${label}, Amount: ${amount}, Accent Color: ${accentColor}`); // Debugging render behavior
  return (
    <div
      style={{
        flex: 1,
        padding: "14px",
        borderRadius: "8px",
        border: "1px solid #cbd5e1",
        backgroundColor: "#f8fafc"
      }}
    >
      <span style={{ fontSize: "0.85rem", color: "#475569" }}>{label}</span>
      <h3 style={{ margin: "6px 0 0", color: accentColor }}>₹{amount.toLocaleString("en-IN")}</h3>
    </div>
  );
}

export default SummaryCard;