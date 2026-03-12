import "../layout.css";

function Breakpoints() {
  return (
    <div className="container">
      <h1>Responsive Breakpoints Demo</h1>
      <p style={{ textAlign: "center", marginBottom: "30px" }}>
        Resize the browser window to see layout changes
      </p>

      <div className="breakpoint-grid">
        <div className="bp-card">Box 1</div>
        <div className="bp-card">Box 2</div>
        <div className="bp-card">Box 3</div>
        <div className="bp-card">Box 4</div>
        <div className="bp-card">Box 5</div>
        <div className="bp-card">Box 6</div>
      </div>
    </div>
  );
}

export default Breakpoints;
