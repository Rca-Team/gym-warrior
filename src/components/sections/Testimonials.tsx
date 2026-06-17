import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';

const testimonials = [
  {
    id: "1",
    name: "Rahul Verma",
    role: "Member for 2 years",
    content: "The Fitness Warriors in Krishna Nagar is absolutely top-tier. By far the best gym equipment and high-energy atmosphere in the Pandit Park area. The coaches are super helpful and always correct your posture and lifting form.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=faces"
  },
  {
    id: "2",
    name: "Sneha Gupta",
    role: "Regular Member",
    content: "Incredibly neat and clean atmosphere, spacious cardio section, and very helpful training partners. Finding a premium gym at such an affordable price in East Delhi (Jheel/Krishna Nagar) is a game-changer.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=faces"
  },
  {
    id: "3",
    name: "Karan Sharma",
    role: "Strength Athlete",
    content: "Excellent free weight setup right opposite the Geeta Colony Police Station. Vibe is ultra-motivating, other lifters are respectful, and the owner actively keeps adding high-quality machines. Best training zone hands down!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&h=150&fit=crop&crop=faces"
  }
];

export function Testimonials() {
  return (
    <section id="reviews" className="py-8 md:py-12 bg-[#0A0A0A] overflow-hidden relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-[#FF6B00]/5 via-[#0A0A0A] to-[#0A0A0A]"></div>
      
      <div className="max-w-7xl mx-auto px-4 md:px-12 relative z-10">
        <SectionHeader
          titleStart="REAL"
          titleHighlight="RESULTS"
          subtitle="Don't just take our word for it. Hear from those who put in the work."
          layout="split"
        >
          <div className="flex items-center justify-start md:justify-end gap-4 bg-[#1A1A1A] p-4 rounded-lg border border-white/5 mt-4 md:mt-0">
             <div className="text-right">
                <div className="font-bebas text-3xl md:text-4xl text-white">4.9/5</div>
                <div className="text-[#FF6B00] flex">
                   {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
             </div>
             <div className="h-10 w-px bg-white/10"></div>
             <div>
                <div className="font-bebas text-xl text-white">388+</div>
                <div className="text-gray-400 text-xs uppercase tracking-widest">Google Reviews</div>
             </div>
          </div>
        </SectionHeader>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="glass-card p-8 group hover:-translate-y-2 transition-transform duration-500 relative"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-white/5 group-hover:text-[#FF6B00]/20 transition-colors duration-500" />
              
              <div className="flex gap-1 mb-6 relative z-10">
                 {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-[#FF6B00] fill-current drop-shadow-[0_0_8px_rgba(255,107,0,0.5)]" />
                 ))}
              </div>
              <p className="text-gray-300 font-inter leading-relaxed mb-8 relative z-10">"{t.content}"</p>
              <div className="flex items-center gap-4 border-t border-white/10 pt-6 mt-auto">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover border-2 border-white/10" />
                <div>
                  <div className="font-bebas text-xl text-white tracking-wide">{t.name}</div>
                  <div className="text-[#FF6B00] text-sm uppercase tracking-wider font-semibold">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
