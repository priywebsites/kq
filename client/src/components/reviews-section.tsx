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
          className="relative overflow-hidden"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <motion.div
            className="flex transition-transform duration-500 ease-in-out"
            style={{
              transform: `translateX(-${currentSlide * (100 / 3)}%)`,
            }}
          >
            {reviews.map((review, index) => (
              <motion.div
                key={index}
                className="w-full md:w-1/2 lg:w-1/3 flex-shrink-0 px-4"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="glass-effect rounded-2xl p-8 text-center h-full">
                  <StarRating />
                  <p className="text-lg mb-6">"{review.text}"</p>
                  <p className="text-gray-400">- {review.author}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
        
        {/* Carousel indicators */}
        <div className="flex justify-center mt-8 space-x-2">
          {reviews.map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide ? "bg-royal-blue" : "bg-gray-600"
              }`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
