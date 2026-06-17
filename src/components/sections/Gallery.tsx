import { motion } from 'motion/react';
import { SectionHeader } from '../ui/SectionHeader';

const images = [
  "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1576678927484-cc907957088c?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=800&auto=format&fit=crop"
];

export function Gallery() {
  return (
    <section id="gallery" className="py-8 md:py-12 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-8 md:mb-12">
        <SectionHeader 
          titleStart="THE"
          titleHighlight="FACILITY"
          subtitle="Explore our state-of-the-art training grounds."
          alignment="center"
          className="mb-0 md:mb-0" // Gallery already has mb-16 on parent
        />
      </div>

      <div className="max-w-[1600px] mx-auto px-4 md:px-8">
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((src, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: (idx % 3) * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="break-inside-avoid relative group overflow-hidden rounded-sm"
              style={{ transformPerspective: 1000 }}
            >
              <img 
                src={src} 
                alt={`Gym Facility ${idx + 1}`} 
                loading="lazy"
                className="w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                 <span className="text-white font-bebas text-2xl tracking-widest translate-y-4 group-hover:translate-y-0 transition-all duration-300">VIEW</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
