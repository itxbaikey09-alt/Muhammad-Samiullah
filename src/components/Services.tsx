import { motion } from 'motion/react';
import { Globe, Smartphone, Building2, Laptop, Wifi, ShieldCheck } from 'lucide-react';

const services = [
  {
    title: 'Mobile Freedom 200',
    description: '20GB Local Data + 800 Local Minutes. Perfect for balanced daily connectivity.',
    icon: Smartphone,
    color: 'bg-emerald-100 text-emerald-600',
    tag: 'Best Seller'
  },
  {
    title: 'Mobile Freedom 300',
    description: '50GB Local Data + 1000 Local Minutes + 100 Flexi Minutes. For high data users.',
    icon: Smartphone,
    color: 'bg-blue-100 text-blue-600',
    tag: 'Popular'
  },
  {
    title: 'eLife Ultra Starter',
    description: '250 Mbps Home Internet + Premium TV + Regional Calls. Ideal for small families.',
    icon: Globe,
    color: 'bg-orange-100 text-orange-600',
    tag: 'Fiber 250'
  },
  {
    title: 'eLife Ultra Unlimited',
    description: '500 Mbps Home Internet + Best TV Entertainment + Free Router. Pro gaming speed.',
    icon: Globe,
    color: 'bg-purple-100 text-purple-600',
    tag: 'Fiber 500'
  },
  {
    title: 'Business Basic',
    description: 'High-speed business fiber + Toll-free line + 24/7 dedicated enterprise support.',
    icon: Building2,
    color: 'bg-slate-100 text-slate-600'
  },
  {
    title: 'Home Wireless 5G',
    description: 'Plug-and-play 5G router. No installation needed. Instant activation within 2h.',
    icon: Wifi,
    color: 'bg-indigo-100 text-indigo-600'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 bg-[#F2F4F7]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-orange-500 font-black text-xs uppercase tracking-[0.3em] mb-4">Our Ecosystem</h2>
            <h3 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">Superior Services <br /> for UAE Residents</h3>
          </div>
          <p className="text-slate-500 max-w-sm text-sm font-medium leading-relaxed">
            As an authorized reseller, we streamline your connectivity with e&'s most popular plans and exclusive local support.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group p-8 rounded-[2rem] border border-slate-200 hover:border-orange-500 transition-all bg-white shadow-sm hover:shadow-xl"
            >
              <div className={`w-14 h-14 rounded-2xl ${service.color} flex items-center justify-center mb-8 transition-transform group-hover:rotate-12`}>
                <service.icon className="w-7 h-7" />
              </div>
              
              <h4 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">{service.title}</h4>
              <p className="text-slate-500 font-medium text-sm leading-relaxed mb-8">
                {service.description}
              </p>
              
              <button 
                onClick={() => {
                  const form = document.getElementById('contact');
                  const select = form?.querySelector('select');
                  if (select) {
                    select.value = service.title.toLowerCase().includes('elife') ? 'elife' : 
                                   service.title.toLowerCase().includes('postpaid') ? 'postpaid' : 'business';
                  }
                  form?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-slate-900 text-white w-full py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-orange-500 transition-all"
              >
                Inquire Now
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
