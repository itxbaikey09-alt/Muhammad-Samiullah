import { Globe, Instagram, Facebook, Twitter, Shield, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 pt-20 pb-10 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                <Globe className="text-white w-5 h-5" />
              </div>
              <span className="font-bold text-xl tracking-tight">Al Tawsol Al Tarweeg</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Official authorized reseller of e& (Etisalat) services in the UAE. Specialist in premium mobile plans and high-speed fiber connectivity.
            </p>
            <div className="flex gap-4">
              <a href="https://wa.me/97167119564" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-lg bg-emerald-600 flex items-center justify-center hover:bg-emerald-500 transition-all">
                <Phone className="w-5 h-5" />
              </a>
              <SocialLink icon={Instagram} />
              <SocialLink icon={Facebook} />
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Services</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><a href="#services" className="hover:text-emerald-500 transition-colors">eLife Fiber</a></li>
              <li><a href="#services" className="hover:text-emerald-500 transition-colors">Business Solutions</a></li>
              <li><a href="#services" className="hover:text-emerald-500 transition-colors">Mobile Postpaid</a></li>
              <li><a href="#services" className="hover:text-emerald-500 transition-colors">Mobile Prepaid</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Company</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-emerald-500 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Terms of Service</a></li>
              <li><a href="#contact" className="hover:text-emerald-500 transition-colors">Careers</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">UAE Authorized</h4>
            <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
              <div className="flex items-center gap-3 mb-4">
                <Shield className="text-emerald-500 w-6 h-6" />
                <span className="font-bold text-sm">Authorized Reseller</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Elite Connect is a registered trade name operating under UAE Law. Commercial License: 1234567. Authorized by e& (ETISALAT) to distribute all retail and enterprise products.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 text-xs italic">
            Disclaimer: Logos and brands belong to their respective owners. e& is a trademark of Emirates Telecommunications Group Company.
          </p>
          <p className="text-slate-500 text-xs">
            © 2026 Al Tawsol Al Tarweeg. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ icon: Icon }: { icon: any }) {
  return (
    <a href="#" className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-emerald-600 transition-all">
      <Icon className="w-5 h-5" />
    </a>
  );
}
