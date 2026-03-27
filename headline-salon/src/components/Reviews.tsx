import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  {
    id: 1,
    name: "Priya S.",
    rating: 5,
    text: "Amazing experience! The stylists are so professional and skilled. My hair has never looked better. Highly recommend Headline Salon!",
    initial: "P"
  },
  {
    id: 2,
    name: "Rahul M.",
    rating: 5,
    text: "Best salon in Dharwad! The haircut was perfect, the ambiance is great, and the staff is very friendly. Will definitely come back.",
    initial: "R"
  },
  {
    id: 3,
    name: "Sneha K.",
    rating: 5,
    text: "I had my bridal makeup done here and it was absolutely stunning. The team really listened to what I wanted and delivered beyond expectations!",
    initial: "S"
  },
  {
    id: 4,
    name: "Amit V.",
    rating: 4,
    text: "Very professional service and great quality products. The facial treatment was relaxing and my skin felt amazing after. Good value for money.",
    initial: "A"
  }
];

export function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-[#F8F8F8] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold text-gray-900 mb-4">
            Client <span className="text-[#D4AF37] italic">Reviews</span>
          </h2>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto mb-6"></div>
          <p className="text-gray-500 font-light text-lg uppercase tracking-widest">
            What they say about us
          </p>
        </motion.div>

        {/* CSS Grid for reviews - responsive */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white border border-gray-100 shadow-sm hover:shadow-md p-6 rounded-2xl flex flex-col transition-shadow duration-300"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-[#D4AF37]/10 text-[#D4AF37] rounded-full flex items-center justify-center font-display font-bold text-xl">
                  {review.initial}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{review.name}</h4>
                  <div className="flex gap-1 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-3.5 h-3.5 ${i < review.rating ? "fill-[#D4AF37] text-[#D4AF37]" : "text-gray-200"}`} 
                      />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-600 text-sm font-light italic flex-grow">
                "{review.text}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
