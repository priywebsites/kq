import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 glass-effect ${
        isScrolled ? "backdrop-blur-[20px] bg-black/80 scale-95" : ""
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <motion.div
            className="flex-shrink-0"
            whileHover={{ 
              scale: 1.1,
              rotateY: 10,
              rotateZ: 5 
            }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
            animate={{
              rotateZ: [0, 2, -2, 0],
            }}
            style={{
              transformStyle: "preserve-3d",
              perspective: "1000px"
            }}
          >
            <motion.span 
              className="text-2xl font-bold text-gradient relative"
              whileHover={{
                textShadow: "0 0 20px rgba(59, 130, 246, 0.8)"
              }}
              animate={{
                textShadow: [
                  "0 0 10px rgba(59, 130, 246, 0.5)",
                  "0 0 20px rgba(59, 130, 246, 0.8)",
                  "0 0 10px rgba(59, 130, 246, 0.5)"
                ]
              }}
              transition={{
                textShadow: {
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                },
                rotateZ: {
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }
              }}
            >
              K&Q
            </motion.span>
          </motion.div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {[
                { name: "About", id: "about" },
                { name: "Services", id: "services" },
                { name: "Reviews", id: "reviews" },
                { name: "Our Work", id: "work" },
                { name: "Find Us", id: "location" },
              ].map((item) => (
                <motion.button
                  key={item.name}
                  onClick={() => scrollToSection(item.id)}
                  className="hover:text-royal-blue transition-all duration-300 relative group"
                  whileHover={{ 
                    scale: 1.1,
                    rotateY: 5,
                    textShadow: "0 0 15px rgba(59, 130, 246, 0.8)"
                  }}
                  whileTap={{ 
                    scale: 0.9,
                    rotateZ: 5
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <motion.span
                    animate={{
                      y: [0, -2, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: Math.random() * 2
                    }}
                  >
                    {item.name}
                  </motion.span>
                  <motion.span 
                    className="absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-royal-blue to-electric-blue"
                    initial={{ width: 0 }}
                    whileHover={{ width: "100%" }}
                    transition={{ duration: 0.3 }}
                  />
                  
                  {/* Particle effect on hover */}
                  <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                  >
                    {[...Array(6)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-royal-blue rounded-full"
                        style={{
                          left: `${Math.random() * 100}%`,
                          top: `${Math.random() * 100}%`,
                        }}
                        animate={{
                          scale: [0, 1, 0],
                          opacity: [0, 1, 0],
                        }}
                        transition={{
                          duration: 1,
                          delay: i * 0.1,
                          repeat: Infinity,
                        }}
                      />
                    ))}
                  </motion.div>
                </motion.button>
              ))}
            </div>
          </div>

          <motion.div
            className="flex-shrink-0"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <a
              href="tel:+14124249395"
              className="bg-royal-blue hover:bg-blue-600 px-6 py-2 rounded-full text-white font-semibold transition-all duration-300 hover:shadow-xl animate-glow"
            >
              Book Now
            </a>
          </motion.div>
        </div>
      </div>
    </motion.nav>
  );
}
