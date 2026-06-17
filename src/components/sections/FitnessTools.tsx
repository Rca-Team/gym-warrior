import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { Info, Sparkles, Scale, Ruler, Award, CheckCircle2, ChevronRight } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';

type UnitSystem = 'METRIC' | 'IMPERIAL';

export function FitnessTools() {
  const [unitSystem, setUnitSystem] = useState<UnitSystem>('METRIC');
  
  // Metric states
  const [weightKg, setWeightKg] = useState<string>('70');
  const [heightCm, setHeightCm] = useState<string>('175');
  
  // Imperial states
  const [weightLbs, setWeightLbs] = useState<string>('154');
  const [heightFt, setHeightFt] = useState<string>('5');
  const [heightIn, setHeightIn] = useState<string>('9');

  const [bmi, setBmi] = useState<number | null>(null);
  const [bmiCategory, setBmiCategory] = useState<'under' | 'normal' | 'over' | 'obese' | null>(null);

  // Auto-calculate on changes
  useEffect(() => {
    let computedBmi = null;

    if (unitSystem === 'METRIC') {
      const w = parseFloat(weightKg);
      const h = parseFloat(heightCm) / 100; // cm to m
      if (w > 0 && h > 0) {
        computedBmi = w / (h * h);
      }
    } else {
      const w = parseFloat(weightLbs);
      const ft = parseFloat(heightFt) || 0;
      const inch = parseFloat(heightIn) || 0;
      const totalInches = (ft * 12) + inch;
      if (w > 0 && totalInches > 0) {
        computedBmi = (w * 703) / (totalInches * totalInches);
      }
    }

    if (computedBmi && !isNaN(computedBmi) && isFinite(computedBmi)) {
      setBmi(parseFloat(computedBmi.toFixed(1)));
      
      if (computedBmi < 18.5) {
        setBmiCategory('under');
      } else if (computedBmi < 25) {
        setBmiCategory('normal');
      } else if (computedBmi < 30) {
        setBmiCategory('over');
      } else {
        setBmiCategory('obese');
      }
    } else {
      setBmi(null);
      setBmiCategory(null);
    }
  }, [unitSystem, weightKg, heightCm, weightLbs, heightFt, heightIn]);

  // Helper values for recommendations
  const getCategoryTheme = () => {
    switch (bmiCategory) {
      case 'under':
        return {
          title: 'Underweight',
          textColor: 'text-sky-400',
          bgColor: 'bg-sky-400/10',
          borderColor: 'border-sky-400/20',
          gaugeColor: '#38BDF8',
          accentColor: 'shadow-sky-400/20',
          advice: 'Your current weight is lower than optimal for your height. To build a strong, high-performance physique, we recommend joining our Strength & Hypertrophy progression to pack on lean muscle mass.',
          actionPoints: [
            'Adopt a progressive strength split 3-4 times a week',
            'Focus on structured compound movements (Squats, Rows, Presses)',
            'Consume a clean caloric surplus of 300 - 500 kcal per day',
            'Target 1.6g to 2.2g of protein per kg of body weight'
          ]
        };
      case 'normal':
        return {
          title: 'Healthy Weight',
          textColor: 'text-emerald-400',
          bgColor: 'bg-emerald-400/10',
          borderColor: 'border-emerald-400/20',
          gaugeColor: '#34D399',
          accentColor: 'shadow-emerald-400/20',
          advice: 'Outstanding status! Your BMI is in the highly optimal athletic zone. Leverage this perfect hardware foundation to optimize progressive athletic performance, power parameters, and endurance.',
          actionPoints: [
            'Maintain dynamic progressive overload with heavy resistance',
            'Implement targeted functional conditioning & aerobic sprints',
            'Incorporate daily flexibility/mobility drills to stay resilient',
            'Refine macronutrient split to maximize recovery and energy'
          ]
        };
      case 'over':
        return {
          title: 'Overweight',
          textColor: 'text-amber-400',
          bgColor: 'bg-amber-400/10',
          borderColor: 'border-amber-400/20',
          gaugeColor: '#FBBF24',
          accentColor: 'shadow-amber-400/20',
          advice: 'You have a solid physical frame primed to undergo a stunning Body Recomposition. By pairing heavy resistance training with clean energy management, you will successfully partition away fat while hard-carving core lean muscles.',
          actionPoints: [
            'Employ dynamic supersets or metabolic circuits with weights',
            'Introduce a moderate, highly sustainable caloric deficit',
            'Keep protein levels high to defend lean muscle tissue',
            'Incorporate low-impact state-2 conditioning (150 mins weekly)'
          ]
        };
      case 'obese':
        return {
          title: 'Obese',
          textColor: 'text-rose-500',
          bgColor: 'bg-rose-500/10',
          borderColor: 'border-rose-500/20',
          gaugeColor: '#F87171',
          accentColor: 'shadow-rose-500/20',
          advice: 'A perfect moment to kick off a magnificent athletic comeback. Our certified Warriors staff will assist you with supportive, low-impact, high-effectiveness programs designed to secure safe joints and explosive, rapid metabolic boosts.',
          actionPoints: [
            'Begin with joint-friendly cardiovascular drills (Incline, Elliptical)',
            'Adopt personalized meal systems guided by on-site advisors',
            'Prioritize complete restorative rest and consistency metrics',
            'Lock in structured training appointments for continuous progress'
          ]
        };
      default:
        return {
          title: 'Enter Metrics',
          textColor: 'text-[#FF6B00]',
          bgColor: 'bg-[#FF6B00]/10',
          borderColor: 'border-[#FF6B00]/20',
          gaugeColor: '#FF6B00',
          accentColor: 'shadow-[#FF6B00]/20',
          advice: 'Adjust the height and weight controls to calculate your BMI rating instantly and access customized recommendation presets.',
          actionPoints: [
            'Set your accurate daily body weight height',
            'Observe calculated rating on the dashboard scale',
            'Read custom tactical steps tailored for you'
          ]
        };
    }
  };

  const themeColors = getCategoryTheme();

  // Healthy Weight Range Calculation
  const getHealthyRangeText = () => {
    if (unitSystem === 'METRIC') {
      const hM = parseFloat(heightCm) / 100;
      if (hM > 0) {
        const minW = (18.5 * hM * hM).toFixed(1);
        const maxW = (24.9 * hM * hM).toFixed(1);
        return `Healthy range for your height: ${minW} kg – ${maxW} kg`;
      }
    } else {
      const ft = parseFloat(heightFt) || 0;
      const inch = parseFloat(heightIn) || 0;
      const totalInches = (ft * 12) + inch;
      if (totalInches > 0) {
        const minW = ((18.5 * totalInches * totalInches) / 703).toFixed(1);
        const maxW = ((24.9 * totalInches * totalInches) / 703).toFixed(1);
        return `Healthy range for your height: ${minW} lbs – ${maxW} lbs`;
      }
    }
    return '';
  };

  const healthyRange = getHealthyRangeText();

  // Percentage of BMI relative to a 10-40 scale for gauge rotation/visual position
  const getBmiPercentage = () => {
    if (!bmi) return 0;
    const minScale = 12;
    const maxScale = 38;
    const pct = ((bmi - minScale) / (maxScale - minScale)) * 100;
    return Math.min(Math.max(pct, 0), 100);
  };

  const bmiPct = getBmiPercentage();

  return (
    <section id="fitness-tools" className="py-8 md:py-12 bg-[#0A0A0A] relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-1/4 left-1/4 w-[30vw] h-[30vw] bg-[#FF6B00]/5 rounded-full filter blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[40vw] h-[40vw] bg-white/[0.02] rounded-full filter blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 md:px-12 relative z-10">
        
        {/* Section Header */}
        <SectionHeader
          titleStart="FITNESS"
          titleHighlight="TOOLS"
          subtitle="Take command of your physique. Use our advanced medical-grade digital BMI indexer tool to assess raw anatomical ratios and access tailored training pathways."
          alignment="center"
        >
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-2 mb-3 order-first mt-[-30px]"
          >
            <Sparkles className="w-5 h-5 text-[#FF6B00]" />
            <span className="font-bebas tracking-widest text-[#FF6B00] text-lg sm:text-xl uppercase">Warrior Metrics</span>
          </motion.div>
        </SectionHeader>

        {/* Central Core Calculator Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          
          {/* Controls Panel - Left Columns */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div className="glass-card p-6 sm:p-8 rounded-2xl flex flex-col h-full border border-white/5 relative overflow-hidden">
              {/* Card Title */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-[#FF6B00]">
                  <Scale className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bebas text-2xl text-white uppercase tracking-wider">Metrics Input</h3>
                  <p className="text-xs text-gray-400 font-inter">Adjust slider or input direct values</p>
                </div>
              </div>

              {/* Tab Toggles for Units */}
              <div className="grid grid-cols-2 gap-2 bg-[#0A0A0A] p-1.5 rounded-lg border border-white/5 mb-8">
                <button
                  onClick={() => setUnitSystem('METRIC')}
                  className={`py-2 text-center font-bebas text-sm sm:text-base tracking-widest transition-all ${
                    unitSystem === 'METRIC'
                      ? 'bg-[#FF6B00] text-white shadow-md'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  METRIC (KG/CM)
                </button>
                <button
                  onClick={() => setUnitSystem('IMPERIAL')}
                  className={`py-2 text-center font-bebas text-sm sm:text-base tracking-widest transition-all ${
                    unitSystem === 'IMPERIAL'
                      ? 'bg-[#FF6B00] text-white shadow-md'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  IMPERIAL (LBS/FT-IN)
                </button>
              </div>

              {/* Dynamics Form Fields - METRIC */}
              {unitSystem === 'METRIC' ? (
                <div className="space-y-6 flex-grow justify-center flex flex-col">
                  {/* Height Input (Metric) */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-300 font-medium font-inter flex items-center gap-1.5">
                        <Ruler className="w-4 h-4 text-gray-500" /> Height
                      </span>
                      <span className="text-white font-mono font-semibold bg-white/5 px-3 py-1 rounded border border-white/5 text-xs sm:text-sm">
                        {heightCm} cm
                      </span>
                    </div>
                    <input
                      type="range"
                      min="120"
                      max="220"
                      value={heightCm}
                      onChange={(e) => setHeightCm(e.target.value)}
                      className="w-full accent-[#FF6B00] h-1.5 bg-white/10 rounded-lg cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                      <span>120 cm</span>
                      <span>170 cm</span>
                      <span>220 cm</span>
                    </div>
                  </div>

                  {/* Weight Input (Metric) */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-300 font-medium font-inter flex items-center gap-1.5">
                        <Scale className="w-4 h-4 text-gray-500" /> Weight
                      </span>
                      <span className="text-white font-mono font-semibold bg-white/5 px-3 py-1 rounded border border-white/5 text-xs sm:text-sm">
                        {weightKg} kg
                      </span>
                    </div>
                    <input
                      type="range"
                      min="35"
                      max="150"
                      value={weightKg}
                      onChange={(e) => setWeightKg(e.target.value)}
                      className="w-full accent-[#FF6B00] h-1.5 bg-white/10 rounded-lg cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                      <span>35 kg</span>
                      <span>92 kg</span>
                      <span>150 kg</span>
                    </div>
                  </div>
                </div>
              ) : (
                // Dynamics Form Fields - IMPERIAL
                <div className="space-y-6 flex-grow justify-center flex flex-col">
                  {/* Height Inputs (Imperial) */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-300 font-medium font-inter flex items-center gap-1.5">
                        <Ruler className="w-4 h-4 text-gray-500" /> Height
                      </span>
                      <span className="text-white font-mono font-semibold bg-white/5 px-3 py-1 rounded border border-white/5 text-xs sm:text-sm">
                        {heightFt} ft {heightIn} in
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] text-gray-500 uppercase tracking-widest font-mono">Feet</label>
                        <select
                          value={heightFt}
                          onChange={(e) => setHeightFt(e.target.value)}
                          className="w-full bg-[#0A0A0A] border border-white/10 rounded px-3 py-2 text-white font-mono text-sm focus:outline-none focus:border-[#FF6B00]"
                        >
                          {['3', '4', '5', '6', '7', '8'].map((f) => (
                            <option key={f} value={f}>{f} ft</option>
                          ))}
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] text-gray-500 uppercase tracking-widest font-mono">Inches</label>
                        <select
                          value={heightIn}
                          onChange={(e) => setHeightIn(e.target.value)}
                          className="w-full bg-[#0A0A0A] border border-white/10 rounded px-3 py-2 text-white font-mono text-sm focus:outline-none focus:border-[#FF6B00]"
                        >
                          {['0','1','2','3','4','5','6','7','8','9','10','11'].map((i) => (
                            <option key={i} value={i}>{i} in</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Weight Input (Imperial) */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-300 font-medium font-inter flex items-center gap-1.5">
                        <Scale className="w-4 h-4 text-gray-500" /> Weight
                      </span>
                      <span className="text-white font-mono font-semibold bg-white/5 px-3 py-1 rounded border border-white/5 text-xs sm:text-sm">
                        {weightLbs} lbs
                      </span>
                    </div>
                    <input
                      type="range"
                      min="70"
                      max="330"
                      value={weightLbs}
                      onChange={(e) => setWeightLbs(e.target.value)}
                      className="w-full accent-[#FF6B00] h-1.5 bg-white/10 rounded-lg cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                      <span>70 lbs</span>
                      <span>200 lbs</span>
                      <span>330 lbs</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Tips banner inside left panel */}
              <div className="mt-8 pt-6 border-t border-white/5 flex gap-3 text-xs text-gray-400 items-start leading-relaxed font-light font-inter">
                <Info className="w-4 h-4 text-[#FF6B00] shrink-0 mt-0.5" />
                <span>
                  BMI is a standard mathematical screening metric indicating muscle vs skeletal balance in major adults. Individual skeletal frames can fluctuate based on concentrated dense muscle bulk.
                </span>
              </div>
            </div>
          </motion.div>

          {/* Results Panel - Right Columns */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7"
          >
            <div className="glass-card p-6 sm:p-8 rounded-2xl h-full border border-white/5 flex flex-col justify-between relative overflow-hidden">
              
              {/* Top Banner indicating categorized theme state */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 md:mb-8">
                <div>
                  <h3 className="font-bebas text-2xl text-white tracking-wider uppercase">YOUR RATING ANALYSIS</h3>
                  <p className="text-xs text-gray-400 font-inter">Computed index in real-time</p>
                </div>
                
                {bmi && (
                  <motion.div
                    key={themeColors.title}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className={`px-4 py-1.5 rounded border ${themeColors.textColor} ${themeColors.bgColor} ${themeColors.borderColor} font-bebas text-lg tracking-wider`}
                  >
                    {themeColors.title}
                  </motion.div>
                )}
              </div>

              {/* Gauge and BMI Number visual split */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center py-4 bg-white/[0.01] rounded-2xl p-4 sm:p-6 border border-white/5 mb-6">
                
                {/* Visual Dial (Cols 4) */}
                <div className="md:col-span-5 flex flex-col items-center justify-center relative">
                  
                  {/* High Tech circular gradient display */}
                  <div className="w-36 h-36 rounded-full border-4 border-white/5 justify-center items-center flex relative">
                    {/* Ring colored accent glow */}
                    <div 
                      className="absolute inset-[4px] rounded-full filter blur-md opacity-30 transition-all duration-700"
                      style={{ backgroundColor: themeColors.gaugeColor }}
                    ></div>
                    
                    {/* Inner detail text */}
                    <div className="text-center z-10">
                      <div className="text-xs text-gray-400 uppercase font-mono tracking-widest">BMI INDEX</div>
                      <div className="font-bebas text-5xl text-white tracking-tight leading-none mt-1">
                        {bmi ? bmi : '--.-'}
                      </div>
                    </div>
                  </div>

                  {/* Healthy weight guidelines detail text beneath dial */}
                  {healthyRange && (
                    <p className="text-[11px] text-gray-400 font-mono mt-3 text-center">
                      {healthyRange}
                    </p>
                  )}
                </div>

                {/* Classification guidelines & description (Cols 7) */}
                <div className="md:col-span-7 flex flex-col justify-center space-y-3">
                  <div className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-[#FF6B00]" />
                    <span className="font-bebas text-lg text-white font-medium tracking-wide">Warrior Advisory</span>
                  </div>
                  
                  <p className="font-inter text-xs sm:text-sm text-gray-300 leading-relaxed font-light">
                    {themeColors.advice}
                  </p>

                  {/* Progress sliding scale bar */}
                  <div className="mt-4 pt-2">
                    <div className="flex justify-between text-[10px] text-gray-500 font-mono mb-1">
                      <span>18.5 (Min)</span>
                      <span>25.0 (Mid)</span>
                      <span>30.0 (High)</span>
                    </div>
                    <div className="w-full h-2 bg-white/10 rounded-full relative overflow-hidden">
                      {/* Section Colors */}
                      <div className="absolute top-0 bottom-0 left-0 w-[20%] bg-blue-400 opacity-20"></div>
                      <div className="absolute top-0 bottom-0 left-[20%] w-[25%] bg-emerald-400 opacity-20"></div>
                      <div className="absolute top-0 bottom-0 left-[45%] w-[20%] bg-amber-400 opacity-20"></div>
                      <div className="absolute top-0 bottom-0 left-[65%] w-[35%] bg-rose-500 opacity-20"></div>
                      
                      {/* Cursor pointer */}
                      {bmi && (
                        <motion.div
                          initial={{ left: '0%' }}
                          animate={{ left: `${Math.min(Math.max((bmiPct), 0), 100)}%` }}
                          transition={{ type: 'spring', stiffness: 80 }}
                          className="absolute top-0 bottom-0 w-1 bg-white shadow-lg z-20"
                          style={{ boxShadow: `0 0 10px 2px ${themeColors.gaugeColor}` }}
                        >
                          <div 
                            className="absolute -top-[3px] -left-[3px] w-2.5 h-2.5 rounded-full border border-white"
                            style={{ backgroundColor: themeColors.gaugeColor }}
                          ></div>
                        </motion.div>
                      )}
                    </div>
                  </div>
                </div>

              </div>

              {/* Recommended Action Bullet points */}
              <div className="space-y-3">
                <div className="text-gray-400 font-bebas text-sm tracking-widest uppercase mb-1">STRATEGIC TRAINING ADVICE</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {themeColors.actionPoints.map((point, index) => (
                    <motion.div
                      key={`${themeColors.title}-${index}`}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex gap-2 items-start text-xs text-gray-300 font-inter font-light"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#FF6B00] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Action Button linking to membership/pricing */}
              <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="text-center sm:text-left">
                  <div className="text-[10px] text-gray-500 font-mono uppercase tracking-widest">WANT TO CRUSH THIS TARGET?</div>
                  <div className="text-white font-bebas text-lg leading-tight mt-0.5">LAUNCH YOUR WARRIOR PLAN TODAY</div>
                </div>
                
                <a
                  href="#pricing"
                  className="px-6 py-2.5 bg-[#FF6B00] text-white font-bebas text-base tracking-wider hover:bg-white hover:text-black transition-all inline-flex items-center gap-1.5 shadow-[0_0_20px_rgba(255,107,0,0.2)]"
                >
                  SELECT TRAINING PLAN <ChevronRight className="w-4 h-4 mt-0.5" />
                </a>
              </div>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
