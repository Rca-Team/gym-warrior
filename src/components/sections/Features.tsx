import { motion } from 'motion/react';
import { Target, Activity, Flame, Users, Dumbbell, ShieldCheck, ArrowRight } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';

const features = [
  { icon: ShieldCheck, title: "CERTIFIED TRAINERS", desc: "Expert guidance from internationally certified fitness professionals." },
  { icon: Activity, title: "PERSONAL TRAINING", desc: "1-on-1 coaching tailored directly to your specific goals and biology." },
  { icon: Target, title: "MODERN EQUIPMENT", desc: "State-of-the-art biomechanically perfect machines and free weights." },
  { icon: Flame, title: "WEIGHT LOSS", desc: "Science-backed metabolic conditioning and nutrition planning." },
  { icon: Dumbbell, title: "MUSCLE BUILDING", desc: "Hypertrophy specialized equipment and structured lifting phases." },
  { icon: Users, title: "GROUP TRAINING", desc: "High-energy collective sessions to push your limits together." }
];

export function Features() {
  return (
    <section id="features" className="py-8 md:py-12 bg-[#0A0A0A] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 relative z-10">
        <SectionHeader 
          titleStart="WHY CHOOSE"
          titleHighlight="THE FITNESS WARRIORS"
          subtitle="We don't just provide a space to workout. We provide the architecture for human transformation."
          alignment="center"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {features.map((feat, idx) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ y: -5, rotateX: 2, rotateY: 2 }}
              style={{ transformPerspective: 1000 }}
              className="glass-card p-6 md:p-8 group relative overflow-hidden cursor-pointer"
            >
              {/* Hover gradient background effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#FF6B00]/0 to-[#FF3B30]/0 group-hover:from-[#FF6B00]/10 group-hover:to-[#FF3B30]/10 transition-colors duration-500"></div>
              
              <div className="flex items-center gap-4 mb-4 md:mb-6 md:block">
                <feat.icon className="w-8 h-8 md:w-12 md:h-12 text-[#FF6B00] relative z-10 flex-shrink-0" />
                <h3 className="font-bebas text-xl md:text-2xl text-white tracking-wide relative z-10 md:mt-4">{feat.title}</h3>
              </div>
              <p className="font-inter text-sm md:text-base text-gray-400 relative z-10 leading-relaxed">{feat.desc}</p>
              
              {/* Decorative line */}
              <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-[#FF6B00] to-[#FF3B30] group-hover:w-full transition-all duration-500"></div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <a href="#contact" className="inline-flex items-center gap-2 px-8 py-4 bg-[#1A1A1A] border border-[#FF6B00]/30 text-white font-bebas text-xl tracking-widest hover:bg-[#FF6B00] hover:border-[#FF6B00] transition-all transform hover:scale-105 group">
            START YOUR JOURNEY TODAY
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
