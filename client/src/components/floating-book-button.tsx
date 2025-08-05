import { motion } from "framer-motion";
import { Phone } from "lucide-react";

export default function FloatingBookButton() {
  return (
    <motion.div
      className="fixed bottom-8 right-8 z-40"
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ 
        type: "spring", 
        stiffness: 260, 
        damping: 20,
        delay: 1 
      }}
    >
      <motion.a
        href="tel:+14124249395"
        className="bg-royal-blue hover:bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center text-white text-xl shadow-2xl transition-all duration-300"
        whileHover={{ 
          scale: 1.1,
          boxShadow: "0 0 30px rgba(59, 130, 246, 0.8)"
        }}
        whileTap={{ scale: 0.9 }}
        animate={{
          y: [0, -10, 0],
        }}
        transition={{
          y: {
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }}
      >
        <Phone className="w-6 h-6" />
      </motion.a>
    </motion.div>
  );
}
