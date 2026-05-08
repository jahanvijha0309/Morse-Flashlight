import { Q_CODES, CATEGORY_COLORS } from '../constants/qCodes';

export default function QCodePanel({ activeMessage, onSelect, isMobile }) {
  const active = Q_CODES.find((q) => q.code === activeMessage);
  return (
    <div style={{ width:"100%" }}>
      <div style={{
        fontSize: 10, letterSpacing: 5, color:"#555",
        marginBottom: 10, textTransform:"uppercase",
        fontFamily:"'Courier New', monospace",
      }}>
        Q-Codes Quick Access
      </div>
      <div style={{
        display:"grid",
        gridTemplateColumns: isMobile ? "repeat(3, 1fr)" : "repeat(4, 1fr)",
        gap: 7,
      }}>
        {Q_CODES.map(({ code, category }) => {
          const isSelected = activeMessage === code;
          const accent = CATEGORY_COLORS[category] ?? "#f5d06e";
          return (
            <button
              key={code}
              onClick={() => onSelect(code)}
              title={Q_CODES.find((q) => q.code === code).meaning}
              style={{
                padding: isMobile ? "9px 4px" : "10px 8px",
                borderRadius: 4,
                border:`1px solid ${isSelected ? accent + "60" : "#1e1e1e"}`,
                background: isSelected ? accent + "14" : "#0e0e0e",
                color: isSelected ? accent : "#666",
                fontFamily:"'Courier New', monospace",
                fontSize: isMobile ? 12 : 13,
                letterSpacing: 2,
                fontWeight: 700,
                cursor:"pointer",
                transition:"all 0.15s",
                touchAction:"manipulation",
                WebkitTapHighlightColor:"transparent",
              }}
            >
              {code}
            </button>
          );
        })}
      </div>
      {active && (
        <div style={{
          marginTop: 10, fontSize: 12, color:"#666",
          fontFamily:"'Courier New', monospace", letterSpacing: 1,
          display:"flex", alignItems:"center", gap: 8,
        }}>
          <span style={{ color: CATEGORY_COLORS[active.category], fontWeight:700 }}>
            {active.code}
          </span>
          <span>→ {active.meaning}</span>
        </div>
      )}
    </div>
  );
}