


import React from "react"; 
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Lucas H.",
    image: "https://via.placeholder.com/120",
    text: `From the moment I walked in, the staff made me feel so comfortable and cared for. Dr. Mally is incredibly professional and takes the time to explain everything clearly.`
  },
  {
    name: "Eva S.",
    image: "https://via.placeholder.com/120",
    text: `They are truly the best! My kids used to fear going to the dentist, but now they feel relaxed and happy.`
  },
  {
    name: "Oliver L.",
    image: "https://via.placeholder.com/120",
    text: `Dr. Mally is extremely knowledgeable and gentle. I felt confident and well cared for throughout.`
  },
  {
    name: "Sophia R.",
    image: "https://via.placeholder.com/120",
    text: `Amazing service and very professional environment. Everything was clearly explained.`
  },
  {
    name: "Daniel K.",
    image: "https://via.placeholder.com/120",
    text: `Wonderful experience from start to finish. Booking was easy and treatment was painless.`
  },
  {
    name: "Ava M.",
    image: "https://via.placeholder.com/120",
    text: `Professional, caring, and efficient. Staff goes above and beyond for patients.`
  }
];

const containerVariants = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.2 } } };

const cardVariants = { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } };

export default function TestMeorials() 
{ 
  return ( <
    section id="testimonials" className="bg-[#f5f2ea] py-20 px-6 lg:px-24 overflow-hidden"> {/* Header */} <motion.div initial={{ opacity: 0, y: -30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} viewport={{ once: true }} className="max-w-5xl mb-16" > <h2 className="text-4xl font-semibold text-gray-800 mb-2"> Patient Stories </h2> <p className="text-lg text-gray-500"> Real Experiences, Real Impact </p> </motion.div>

{/* Testimonials Grid */}
  <motion.div
    variants={containerVariants}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true }}
    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-14"
  >
    {testimonials.map((item, index) => (
      <motion.div
        key={index}
        variants={cardVariants}
        whileHover={{ y: -8, scale: 1.02 }}
        className="flex flex-col items-start text-left max-w-sm"
      >
        {/* Image */}
        <motion.img
          src={item.image}
          alt={item.name}
          className="w-20 h-20 rounded-full object-cover mb-4 shadow-md"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
        />

        {/* Name */}
        <h3 className="text-lg font-semibold text-gray-800 mb-3">
          {item.name}
        </h3>

        {/* Text */}
        <p className="text-gray-600 leading-relaxed text-sm">
          {item.text}
        </p>
      </motion.div>
    ))}
  </motion.div>
</section>

); }