"use client";

import { useState } from "react";
import type { CSSProperties } from "react";

export default function WinterAtmosphere() {
  const [snowing, setSnowing] = useState(true);

  return (
    <>
      <div className="winter-snow" aria-hidden="true" hidden={!snowing}>
        {Array.from({ length: 24 }, (_, i) => (
          <span
            key={i}
            style={{
              "--snow-left": `${(i * 37 + 7) % 100}%`,
              "--snow-delay": `${-i * 1.7}s`,
              "--snow-duration": `${17 + (i % 7) * 3}s`,
              "--snow-size": `${i % 4 === 0 ? 13 : 5}px`,
            } as CSSProperties}
          >{i % 4 === 0 ? "❄" : "•"}</span>
        ))}
      </div>
      <button
        type="button"
        className="winter-snow-toggle"
        aria-pressed={snowing}
        aria-label={snowing ? "თოვლის გამორთვა" : "თოვლის ჩართვა"}
        onClick={() => setSnowing(!snowing)}
      >
        <span aria-hidden="true">❄</span>
        {snowing ? "თოვლის გამორთვა" : "თოვლის ჩართვა"}
      </button>
    </>
  );
}
