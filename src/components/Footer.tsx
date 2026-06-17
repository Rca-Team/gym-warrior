import { Dumbbell, Instagram, Facebook, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#050505] pt-12 pb-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <a href="#" className="flex items-center gap-2 mb-6">
              <Dumbbell className="w-8 h-8 text-[#FF6B00]" />
              <span className="font-bebas text-3xl tracking-wider text-white">
                THE FITNESS <span className="text-[#FF6B00]">WARRIORS</span>
              </span>
            </a>
            <p className="text-gray-500 font-inter max-w-sm mb-8 leading-relaxed">
              Premium fitness destination in East Delhi (Krishna Nagar). State-of-the-art equipment, certified trainers, and a community driven by results.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/5 rounded-sm flex items-center justify-center text-white hover:bg-[#FF6B00] transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-sm flex items-center justify-center text-white hover:bg-[#FF6B00] transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-sm flex items-center justify-center text-white hover:bg-[#FF6B00] transition-colors">
                <MapPin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bebas text-xl text-white mb-6 tracking-wide">QUICK LINKS</h4>
            <ul className="space-y-3 font-inter text-gray-500">
              <li><a href="#features" className="hover:text-[#FF6B00] transition-colors">Why Choose Us</a></li>
              <li><a href="#services" className="hover:text-[#FF6B00] transition-colors">Services</a></li>
              <li><a href="#gallery" className="hover:text-[#FF6B00] transition-colors">Facility Gallery</a></li>
              <li><a href="#pricing" className="hover:text-[#FF6B00] transition-colors">Membership Plans</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bebas text-xl text-white mb-6 tracking-wide">CONTACT</h4>
            <ul className="space-y-3 font-inter text-gray-500">
              <li>+91 93152 73074</li>
              <li>Krishna Nagar, Delhi</li>
              <li>info@fitnesswarriors.in</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 font-inter text-sm">
            © {new Date().getFullYear()} The Fitness Warriors. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-600 font-inter">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
