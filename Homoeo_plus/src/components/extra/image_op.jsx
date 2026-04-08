import { motion } from "framer-motion";
import { useMediaQuery } from "react-responsive";
export default function RightImages() {
    const isMobile = useMediaQuery({ maxWidth: 767 });
  return isMobile? (
     <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center justify-center mt-8 md:mt-0">
      
      {/* LEFT BIG IMAGE */}
      <motion.div
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="flex justify-center"
      >
        <img
          src="https://images.unsplash.com/photo-1606813907291-d86efa9b94db"
          className="w-[120px] md:w-[200px] h-[180px] md:h-[260px] object-cover rounded-3xl mt-10 md:mt-20"
        />
      </motion.div>

      {/* TOP RIGHT IMAGE */}
      <motion.div
        animate={{ scaleY: [1, 1.2, 1] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="flex justify-center origin-top"
      >
        <img
          src="https://images.unsplash.com/photo-1588776814546-ec7e0b62f8c8"
          className="w-[100px] md:w-[160px] h-[140px] md:h-[160px] object-cover rounded-2xl"
        />
      </motion.div>

      {/* BOTTOM LEFT empty slot (optional mobile reorder) */}
      <div className="hidden md:block"></div>

      {/* BOTTOM RIGHT IMAGE */}
      <motion.div
        animate={{ scaleY: [1, 1.2, 1] }}
        transition={{ duration: 3, repeat: Infinity, delay: 1 }}
        className="flex justify-center origin-bottom"
      >
        <img
          src="https://images.unsplash.com/photo-1609840114035-3c981b782dfe"
          className="w-[120px] md:w-[180px] h-[140px] md:h-[180px] object-cover rounded-2xl"
        />
      </motion.div>

    </div>
  ):(
    <div className="grid grid-cols-2 gap-6 items-center justify-center mt-10 md:mt-0">

      {/* LEFT BIG IMAGE */}
      <motion.div
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="flex  justify-center "
      >
        <img
          src="https://images.unsplash.com/photo-1606813907291-d86efa9b94db"
          className="w-[140px] mt-20 md:w-[200px] h-[200px] md:h-[260px] object-cover rounded-3xl "
        />
      </motion.div>

      {/* TOP RIGHT IMAGE */}
      <motion.div
        animate={{ scaleY: [1, 1.2, 1] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="flex justify-center origin-top"
      >
        <img
          src="https://images.unsplash.com/photo-1588776814546-ec7e0b62f8c8"
          className="w-[120px]  md:w-[160px] h-[160px] object-cover rounded-2xl "
        />
      </motion.div>

      {/* EMPTY */}
      <div></div>

      {/* BOTTOM RIGHT IMAGE */}
      <motion.div
        animate={{ scaleY: [1, 1.2, 1] }}
        transition={{ duration: 3, repeat: Infinity, delay: 1 }}
        className="flex justify-center origin-bottom"
      >
        <img
          src="https://images.unsplash.com/photo-1609840114035-3c981b782dfe"
          className="w-[140px] m-0 md:w-[180px] h-[180px] object-cover rounded-2xl "
        />
      </motion.div>

    </div>
  );
}