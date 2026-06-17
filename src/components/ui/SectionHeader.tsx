import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

interface SectionHeaderProps {
  titleStart: string;
  titleHighlight?: string;
  titleEnd?: string;
  subtitle?: string;
  alignment?: 'left' | 'center';
  layout?: 'stack' | 'split';
  className?: string;
  children?: React.ReactNode;
}

export function SectionHeader({ 
  titleStart, 
  titleHighlight, 
  titleEnd, 
  subtitle, 
  alignment = 'center',
  layout = 'stack',
  className = '',
  children
}: SectionHeaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleSplitRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 85%',
        toggleActions: 'play none none reverse'
      }
    });

    tl.fromTo(titleSplitRef.current,
      { y: 50, opacity: 0, rotateX: -15 },
      { y: 0, opacity: 1, rotateX: 0, duration: 0.8, ease: 'back.out(1.2)' }
    );

    if (subtitleRef.current) {
      tl.fromTo(subtitleRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' },
        "-=0.5"
      );
    }
  }, { scope: containerRef });

  return (
    <div 
      ref={containerRef} 
      className={`mb-6 md:mb-10 flex flex-col ${
        layout === 'split' 
          ? 'md:flex-row md:items-end justify-between gap-3 md:gap-6 text-left origin-bottom' 
          : alignment === 'center' ? 'items-center text-center' : 'items-start text-left'
      } ${className}`}
      style={{ perspective: '1000px' }}
    >
      <div className={layout === 'split' ? '' : ''}>
        <h2 
          ref={titleSplitRef}
          className={`font-bebas text-5xl md:text-7xl text-white origin-bottom ${layout === 'split' ? 'mb-0' : 'mb-2 md:mb-4'}`}
        >
          {titleStart}
          {titleHighlight && <span className="text-[#FF6B00]"> {titleHighlight}</span>}
          {titleEnd && <span> {titleEnd}</span>}
        </h2>
      </div>
      
      {subtitle && (
        <div className={layout === 'split' ? 'text-left md:text-right' : ''}>
          <p 
            ref={subtitleRef}
            className={`font-inter text-gray-400 text-sm md:text-lg font-light leading-relaxed m-0 inline-block ${
              layout === 'split' ? 'max-w-sm' : 'max-w-2xl'
            }`}
          >
            {subtitle}
          </p>
        </div>
      )}
      {children}
    </div>
  );
}
