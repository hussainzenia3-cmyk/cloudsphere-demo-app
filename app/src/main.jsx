import React from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

function App() {
  return (
    <main className="container">
      <div className="card">
        <div className="icon">✓</div>
        <p className="tag">CLOUDSPHERE DEPLOYMENT</p>
        <h1>App Deployed Successfully!</h1>
        <p className="description">
          Your React application is now running on CloudSphere Private Cloud.
        </p>
        <div className="status">
          <span className="dot"></span>
          Application is Live
        </div>
        <p className="footer">Powered by CloudSphere</p>
      </div>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
