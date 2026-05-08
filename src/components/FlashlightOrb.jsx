export default function FlashlightOrb({ isOn, isMobile }) {
  const size = isMobile ? 130 : 170;
  return (
    <div style={{ position:"relative", display:"flex", alignItems:"center", justifyContent:"center" }}>
      {isOn && (
        <>
          <div style={{
            position:"absolute", borderRadius:"50%",
            width: size + 100, height: size + 100,
            background:"radial-gradient(circle, rgba(255,220,50,0.18) 0%, transparent 70%)",
            pointerEvents:"none", animation:"orbGlow 0.15s ease-out",
          }}/>
          <div style={{
            position:"absolute", borderRadius:"50%",
            width: size + 200, height: size + 200,
            background:"radial-gradient(circle, rgba(255,180,0,0.07) 0%, transparent 60%)",
            pointerEvents:"none",
          }}/>
        </>
      )}
      <div style={{
        width: size, height: size, borderRadius:"50%",
        background: isOn
          ? "radial-gradient(circle at 38% 32%, #ffffff 0%, #ffe680 30%, #ffcc00 60%, #ff9500 100%)"
          : "radial-gradient(circle at 38% 32%, #2e2a18 0%, #1a160a 55%, #080600 100%)",
        boxShadow: isOn
          ? `0 0 50px 30px rgba(255,210,40,0.55), 0 0 100px 60px rgba(255,160,0,0.2), 0 0 0 5px #ffcc00`
          : "0 0 0 3px #1e1a08, inset 0 3px 12px rgba(0,0,0,0.9)",
        transition:"all 0.06s ease",
        display:"flex", alignItems:"center", justifyContent:"center",
        fontSize: isMobile ? 52 : 68,
        filter: isOn ? "brightness(1.15)" : "brightness(0.5)",
        userSelect:"none", flexShrink: 0,
      }}>
        🔦
      </div>
    </div>
  );
}