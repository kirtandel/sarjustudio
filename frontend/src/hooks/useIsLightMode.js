import { useEffect, useState } from "react";

/**
 * Tracks whether `html.light` is currently active so WebGL backgrounds
 * can switch between dark-mode glow and light-mode ink cleanly.
 */
export default function useIsLightMode() {
  const [isLight, setIsLight] = useState(() =>
    typeof document !== "undefined"
      ? document.documentElement.classList.contains("light")
      : false
  );

  useEffect(() => {
    const check = () => setIsLight(document.documentElement.classList.contains("light"));
    check();
    const observer = new MutationObserver(check);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  return isLight;
}
