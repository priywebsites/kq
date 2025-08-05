import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Scissors, Brush, Baby, UserCheck } from "lucide-react";

export default function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const services = [
    {
      icon: Brush,
      title: "Beard Trim",
      description: "Precision beard sculpting & line-ups",
      price: "Starting at $25",
    },
    {
      icon: Scissors,
      title: "Eyebrow Tinting",
      description: "Professional brow enhancement",
      price: "Starting at $15",
    },
    {
      icon: Scissors,
      title: "Fade Cut",
      description: "Perfect gradients & modern fades",
      price: "Starting at $35",
    },
    {
      icon: Scissors,
      title: "Haircut",
      description: "Classic cuts with modern flair",
      price: "Starting at $30",
    },
    {
      icon: Scissors,
      title: "Hair Shape Up",
      description: "Crisp edges & sharp line-ups",
      price: "Starting at $20",
    },
    {
      icon: UserCheck,
      title: "Head Shave",
      description: "Smooth & comfortable scalp care",
      price: "Starting at $25",
    },
    {
      icon: Brush,
      title: "Hot Towel Shave",
      description: "Traditional luxury shaving experience",
      price: "Starting at $40",
    },
    {
      icon: Baby,
      title: "Kids' Cuts",
      description: "Fun, fast, and fresh for all ages",
      price: "Starting at $20",
    },
    {
      icon: Scissors,
      title: "Long Haircut",
      description: "Styling for longer hair lengths",
      price: "Starting at $45",
    },
    {
      icon: Scissors,
      title: "Razor Cut",
      description: "Textured cuts with razor precision",
      price: "Starting at $40",
    },
    {
      icon: Brush,
      title: "Shave",
      description: "Clean & smooth facial grooming",
      price: "Starting at $30",
    },
    {
      icon: Brush,
      title: "Straight Razor Shave",
      description: "Traditional straight blade mastery",
      price: "Starting at $50",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
      },
    },
  };

  return (
    <section id="services" className="py-20 gradient-bg-3 relative" ref={ref}>
      <div className="max-w-6xl mx-auto px-4">
        <motion.h2
          className="text-5xl font-bold text-center mb-16 text-gradient"
          initial={{ y: 50, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          Our Services
        </motion.h2>
        
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16 max-w-6xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="glass-effect rounded-3xl p-8 group cursor-pointer relative overflow-hidden"
              variants={cardVariants}
              whileHover={{ 
                scale: 1.05,
                rotateX: 8,
                rotateY: 3,
                z: 100,
                boxShadow: "0 25px 50px rgba(59, 130, 246, 0.5), 0 0 100px rgba(14, 165, 233, 0.3)"
              }}
              transition={{ 
                type: "spring", 
                stiffness: 500, 
                damping: 20,
                duration: 0.5
              }}
              style={{
                transformStyle: "preserve-3d",
                perspective: "1000px"
              }}
            >
              {/* Animated background gradient */}
              <motion.div
                className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100"
                style={{
                  background: "linear-gradient(45deg, rgba(59, 130, 246, 0.1), rgba(14, 165, 233, 0.05), rgba(59, 130, 246, 0.1))",
                  backgroundSize: "400% 400%"
                }}
                animate={{
                  backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />
              
              {/* Enhanced floating particles with morphing */}
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
              >
                {[...Array(20)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute bg-gradient-to-r from-royal-blue to-electric-blue rounded-full"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                      width: `${2 + Math.random() * 3}px`,
                      height: `${2 + Math.random() * 3}px`,
                    }}
                    animate={{
                      y: [0, -50, -100],
                      x: [0, Math.random() * 40 - 20, Math.random() * 60 - 30],
                      opacity: [0, 1, 0],
                      scale: [0.3, 1.5, 0.3],
                      rotate: [0, 180, 360],
                    }}
                    transition={{
                      duration: 2.5 + Math.random() * 2,
                      delay: i * 0.1,
                      repeat: Infinity,
                      ease: "easeOut"
                    }}
                  />
                ))}
              </motion.div>

              {/* Morphing background waves */}
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-royal-blue/10 via-electric-blue/20 to-royal-blue/10"
                  animate={{
                    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                    borderRadius: ["30% 70% 70% 30% / 30% 30% 70% 70%", "70% 30% 30% 70% / 70% 70% 30% 30%", "30% 70% 70% 30% / 30% 30% 70% 70%"]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  style={{ backgroundSize: "200% 200%" }}
                />
              </motion.div>
              
              <div className="flex items-center space-x-6 relative z-10">
                <motion.div
                  className="w-20 h-20 bg-gradient-to-r from-royal-blue to-electric-blue rounded-full flex items-center justify-center flex-shrink-0 relative"
                  whileHover={{ 
                    rotate: [0, 15, -15, 0],
                    scale: [1, 1.2, 1.3, 1.2, 1],
                    boxShadow: "0 0 40px rgba(59, 130, 246, 0.8)"
                  }}
                  transition={{ 
                    duration: 0.6,
                    ease: "easeInOut"
                  }}
                  animate={{
                    y: [0, -5, 0],
                    boxShadow: [
                      "0 5px 15px rgba(59, 130, 246, 0.3)",
                      "0 10px 25px rgba(59, 130, 246, 0.5)",
                      "0 5px 15px rgba(59, 130, 246, 0.3)"
                    ]
                  }}
                  style={{
                    animationDelay: `${index * 0.2}s`
                  }}
                >
                  {/* Multiple rotating rings */}
                  <motion.div
                    animate={{
                      rotate: [0, 360]
                    }}
                    transition={{
                      duration: 6,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                    className="absolute inset-1 rounded-full border border-white/30"
                  />
                  <motion.div
                    animate={{
                      rotate: [360, 0]
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                    className="absolute inset-2 rounded-full border border-white/20"
                  />
                  
                  {/* Pulsing center */}
                  <motion.div
                    animate={{
                      scale: [0.8, 1.1, 0.8],
                      opacity: [0.3, 0.7, 0.3]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="absolute inset-3 rounded-full bg-white/10"
                  />
                  
                  <motion.div
                    whileHover={{
                      rotate: [0, 20, -20, 0],
                      scale: [1, 1.2, 1]
                    }}
                    transition={{ duration: 0.5 }}
                    className="relative z-10"
                  >
                    <service.icon className="w-8 h-8 text-white" />
                  </motion.div>
                </motion.div>
                
                <div className="flex-1">
                  <motion.h3 
                    className="text-2xl font-bold mb-2 text-gradient"
                    whileHover={{ 
                      scale: 1.05,
                      textShadow: "0 0 20px rgba(59, 130, 246, 0.8)"
                    }}
                    transition={{ duration: 0.3 }}
                    animate={{
                      y: [0, -2, 0]
                    }}
                    style={{
                      animationDelay: `${index * 0.1}s`
                    }}
                  >
                    {service.title}
                  </motion.h3>
                  <motion.p 
                    className="text-gray-300 mb-3 text-base"
                    initial={{ opacity: 0.8 }}
                    whileHover={{ 
                      opacity: 1,
                      color: "rgb(255, 255, 255)",
                      scale: 1.02
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {service.description}
                  </motion.p>
                  
                  <motion.div
                    className="opacity-0 group-hover:opacity-100 transition-all duration-500"
                    initial={{ opacity: 0, x: -30, scale: 0.8 }}
                    whileHover={{ opacity: 1, x: 0, scale: 1 }}
                    transition={{ delay: 0.1, duration: 0.4 }}
                  >
                    <motion.p 
                      className="text-royal-blue font-bold text-lg"
                      whileHover={{ 
                        scale: 1.15,
                        color: "rgb(14, 165, 233)",
                        textShadow: "0 0 15px rgba(59, 130, 246, 0.6)"
                      }}
                      transition={{ duration: 0.2 }}
                    >
                      {service.price}
                    </motion.p>
                  </motion.div>
                </div>
                
                {/* Enhanced side glow with pulsing */}
                <motion.div
                  className="absolute right-0 top-1/2 transform -translate-y-1/2 w-2 h-0 bg-gradient-to-b from-royal-blue via-electric-blue to-royal-blue rounded-full group-hover:h-24 transition-all duration-500"
                  initial={{ height: 0, opacity: 0 }}
                  whileHover={{ height: "6rem", opacity: 1 }}
                  animate={{
                    boxShadow: [
                      "0 0 10px rgba(59, 130, 246, 0.3)",
                      "0 0 20px rgba(59, 130, 246, 0.6)",
                      "0 0 10px rgba(59, 130, 246, 0.3)"
                    ]
                  }}
                  transition={{
                    boxShadow: {
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }
                  }}
                />
              </div>
              
              {/* Enhanced electric border with multiple layers */}
              <motion.div
                className="absolute inset-0 rounded-3xl border-2 border-transparent"
                style={{
                  background: "linear-gradient(45deg, transparent, rgba(59, 130, 246, 0.8), transparent, rgba(14, 165, 233, 0.6), transparent)",
                  backgroundSize: "300% 300%"
                }}
                animate={{
                  backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear"
                }}
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
              />
              
              {/* Secondary electric effect */}
              <motion.div
                className="absolute inset-1 rounded-3xl border border-transparent opacity-0 group-hover:opacity-100"
                style={{
                  background: "conic-gradient(from 0deg, transparent, rgba(59, 130, 246, 0.4), transparent)",
                }}
                animate={{
                  rotate: [0, 360]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />
            </motion.div>
          ))}
        </motion.div>
        
        <motion.div
          className="text-center"
          initial={{ y: 50, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
        >
          <motion.a
            href="tel:+14124249395"
            className="bg-royal-blue hover:bg-blue-600 px-12 py-4 rounded-full text-xl font-semibold transition-all duration-300 hover:shadow-2xl inline-block"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            Book Your Service
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
