import { motion } from "framer-motion";
import FlipCard from "./extra/image_flip";
const services = [
  {
    title: "Cosmetic Dentistry",
    subtitle: "Enhancing Your Smile",
    img: "https://images.unsplash.com/photo-1588776814546-ec7e0b62f8c8"
  },
  {
    title: "Teeth Whitening",
    subtitle: "Brighten Your Smile",
    img: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db"
  },
  {
    title: "Dental Implants",
    subtitle: "Restorative Procedures",
    img: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe"
  }
];

export default function Services() {
  return (
    <section id="services" className="bg-[#c4b15c] py-16 px-6 md:px-16">

      {/* HEADING */}
      <motion.h2
        initial={{ x: -100, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="text-2xl md:text-4xl font-semibold text-[#3a3a2e] mb-12"
      >
        Discover Our Dental Care Services
      </motion.h2>

      {/* CARDS */}
      <div className="grid md:grid-cols-3 gap-10">

        {services.map((item, i) => (
          <div key={i} className="space-y-4">

            {/* IMAGE WITH HALF FLIP */}
            {/* <motion.div
              initial={{ rotateY: 90, opacity: 0 }}
              whileInView={{ rotateY: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              style={{ perspective: 1000 }}
              className="rounded-3xl overflow-hidden"
            >
              <img
                src={item.img}
                className="w-full h-[280px] object-cover rounded-3xl"
              />
            </motion.div> */}
            <FlipCard img={item.img}/>
            {/* TEXT ANIMATION */}
            <motion.div
              initial={{ x: -80, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
            >
              <h3 className="text-lg md:text-xl font-semibold text-[#3a3a2e]">
                {item.title}
              </h3>

              <p className="text-[#5a5a4a]">
                {item.subtitle}
              </p>
            </motion.div>

          </div>
        ))}

      </div>

    </section>
  );
}