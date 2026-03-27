import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, MessageCircle } from "lucide-react";

export interface ServiceInfo {
  title: string;
  description: string;
  whatsappText: string;
}

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
}

const SERVICES = [
  {
    key: "haircut",
    name: "Haircut & Wash",
    description: "Precision cut + luxury shampoo, conditioning & blow dry.",
    image: "service-haircut.jpg",
    waText: "a Haircut %26 Wash",
  },
  {
    key: "color",
    name: "Hair Coloring",
    description: "Balayage, highlights, global color using premium low-damage dyes.",
    image: "service-color.jpg",
    waText: "Hair Coloring",
  },
  {
    key: "nails",
    name: "Nail Art & Extensions",
    description: "Beautiful manicures, gel polish & custom nail art designs.",
    image: "service-nails.jpg",
    waText: "Nail Art %26 Extensions",
  },
  {
    key: "bridal",
    name: "Bridal Makeup",
    description: "Complete bridal packages for your most special day.",
    image: "service-bridal.jpg",
    waText: "Bridal Makeup",
  },
  {
    key: "facial",
    name: "Facial & Skin Care",
    description: "Rejuvenating facials customized for your skin type.",
    image: "service-facial.png",
    waText: "a Facial %26 Skin Care treatment",
  },
];

export function BookingModal({ open, onClose }: BookingModalProps) {
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    const fn = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, [onClose]);

  const handleBook = (waText: string) => {
    const url = `https://wa.me/919353002408?text=Hello%2C%20I%20want%20to%20book%20${waText}%20at%20Headlines%20Unisex%20Salon.`;
    window.open(url, "_blank");
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-white rounded-3xl shadow-2xl w-full max-w-3xl max-h-[92vh] overflow-y-auto border border-gray-100">
              {/* Header */}
              <div className="flex items-center justify-between px-8 py-6 border-b border-gray-100">
                <div>
                  <p className="text-[#D4AF37] text-xs uppercase tracking-[0.3em] font-medium mb-1">Headlines Unisex Salon</p>
                  <h2 className="text-2xl font-display font-bold text-gray-900">Choose a Service</h2>
                  <p className="text-gray-500 text-sm mt-1">Select a service to book via WhatsApp</p>
                </div>
                <button onClick={onClose} className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:text-gray-900 hover:bg-gray-200 transition-all" aria-label="Close">
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Service Grid */}
              <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {SERVICES.map((svc, i) => (
                  <motion.button
                    key={svc.key}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.06 }}
                    onClick={() => handleBook(svc.waText)}
                    className="group text-left rounded-2xl overflow-hidden border border-gray-100 hover:border-[#D4AF37] hover:shadow-xl transition-all duration-300 bg-white"
                  >
                    {/* Service Image */}
                    <div className="relative h-40 overflow-hidden">
                      <img
                        src={`${import.meta.env.BASE_URL}images/${svc.image}`}
                        alt={svc.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        onError={(e) => { (e.target as HTMLImageElement).src = `${import.meta.env.BASE_URL}images/hero-bg.png`; }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    </div>
                    {/* Service Info */}
                    <div className="p-4">
                      <h3 className="font-display font-semibold text-gray-900 text-base mb-1 group-hover:text-[#D4AF37] transition-colors">{svc.name}</h3>
                      <p className="text-gray-500 text-xs leading-relaxed mb-3">{svc.description}</p>
                      <div className="flex items-center gap-1.5 text-[#D4AF37] text-xs font-semibold uppercase tracking-wider">
                        <MessageCircle className="w-3.5 h-3.5" />
                        Book via WhatsApp
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>

              <div className="px-8 pb-6 text-center text-xs text-gray-400">
                Tap any service to open WhatsApp with a pre-filled booking message
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}