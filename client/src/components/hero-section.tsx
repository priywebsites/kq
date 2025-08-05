import { motion } from "framer-motion";
import { MapPin, Phone, ChevronDown } from "lucide-react";

export default function HeroSection() {
  const scrollToNext = () => {
    const aboutSection = document.getElementById("about");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="min-h-screen gradient-bg-1 flex items-center justify-center relative overflow-hidden">
      {/* Dynamic animated background */}
      <div className="absolute inset-0 bg-gradient-to-r from-royal-blue/10 to-electric-blue/10 animate-pulse"></div>
      
      {/* Floating orbs */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-20 h-20 rounded-full bg-gradient-to-r from-royal-blue/20 to-electric-blue/20 blur-xl"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            x: [0, 100, -50, 0],
            y: [0, -100, 50, 0],
            scale: [1, 1.5, 0.8, 1],
            opacity: [0.3, 0.8, 0.4, 0.3],
          }}
          transition={{
            duration: 8 + i * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.5,
          }}
        />
      ))}
      
      {/* Matrix rain effect */}
      <div className="absolute inset-0 opacity-20">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-royal-blue text-xs font-mono"
            style={{
              left: `${i * 5}%`,
              top: 0,
            }}
            animate={{
              y: ["0vh", "100vh"],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "linear",
              delay: i * 0.2,
            }}
          >
            {Array.from({ length: 20 }, () => Math.random().toString(36)[2]).join('')}
          </motion.div>
        ))}
      </div>
      
      <motion.div
        className="text-center z-10 max-w-4xl mx-auto px-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <motion.h1
          className="text-6xl md:text-8xl font-bold mb-6 text-gradient"
          initial={{ y: 100, opacity: 0, rotateX: 90 }}
          animate={{ y: 0, opacity: 1, rotateX: 0 }}
          transition={{ 
            duration: 1.2, 
            delay: 0.2,
            type: "spring",
            stiffness: 100
          }}
          whileHover={{
            scale: 1.05,
            rotateY: 5,
            textShadow: "0 0 30px rgba(59, 130, 246, 0.8)"
          }}
          style={{
            transformStyle: "preserve-3d",
            perspective: "1000px"
          }}
        >
          Kings & Queens
        </motion.h1>
        
        <motion.h2
          className="text-4xl md:text-6xl font-light mb-6"
          initial={{ y: 100, opacity: 0, rotateX: -90 }}
          animate={{ y: 0, opacity: 1, rotateX: 0 }}
          transition={{ 
            duration: 1.2, 
            delay: 0.4,
            type: "spring",
            stiffness: 100
          }}
          whileHover={{
            scale: 1.03,
            rotateZ: 2,
            color: "rgb(59, 130, 246)"
          }}
        >
          Exquisite Cuts
        </motion.h2>
        
        <motion.p
          className="text-xl md:text-2xl mb-8 text-gray-300"
          initial={{ y: 50, opacity: 0, scale: 0.8 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ 
            duration: 1, 
            delay: 0.6,
            type: "spring",
            stiffness: 150
          }}
          whileHover={{
            scale: 1.1,
            color: "rgb(255, 255, 255)",
            textShadow: "0 0 20px rgba(59, 130, 246, 0.6)"
          }}
        >
          "Experience Royalty in Every Cut"
        </motion.p>
        
        <motion.div
          className="mb-8"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <p className="text-lg mb-2 flex items-center justify-center">
            <MapPin className="w-5 h-5 mr-2 text-royal-blue" />
            3623 California Ave, Pittsburgh, PA 15212
          </p>
          <p className="text-lg flex items-center justify-center">
            <Phone className="w-5 h-5 mr-2 text-royal-blue" />
            +1 412-424-9395
          </p>
        </motion.div>
        
        <motion.div
          initial={{ y: 100, opacity: 0, scale: 0.5 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ 
            duration: 1.2, 
            delay: 1.0,
            type: "spring",
            stiffness: 200
          }}
        >
          <motion.a
            href="tel:+14124249395"
            className="inline-block bg-royal-blue hover:bg-blue-600 px-12 py-4 rounded-full text-xl font-semibold transition-all duration-300 relative overflow-hidden"
            whileHover={{ 
              scale: 1.15,
              rotateZ: 5,
              boxShadow: "0 0 50px rgba(59, 130, 246, 0.8), 0 0 100px rgba(14, 165, 233, 0.4)"
            }}
            whileTap={{ 
              scale: 0.9,
              rotateZ: -5
            }}
            animate={{
              y: [0, -15, 0],
              boxShadow: [
                "0 10px 30px rgba(59, 130, 246, 0.3)",
                "0 20px 40px rgba(59, 130, 246, 0.5)",
                "0 10px 30px rgba(59, 130, 246, 0.3)"
              ]
            }}
            transition={{
              y: {
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              },
              boxShadow: {
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }
            }}
          >
            {/* Electric animated border */}
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{
                background: "linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.3), transparent)",
                backgroundSize: "200% 200%"
              }}
              animate={{
                backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "linear"
              }}
            />
            <span className="relative z-10">Book Now</span>
          </motion.a>
        </motion.div>
      </motion.div>
      
      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 cursor-pointer"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        onClick={scrollToNext}
      >
        <ChevronDown className="w-8 h-8 text-royal-blue" />
      </motion.div>
    </section>
  );
}
