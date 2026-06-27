"use client";

import "./LegacyRedirect.css";
import { useEffect } from "react";

export default function LegacyRedirect({ section, label }) {
  const target = `../#${section}`;

  useEffect(() => {
    window.location.replace(target);
  }, [target]);

  return (
    <main className="legacy-redirect">
      <a className="legacy-brand" href="../">
        TPG
      </a>
      <div>
        <p>Textile Partners Group</p>
        <h1>Taking you to {label}.</h1>
        <a href={target}>Continue ↗</a>
      </div>
    </main>
  );
}
