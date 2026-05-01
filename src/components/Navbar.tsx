import React from 'react';
import { motion } from 'motion/react';
import { Smartphone, Globe, Building2, Laptop, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 p-6">
      <div className={cn(
        "max-w-7xl mx-auto flex items-center justify-between transition-all duration-300 p-4 rounded-2xl border",
        isScrolled 
          ? "bg-white/90 backdrop-blur-md shadow-lg border-slate-200" 
          : "bg-white border-transparent shadow-sm"
      )}>
        <div className="flex items-center gap-3">
          <div className="bg-slate-900 text-white px-2 py-1 rounded-lg font-bold text-xl leading-none">
            e&
          </div>
          <div className="h-6 w-px bg-slate-300 hidden sm:block"></div>
          <div className="hidden sm:block text-xs font-semibold tracking-tight text-slate-500 uppercase">
            Al Tawsol Al Tarweeg | Authorized Reseller
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <NavLink href="#services">Packages</NavLink>
          <NavLink href="#premium-numbers">Premium Numbers</NavLink>
          <NavLink href="#contact">Support</NavLink>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-orange-500 text-white px-6 py-2 rounded-xl text-sm font-bold shadow-lg shadow-orange-200 hover:bg-orange-600 transition-colors"
          onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
        >
          Enquire Now
        </motion.button>
      </div>
    </nav>
  );
}

function NavLink({ href, children }: { href: string, children: React.ReactNode }) {
  return (
    <a 
      href={href} 
      className="text-slate-600 hover:text-emerald-600 font-medium text-sm transition-colors"
    >
      {children}
    </a>
  );
}
