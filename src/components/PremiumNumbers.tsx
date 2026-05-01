import React from 'react';
import { motion } from 'motion/react';
import { Crown, Star, Gem, CheckCircle2, MessageSquare } from 'lucide-react';

const tiers = [
  {
    name: 'Silver Plus',
    description: 'Distinctive numbers for individuals looking for a unique touch.',
    features: ['Easy to remember sequence', 'Standard registration', 'Perfect for personal branding'],
    icon: Star,
    color: 'from-slate-400 to-slate-600'
  },
  {
    name: 'Gold',
    description: 'High-tier VIP numbers with premium sequences for prestige.',
    features: ['Symmetry in digits', 'Fast-track activation', 'VIP Status'],
    icon: Crown,
    color: 'from-yellow-400 to-amber-600',
    popular: true
  },
  {
    name: 'Platinum',
    description: 'The ultimate statement. Masterpiece sequences for elites.',
    features: ['Ultra-rare combinations', 'Dedicated concierge', 'Executive presence'],
    icon: Gem,
    color: 'from-blue-400 to-indigo-600'
  }
];

export default function PremiumNumbers() {
  return (
    <section id="premium-numbers" className="py-24 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-orange-500 font-black text-xs uppercase tracking-[0.3em] mb-4">Elite Identity</h2>
            <h3 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight mb-6">Premium Numbers <br /> for a Lasting Impression</h3>
            <p className="text-slate-500 text-sm font-medium leading-relaxed">
              Stand out with a Gold, Platinum, or Silver Plus number. We specialize in sourcing the most exclusive e& sequences across the UAE.
            </p>
          </div>
          <a 
            href="https://wa.me/97167119564?text=I'm interested in a Premium Number" 
            target="_blank" 
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-emerald-600 text-white px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-500/20"
          >
            <MessageSquare className="w-4 h-4" /> Check Availability
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {tiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`relative p-1 bg-gradient-to-br ${tier.color} rounded-[2.5rem] shadow-2xl transition-transform hover:scale-[1.02]`}
            >
              <div className="bg-white rounded-[2.3rem] p-8 h-full flex flex-col">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${tier.color} flex items-center justify-center text-white mb-6 shadow-lg`}>
                  <tier.icon className="w-6 h-6" />
                </div>
                
                <h4 className="text-2xl font-black text-slate-900 mb-2">{tier.name}</h4>
                <p className="text-slate-500 text-sm mb-8 leading-relaxed">{tier.description}</p>
                
                <ul className="space-y-4 mb-8 flex-1">
                  {tier.features.map(feature => (
                    <li key={feature} className="flex items-center gap-3 text-sm font-bold text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <button 
                  onClick={() => {
                    const form = document.getElementById('contact');
                    const select = form?.querySelector('select');
                    if (select) select.value = 'postpaid';
                    form?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-orange-500 transition-all"
                >
                  Choose Your Number
                </button>
              </div>
              
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-orange-500 text-white px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">
                  Most Requested
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <div className="mt-16 bg-slate-50 rounded-[2.5rem] p-8 md:p-12 border border-slate-200">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h4 className="text-2xl font-black text-slate-900 mb-4">Custom Number Request</h4>
              <p className="text-slate-500 text-sm font-medium mb-6">Have a specific sequence in mind? A birthday, anniversary, or corporate pattern? Our specialists can find it for you.</p>
              <div className="flex flex-wrap gap-4">
                <span className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 uppercase tracking-widest">05X XXX XXXX</span>
                <span className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 uppercase tracking-widest">05X 777 XXXX</span>
              </div>
            </div>
            <div className="flex justify-start md:justify-end">
              <a 
                href="https://wa.me/97167119564?text=I'm looking for a custom number with this sequence: " 
                target="_blank" 
                rel="noreferrer"
                className="bg-emerald-600 text-white px-10 py-5 rounded-[1.5rem] font-black text-sm uppercase tracking-widest hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-500/20 flex items-center gap-3"
              >
                Request Custom via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
