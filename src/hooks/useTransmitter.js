import { useState, useRef, useCallback } from "react";
import { TIMING } from '../constants/morseCode';

export default function useTransmitter() {
  const [isTransmitting, setIsTransmitting] = useState(false);
  const [isFlashOn,      setIsFlashOn]      = useState(false);
  const [signalIndex,    setSignalIndex]    = useState(-1);
  const [totalSigs,      setTotalSigs]      = useState(0);
  const timers  = useRef([]);
  const loopRef = useRef(false);

  const clearTimers = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  const push = (fn, delay) => { timers.current.push(setTimeout(fn, delay)); };

  const runOnce = useCallback((signals, onDone) => {
    let t = 0;
    signals.forEach((sig, i) => {
      push(() => { setSignalIndex(i); setIsFlashOn(sig.type === "flash"); }, t);
      t += sig.duration;
    });
    push(() => { setIsFlashOn(false); setSignalIndex(-1); onDone(); }, t);
  }, []);

  const transmit = useCallback((signals, loop = false) => {
    clearTimers();
    loopRef.current = loop;
    setTotalSigs(signals.length);
    setIsTransmitting(true);
    setIsFlashOn(false);
    const run = () => runOnce(signals, () => {
      if (loopRef.current) push(run, TIMING.LOOP_PAUSE);
      else setIsTransmitting(false);
    });
    run();
  }, [runOnce]);

  const stop = useCallback(() => {
    clearTimers(); loopRef.current = false;
    setIsTransmitting(false); setIsFlashOn(false); setSignalIndex(-1);
  }, []);

  const progress = totalSigs > 0 && signalIndex >= 0
    ? Math.round(((signalIndex + 1) / totalSigs) * 100) : 0;

  return { isTransmitting, isFlashOn, signalIndex, progress, transmit, stop };
}