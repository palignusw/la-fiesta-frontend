"use client";

import { useState } from "react";
import type { CSSProperties } from "react";

export default function WinterAtmosphere() {
  const [snowing, setSnowing] = useState(true);
  const label = snowing ? "თოვლის გამორთვა" : "თოვლის ჩართვა";
  return (
    <>
      <div className="winter-announcement">
        <span className="winter-announcement-star" aria-hidden="true">✦</span>
        <span>გილოცავთ ახალ წელს! <span className="winter-announcement-extra">სითბოთი და სიყვარულით — ლა ფიესტა</span></span>
        <button type="button" className="winter-snow-toggle" onClick={() => setSnowing(!snowing)} aria-pressed={snowing} aria-label={label} title={label}>
          <span aria-hidden="true">❄</span>
        </button>
      </div>
      <div className="winter-corners" aria-hidden="true"><span /><span /></div>
      <div className="winter-snow" aria-hidden="true" hidden={!snowing}>
        {Array.from({ length: 32 }, (_, i) => (
          <span key={i} style={{
            "--snow-left": `${(i * 37 + 7) % 100}%`,
            "--snow-delay": `${-i * 1.7}s`,
            "--snow-duration": `${17 + (i % 7) * 3}s`,
            "--snow-size": `${i % 4 === 0 ? 14 : 6}px`,
          } as CSSProperties}>{i % 4 === 0 ? "❄" : "•"}</span>
        ))}
      </div>
    </>
  );
}
