export default function MessageInput({ message, morse, onChange, isMobile }) {
  return (
    <div style={{ width:"100%" }}>
      <label style={{
        fontSize: 10, letterSpacing: 5, color:"#666",
        display:"block", marginBottom: 7, textTransform:"uppercase",
      }}>
        Message
      </label>
      <textarea
        value={message}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Type your message here..."
        rows={isMobile ? 2 : 3}
        style={{
          width:"100%", boxSizing:"border-box",
          background:"#0e0e0e", border:"1px solid #2a2a2a",
          borderRadius: 4, color:"#e8e0d0",
          fontFamily:"'Courier New', monospace",
          fontSize: isMobile ? 16 : 17, padding:"12px 14px",
          resize:"none", outline:"none",
          caretColor:"#f5d06e", lineHeight: 1.5,
          transition:"border-color 0.2s",
        }}
        onFocus={(e) => (e.target.style.borderColor = "#f5d06e44")}
        onBlur={(e) => (e.target.style.borderColor = "#2a2a2a")}
      />
      {morse && (
        <div style={{
          marginTop: 8, padding:"10px 14px",
          background:"#090909", border:"1px solid #1e1e1e",
          borderRadius: 4, fontSize: isMobile ? 13 : 15,
          letterSpacing: 4, color:"#f5d06e",
          wordBreak:"break-all", lineHeight: 2.2,
          fontFamily:"'Courier New', monospace",
          maxHeight: isMobile ? 80 : 110, overflowY:"auto",
        }}>
          {morse}
        </div>
      )}
    </div>
  );
}