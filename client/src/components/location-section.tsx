import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Clock, Phone, ExternalLink } from "lucide-react";
import { useBusinessHours } from "@/hooks/use-business-hours";

export default function LocationSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const { isOpen, currentStatus } = useBusinessHours();

  const businessHours = [
    { day: "Monday", hours: "9:00 AM - 9:00 PM" },
    { day: "Tuesday", hours: "9:00 AM - 9:00 PM" },
    { day: "Wednesday", hours: "9:00 AM - 9:00 PM" },
    { day: "Thursday", hours: "9:00 AM - 9:00 PM" },
    { day: "Friday", hours: "9:00 AM - 9:00 PM" },
    { day: "Saturday", hours: "9:00 AM - 9:00 PM" },
    { day: "Sunday", hours: "10:00 AM - 7:00 PM" },
  ];

  return (
    <section id="location" className="py-20 gradient-bg-3 relative" ref={ref}>
      <div className="max-w-6xl mx-auto px-4">
        <motion.h2
          className="text-5xl font-bold text-center mb-16 text-gradient"
          initial={{ y: 50, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          Find Us
        </motion.h2>
        
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Map Section */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={isInView ? { x: 0, opacity: 1 } : { x: -50, opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="glass-effect rounded-2xl p-8">
              <div className="flex items-center mb-6">
                <motion.div
                  className="relative"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {/* Subtle light behind icon */}
                  <motion.div
                    className="absolute -inset-2 bg-royal-blue/30 rounded-full blur-lg"
                    animate={{
                      opacity: [0.3, 0.7, 0.3],
                      scale: [0.8, 1.2, 0.8]
                    }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                  <MapPin className="w-8 h-8 text-royal-blue mr-4 relative z-10" />
                </motion.div>
                <div>
                  <h3 className="text-xl font-bold">Visit Our Shop</h3>
                  <p className="text-gray-300">3623 California Ave, Pittsburgh, PA 15212</p>
                </div>
              </div>
              
              <div className="h-64 bg-gray-800 rounded-xl mb-6 flex items-center justify-center overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3035.9876543210!2d-80.044142!3d40.4808335!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDI4JzUxLjAiTiA4MMKwMDInMzguOSJX!5e0!3m2!1sen!2sus!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0, borderRadius: "0.75rem" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              
              <motion.a
                href="https://www.google.com/maps/place/Kings+%26+Queens+Exquisite+Cuts/@40.4808335,-80.044142,17z"
                target="_blank"
                rel="noopener noreferrer"
                className="text-royal-blue hover:text-blue-400 transition-colors duration-300 flex items-center"
                whileHover={{ scale: 1.05 }}
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                Open in Google Maps
              </motion.a>
            </div>
          </motion.div>

          {/* Hours & Contact */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={isInView ? { x: 0, opacity: 1 } : { x: 50, opacity: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="glass-effect rounded-2xl p-8">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <motion.div className="relative">
                    {/* Subtle light behind clock icon */}
                    <motion.div
                      className="absolute -inset-2 bg-royal-blue/30 rounded-full blur-lg"
                      animate={{
                        opacity: [0.3, 0.7, 0.3],
                        scale: [0.8, 1.2, 0.8]
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                    <Clock className="w-8 h-8 text-royal-blue mr-4 relative z-10" />
                  </motion.div>
                  <h3 className="text-xl font-bold">Business Hours</h3>
                </div>
                
                <motion.div
                  className={`px-4 py-2 rounded-full text-sm font-bold ${
                    isOpen
                      ? "bg-green-600 text-white"
                      : "bg-red-600 text-white"
                  }`}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 500, delay: 0.5 }}
                >
                  {currentStatus}
                </motion.div>
              </div>
              
              <div className="space-y-3 mb-8">
                {businessHours.map((schedule, index) => (
                  <motion.div
                    key={schedule.day}
                    className="flex justify-between"
                    initial={{ x: 20, opacity: 0 }}
                    animate={isInView ? { x: 0, opacity: 1 } : { x: 20, opacity: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 * index }}
                  >
                    <span>{schedule.day}</span>
                    <span className="text-gray-300">{schedule.hours}</span>
                  </motion.div>
                ))}
              </div>

              <div className="border-t border-gray-600 pt-6">
                <div className="flex items-center mb-4">
                  <motion.div className="relative">
                    {/* Subtle light behind phone icon */}
                    <motion.div
                      className="absolute -inset-1.5 bg-royal-blue/25 rounded-full blur-md"
                      animate={{
                        opacity: [0.2, 0.5, 0.2],
                        scale: [0.9, 1.1, 0.9]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                    <Phone className="w-6 h-6 text-royal-blue mr-4 relative z-10" />
                  </motion.div>
                  <div>
                    <p className="font-bold">Call Us</p>
                    <motion.a
                      href="tel:+14124249395"
                      className="text-royal-blue hover:text-blue-400 transition-colors duration-300"
                      whileHover={{ scale: 1.05 }}
                    >
                      +1 412-424-9395
                    </motion.a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
