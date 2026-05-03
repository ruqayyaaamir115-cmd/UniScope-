import { Search, MapPin, Globe, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="pt-40 pb-24 px-4 bg-natural-bg overflow-hidden border-b border-natural-border">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-[1.2fr_0.8fr] gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-natural-section text-natural-sage rounded-full text-xs font-bold uppercase tracking-widest mb-8 border border-natural-border">
            <Sparkles size={14} className="text-natural-terra" />
            <span>Scholarships made simple</span>
          </div>
          <h1 className="text-6xl md:text-7xl font-display font-medium text-natural-text leading-[1.05] mb-8">
            Find your future, <br />
            <span className="italic text-natural-terra">anywhere</span> 🌍
          </h1>
          <p className="text-lg text-natural-muted mb-12 max-w-xl leading-relaxed">
            Browse over 1,200 verified scholarships with easy accommodation for international students. Your global education journey starts here.
          </p>

          <div className="bg-white p-2 rounded-[32px] card-shadow border border-natural-border flex flex-col md:flex-row gap-2 max-w-3xl">
            <div className="flex-1 flex items-center gap-3 px-5 py-3 bg-natural-section rounded-[20px]">
              <Globe className="text-natural-sage" size={20} />
              <input
                type="text"
                placeholder="Search countries..."
                className="bg-transparent border-none outline-none text-natural-text placeholder:text-natural-muted w-full text-sm font-medium"
              />
            </div>
            <div className="flex-1 flex items-center gap-3 px-5 py-3 bg-natural-section rounded-[20px]">
              <MapPin className="text-natural-sage" size={20} />
              <select className="bg-transparent border-none outline-none text-natural-text w-full appearance-none text-sm font-medium cursor-pointer">
                <option value="">Degree Level</option>
                <option value="bachelor">Bachelor's Degree</option>
                <option value="master">Master's Degree</option>
                <option value="phd">PhD Program</option>
              </select>
            </div>
            <button className="px-10 py-3 bg-natural-sage text-white rounded-[20px] font-bold hover:bg-natural-olive transition-all flex items-center justify-center gap-2">
              <Search size={20} />
              <span>Search</span>
            </button>
          </div>

          <div className="mt-12 flex items-center gap-8 text-sm text-natural-muted">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <img
                  key={i}
                  src={`https://i.pravatar.cc/150?u=${i + 10}`}
                  alt="Student"
                  className="w-10 h-10 rounded-full border-4 border-natural-bg ring-1 ring-natural-border"
                  referrerPolicy="no-referrer"
                />
              ))}
            </div>
            <p className="font-medium">Joined by <span className="text-natural-text">20,000+</span> global students</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative hidden lg:block"
        >
          <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl origin-bottom-right rotate-2 hover:rotate-0 transition-transform duration-500">
            <img
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800"
              alt="Students enjoying campus life"
              className="w-full h-[500px] object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Decorative elements */}
          <div className="absolute -top-6 -right-6 w-32 h-32 bg-yellow-200 rounded-full blur-3xl opacity-50 -z-10" />
          <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-indigo-200 rounded-full blur-3xl opacity-50 -z-10" />
          <div className="absolute top-1/2 -left-8 bg-white p-4 rounded-xl shadow-lg border border-gray-100 z-20 animate-bounce">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <Sparkles className="text-green-600" size={18} />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-900">Fully Funded</p>
                <p className="text-[10px] text-gray-500">1,200+ programs found</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
