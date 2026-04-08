import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import useIsMobile from "./is_mobile";
export default function FlipCard({ img }) {
  const ref = useRef(null);
    const mobile = useIsMobile();
  // 👇 track scroll of this element
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // 👇 map scroll → rotation
  const rotateY = useTransform(scrollYProgress, [0, 1], [90, 0]);

  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);

  return (
    <motion.div
      ref={ref}
      style={{
        rotateY,
        opacity,
        perspective: 1000
      }}
      className="rounded-3xl overflow-hidden"
    >
      <img
        src={img}
        className="w-full h-[280px] object-cover rounded-3xl"
      />
    </motion.div>
  );
}