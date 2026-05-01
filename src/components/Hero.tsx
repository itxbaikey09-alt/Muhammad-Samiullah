import { motion } from 'motion/react';
import { ChevronRight, ArrowRight, Globe, Smartphone } from 'lucide-react';

export default function Hero() {
  return (
    <section className="pt-32 pb-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-5 h-auto md:h-[600px]">
        {/* Main Feature Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="col-span-1 md:col-span-2 row-span-1 md:row-span-2 bg-[#005A2B] rounded-[2rem] p-8 md:p-12 text-white relative overflow-hidden flex flex-col justify-between shadow-2xl"
        >
          <div className="relative z-10">
            <span className="bg-white/20 px-4 py-1.5 rounded-full text-[10px] font-black tracking-[0.2em] uppercase backdrop-blur-sm">
              UAE Authorized Reseller
            </span>
            <h1 className="text-4xl md:text-6xl font-black mt-8 leading-tight tracking-tight">
              Connect to the <br/>
              <span className="text-emerald-400">Future.</span>
            </h1>
            <p className="mt-6 text-emerald-100/80 text-lg max-w-sm leading-relaxed font-medium">
              Elite Connect brings you premium e& services including elife Ultra oranges and specialized 5G plans.
            </p>
          </div>

          <div className="relative z-10">
            <div className="flex items-baseline space-x-3 mb-8">
              <span className="text-4xl font-black">AED 299</span>
              <span className="text-emerald-300 text-sm italic font-medium">Starting Price / Month</span>
            </div>
            
            <button 
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white text-[#005A2B] px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-wider hover:bg-emerald-50 transition-all shadow-xl"
            >
              Get Started
            </button>
          </div>

          {/* Decorative Blur */}
          <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-emerald-400 rounded-full blur-[100px] opacity-20"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-5 pointer-events-none">
            <div className="grid grid-cols-10 grid-rows-10 w-full h-full">
              {[...Array(100)].map((_, i) => <div key={i} className="border-[0.5px] border-emerald-400 opacity-20"></div>)}
            </div>
          </div>
        </motion.div>

        {/* Info Card 1 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="col-span-1 bg-white border border-slate-200 rounded-[2rem] p-8 flex flex-col justify-between hover:border-orange-500 transition-all group"
        >
          <div className="bg-orange-100 w-12 h-12 rounded-2xl flex items-center justify-center text-orange-600 transition-transform group-hover:scale-110">
            <Smartphone className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-black text-xl leading-tight mb-2">Mobile Freedom</h3>
            <p className="text-sm text-slate-500 font-medium leading-relaxed">Unlimited 5G data & minutes tailored for UAE residents.</p>
          </div>
        </motion.div>

        {/* Info Card 2 */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.6, delay: 0.3 }}
          className="col-span-1 bg-white border border-slate-200 rounded-[2rem] p-8 flex flex-col justify-between hover:border-emerald-600 transition-all group"
        >
          <div className="bg-emerald-100 w-12 h-12 rounded-2xl flex items-center justify-center text-emerald-600 transition-transform group-hover:scale-110">
            <Globe className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-black text-xl leading-tight mb-2">Fiber Optics</h3>
            <p className="text-sm text-slate-500 font-medium leading-relaxed">Full 1Gbps speed with eLife Ultra home packages.</p>
          </div>
        </motion.div>

        {/* Large Horizontal Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="col-span-1 md:col-span-2 bg-white border border-slate-200 rounded-[2rem] px-8 py-6 flex items-center justify-between shadow-sm hover:shadow-xl transition-all"
        >
          <div className="space-y-1">
            <span className="text-orange-500 font-black text-[10px] uppercase tracking-widest">Reseller Exclusive</span>
            <h3 className="font-black text-2xl tracking-tight">Enterprise Pro</h3>
            <p className="text-slate-500 text-sm font-medium">Business connectivity starting from AED 450.</p>
          </div>
          <div className="h-28 w-28 bg-slate-50 rounded-2xl flex items-center justify-center overflow-hidden border border-slate-100 p-2">
            <img src="https://picsum.photos/seed/uaebiz/200/200" className="w-full h-full object-cover rounded-xl" referrerPolicy="no-referrer" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
