import { motion } from "framer-motion";
import Photo from "../assets/photo.jpg";



export default function SplitSection({y}) {
  const person = {
    name: "Dr. Mally Dental",
    title: "Quality Cosmetic Dentistry in Oslo",
    dis: "Located in Oslo, Dr. Mally Dental has 5 dedicated professionals focusing on cosmetic dentistry. With advanced technology and a warm environment, they create a unique experience for every patient.",
  };
  return (
    <section className=" w-full grid md:grid-cols-2 min-h-screen">

      {/* LEFT CONTENT */}
      <motion.div
  style={{ y }}
  initial={{ opacity: 0, y: 80, scale: 0.95 }}
  whileInView={{ opacity: 1, y: 0, scale: 1, }}
  transition={{ duration: 2, ease: "easeOut" , repeat: 1}}
  viewport={{ once: true }}
   animate={{ y: [0, -15, 0] }}
  className="flex items-center justify-center bg-gray-100 px-6 md:px-16"
>
  <div className="max-w-lg">
    
    <h1 className="text-3xl md:text-5xl font-bold text-gray-800 mb-4">
      {person.name}
    </h1>

    <h2 className="text-lg md:text-xl text-gray-600 mb-6">
      {person.title}
    </h2>

    <p className="text-gray-500 leading-relaxed">
      {person.dis}
    </p>
    <a href="#contect">Contect us</a>
  </div>
</motion.div>
      {/* RIGHT IMAGE */}
      <div className="relative w-full h-[50vh] md:h-auto">
        
        <img
          src={Photo}
          alt="Dental"
          className="absolute inset-0 w-full h-full object-cover"
        />

      </div>

    </section>
  );
}