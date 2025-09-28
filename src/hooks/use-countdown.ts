"use client";

import { useEffect, useRef, useState } from "react";

export function useCountdown(target: Date) {
  const frame = useRef<number>();
  const [state, setState] = useState(() => diff(target));

  useEffect(() => {
    const tick = () => {
      setState(diff(target));
      frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
    return () => {
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, [target]);

  return state;
}

function diff(target: Date) {
  const delta = target.getTime() - Date.now();
  const clamp = Math.max(0, delta);
  const days = Math.floor(clamp / (1000 * 60 * 60 * 24));
  const hours = Math.floor((clamp / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((clamp / (1000 * 60)) % 60);
  const seconds = Math.floor((clamp / 1000) % 60);
  return { days, hours, minutes, seconds };
}
