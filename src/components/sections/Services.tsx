import { motion } from 'motion/react';
import { SectionHeader } from '../ui/SectionHeader';

const services = [
  { id: '01', title: "STRENGTH TRAINING", image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop" },
  { id: '02', title: "FUNCTIONAL FITNESS", image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1000&auto=format&fit=crop" },
  { id: '03', title: "PERSONAL COACHING", image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=1000&auto=format&fit=crop" },
];

export function Services() {
  return (
    <section id="services" className="py-8 md:py-12 bg-[#0A0A0A] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        <SectionHeader
          titleStart="ELITE"
          titleHighlight="SERVICES"
          subtitle="Tap into programs engineered by professionals to maximize your physical potential."
          layout="split"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 lg:gap-8">
          {services.map((svc, idx) => (
            <motion.div
              key={svc.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.8 }}
              className="group relative aspect-[4/3] sm:aspect-[3/4] overflow-hidden bg-[#1a1a1a] cursor-pointer rounded-sm"
            >
              <img 
                src={svc.image} 
                alt={svc.title} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-70 group-hover:opacity-40"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
              
              <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end">
                <span className="font-bebas text-[#FF6B00] text-3xl mb-1 translate-y-2 group-hover:translate-y-0 opacity-100 transition-all duration-500">
                  {svc.id}
                </span>
                <h3 className="font-bebas text-2xl md:text-4xl text-white tracking-wide md:group-hover:-translate-y-2 transition-transform duration-500">
                  {svc.title}
                </h3>
              </div>
              
              {/* Animated borders */}
              <div className="absolute top-0 left-0 w-full h-1 bg-transparent group-hover:bg-[#FF6B00] transition-colors duration-500 md:w-0 md:group-hover:w-full md:transition-all md:duration-700 ease-in-out"></div>
              <div className="absolute bottom-0 right-0 w-full h-1 bg-transparent group-hover:bg-[#FF6B00] transition-colors duration-500 md:w-0 md:group-hover:w-full md:transition-all md:duration-700 ease-in-out"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
