"use client";
import { useEffect, useState } from "react";

import { ReactLenis } from "lenis/react";
import { ViewTransitions } from "next-view-transitions";

export default function ClientLayout({ children }) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 1000);
    };

    checkMobile();

    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const scrollSettings = isMobile
    ? {
        duration: 0.75,
        easing: (t) => 1 - Math.pow(1 - t, 4),
        gestureOrientation: "vertical",
        touchMultiplier: 1.65,
        infinite: false,
        lerp: 0.16,
        wheelMultiplier: 1.15,
        orientation: "vertical",
        smoothWheel: true,
        syncTouch: false,
      }
    : {
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        gestureOrientation: "vertical",
        touchMultiplier: 1.5,
        infinite: false,
        lerp: 0.075,
        wheelMultiplier: 0.9,
        orientation: "vertical",
        smoothWheel: true,
        syncTouch: true,
      };

  return (
    <ViewTransitions>
      <ReactLenis root options={scrollSettings}>
        {children}
      </ReactLenis>
    </ViewTransitions>
  );
}
