import { motion } from "framer-motion";
import { Scissors, Sparkles, SmilePlus } from "lucide-react";

export function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section id="about" className="py-24 bg-[#F8F8F8] relative">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="text-center mb-16"
        >
          <motion.h2 variants={itemVariants} className="text-3xl md:text-5xl font-display font-bold text-gray-900 mb-4">
            About <span className="text-[#D4AF37] italic">Us</span>
          </motion.h2>
          <motion.div variants={itemVariants} className="w-24 h-1 bg-[#D4AF37] mx-auto mb-8"></motion.div>
          <motion.p variants={itemVariants} className="text-gray-600 max-w-3xl mx-auto text-lg leading-relaxed font-light">
            Welcome to <strong className="text-gray-900 font-medium">Headlines Unisex Salon</strong> — Dharwad's premier unisex salon. 
            With years of expertise in hair, skin, and makeovers, our team of professional stylists is dedicated to bringing out your best self. 
            We use top-quality products and the latest techniques to ensure you leave feeling confident and beautiful.
          </motion.p>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12"
        >
          {/* Card 1 */}
          <motion.div 
            variants={itemVariants}
            className="bg-white border border-gray-100 p-8 rounded-2xl text-center group hover:border-[#D4AF37]/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-500"
          >
            <div className="w-16 h-16 mx-auto bg-gray-50 border border-gray-100 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-[#D4AF37]/10 transition-all duration-300">
              <Scissors className="w-8 h-8 text-[#D4AF37]" strokeWidth={1.5} />
            </div>
            <h3 className="text-xl font-display font-semibold mb-3 text-gray-900">Expert Stylists</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Our highly trained professionals stay updated with the latest trends to deliver precision cuts and flawless styles.
            </p>
          </motion.div>

          {/* Card 2 */}
          <motion.div 
            variants={itemVariants}
            className="bg-white border border-gray-100 p-8 rounded-2xl text-center group hover:border-[#D4AF37]/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-500"
          >
            <div className="w-16 h-16 mx-auto bg-gray-50 border border-gray-100 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-[#D4AF37]/10 transition-all duration-300">
              <Sparkles className="w-8 h-8 text-[#D4AF37]" strokeWidth={1.5} />
            </div>
            <h3 className="text-xl font-display font-semibold mb-3 text-gray-900">Premium Products</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              We exclusively use high-end, salon-quality brands to nourish your hair and skin while achieving perfect results.
            </p>
          </motion.div>

          {/* Card 3 */}
          <motion.div 
            variants={itemVariants}
            className="bg-white border border-gray-100 p-8 rounded-2xl text-center group hover:border-[#D4AF37]/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-500"
          >
            <div className="w-16 h-16 mx-auto bg-gray-50 border border-gray-100 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-[#D4AF37]/10 transition-all duration-300">
              <SmilePlus className="w-8 h-8 text-[#D4AF37]" strokeWidth={1.5} />
            </div>
            <h3 className="text-xl font-display font-semibold mb-3 text-gray-900">Your Satisfaction</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Your comfort and confidence are our top priorities. We listen to your needs to create a look you'll absolutely love.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
