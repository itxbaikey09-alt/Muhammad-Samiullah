/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import PremiumNumbers from './components/PremiumNumbers';
import InquiryForm from './components/InquiryForm';
import Footer from './components/Footer';
import { MessageCircle } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen font-sans bg-[#F2F4F7]">
      <Navbar />
      <Hero />
      <Services />

      {/* About Section */}
      <section className="py-24 px-6" id="about">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 h-auto md:min-h-[500px]">
          <div className="md:col-span-8 bg-[#005A2B] rounded-[2.5rem] p-12 text-white flex flex-col justify-center relative overflow-hidden shadow-xl">
             <div className="relative z-10 max-w-xl">
                <h2 className="text-emerald-300 font-black text-xs uppercase tracking-[0.3em] mb-6">Why Al Tawsol Al Tarweeg?</h2>
                <h3 className="text-4xl md:text-5xl font-black mb-8 leading-tight">Your Direct Gateway to e& Excellence.</h3>
                <p className="text-emerald-100/80 text-lg font-medium leading-relaxed">
                  We specialize in simplifying the complex. From high-speed fiber installations to securing ultra-rare mobile numbers, we are the UAE's trusted partner for all e& (Etisalat) services.
                </p>
             </div>
             <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-400 rounded-full blur-[100px] opacity-10"></div>
          </div>
          
          <div className="md:col-span-4 bg-orange-500 rounded-[2.5rem] p-10 text-white flex flex-col justify-between shadow-xl">
            <div className="text-5xl mb-4 self-end">📍</div>
            <div>
              <h4 className="font-black text-2xl mb-2">Visit Our Hub</h4>
              <p className="text-sm font-medium opacity-90 leading-relaxed mb-4">
                Business Bay, Dubai, UAE<br/>
                Authorized Reseller Headquarters
              </p>
              <a 
                href="https://wa.me/97167119564" 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-white text-orange-600 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest"
              >
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </section>

      <PremiumNumbers />
      <InquiryForm />
      <Footer />

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/97167119564" 
        target="_blank" 
        rel="noreferrer"
        className="fixed bottom-8 right-8 z-[60] bg-emerald-500 text-white p-4 rounded-full shadow-2xl shadow-emerald-500/40 hover:bg-emerald-600 hover:scale-110 transition-all flex items-center gap-3 pr-6 group"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-[200px] transition-all duration-500 font-black text-xs uppercase tracking-widest whitespace-nowrap">
          Chat on WhatsApp
        </span>
      </a>
    </div>
  );
}

