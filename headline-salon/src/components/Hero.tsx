import { motion } from "framer-motion";

interface HeroProps {
  onOpenBooking?: () => void;
}

export function Hero({ onOpenBooking }: HeroProps) {
  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={`${import.meta.env.BASE_URL}images/hero-bg.png`}
          alt="Headline Salon Interior"
          className="w-full h-full object-cover object-center"
        />
        {/* Dark gradient overlay for text readability and moody aesthetic over the image */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/80"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-[#D4AF37] font-sans text-sm md:text-base uppercase tracking-[0.3em] block mb-4"
        >
          Style. Beauty. Confidence.
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-white mb-6 drop-shadow-lg"
        >
          Headlines <span className="text-[#D4AF37] italic font-light">Unisex Salon</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-lg md:text-xl text-white/90 font-light mb-10 max-w-2xl mx-auto"
        >
          Your Trusted Hair & Beauty Guardian in Dharwad.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
        >
          <button
            onClick={onOpenBooking}
            className="w-full sm:w-auto px-8 py-4 bg-[#D4AF37] text-black font-semibold rounded-full hover:bg-[#D4AF37]/90 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 uppercase tracking-widest text-sm"
          >
            Book Appointment
          </button>
          <a
            href="#services"
            className="w-full sm:w-auto px-8 py-4 bg-transparent border border-[#D4AF37]/50 text-white font-semibold rounded-full hover:bg-[#D4AF37]/10 hover:border-[#D4AF37] hover:-translate-y-1 transition-all duration-300 uppercase tracking-widest text-sm"
          >
            View Services
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-white/50 uppercase tracking-widest">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-[#D4AF37]/50 to-transparent"></div>
      </motion.div>
    </section>
  );
}
