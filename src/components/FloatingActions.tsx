import { MessageCircle, Phone } from 'lucide-react';
import { motion } from 'motion/react';

export function FloatingActions() {
  return (
    <div className="fixed right-0 top-1/2 -translate-y-1/2 z-[100] flex flex-col gap-2">
      <motion.a
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        whileHover={{ x: -5 }}
        href="https://wa.me/919315273074"
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-[#25D366] text-white rounded-l-lg flex items-center justify-center shadow-lg hover:shadow-xl shadow-[#25D366]/20 transition-all relative group"
        aria-label="WhatsApp"
      >
        <MessageCircle className="w-6 h-6 relative z-10" />
        <span className="absolute right-14 bg-[#25D366] text-white font-bebas px-4 py-2 rounded-l-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Chat on WhatsApp
        </span>
      </motion.a>

      <motion.a
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.7 }}
        whileHover={{ x: -5 }}
        href="tel:+919315273074"
        className="w-14 h-14 bg-white text-black rounded-l-lg flex items-center justify-center shadow-lg hover:shadow-xl transition-all group"
        aria-label="Call Us"
      >
        <Phone className="w-6 h-6" />
        <span className="absolute right-14 bg-white text-black font-bebas px-4 py-2 rounded-l-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Call Now
        </span>
      </motion.a>
    </div>
  );
}
