import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Scissors, Crown, Star } from "lucide-react";

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
      },
    },
  };

  const floatVariants = {
    animate: {
      y: [0, -10, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  return (
    <section id="about" className="py-20 gradient-bg-2 relative" ref={ref}>
      <div className="max-w-6xl mx-auto px-4 text-center">
        <motion.h2
          className="text-5xl font-bold mb-16 text-gradient"
          variants={itemVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          About Us
        </motion.h2>
        
        <motion.div
          className="grid md:grid-cols-3 gap-12 mb-16"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div 
            variants={itemVariants}
            className="relative"
          >
            <motion.div
              className="w-32 h-32 mx-auto mb-6 bg-gradient-to-r from-royal-blue to-electric-blue rounded-full flex items-center justify-center relative overflow-hidden"
              variants={floatVariants}
              animate="animate"
              whileHover={{
                scale: 1.2,
                rotate: 360,
                boxShadow: "0 0 50px rgba(59, 130, 246, 0.8)"
              }}
              transition={{
                scale: { duration: 0.5 },
                rotate: { duration: 1 },
                boxShadow: { duration: 0.5 }
              }}
            >
              {/* Rotating ring effect */}
              <motion.div
                className="absolute inset-2 rounded-full border-2 border-white/30"
                animate={{
                  rotate: [0, -360],
                  scale: [1, 1.1, 1]
                }}
                transition={{
                  rotate: { duration: 4, repeat: Infinity, ease: "linear" },
                  scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                }}
              />
              
              {/* Pulsing background */}
              <motion.div
                className="absolute inset-0 rounded-full bg-white/10"
                animate={{
                  scale: [0.8, 1.2, 0.8],
                  opacity: [0.3, 0.7, 0.3]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              
              <motion.div
                animate={{
                  rotate: [0, 15, -15, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="relative z-10"
              >
                <Scissors className="w-12 h-12 text-white" />
              </motion.div>
            </motion.div>
            
            <motion.h3 
              className="text-2xl font-bold mb-3 text-gradient"
              whileHover={{ 
                scale: 1.05,
                textShadow: "0 0 20px rgba(59, 130, 246, 0.8)"
              }}
            >
              Expert Craftsmanship
            </motion.h3>
            <motion.p 
              className="text-gray-300 text-lg"
              whileHover={{ color: "rgb(255, 255, 255)" }}
            >
              Precision cuts with traditional techniques
            </motion.p>
          </motion.div>
          
          <motion.div 
            variants={itemVariants}
            className="relative"
          >
            <motion.div
              className="w-32 h-32 mx-auto mb-6 bg-gradient-to-r from-royal-blue to-electric-blue rounded-full flex items-center justify-center relative overflow-hidden"
              variants={floatVariants}
              animate="animate"
              whileHover={{
                scale: 1.2,
                rotate: -360,
                boxShadow: "0 0 50px rgba(59, 130, 246, 0.8)"
              }}
              transition={{
                scale: { duration: 0.5 },
                rotate: { duration: 1 },
                boxShadow: { duration: 0.5 }
              }}
              style={{ animationDelay: "1s" }}
            >
              {/* Crown particles */}
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-yellow-400 rounded-full"
                  style={{
                    left: `${50 + 30 * Math.cos(i * Math.PI / 4)}%`,
                    top: `${50 + 30 * Math.sin(i * Math.PI / 4)}%`,
                  }}
                  animate={{
                    scale: [0, 1.5, 0],
                    opacity: [0, 1, 0],
                    rotate: [0, 360]
                  }}
                  transition={{
                    duration: 2,
                    delay: i * 0.2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              ))}
              
              <motion.div
                animate={{
                  rotate: [0, -10, 10, 0],
                  scale: [1, 1.2, 1]
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1
                }}
                className="relative z-10"
              >
                <Crown className="w-12 h-12 text-white" />
              </motion.div>
            </motion.div>
            
            <motion.h3 
              className="text-2xl font-bold mb-3 text-gradient"
              whileHover={{ 
                scale: 1.05,
                textShadow: "0 0 20px rgba(59, 130, 246, 0.8)"
              }}
            >
              Royal Treatment
            </motion.h3>
            <motion.p 
              className="text-gray-300 text-lg"
              whileHover={{ color: "rgb(255, 255, 255)" }}
            >
              Luxury experience for every client
            </motion.p>
          </motion.div>
          
          <motion.div 
            variants={itemVariants}
            className="relative"
          >
            <motion.div
              className="w-32 h-32 mx-auto mb-6 bg-gradient-to-r from-royal-blue to-electric-blue rounded-full flex items-center justify-center relative overflow-hidden"
              variants={floatVariants}
              animate="animate"
              whileHover={{
                scale: 1.2,
                rotate: 720,
                boxShadow: "0 0 50px rgba(59, 130, 246, 0.8)"
              }}
              transition={{
                scale: { duration: 0.5 },
                rotate: { duration: 1.5 },
                boxShadow: { duration: 0.5 }
              }}
              style={{ animationDelay: "2s" }}
            >
              {/* Star trail effect */}
              <motion.div
                className="absolute inset-0"
                animate={{
                  rotate: [0, 360]
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "linear"
                }}
              >
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2 bg-yellow-400 rounded-full"
                    style={{
                      left: `${50 + 40 * Math.cos(i * 2 * Math.PI / 5)}%`,
                      top: `${50 + 40 * Math.sin(i * 2 * Math.PI / 5)}%`,
                    }}
                    animate={{
                      scale: [0.5, 1.5, 0.5],
                      opacity: [0.3, 1, 0.3]
                    }}
                    transition={{
                      duration: 1.5,
                      delay: i * 0.3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                ))}
              </motion.div>
              
              <motion.div
                animate={{
                  rotate: [0, 20, -20, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 2
                }}
                className="relative z-10"
              >
                <Star className="w-12 h-12 text-white" />
              </motion.div>
            </motion.div>
            
            <motion.h3 
              className="text-2xl font-bold mb-3 text-gradient"
              whileHover={{ 
                scale: 1.05,
                textShadow: "0 0 20px rgba(59, 130, 246, 0.8)"
              }}
            >
              Premium Service
            </motion.h3>
            <motion.p 
              className="text-gray-300 text-lg"
              whileHover={{ color: "rgb(255, 255, 255)" }}
            >
              Modern style meets classic tradition
            </motion.p>
          </motion.div>
        </motion.div>
        
        <motion.div
          className="max-w-4xl mx-auto"
          variants={itemVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ delay: 0.8 }}
        >
          <p className="text-xl leading-relaxed text-gray-200">
            Kings & Queens Exquisite Cuts offers premium grooming with a modern touch. Founded by skilled barbers from Jamaica, we blend tradition with top-tier service. Step into royalty with every visit.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
