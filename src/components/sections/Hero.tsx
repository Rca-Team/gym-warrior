import { motion } from 'motion/react';
import { HeroCanvas } from '../3d/HeroCanvas';
import { ChevronRight, MessageCircle, Phone } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-[70svh] md:min-h-[85svh] flex items-center justify-center overflow-hidden pt-20 pb-10">
      {/* Heavy dark background with image/video overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2000&auto=format&fit=crop)' }}
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/bg-video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/80 to-[#0A0A0A]/50"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent"></div>
      </div>

      {/* 3D Canvas Background */}
      <HeroCanvas />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-12 w-full flex flex-col justify-center h-full pt-6 md:pt-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-4">
            <span className="h-0.5 w-6 md:w-12 bg-[#FF6B00]"></span>
            <span className="font-bebas tracking-wider text-[#FF6B00] text-sm md:text-xl">WELCOME TO THE FITNESS WARRIORS</span>
          </div>
          
          <h1 className="font-bebas text-6xl sm:text-7xl md:text-8xl lg:text-[110px] leading-[0.85] text-white mb-2 md:mb-4 tracking-tight">
            TRANSFORM <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-300 to-gray-500">YOUR BODY</span>
          </h1>
          
          <p className="font-inter text-sm md:text-lg text-gray-300 mb-5 md:mb-6 max-w-xl font-light leading-relaxed">
            Train harder. Get stronger. Achieve elite results with THE FITNESS WARRIORS. Join a community of dedicated athletes.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 md:gap-4">
            <motion.a 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#pricing"
              className="px-6 py-3.5 md:py-4 bg-[#FF6B00] text-white font-bebas text-lg md:text-2xl tracking-widest flex items-center justify-center gap-2 group shadow-[0_0_30px_rgba(255,107,0,0.4)]"
            >
              JOIN NOW
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.a>
            <motion.a 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="https://wa.me/919315273074"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 md:py-4 bg-[#25D366] text-white font-bebas text-xl md:text-2xl tracking-widest flex items-center justify-center gap-2 group shadow-[0_0_30px_rgba(37,211,102,0.3)] hover:bg-[#20bd5a] transition-all"
            >
              <MessageCircle className="w-5 h-5" />
              WHATSAPP
            </motion.a>
            <motion.a 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="tel:+919315273074"
              className="px-6 py-3.5 md:py-4 bg-transparent border border-white/20 text-white font-bebas text-lg md:text-2xl tracking-widest text-center hover:bg-white hover:text-black transition-colors flex items-center justify-center gap-2"
            >
              <Phone className="w-5 h-5" />
              CALL NOW
            </motion.a>
          </div>

          <div className="mt-8 md:mt-16 flex items-center gap-6 md:gap-12 border-t border-white/10 pt-6 md:pt-8 relative z-20">
            <div>
              <div className="font-bebas text-2xl md:text-4xl text-white">388+</div>
              <div className="text-gray-400 text-[10px] md:text-sm tracking-wider uppercase font-medium">5-Star Reviews</div>
            </div>
            <div>
              <div className="font-bebas text-2xl md:text-4xl text-white">Elite</div>
              <div className="text-gray-400 text-[10px] md:text-sm tracking-wider uppercase font-medium">Certified Trainers</div>
            </div>
          </div>
        </motion.div>
      </div>
      
      {/* Decorative gradient glowing orb */}
      <div className="absolute top-1/2 right-1/4 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-[#FF3B30] rounded-full blur-[100px] md:blur-[150px] opacity-20 pointer-events-none mix-blend-screen mix-blend-lighten"></div>
      <div className="absolute bottom-0 right-0 w-[200px] md:w-[400px] h-[200px] md:h-[400px] bg-[#FF6B00] rounded-full blur-[80px] md:blur-[120px] opacity-20 pointer-events-none mix-blend-screen mix-blend-lighten"></div>
    </section>
  );
}
