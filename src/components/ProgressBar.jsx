export default function ProgressBar({ progress, isTransmitting, isSOS,  }) {
  if (!isTransmitting || isSOS) return null;
  return (
    <div style={{ width:"100%" }}>
      <div style={{
        display:"flex", justifyContent:"space-between",
        fontSize: 9, letterSpacing: 3, color:"#444",
        marginBottom: 5, fontFamily:"'Courier New', monospace",
      }}>
        <span>TRANSMITTING</span>
        <span>{progress}%</span>
      </div>
      <div style={{ height: 3, background:"#181818", borderRadius: 2, overflow:"hidden" }}>
        <div style={{
          height:"100%", width:`${progress}%`,
          background:"linear-gradient(90deg, #c8a800, #f5d06e)",
          borderRadius: 2, transition:"width 0.1s linear",
        }}/>
      </div>
    </div>
  );
}