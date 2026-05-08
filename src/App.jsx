import { useState, useMemo } from "react";
import useResponsive from './hooks/useResponsive';
import useTransmitter from './hooks/useTransmitter';

// Utils
import { textToMorse, morseToSignals } from "./utils/morseUtils";  // adjust filename

// Constants
import { TIMING, SOS_MORSE } from './constants/morseCode';  // adjust filename

// Components
import FlashlightOrb from './components/FlashlightOrb';
import SOSButton from './components/SOSButton';
import MessageInput from './components/MessageInput';
import TransmitBar from './components/TransmitBar';
import ProgressBar from './components/ProgressBar';
import QCodePanel from './components/QCodePanel';
import MorseReference from './components/MorseReference';
export default function App() {
  const { isMobile, isDesktop } = useResponsive();
  const { isTransmitting, isFlashOn, progress, transmit, stop } = useTransmitter();

  const [message, setMessage]   = useState("");
  const [loop,    setLoop]       = useState(false);
  const [isSOS,   setIsSOS]      = useState(false);
  const [activeTab, setActiveTab] = useState("transmit"); // "transmit" | "reference"

  const morse   = useMemo(() => (message ? textToMorse(message) : ""), [message]);
  const signals = useMemo(() => (morse   ? morseToSignals(morse) : []), [morse]);

  // ── handlers ──────────────────────────────
  const handleTransmit = () => {
    if (isTransmitting && !isSOS) { stop(); setIsSOS(false); return; }
    if (!message.trim()) return;
    if (isSOS) stop();
    setIsSOS(false);
    transmit(signals, loop);
  };

  const handleSOS = () => {
    if (isTransmitting && isSOS) { stop(); setIsSOS(false); return; }
    if (isTransmitting) stop();
    setIsSOS(true);
    transmit(morseToSignals(SOS_MORSE), true);
  };

  const handleQCode = (code) => {
    setMessage(code);
  };

  // ── background flash ──────────────────────
  const bgColor = isFlashOn ? "#fffbe0" : "#080808";
  const textColor = isFlashOn ? "#1a1000" : "#e0d8c8";

  // ── layout ────────────────────────────────
  const maxW = isDesktop ? 960 : 560;
  const pad  = isMobile ? "18px 16px" : "28px 24px";

  return (
    <div style={{
      minHeight:"100vh", background: bgColor,
      color: textColor, fontFamily:"'Courier New', monospace",
      transition:"background 0.06s, color 0.06s",
      display:"flex", flexDirection:"column", alignItems:"center",
    }}>
      <style>{`
        * { box-sizing: border-box; }
        @keyframes sosPulse {
          0%,100% { box-shadow:0 0 20px rgba(255,50,50,0.5); }
          50%      { box-shadow:0 0 45px rgba(255,50,50,0.85); }
        }
        @keyframes orbGlow {
          from { transform:scale(0.85); opacity:0.6; }
          to   { transform:scale(1);   opacity:1; }
        }
        textarea { -webkit-appearance:none; }
        button { -webkit-tap-highlight-color: transparent; }
        ::-webkit-scrollbar { width:4px; }
        ::-webkit-scrollbar-track { background:#111; }
        ::-webkit-scrollbar-thumb { background:#2a2a2a; border-radius:2px; }
      `}</style>

      {/* ── Header ── */}
      <header style={{
        width:"100%", borderBottom:"1px solid #161616",
        padding: isMobile ? "14px 16px" : "16px 32px",
        display:"flex", alignItems:"center", justifyContent:"space-between",
        background: isFlashOn ? "rgba(255,240,180,0.08)" : "rgba(10,10,10,0.95)",
        backdropFilter:"blur(10px)",
        position:"sticky", top: 0, zIndex: 100,
        transition:"background 0.06s",
      }}>
        <div>
          <div style={{ fontSize: 9, letterSpacing: 7, color:"#444", marginBottom: 2 }}>
            RADIO OPERATOR'S
          </div>
          <h1 style={{
            margin: 0, fontSize: isMobile ? 18 : 22,
            fontWeight: 900, letterSpacing: 3,
            color: isFlashOn ? "#3a2000" : "#f5d06e",
            textTransform:"uppercase", transition:"color 0.06s",
          }}>
            ⚡ Morse Flashlight
          </h1>
        </div>

        {/* Transmission status badge */}
        <div style={{
          padding:"5px 12px", borderRadius: 20,
          background: isTransmitting
            ? isSOS ? "#cc000020" : "#f5d06e18"
            : "#0e0e0e",
          border:"1px solid",
          borderColor: isTransmitting
            ? isSOS ? "#cc0000" : "#f5d06e44"
            : "#1e1e1e",
          fontSize: 9, letterSpacing: 3, textTransform:"uppercase",
          color: isTransmitting
            ? isSOS ? "#ff4444" : "#f5d06e"
            : "#333",
          animation: isTransmitting ? "sosPulse 1s infinite" : "none",
          display: "flex", alignItems:"center", gap: 6,
        }}>
          <span style={{
            width: 6, height: 6, borderRadius:"50%",
            background: isTransmitting
              ? isSOS ? "#ff4444" : "#f5d06e"
              : "#2a2a2a",
            display:"inline-block",
            boxShadow: isTransmitting && !isSOS ? "0 0 6px #f5d06e" : "none",
          }}/>
          {isTransmitting ? (isSOS ? "SOS" : "TX") : "IDLE"}
        </div>
      </header>

      {/* ── Main content ── */}
      <main style={{
        width:"100%", maxWidth: maxW,
        padding: pad, display:"flex",
        flexDirection: isDesktop ? "row" : "column",
        gap: isDesktop ? 32 : 20, alignItems: isDesktop ? "flex-start" : "center",
      }}>

        {/* ── LEFT COLUMN: Orb + SOS ── */}
        <div style={{
          display:"flex", flexDirection:"column",
          alignItems:"center", gap: 20,
          flexShrink: 0,
          width: isDesktop ? 220 : "100%",
        }}>
          <FlashlightOrb isOn={isFlashOn} isMobile={isMobile} />
          <SOSButton isActive={isTransmitting && isSOS} onClick={handleSOS} isMobile={isMobile} />

          {/* Timing legend */}
          <div style={{
            display:"grid", gridTemplateColumns:"1fr 1fr",
            gap: 4, width:"100%", maxWidth: 200,
          }}>
            {[
              ["·  DOT",  `${TIMING.DOT}ms`],
              ["—  DASH", `${TIMING.DASH}ms`],
              ["CHAR GAP",`${TIMING.CHAR_GAP}ms`],
              ["WORD GAP",`${TIMING.WORD_GAP}ms`],
            ].map(([label, val]) => (
              <div key={label} style={{
                background:"#0e0e0e", borderRadius: 3, padding:"5px 8px",
                display:"flex", flexDirection:"column", gap: 1,
              }}>
                <span style={{ fontSize: 8, letterSpacing: 2, color:"#333" }}>{label}</span>
                <span style={{ fontSize: 11, color:"#f5d06e", letterSpacing: 1 }}>{val}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── RIGHT COLUMN: Controls ── */}
        <div style={{
          flex: 1, display:"flex", flexDirection:"column",
          gap: 18, width: isDesktop ? undefined : "100%",
          alignItems:"stretch",
        }}>

          {/* Tab nav (mobile/tablet only) */}
          {!isDesktop && (
            <div style={{ display:"flex", gap: 0, borderRadius: 4, overflow:"hidden", border:"1px solid #1e1e1e" }}>
              {["transmit","reference"].map((tab) => (
                <button key={tab} onClick={() => setActiveTab(tab)} style={{
                  flex: 1, padding:"10px 0",
                  background: activeTab === tab ? "#131313" : "#0a0a0a",
                  color: activeTab === tab ? "#f5d06e" : "#444",
                  border:"none", fontFamily:"'Courier New', monospace",
                  fontSize: 10, letterSpacing: 4, textTransform:"uppercase",
                  cursor:"pointer", borderBottom: activeTab === tab ? "2px solid #f5d06e" : "2px solid transparent",
                  touchAction:"manipulation",
                }}>
                  {tab}
                </button>
              ))}
            </div>
          )}

          {/* Transmit panel */}
          {(isDesktop || activeTab === "transmit") && (
            <>
              <MessageInput
                message={message}
                morse={morse}
                onChange={setMessage}
                isMobile={isMobile}
              />

              <TransmitBar
                isTransmitting={isTransmitting}
                isSOS={isSOS}
                loop={loop}
                onLoopToggle={() => setLoop((l) => !l)}
                onTransmit={handleTransmit}
                canTransmit={!!message.trim()}
                isMobile={isMobile}
              />

              <ProgressBar
                progress={progress}
                isTransmitting={isTransmitting}
                isSOS={isSOS}
                morse={morse}
              />

              <QCodePanel
                activeMessage={message}
                onSelect={handleQCode}
                isMobile={isMobile}
              />
            </>
          )}

          {/* Reference panel */}
          {(isDesktop || activeTab === "reference") && (
            <MorseReference isMobile={isMobile} />
          )}
        </div>
      </main>

      {/* ── Footer ── */}
      <footer style={{
        width:"100%", textAlign:"center",
        padding: "14px 16px",
        fontSize: 9, letterSpacing: 4, color:"#2a2a2a",
        borderTop:"1px solid #111", marginTop:"auto",
      }}>
        ITU STANDARD TIMING · MORSE FLASHLIGHT · {new Date().getFullYear()}
      </footer>
    </div>
  );
}