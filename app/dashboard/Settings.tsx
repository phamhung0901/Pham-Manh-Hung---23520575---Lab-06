'use client';

import { useState, useEffect } from "react";

export default function Settings() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <div className="card" style={{ marginTop: "1rem" }}>
      <h3>Settings (Client Component)</h3>
      <p className="muted">Toggle dark/light (local state).</p>
      <div className="flex">
        <button className="btn" onClick={() => setTheme("light")} disabled={theme === "light"}>Light</button>
        <button className="btn" onClick={() => setTheme("dark")} disabled={theme === "dark"}>Dark</button>
        <span className="muted">Theme: {theme}</span>
      </div>
    </div>
  );
}
