import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Star } from "lucide-react";

export default function ReviewsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [currentSlide, setCurrentSlide] = useState(0);

  const reviews = [
    {
      text: "Fantastic fade and super friendly!",
      author: "Marcus J.",
    },
    {
      text: "Best Jamaican barber in Pgh – clean cut every time.",
      author: "David L.",
    },
    {
      text: "Quick, professional, and modern vibe.",
      author: "Anthony R.",
    },
    {
      text: "Brought my kids – everyone looked amazing!",
      author: "Sarah M.",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % reviews.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [reviews.length]);

  const StarRating = () => (
    <div className="flex justify-center mb-4">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
      ))}
    </div>
  );

  return (
    <section id="reviews" className="py-20 gradient-bg-4 relative" ref={ref}>
      <div className="max-w-6xl mx-auto px-4">
        <motion.h2
          className="text-5xl font-bold text-center mb-4 text-gradient"
          initial={{ y: 50, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          What Our Clients Say
        </motion.h2>
        
        <motion.div
          className="w-32 h-1 bg-gradient-to-r from-royal-blue to-electric-blue mx-auto mb-16"
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        />
        
        <motion.div
          className="grid grid-cols-1 gap-8 max-w-4xl mx-auto"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              className="glass-effect rounded-3xl p-12 text-center group cursor-pointer relative overflow-hidden"
              initial={{ 
                scale: 0.8, 
                opacity: 0, 
                rotateX: 45,
                y: 100 
              }}
              animate={isInView ? { 
                scale: 1, 
                opacity: 1, 
                rotateX: 0,
                y: 0 
              } : { 
                scale: 0.8, 
                opacity: 0, 
                rotateX: 45,
                y: 100 
              }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.2,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ 
                scale: 1.02,
                rotateY: 2,
                boxShadow: "0 25px 50px rgba(59, 130, 246, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)"
              }}
              style={{
                transformStyle: "preserve-3d",
                perspective: "1000px"
              }}
            >
              {/* Animated background particles */}
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                {[...Array(12)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-yellow-400 rounded-full"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                    }}
                    animate={{
                      scale: [0, 1.5, 0],
                      opacity: [0, 1, 0],
                      rotate: [0, 180, 360],
                    }}
                    transition={{
                      duration: 2.5,
                      delay: i * 0.15,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                ))}
              </motion.div>

              {/* Electric border effect */}
              <motion.div
                className="absolute inset-0 rounded-3xl border border-transparent"
                style={{
                  background: "linear-gradient(90deg, transparent, rgba(251, 191, 36, 0.5), transparent)",
                  backgroundSize: "200% 100%"
                }}
                animate={{
                  backgroundPosition: ["-100% 0%", "100% 0%", "-100% 0%"]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear"
                }}
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
              />

              <motion.div
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
              >
                <StarRating />
              </motion.div>
              
              <motion.p 
                className="text-2xl mb-8 font-medium leading-relaxed"
                initial={{ opacity: 0.9 }}
                whileHover={{ opacity: 1, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                "{review.text}"
              </motion.p>
              
              <motion.p 
                className="text-gray-400 text-lg font-semibold"
                whileHover={{ 
                  color: "rgb(59, 130, 246)",
                  scale: 1.05
                }}
                transition={{ duration: 0.3 }}
              >
                - {review.author}
              </motion.p>

              {/* Glow effect on hover */}
              <motion.div
                className="absolute inset-0 rounded-3xl"
                initial={{ 
                  background: "radial-gradient(circle at center, transparent 60%, rgba(59, 130, 246, 0) 100%)"
                }}
                whileHover={{ 
                  background: "radial-gradient(circle at center, rgba(59, 130, 246, 0.1) 0%, transparent 70%)"
                }}
                transition={{ duration: 0.5 }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
