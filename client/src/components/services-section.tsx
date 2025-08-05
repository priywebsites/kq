import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Scissors, Brush, Baby, UserCheck } from "lucide-react";

export default function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const services = [
    {
      icon: Scissors,
      title: "Men's Haircut",
      description: "Custom fades & clean finishes",
      price: "Starting at $35",
    },
    {
      icon: Brush,
      title: "Beard Trim",
      description: "Line-ups, full trims & hot towel",
      price: "Starting at $25",
    },
    {
      icon: Baby,
      title: "Kids' Haircuts",
      description: "Fun, fast, and fresh for all ages",
      price: "Starting at $20",
    },
    {
      icon: UserCheck,
      title: "Senior Cuts",
      description: "Classy cuts for a mature style",
      price: "Starting at $30",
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
          className="grid grid-cols-1 gap-8 mb-16 max-w-4xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="glass-effect rounded-3xl p-12 group cursor-pointer relative overflow-hidden"
              variants={cardVariants}
              whileHover={{ 
                scale: 1.02,
                rotateX: 5,
                z: 50,
                boxShadow: "0 30px 60px rgba(59, 130, 246, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.2)"
              }}
              transition={{ 
                type: "spring", 
                stiffness: 400, 
                damping: 25,
                duration: 0.6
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
              
              {/* Floating particles */}
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                {[...Array(15)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1.5 h-1.5 bg-royal-blue rounded-full"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                    }}
                    animate={{
                      y: [0, -30, 0],
                      opacity: [0, 1, 0],
                      scale: [0.5, 1.2, 0.5],
                    }}
                    transition={{
                      duration: 3,
                      delay: i * 0.2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                ))}
              </motion.div>
              
              <div className="flex items-center space-x-8 relative z-10">
                <motion.div
                  className="w-24 h-24 bg-gradient-to-r from-royal-blue to-electric-blue rounded-full flex items-center justify-center flex-shrink-0 relative"
                  whileHover={{ 
                    rotate: [0, 10, -10, 0],
                    scale: [1, 1.1, 1.2, 1.1, 1]
                  }}
                  transition={{ 
                    duration: 0.8,
                    ease: "easeInOut"
                  }}
                >
                  <motion.div
                    animate={{
                      rotate: [0, 360]
                    }}
                    transition={{
                      duration: 8,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  />
                  <service.icon className="w-10 h-10 text-white relative z-10" />
                </motion.div>
                
                <div className="flex-1">
                  <motion.h3 
                    className="text-3xl font-bold mb-3 text-gradient"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                  >
                    {service.title}
                  </motion.h3>
                  <motion.p 
                    className="text-gray-300 mb-4 text-lg"
                    initial={{ opacity: 0.8 }}
                    whileHover={{ opacity: 1 }}
                  >
                    {service.description}
                  </motion.p>
                  
                  <motion.div
                    className="opacity-0 group-hover:opacity-100 transition-all duration-500"
                    initial={{ opacity: 0, x: -20 }}
                    whileHover={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <motion.p 
                      className="text-royal-blue font-bold text-xl"
                      whileHover={{ scale: 1.1 }}
                    >
                      {service.price}
                    </motion.p>
                  </motion.div>
                </div>
                
                {/* Side glow effect */}
                <motion.div
                  className="absolute right-0 top-1/2 transform -translate-y-1/2 w-1 h-0 bg-gradient-to-b from-royal-blue to-electric-blue rounded-full group-hover:h-20 transition-all duration-500"
                  initial={{ height: 0 }}
                  whileHover={{ height: "5rem" }}
                />
              </div>
              
              {/* Electric border animation */}
              <motion.div
                className="absolute inset-0 rounded-3xl border border-transparent"
                style={{
                  background: "linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.5), transparent)",
                  backgroundSize: "200% 100%"
                }}
                animate={{
                  backgroundPosition: ["-100% 0%", "100% 0%", "-100% 0%"]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "linear"
                }}
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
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
