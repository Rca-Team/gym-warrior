import { motion } from 'motion/react';
import { useEffect, useState, useRef } from 'react';

function Counter({ end, suffix = "", duration = 2 }: { end: number, suffix?: string, duration?: number }) {
  const [count, setCount] = useState(0);
  const nodeRef = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !hasAnimated) {
        setHasAnimated(true);
        let start = 0;
        const increment = end / (duration * 60);
        const timer = setInterval(() => {
          start += increment;
          if (start >= end) {
            setCount(end);
            clearInterval(timer);
          } else {
            setCount(Math.ceil(start));
          }
        }, 1000 / 60);
      }
    }, { threshold: 0.5 });
    
    if (nodeRef.current) observer.observe(nodeRef.current);
    return () => observer.disconnect();
  }, [end, duration, hasAnimated]);

  return <div ref={nodeRef} className="font-bebas text-4xl sm:text-6xl md:text-8xl text-white">{count}{suffix}</div>;
}

export function Stats() {
  return (
    <section className="py-6 md:py-8 bg-[#111] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#FF6B00]/10 via-[#0A0A0A] to-[#0A0A0A]"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-12">
        <div className="grid grid-cols-3 gap-2 md:gap-12 text-center divide-x divide-white/10">
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
          >
            <Counter end={388} suffix="+" />
            <div className="text-[#FF6B00] font-bebas text-sm md:text-2xl tracking-wider mt-1 md:mt-2">5-STAR REVIEWS</div>
          </motion.div>
          
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.2 }}
          >
            <Counter end={850} suffix="+" />
            <div className="text-[#FF6B00] font-bebas text-sm md:text-2xl tracking-wider mt-1 md:mt-2">ACTIVE MEMBERS</div>
          </motion.div>
          
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.4 }}
          >
            <Counter end={12000} suffix="+" />
            <div className="text-[#FF6B00] font-bebas text-sm md:text-2xl tracking-wider mt-1 md:mt-2">HOURS TRAINED</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
