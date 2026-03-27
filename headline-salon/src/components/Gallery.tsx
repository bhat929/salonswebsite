import { motion } from "framer-motion";
import { Maximize2 } from "lucide-react";

const BASE = import.meta.env.BASE_URL;

const images = [
  {
    src: `${BASE}images/gallery-bridal.jpg`,
    alt: "Bridal Makeup — Traditional South Indian Bride",
    label: "Bridal Makeover",
    span: "md:col-span-1 md:row-span-2",
  },
  {
    src: `${BASE}images/gallery-haircut.jpg`,
    alt: "Men's Haircut — Pompadour Fade",
    label: "Men's Haircut",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    src: `${BASE}images/gallery-nails.jpg`,
    alt: "Nail Art — Crimson & Gold Glitter",
    label: "Nail Art",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    src: `${BASE}images/gallery-color.jpg`,
    alt: "Hair Coloring — Rich Burgundy Balayage",
    label: "Balayage Color",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    src: `${BASE}images/gallery-styling.jpg`,
    alt: "Hair Styling — Long Wavy Blowout",
    label: "Hair Styling",
    span: "md:col-span-1 md:row-span-1",
  },
];

export function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-[#F8F8F8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold text-gray-900 mb-4">
            Our <span className="text-[#D4AF37] italic">Work</span>
          </h2>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto mb-6"></div>
          <p className="text-gray-500 font-light text-lg uppercase tracking-widest">
            Real results from our salon
          </p>
        </motion.div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 auto-rows-[220px] gap-4">
          {images.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className={`relative overflow-hidden rounded-2xl group shadow-sm ${img.span}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-300 flex flex-col items-center justify-center gap-2">
                <Maximize2 className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-6 h-6" />
                <span className="text-white text-sm font-display font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 tracking-wide">
                  {img.label}
                </span>
              </div>
              {/* Always-visible label on mobile */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent px-4 py-3 md:hidden">
                <span className="text-white text-xs font-semibold tracking-wide">{img.label}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Instagram CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <a
            href="https://www.instagram.com/headlines_dharwad"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 border border-[#D4AF37] text-[#D4AF37] font-semibold rounded-full hover:bg-[#D4AF37] hover:text-black transition-all duration-300 uppercase tracking-widest text-sm"
          >
            View More on Instagram
          </a>
        </motion.div>
      </div>
    </section>
  );
}
