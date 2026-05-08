export default function SOSButton({ isActive, onClick, isMobile }) {
  return (
    <button onClick={onClick} style={{
      padding: isMobile ? "14px 40px" : "14px 52px",
      borderRadius: 3,
      border: "2.5px solid",
      borderColor: isActive ? "#ff3b3b" : "#8b1a1a",
      background: isActive
        ? "linear-gradient(135deg, #cc1a1a, #ff3b3b)"
        : "transparent",
      color: isActive ? "#fff" : "#ff4444",
      fontSize: isMobile ? 20 : 22,
      fontWeight: 900,
      letterSpacing: 8,
      fontFamily:"'Courier New', monospace",
      cursor:"pointer",
      textTransform:"uppercase",
      transition:"all 0.2s",
      animation: isActive ? "sosPulse 0.9s ease-in-out infinite" : "none",
      boxShadow: isActive ? "0 0 24px rgba(255,50,50,0.5)" : "none",
      touchAction:"manipulation",
      WebkitTapHighlightColor:"transparent",
      minWidth: isMobile ? 180 : 220,
    }}>
      {isActive ? "■ STOP SOS" : "⚡ SOS"}
    </button>
  );
}