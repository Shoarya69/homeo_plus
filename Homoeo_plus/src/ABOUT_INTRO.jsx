import { motion, useScroll, useTransform } from "framer-motion";
import SplitSection from "./components/introduction";
import AboutSection from "./components/about";
import { useEffect, useState } from "react";
import useIsMobile from "./components/extra/is_mobile";
export default function StackParallax() {

  const isMobile = useIsMobile();
  const { scrollY } = useScroll();

  // 👇 ONLY apply animation on desktop
  const textY1 = useTransform(scrollY, [0, 500], [0, -200]);
  const textY2 = useTransform(scrollY, [200, 700], [200, 0]);

  return (
    <div className={isMobile ? "h-auto" : "h-[200vh]"}>   

      {/* Page 1 */}
      <div className={`${isMobile ? "relative" : "sticky top-0"} h-screen flex items-center justify-center overflow-hidden`}>
        
        <SplitSection y={isMobile ? 0 : textY1} />
      </div>

      {/* Page 2 */}
      <div id="about" className={`${isMobile ? "relative" : "sticky top-0"} h-screen flex items-center justify-center overflow-hidden`}>
        
        <AboutSection y={isMobile ? 0 : textY2} />
      </div>

    </div>
  );
}