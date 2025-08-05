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
          <motion.div variants={itemVariants}>
            <motion.div
              className="w-24 h-24 mx-auto mb-6 bg-gradient-to-r from-royal-blue to-electric-blue rounded-full flex items-center justify-center"
              variants={floatVariants}
              animate="animate"
            >
              <Scissors className="w-8 h-8 text-white" />
            </motion.div>
            <h3 className="text-xl font-semibold mb-3">Expert Craftsmanship</h3>
            <p className="text-gray-300">Precision cuts with traditional techniques</p>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <motion.div
              className="w-24 h-24 mx-auto mb-6 bg-gradient-to-r from-royal-blue to-electric-blue rounded-full flex items-center justify-center"
              variants={floatVariants}
              animate="animate"
              style={{ animationDelay: "1s" }}
            >
              <Crown className="w-8 h-8 text-white" />
            </motion.div>
            <h3 className="text-xl font-semibold mb-3">Royal Treatment</h3>
            <p className="text-gray-300">Luxury experience for every client</p>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <motion.div
              className="w-24 h-24 mx-auto mb-6 bg-gradient-to-r from-royal-blue to-electric-blue rounded-full flex items-center justify-center"
              variants={floatVariants}
              animate="animate"
              style={{ animationDelay: "2s" }}
            >
              <Star className="w-8 h-8 text-white" />
            </motion.div>
            <h3 className="text-xl font-semibold mb-3">Premium Service</h3>
            <p className="text-gray-300">Modern style meets classic tradition</p>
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
