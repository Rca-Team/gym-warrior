import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';

export function Contact() {
  return (
    <section id="contact" className="py-8 md:py-12 bg-[#0A0A0A] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
             initial={{ opacity: 0, x: -30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
          >
            <SectionHeader
              titleStart="READY TO"
              titleHighlight="COMMIT?"
              subtitle="Drop by for a tour, or reach out to claim your free trial pass. Our iron is waiting."
              alignment="left"
              className="mb-8 md:mb-12"
            />
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#FF6B00]/10 flex items-center justify-center rounded-sm shrink-0">
                  <MapPin className="w-6 h-6 text-[#FF6B00]" />
                </div>
                <div>
                  <h4 className="font-bebas text-xl text-white mb-1">LOCATION</h4>
                  <p className="text-gray-400 font-inter text-sm leading-relaxed">
                    The Fitness Warriors Gym,<br />
                    A-663, 2nd Floor, Pandit Park,<br />
                    Krishna Nagar (Opp. Geeta Colony Police Station),<br />
                    Delhi - 110051
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#FF6B00]/10 flex items-center justify-center rounded-sm shrink-0">
                  <Phone className="w-6 h-6 text-[#FF6B00]" />
                </div>
                <div>
                  <h4 className="font-bebas text-xl text-white mb-1">PHONE</h4>
                  <p className="text-gray-400 font-inter text-sm">+91 93152 73074</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#FF6B00]/10 flex items-center justify-center rounded-sm shrink-0">
                  <Clock className="w-6 h-6 text-[#FF6B00]" />
                </div>
                <div>
                  <h4 className="font-bebas text-xl text-white mb-1">HOURS</h4>
                  <p className="text-gray-400 font-inter text-sm">Mon - Sat: 5:30 AM - 10:30 PM<br/>Sun: 7:00 AM - 1:00 PM</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
             initial={{ opacity: 0, x: 30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             className="glass p-8 relative"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#FF6B00] to-[#FF3B30]"></div>
            <h3 className="font-bebas text-3xl text-white mb-8 tracking-wide">CLAIM FREE TRIAL</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block font-bebas text-gray-400 tracking-widest text-sm mb-2">FULL NAME</label>
                <input type="text" className="w-full bg-[#1A1A1A] border border-white/10 p-4 text-white font-inter placeholder-gray-600 focus:outline-none focus:border-[#FF6B00] transition-colors" placeholder="John Doe" />
              </div>
              <div>
                <label className="block font-bebas text-gray-400 tracking-widest text-sm mb-2">PHONE NUMBER</label>
                <input type="tel" className="w-full bg-[#1A1A1A] border border-white/10 p-4 text-white font-inter placeholder-gray-600 focus:outline-none focus:border-[#FF6B00] transition-colors" placeholder="+91" />
              </div>
              <div>
                <label className="block font-bebas text-gray-400 tracking-widest text-sm mb-2">GOAL</label>
                <select className="w-full bg-[#1A1A1A] border border-white/10 p-4 text-white font-inter focus:outline-none focus:border-[#FF6B00] transition-colors appearance-none">
                  <option>Weight Loss</option>
                  <option>Muscle Building</option>
                  <option>General Fitness</option>
                </select>
              </div>
              <button type="submit" className="w-full py-4 bg-white text-black font-bebas text-xl tracking-widest mt-4 hover:bg-[#FF6B00] hover:text-white transition-all transform hover:scale-[1.02]">
                SUBMIT REQUEST
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
