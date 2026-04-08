import { motion } from "framer-motion";
import RightImages from "./extra/image_op";
import { useMediaQuery } from "react-responsive";

export default function AboutSection({ y }) {
  const isMobile = useMediaQuery({ maxWidth: 767 });

  const obc = {
    name: "About Dr. Mally Dental",
    title: "Passionate about Your Smile",
    dis: "At Dr. Mally Dental, we are committed to delivering exceptional cosmetic dentistry services tailored to enhance your smile. Our experienced team of professionals provides compassionate and reliable care to ensure your comfort and confidence.",
  };

  return isMobile ? (
    // Mobile version
   <>
  {/* ===== SECTION 1: About Text ===== */}
  <section className="w-full bg-[#d9d6c8] px-6 py-12 min-h-screen flex flex-col justify-center">
    <motion.div className="flex flex-col justify-center max-w-xl mx-auto text-center">
      <h1 className="text-3xl md:text-5xl font-bold text-[#3a3a2e] mb-4">
        {obc.name}
      </h1>

      <h2 className="text-lg md:text-xl text-[#5a5a4a] mb-6">
        {obc.title}
      </h2>

      <p className="text-[#5a5a4a] leading-relaxed">
        {obc.dis}
      </p>
    </motion.div>
  </section>

  {/* ===== SECTION 2: Images ===== */}
  <section className="w-full bg-[#d9d6c8] px-6 py-12 flex flex-col items-center justify-center min-h-[100vh]">
    <div className="flex flex-col items-center justify-center w-full max-w-4xl space-y-6 mt-8">
      {/* RightImages component */}
      <RightImages />
    </div>
  </section>
</>

  ) : (
    // Desktop version
    <section className="grid w-full md:grid-cols-2 min-h-screen bg-[#d9d6c8] px-6 md:px-16 py-12">
      <motion.div style={{ y }} className="flex flex-col justify-center max-w-xl">
        <h1 className="text-3xl md:text-5xl font-bold text-[#3a3a2e] mb-4">{obc.name}</h1>
        <h2 className="text-lg md:text-xl text-[#5a5a4a] mb-6">{obc.title}</h2>
        <p className="text-[#5a5a4a] leading-relaxed">{obc.dis}</p>
      </motion.div>

      <div className="mb-20 relative flex items-center justify-center mt-10 md:mt-0">
        <RightImages />
      </div>
    </section>
  );
}