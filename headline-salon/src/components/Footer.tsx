import { Instagram, Facebook, MessageCircle } from "lucide-react";
import { ADDRESS, INSTAGRAM_LINK, PHONE_NUMBER, WHATSAPP_LINK } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Col */}
          <div className="lg:col-span-1">
            <a href="#home" className="font-display font-bold text-[#D4AF37] tracking-widest block mb-4 leading-tight">
              <span className="text-2xl block">HEADLINES</span>
              <span className="text-white text-xs tracking-[0.2em] block">UNISEX SALON</span>
            </a>
            <p className="text-gray-400 text-sm font-light leading-relaxed mb-6">
              Your trusted destination for premium hair, skin, and beauty services in Dharwad. We bring out your confidence through style.
            </p>
            <div className="flex gap-4">
              <a href={INSTAGRAM_LINK} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-gray-800 border border-gray-700 flex items-center justify-center text-white hover:text-[#D4AF37] hover:border-[#D4AF37] transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 border border-gray-700 flex items-center justify-center text-white hover:text-[#D4AF37] hover:border-[#D4AF37] transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-gray-800 border border-gray-700 flex items-center justify-center text-white hover:text-[#D4AF37] hover:border-[#D4AF37] transition-colors">
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-display font-semibold text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'About', 'Services', 'Gallery', 'Reviews'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-gray-400 text-sm hover:text-[#D4AF37] transition-colors block">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-display font-semibold text-white mb-6">Our Services</h4>
            <ul className="space-y-3">
              {['Haircut & Wash', 'Hair Styling', 'Color & Highlights', 'Facial & Skin Care', 'Bridal Makeup'].map((service) => (
                <li key={service}>
                  <a href="#services" className="text-gray-400 text-sm hover:text-[#D4AF37] transition-colors block">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-display font-semibold text-white mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="text-gray-400 text-sm flex items-start gap-3">
                <span className="text-[#D4AF37] shrink-0 mt-1">•</span>
                <span>{ADDRESS}</span>
              </li>
              <li className="text-gray-400 text-sm flex items-center gap-3">
                <span className="text-[#D4AF37] shrink-0">•</span>
                <a href={`tel:+919353002408`} className="hover:text-[#D4AF37] transition-colors">{PHONE_NUMBER}</a>
              </li>
              <li className="text-gray-400 text-sm flex items-center gap-3">
                <span className="text-[#D4AF37] shrink-0">•</span>
                <a href={`mailto:hello@headlinesalon.com`} className="hover:text-[#D4AF37] transition-colors">hello@headlinesalon.com</a>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-xs text-center md:text-left">
            &copy; {new Date().getFullYear()} Headlines Unisex Salon. All rights reserved.
          </p>
          <div className="flex gap-4 text-xs text-gray-400">
            <a href="#" className="hover:text-[#D4AF37] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#D4AF37] transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
