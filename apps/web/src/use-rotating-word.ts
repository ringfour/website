import { useEffect, useState } from "react";

export function useRotatingWord(count: number) {
  const [word, setWord] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setReducedMotion(preference.matches);
      setWord(0);
    };
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      setWord((current) => (current + 1) % count);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [count, reducedMotion]);

  return reducedMotion ? 0 : word;
}
