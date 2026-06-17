import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Scale, Ruler, Award, CheckCircle2, ChevronRight, Sparkles } from 'lucide-react';

type UnitSystem = 'METRIC' | 'IMPERIAL';

export function BmiPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!hasOpened) {
        setIsOpen(true);
        setHasOpened(true);
      }
    }, 4000);
    return () => clearTimeout(timer);
  }, [hasOpened]);

  const [unitSystem, setUnitSystem] = useState<UnitSystem>('METRIC');
  const [weightKg, setWeightKg] = useState<string>('70');
  const [heightCm, setHeightCm] = useState<string>('175');
  const [weightLbs, setWeightLbs] = useState<string>('154');
  const [heightFt, setHeightFt] = useState<string>('5');
  const [heightIn, setHeightIn] = useState<string>('9');

  const [bmi, setBmi] = useState<number | null>(null);
  const [bmiCategory, setBmiCategory] = useState<'under' | 'normal' | 'over' | 'obese' | null>(null);

  useEffect(() => {
    let computedBmi = null;
    if (unitSystem === 'METRIC') {
      const w = parseFloat(weightKg);
      const h = parseFloat(heightCm) / 100;
      if (w > 0 && h > 0) computedBmi = w / (h * h);
    } else {
      const w = parseFloat(weightLbs);
      const ft = parseFloat(heightFt) || 0;
      const inch = parseFloat(heightIn) || 0;
      const totalInches = (ft * 12) + inch;
      if (w > 0 && totalInches > 0) computedBmi = (w * 703) / (totalInches * totalInches);
    }

    if (computedBmi && !isNaN(computedBmi) && isFinite(computedBmi)) {
      setBmi(parseFloat(computedBmi.toFixed(1)));
      if (computedBmi < 18.5) setBmiCategory('under');
      else if (computedBmi < 25) setBmiCategory('normal');
      else if (computedBmi < 30) setBmiCategory('over');
      else setBmiCategory('obese');
    } else {
      setBmi(null);
      setBmiCategory(null);
    }
  }, [unitSystem, weightKg, heightCm, weightLbs, heightFt, heightIn]);

  const getCategoryTheme = () => {
    switch (bmiCategory) {
      case 'under':
        return {
          title: 'Underweight',
          textColor: 'text-sky-400',
          bgColor: 'bg-sky-400/10',
          borderColor: 'border-sky-400/20',
          gaugeColor: '#38BDF8',
          advice: 'Your weight is lower than optimal. We recommend a Strength & Hypertrophy program.',
        };
      case 'normal':
        return {
          title: 'Healthy',
          textColor: 'text-emerald-400',
          bgColor: 'bg-emerald-400/10',
          borderColor: 'border-emerald-400/20',
          gaugeColor: '#34D399',
          advice: 'Highly optimal athletic zone. Leverage this for progressive performance.',
        };
      case 'over':
        return {
          title: 'Overweight',
          textColor: 'text-amber-400',
          bgColor: 'bg-amber-400/10',
          borderColor: 'border-amber-400/20',
          gaugeColor: '#FBBF24',
          advice: 'Solid frame for Body Recomposition. Pair heavy resistance with a slight deficit.',
        };
      case 'obese':
        return {
          title: 'Obese',
          textColor: 'text-rose-500',
          bgColor: 'bg-rose-500/10',
          borderColor: 'border-rose-500/20',
          gaugeColor: '#F87171',
          advice: 'Perfect moment to kick off a comeback safely with our low-impact metabolic boosts.',
        };
      default:
        return {
          title: 'Enter Metrics',
          textColor: 'text-[#FF6B00]',
          bgColor: 'bg-[#FF6B00]/10',
          borderColor: 'border-[#FF6B00]/20',
          gaugeColor: '#FF6B00',
          advice: 'Adjust height and weight to calculate your BMI instantly.',
        };
    }
  };

  const themeColors = getCategoryTheme();
  
  const getBmiPercentage = () => {
    if (!bmi) return 0;
    const pct = ((bmi - 12) / (38 - 12)) * 100;
    return Math.min(Math.max(pct, 0), 100);
  };
  const bmiPct = getBmiPercentage();

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-4xl bg-[#111] border border-white/10 rounded-2xl p-6 md:p-8 z-10 max-h-[90vh] overflow-y-auto"
          >
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors p-1"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="text-center mb-6">
              <div className="flex justify-center mb-2">
                <Sparkles className="w-6 h-6 text-[#FF6B00]" />
              </div>
              <h2 className="font-bebas text-3xl md:text-4xl tracking-wide text-white mb-1">
                KNOW YOUR <span className="text-[#FF6B00]">METRICS</span>
              </h2>
              <p className="text-sm font-inter text-gray-400 max-w-md mx-auto">
                Quickly assess your current raw anatomical ratios to see which Warrior training plan fits you best.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              {/* Input Side */}
              <div className="bg-[#1A1A1A] p-5 rounded-xl border border-white/5 flex flex-col justify-between">
                <div>
                  <div className="grid grid-cols-2 gap-2 bg-[#0A0A0A] p-1.5 rounded-lg border border-white/5 mb-6 text-sm">
                    <button
                      onClick={() => setUnitSystem('METRIC')}
                      className={`py-1.5 font-bebas tracking-widest transition-all ${
                        unitSystem === 'METRIC' ? 'bg-[#FF6B00] text-white shadow' : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      METRIC
                    </button>
                    <button
                      onClick={() => setUnitSystem('IMPERIAL')}
                      className={`py-1.5 font-bebas tracking-widest transition-all ${
                        unitSystem === 'IMPERIAL' ? 'bg-[#FF6B00] text-white shadow' : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      IMPERIAL
                    </button>
                  </div>

                  {unitSystem === 'METRIC' ? (
                    <div className="space-y-5">
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-300 font-medium font-inter flex items-center gap-1.5">
                            <Ruler className="w-4 h-4 text-gray-500" /> Height
                          </span>
                          <span className="text-white font-mono text-xs">{heightCm} cm</span>
                        </div>
                        <input type="range" min="120" max="220" value={heightCm} onChange={(e) => setHeightCm(e.target.value)} className="w-full accent-[#FF6B00] h-1.5 bg-white/10 rounded cursor-pointer" />
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-300 font-medium font-inter flex items-center gap-1.5">
                            <Scale className="w-4 h-4 text-gray-500" /> Weight
                          </span>
                          <span className="text-white font-mono text-xs">{weightKg} kg</span>
                        </div>
                        <input type="range" min="35" max="150" value={weightKg} onChange={(e) => setWeightKg(e.target.value)} className="w-full accent-[#FF6B00] h-1.5 bg-white/10 rounded cursor-pointer" />
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-5">
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between items-center text-sm mb-2">
                          <span className="text-gray-300 font-medium font-inter flex items-center gap-1.5">
                            <Ruler className="w-4 h-4 text-gray-500" /> Height
                          </span>
                          <span className="text-white font-mono text-xs">{heightFt} ft {heightIn} in</span>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <select value={heightFt} onChange={(e) => setHeightFt(e.target.value)} className="w-full bg-[#0A0A0A] border border-white/10 rounded px-2 py-1.5 text-white font-mono focus:outline-none focus:border-[#FF6B00]">
                            {['3', '4', '5', '6', '7', '8'].map(f => <option key={f} value={f}>{f} ft</option>)}
                          </select>
                          <select value={heightIn} onChange={(e) => setHeightIn(e.target.value)} className="w-full bg-[#0A0A0A] border border-white/10 rounded px-2 py-1.5 text-white font-mono focus:outline-none focus:border-[#FF6B00]">
                            {['0','1','2','3','4','5','6','7','8','9','10','11'].map(i => <option key={i} value={i}>{i} in</option>)}
                          </select>
                        </div>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-gray-300 font-medium font-inter flex items-center gap-1.5">
                            <Scale className="w-4 h-4 text-gray-500" /> Weight
                          </span>
                          <span className="text-white font-mono text-xs">{weightLbs} lbs</span>
                        </div>
                        <input type="range" min="70" max="330" value={weightLbs} onChange={(e) => setWeightLbs(e.target.value)} className="w-full accent-[#FF6B00] h-1.5 bg-white/10 rounded cursor-pointer" />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Output Side */}
              <div className="bg-[#1A1A1A] p-5 rounded-xl border border-white/5 flex flex-col justify-center">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bebas text-xl text-white">ANALYSIS</h3>
                  {bmi && (
                    <span className={`px-2 py-0.5 rounded text-xs border ${themeColors.textColor} ${themeColors.bgColor} ${themeColors.borderColor} font-bebas`}>
                      {themeColors.title}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-6 mb-5">
                  <div className="w-24 h-24 rounded-full border-4 border-white/5 flex items-center justify-center relative shrink-0">
                    <div className="absolute inset-[2px] rounded-full filter blur-sm opacity-30 transition-all duration-700" style={{ backgroundColor: themeColors.gaugeColor }} />
                    <div className="text-center z-10 flex flex-col items-center justify-center">
                      <div className="text-[10px] text-gray-400 font-mono tracking-widest uppercase">BMI</div>
                      <div className="font-bebas text-3xl text-white leading-none">{bmi ? bmi : '--'}</div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <Award className="w-4 h-4 text-[#FF6B00]" />
                      <span className="font-bebas text-lg text-white">Advisory</span>
                    </div>
                    <p className="font-inter text-xs text-gray-300 leading-relaxed font-light">
                      {themeColors.advice}
                    </p>
                  </div>
                </div>

                <div className="mt-auto">
                  <div className="w-full h-1.5 bg-white/10 rounded-full relative overflow-hidden mb-5 mt-2">
                    <div className="absolute inset-y-0 left-0 w-[20%] bg-blue-400/20" />
                    <div className="absolute inset-y-0 left-[20%] w-[25%] bg-emerald-400/20" />
                    <div className="absolute inset-y-0 left-[45%] w-[20%] bg-amber-400/20" />
                    <div className="absolute inset-y-0 left-[65%] w-[35%] bg-rose-500/20" />
                    {bmi && (
                      <motion.div initial={{ left: '0%' }} animate={{ left: `${bmiPct}%` }} className="absolute inset-y-0 w-1 bg-white shadow-lg z-20" style={{ boxShadow: `0 0 10px 1px ${themeColors.gaugeColor}` }} />
                    )}
                  </div>
                  
                  <a href="#pricing" onClick={() => setIsOpen(false)} className="w-full py-3 bg-[#FF6B00] text-white font-bebas text-lg tracking-wider hover:bg-white hover:text-black transition-all flex items-center justify-center gap-1.5 rounded">
                    START TRANSFORMATION <ChevronRight className="w-4 h-4 mt-0.5" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
