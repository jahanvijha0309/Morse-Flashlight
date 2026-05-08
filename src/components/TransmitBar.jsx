export default function TransmitBar({ isTransmitting, isSOS, loop, onLoopToggle, onTransmit, canTransmit, isMobile }) {
  return (
    <div style={{
      display:"flex", gap: 14, alignItems:"center",
      flexWrap:"wrap", justifyContent:"center",
    }}>
      <button
        onClick={onTransmit}
        disabled={!canTransmit && !isTransmitting}
        style={{
          padding: isMobile ? "13px 28px" : "13px 38px",
          borderRadius: 4,
          border:"2px solid",
          borderColor: isTransmitting && !isSOS ? "#f5d06e" : "#3a3a3a",
          background: isTransmitting && !isSOS
            ? "linear-gradient(135deg, #c8a800, #f5d06e)"
            : "#111",
          color: isTransmitting && !isSOS ? "#0a0a0a" : "#e0d8c8",
          fontSize: isMobile ? 13 : 14,
          fontWeight: 800,
          letterSpacing: 4,
          fontFamily:"'Courier New', monospace",
          cursor: canTransmit || isTransmitting ? "pointer" : "not-allowed",
          textTransform:"uppercase",
          transition:"all 0.2s",
          opacity: !canTransmit && !isTransmitting ? 0.35 : 1,
          boxShadow: isTransmitting && !isSOS ? "0 0 18px rgba(245,208,110,0.35)" : "none",
          touchAction:"manipulation",
          WebkitTapHighlightColor:"transparent",
        }}
      >
        {isTransmitting && !isSOS ? "■ STOP" : "▶ TRANSMIT"}
      </button>

      <label style={{
        display:"flex", alignItems:"center", gap: 9,
        cursor:"pointer", userSelect:"none",
        fontSize: 11, letterSpacing: 3,
        color: loop ? "#f5d06e" : "#555",
        fontFamily:"'Courier New', monospace",
        touchAction:"manipulation",
      }}>
        <div
          onClick={onLoopToggle}
          style={{
            width: 40, height: 22, borderRadius: 11,
            background: loop ? "#f5d06e" : "#1e1e1e",
            border:"1px solid #333", position:"relative",
            transition:"background 0.25s", cursor:"pointer",
            flexShrink: 0,
          }}
        >
          <div style={{
            position:"absolute", top: 3,
            left: loop ? 19 : 3,
            width: 14, height: 14, borderRadius:"50%",
            background: loop ? "#0a0a0a" : "#444",
            transition:"left 0.25s",
          }}/>
        </div>
        LOOP
      </label>
    </div>
  );
}