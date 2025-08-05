import { motion } from "framer-motion";
import { Phone } from "lucide-react";

export default function FloatingBookButton() {
  return (
    <motion.div
      className="fixed bottom-8 right-8 z-40"
      initial={{ scale: 0, rotate: -360, x: 100, y: 100 }}
      animate={{ scale: 1, rotate: 0, x: 0, y: 0 }}
      transition={{ 
        type: "spring", 
        stiffness: 260, 
        damping: 20,
        delay: 1.5 
      }}
    >
      <motion.a
        href="tel:+14124249395"
        className="bg-royal-blue hover:bg-blue-600 w-20 h-20 rounded-full flex items-center justify-center text-white text-xl shadow-2xl transition-all duration-300 relative overflow-hidden"
        whileHover={{ 
          scale: 1.2,
          rotate: 10,
          boxShadow: "0 0 50px rgba(59, 130, 246, 1), 0 0 100px rgba(14, 165, 233, 0.6)"
        }}
        whileTap={{ 
          scale: 0.8,
          rotate: -10
        }}
        animate={{
          y: [0, -20, 0],
          rotate: [0, 5, -5, 0],
          boxShadow: [
            "0 10px 30px rgba(59, 130, 246, 0.4)",
            "0 20px 50px rgba(59, 130, 246, 0.7)",
            "0 10px 30px rgba(59, 130, 246, 0.4)"
          ]
        }}
        transition={{
          y: {
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          },
          rotate: {
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          },
          boxShadow: {
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }
        }}
      >
        {/* Animated ring effect */}
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-white/30"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.3, 0, 0.3],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeOut"
          }}
        />
        
        {/* Pulse effect */}
        <motion.div
          className="absolute inset-0 rounded-full bg-white/10"
          animate={{
            scale: [0.8, 1.2, 0.8],
            opacity: [0.5, 0, 0.5],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5
          }}
        />
        
        {/* Rotating border gradient */}
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            background: "conic-gradient(from 0deg, transparent, rgba(59, 130, 246, 0.8), transparent)",
          }}
          animate={{
            rotate: [0, 360],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear"
          }}
        />

        <motion.div
          animate={{
            rotate: [0, 10, -10, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="relative z-10"
        >
          <Phone className="w-8 h-8" />
        </motion.div>
      </motion.a>
    </motion.div>
  );
}
