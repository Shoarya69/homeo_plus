import { motion } from "framer-motion";

export default function MeetTeam() {

  const teamData = [
  {
    name: "Dr. Sarah Lee",
    role: "Cosmetic Dentist",
    desc: "Expert in smile design and aesthetic treatments.\nFocused on enhancing patient confidence.",
    img: "https://randomuser.me/api/portraits/women/1.jpg"
  },
  {
    name: "Dr. Emily Stone",
    role: "Orthodontist",
    desc: "Specialist in braces and alignment correction.\nEnsures perfect bite and smile.",
    img: "https://randomuser.me/api/portraits/women/2.jpg"
  },
  {
    name: "Dr. Anna Smith",
    role: "Dental Surgeon",
    desc: "Experienced in surgical dental procedures.\nProvides safe and painless treatments.",
    img: "https://randomuser.me/api/portraits/women/3.jpg"
  }
];
  return (
    <div id="team" className="bg-[#dcd9cc]">

      {/* 🔥 PAGE 1 */}
      <section className="mb-[10%] flex flex-col  items-center text-center px-6 md:px-20">
        
        <motion.h2
          initial={{ y: -80, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold mb-6"
        >
          Meet My Team
        </motion.h2>

        <motion.p
          initial={{ y: 80, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl text-gray-700 text-lg"
        >
          Our dedicated dental professionals are committed to providing the best care.
          With years of experience and a passion for excellence, we ensure every patient
          feels comfortable and confident in their smile.
        </motion.p>
      </section>

      {/* 🔥 PAGE 2 */}
    <section className="min-h-screen flex items-center px-6 md:px-20">

  <div className="flex flex-col md:flex-row gap-8 w-full md:w-[80%] items-center justify-center mx-auto">

    {teamData.map((doc, i) => (
      
      <motion.div
        key={i}
        initial={{ y: 100, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: i * 0.2 }}
        className="flex flex-col items-center text-center max-w-[220px] mx-auto"
      >
        
        {/* IMAGE */}
        <div className="w-[160px] h-[220px] md:w-[180px] md:h-[250px] rounded-3xl overflow-hidden shadow-lg mb-4">
          <img src={doc.img} className="w-full h-full object-cover" />
        </div>

        <h3 className="text-lg font-semibold text-[#3f3d2b]">
          {doc.name}
        </h3>

        <p className="text-sm text-gray-600 mb-2">
          {doc.role}
        </p>

        <p className="text-xs text-gray-500 whitespace-pre-line">
          {doc.desc}
        </p>

      </motion.div>

    ))}

  </div>

</section>
    </div>
  );
}