import { useState } from "react";
import { MORSE_MAP } from '../constants/morseCode';

export default function MorseReference({ isMobile }) {
  const [open, setOpen] = useState(false);
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  const digits  = "0123456789".split("");

  return (
    <div style={{ width:"100%", borderTop:"1px solid #161616", paddingTop: 16 }}>
      <button
        onClick={() => setOpen((o) => !o)}
        style={{
          background:"none", border:"none", cursor:"pointer",
          color:"#444", fontSize: 10, letterSpacing: 5,
          fontFamily:"'Courier New', monospace", textTransform:"uppercase",
          display:"flex", alignItems:"center", gap: 8,
          padding: 0, touchAction:"manipulation",
          WebkitTapHighlightColor:"transparent",
        }}
      >
        {open ? "▲" : "▼"} Morse Reference Chart
      </button>
      {open && (
        <div style={{ marginTop: 12 }}>
          {[letters, digits].map((group, gi) => (
            <div key={gi} style={{
              display:"grid",
              gridTemplateColumns: isMobile ? "repeat(4, 1fr)" : "repeat(6, 1fr)",
              gap: 5, marginBottom: gi === 0 ? 10 : 0,
            }}>
              {group.map((ch) => (
                <div key={ch} style={{
                  background:"#0d0d0d", borderRadius: 3,
                  padding:"6px 6px 5px",
                  display:"flex", flexDirection:"column",
                  alignItems:"center", gap: 2,
                }}>
                  <span style={{ color:"#f5d06e", fontWeight: 700, fontSize: 13, fontFamily:"'Courier New', monospace" }}>
                    {ch}
                  </span>
                  <span style={{ color:"#555", fontSize: 10, letterSpacing: 2, fontFamily:"'Courier New', monospace" }}>
                    {MORSE_MAP[ch]}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}