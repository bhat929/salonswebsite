import { useState } from "react";
import { motion } from "framer-motion";
import { Scissors, Palette, Droplet, Star, Crown, Heart } from "lucide-react";

interface ServicesProps {
  onOpenBooking?: () => void;
}

const services = [
  {
    id: 1,
    title: "Haircut & Wash",
    description: "Precision cutting tailored to your face shape. Men from ₹200, Women from ₹500.",
    icon: Scissors,
  },
  {
    id: 2,
    title: "Hair Styling",
    description: "Blowouts, curling, straightening, and intricate updos for any occasion.",
    icon: Star,
  },
  {
    id: 3,
    title: "Coloring & Highlights",
    description: "From natural touch-ups to bold transformations using premium, low-damage dyes.",
    icon: Palette,
  },
  {
    id: 4,
    title: "Facial & Skin Care",
    description: "Rejuvenating facials customized for your skin type to restore your natural glow.",
    icon: Droplet,
  },
  {
    id: 5,
    title: "Bridal Makeup",
    description: "Complete bridal packages ensuring you look breathtaking on your special day.",
    icon: Crown,
  },
  {
    id: 6,
    title: "Nail Art & Extensions",
    description: "Elegant manicures, pedicures, and custom nail designs that last.",
    icon: Heart,
  },
];

export function Services({ onOpenBooking }: ServicesProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <>
      <section id="services" className="py-24 bg-white relative overflow-hidden">
        <div className="absolute right-0 top-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-display font-bold text-gray-900 mb-4">
              Our <span className="text-primary italic">Services</span>
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
            <p className="text-gray-500 font-light text-lg uppercase tracking-widest">
              Everything you need for a perfect look
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          >
            {services.map((service) => (
              <motion.div
                key={service.id}
                variants={cardVariants}
                className="bg-white border border-gray-100 rounded-2xl p-8 transition-all duration-300 group flex flex-col h-full hover:shadow-xl hover:border-[#D4AF37]/50 hover:-translate-y-1"
              >
                <div className="mb-6 bg-gray-50 w-14 h-14 rounded-full flex items-center justify-center border border-gray-100 group-hover:border-[#D4AF37]/50 group-hover:scale-110 transition-all duration-300">
                  <service.icon className="w-6 h-6 text-[#D4AF37]" strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-display font-semibold mb-3 text-gray-900 group-hover:text-[#D4AF37] transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-8 flex-grow">
                  {service.description}
                </p>
                <div className="pt-4 border-t border-gray-100 mt-auto">
                  <button
                    onClick={onOpenBooking}
                    className="inline-flex items-center text-sm font-semibold text-gray-900 hover:text-[#D4AF37] transition-colors uppercase tracking-wider group/btn"
                  >
                    Book Now
                    <span className="ml-2 transform group-hover/btn:translate-x-1 transition-transform">→</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
