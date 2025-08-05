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
      <div className="absolute inset-0 bg-gradient-to-r from-royal-blue/10 to-electric-blue/10 animate-pulse"></div>
      
      <motion.div
        className="text-center z-10 max-w-4xl mx-auto px-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <motion.h1
          className="text-6xl md:text-8xl font-bold mb-6 text-gradient"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Kings & Queens
        </motion.h1>
        
        <motion.h2
          className="text-4xl md:text-6xl font-light mb-6"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Exquisite Cuts
        </motion.h2>
        
        <motion.p
          className="text-xl md:text-2xl mb-8 text-gray-300"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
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
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.0 }}
        >
          <motion.a
            href="tel:+14124249395"
            className="inline-block bg-royal-blue hover:bg-blue-600 px-12 py-4 rounded-full text-xl font-semibold transition-all duration-300 hover:shadow-2xl animate-float"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            Book Now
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
