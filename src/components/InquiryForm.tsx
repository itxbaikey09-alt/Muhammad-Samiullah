import React from 'react';
import { motion } from 'motion/react';
import { Send, CheckCircle2, Loader2, Phone, Mail, MapPin } from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

export default function InquiryForm() {
  const [loading, setLoading] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      serviceType: formData.get('serviceType'),
      message: formData.get('message'),
      status: 'new',
      createdAt: serverTimestamp(),
    };

    try {
      await addDoc(collection(db, 'inquiries'), data);
      setSubmitted(true);
      setLoading(false);
    } catch (err: any) {
      console.error(err);
      setError("Something went wrong. Please try again later.");
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <section id="contact" className="py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white p-12 rounded-3xl shadow-xl shadow-emerald-500/10 border border-emerald-100"
          >
            <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="text-emerald-600 w-10 h-10" />
            </div>
            <h3 className="text-3xl font-bold text-slate-900 mb-4">Inquiry Received!</h3>
            <p className="text-slate-600 mb-8 max-w-md mx-auto">
              Thank you for contacting us. One of our specialized consultants will get back to you within 24 hours.
            </p>
            <button 
              onClick={() => setSubmitted(false)}
              className="text-emerald-600 font-bold hover:underline"
            >
              Send another inquiry
            </button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-5 gap-8 items-stretch">
        <div className="md:col-span-2 flex flex-col gap-6">
          <div className="bg-white border border-slate-200 rounded-[2.5rem] p-10 shadow-sm flex-1">
            <h2 className="text-orange-500 font-black text-xs uppercase tracking-[0.3em] mb-4">Get in Touch</h2>
            <h3 className="text-4xl font-black text-slate-900 mb-6 tracking-tight leading-tight">Ready to upgrade?</h3>
            <p className="text-slate-500 mb-10 text-sm font-medium leading-relaxed">
              Our team is ready to guide you through the latest e& offers for home and business.
            </p>

            <div className="space-y-6">
              <ContactInfo icon={Phone} title="Contact" content="+971 4 000 0000" />
              <ContactInfo icon={Mail} title="Email" content="leads@eliteconnect.ae" />
            </div>
          </div>
          
          <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white flex flex-col justify-between h-[180px]">
             <div className="flex justify-between items-start">
               <h4 className="font-black text-sm uppercase tracking-widest text-emerald-400">Quick Support</h4>
               <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
             </div>
             <p className="text-xs text-slate-400 font-medium leading-relaxed">Authorized account managers personally handle all reseller inquiries.</p>
             <div className="text-emerald-400 font-mono text-xs tracking-tighter">800-ELITE-UAE</div>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="md:col-span-3 bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-slate-200"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-2">Full Name</label>
                <input required name="name" type="text" placeholder="John Doe" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-orange-500 pr-10 focus:bg-white outline-none transition-all font-medium text-sm" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-2">Phone</label>
                <input required name="phone" type="tel" placeholder="+971 5_ ___ ____" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-orange-500 pr-10 focus:bg-white outline-none transition-all font-medium text-sm" />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-2">Email</label>
                <input name="email" type="email" placeholder="john@example.com" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-orange-500 pr-10 focus:bg-white outline-none transition-all font-medium text-sm" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-2">Service</label>
                <select name="serviceType" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-orange-500 pr-10 focus:bg-white outline-none transition-all font-medium text-sm appearance-none cursor-pointer">
                  <option value="elife">eLife Fiber Home</option>
                  <option value="postpaid">Mobile Postpaid</option>
                  <option value="prepaid">Mobile Prepaid</option>
                  <option value="business">Business Solutions</option>
                  <option value="devices">Devices / Installments</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-2">Details</label>
              <textarea name="message" rows={3} placeholder="Tell us what you are looking for..." className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-orange-500 pr-10 focus:bg-white outline-none transition-all resize-none font-medium text-sm"></textarea>
            </div>

            {error && <p className="text-red-500 text-xs font-bold">{error}</p>}

            <button 
              disabled={loading}
              className="w-full bg-orange-500 text-white py-5 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-orange-600 disabled:opacity-50 transition-all shadow-xl shadow-orange-500/20"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Send Inquiry <Send className="w-4 h-4" /></>}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

function ContactInfo({ icon: Icon, title, content }: { icon: any, title: string, content: string }) {
  return (
    <div className="flex gap-5">
      <div className="w-12 h-12 bg-white rounded-2xl shadow-lg border border-slate-50 flex items-center justify-center shrink-0">
        <Icon className="text-emerald-600 w-6 h-6" />
      </div>
      <div>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">{title}</p>
        <p className="font-bold text-slate-900">{content}</p>
      </div>
    </div>
  );
}
