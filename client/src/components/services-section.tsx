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
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="glass-effect rounded-2xl p-8 text-center group cursor-pointer"
              variants={cardVariants}
              whileHover={{ 
                scale: 1.05,
                rotateY: 5,
                boxShadow: "0 20px 40px rgba(59, 130, 246, 0.3)"
              }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <motion.div
                className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-royal-blue to-electric-blue rounded-full flex items-center justify-center"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <service.icon className="w-8 h-8 text-white" />
              </motion.div>
              
              <h3 className="text-xl font-bold mb-4">{service.title}</h3>
              <p className="text-gray-300 mb-6">{service.description}</p>
              
              <motion.div
                className="opacity-0 group-hover:opacity-100 transition-all duration-500"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
              >
                <p className="text-sm text-royal-blue">{service.price}</p>
              </motion.div>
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
