import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import work1 from "../assets/images/work1.jpeg";
import work2 from "../assets/images/work2.jpeg";
import work3 from "../assets/images/work3.jpeg";
import work4 from "../assets/images/work4.jpeg";

export default function WorkGallery() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const workImages = [
    {
      title: "Precision Fade",
      image: work1,
      description: "Master craftsmanship in every detail"
    },
    {
      title: "Creative Design",
      image: work2,
      description: "Artistic flair meets technical skill"
    },
    {
      title: "Classic Style",
      image: work3,
      description: "Timeless elegance redefined"
    },
    {
      title: "Royal Treatment",
      image: work4,
      description: "Luxury grooming experience"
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

  const itemVariants = {
    hidden: { y: 50, opacity: 0, scale: 0.8 },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        type: "spring",
        stiffness: 100,
      },
    },
  };

  return (
    <section id="work" className="py-20 gradient-bg-2 relative" ref={ref}>
      <div className="max-w-6xl mx-auto px-4">
        <motion.h2
          className="text-5xl font-bold text-center mb-16 text-gradient"
          initial={{ y: 50, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          Our Work
        </motion.h2>
        
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {workImages.map((work, index) => (
            <motion.div
              key={work.title}
              className="relative overflow-hidden rounded-3xl group cursor-pointer"
              variants={itemVariants}
              whileHover={{ 
                scale: 1.08,
                rotateY: 5,
                rotateX: 2,
                z: 50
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
              {/* Subtle light behind image */}
              <motion.div
                className="absolute -inset-4 bg-gradient-radial from-royal-blue/20 via-electric-blue/10 to-transparent rounded-3xl blur-xl opacity-0 group-hover:opacity-100"
                animate={{
                  opacity: [0.3, 0.6, 0.3],
                  scale: [0.9, 1.1, 0.9]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                style={{
                  background: `radial-gradient(circle at center, rgba(59, 130, 246, 0.3) 0%, rgba(14, 165, 233, 0.2) 30%, rgba(59, 130, 246, 0.1) 60%, transparent 100%)`
                }}
              />
              <motion.div
                className="relative overflow-hidden rounded-3xl"
                whileHover={{ 
                  boxShadow: "0 25px 50px rgba(59, 130, 246, 0.4), 0 0 100px rgba(14, 165, 233, 0.3)",
                }}
                transition={{ duration: 0.5 }}
              >
                <motion.img
                  src={work.image}
                  alt={work.title}
                  className="w-full h-80 object-cover"
                  loading="lazy"
                  whileHover={{ 
                    scale: 1.15,
                    rotate: 2
                  }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                />
                
                {/* Animated particles overlay */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.4 }}
                >
                  {[...Array(20)].map((_, i) => (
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
                        rotate: [0, 360],
                      }}
                      transition={{
                        duration: 2,
                        delay: i * 0.1,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                  ))}
                </motion.div>
                
                {/* Glass overlay with content */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8"
                  initial={{ opacity: 0, y: 20 }}
                  whileHover={{ 
                    opacity: 1, 
                    y: 0
                  }}
                  transition={{ duration: 0.4 }}
                >
                  <motion.h3 
                    className="text-white font-bold text-2xl mb-2"
                    initial={{ y: 20, opacity: 0 }}
                    whileHover={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.1, duration: 0.3 }}
                  >
                    {work.title}
                  </motion.h3>
                  <motion.p 
                    className="text-gray-300 text-sm"
                    initial={{ y: 20, opacity: 0 }}
                    whileHover={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.3 }}
                  >
                    {work.description}
                  </motion.p>
                </motion.div>
                
                {/* Electric border effect */}
                <motion.div
                  className="absolute inset-0 rounded-3xl border-2 border-transparent"
                  style={{
                    background: "linear-gradient(45deg, transparent, rgba(59, 130, 246, 0.3), transparent, rgba(14, 165, 233, 0.3), transparent)",
                    backgroundSize: "400% 400%"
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
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
