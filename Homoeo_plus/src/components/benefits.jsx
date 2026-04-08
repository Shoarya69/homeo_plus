import { motion } from "framer-motion";

import { HeartHandshake, Stethoscope, Smile, ShieldCheck } from "lucide-react";

const benefitsData = [
  {
    title: "Compassionate Care",
    text: "Our dedicated team provides compassionate support and assistance.",
    icon: HeartHandshake,
  },
  {
    title: "Modern Equipment",
    text: "Advanced tools for accurate dental treatments.",
    icon: Stethoscope,
  },
  {
    title: "Patient Comfort",
    text: "We ensure a painless and relaxing experience.",
    icon: Smile,
  },
  {
    title: "Trusted Service",
    text: "Reliable and professional dental care.",
    icon: ShieldCheck,
  }
];

export default function Benefits() {
  return (
    <div id="benefits" className="bg-[#dcd9cc] py-20">

      {benefitsData.map((item, i) => {
        const reverse = i % 2 !== 0;
        const Icon = item.icon; // 🔥 IMPORTANT

        return (
          <section
            key={i}
            className={`flex items-center justify-center gap-16 px-6 md:px-20 mb-20 
            ${reverse ? "md:flex-row-reverse" : "md:flex-row"} flex-col`}
          >

            {/* ICON */}
            <motion.div
              initial={{ x: reverse ? 100 : -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="w-[120px] h-[120px] flex items-center justify-center"
            >
              <Icon size={80} className="text-[#3f3d2b]" />
            </motion.div>

            {/* TEXT CARD */}
            <motion.div
              initial={{ x: reverse ? -100 : 100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="bg-[#3f3d2b] text-white p-10 md:p-14 rounded-[40px] max-w-2xl shadow-xl"
            >
              <h2 className="text-2xl md:text-3xl font-semibold mb-4">
                {item.title}
              </h2>
              <p className="text-sm md:text-base text-gray-200 leading-relaxed">
                {item.text}
              </p>
            </motion.div>

          </section>
        );
      })}

    </div>
  );
}