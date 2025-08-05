import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Phone } from "lucide-react";
import { SiInstagram, SiTiktok } from "react-icons/si";

export default function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const quickLinks = [
    { name: "About", id: "about" },
    { name: "Services", id: "services" },
    { name: "Reviews", id: "reviews" },
    { name: "Our Work", id: "work" },
    { name: "Find Us", id: "location" },
  ];

  return (
    <footer className="gradient-bg-4 py-16 relative" ref={ref}>
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          className="grid md:grid-cols-3 gap-12"
          initial={{ y: 50, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
          transition={{ duration: 0.8, staggerChildren: 0.2 }}
        >
          {/* Quick Links */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-xl font-bold mb-6 text-gradient">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <motion.button
                    onClick={() => scrollToSection(link.id)}
                    className="text-gray-300 hover:text-royal-blue transition-colors duration-300"
                    whileHover={{ x: 5 }}
                  >
                    {link.name}
                  </motion.button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-xl font-bold mb-6 text-gradient">Contact Info</h3>
            <div className="space-y-3">
              <p className="text-gray-300 flex items-start">
                <MapPin className="w-5 h-5 mr-2 text-royal-blue mt-1 flex-shrink-0" />
                <span>
                  3623 California Ave<br />
                  Pittsburgh, PA 15212
                </span>
              </p>
              <p className="text-gray-300 flex items-center">
                <Phone className="w-5 h-5 mr-2 text-royal-blue" />
                <motion.a
                  href="tel:+14124249395"
                  className="hover:text-royal-blue transition-colors duration-300"
                  whileHover={{ scale: 1.05 }}
                >
                  +1 412-424-9395
                </motion.a>
              </p>
            </div>
          </motion.div>

          {/* Social Media */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h3 className="text-xl font-bold mb-6 text-gradient">Follow Us</h3>
            <div className="flex space-x-4">
              <motion.a
                href="#"
                className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center text-white hover:bg-royal-blue transition-all duration-300"
                whileHover={{ scale: 1.1, rotate: 10 }}
                whileTap={{ scale: 0.95 }}
              >
                <SiInstagram className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="#"
                className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center text-white hover:bg-royal-blue transition-all duration-300"
                whileHover={{ scale: 1.1, rotate: 10 }}
                whileTap={{ scale: 0.95 }}
              >
                <SiTiktok className="w-5 h-5" />
              </motion.a>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="border-t border-gray-600 mt-12 pt-8 text-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <p className="text-gray-400">
            © 2025 Kings & Queens Exquisite Cuts – All Rights Reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
