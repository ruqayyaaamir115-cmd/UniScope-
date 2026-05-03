import { GraduationCap, Facebook, Twitter, Instagram, Linkedin, Globe } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-natural-text border-t border-white/10 text-natural-section/60 py-24 px-4 overflow-hidden relative">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-16 mb-20 relative z-10">
        <div className="col-span-2 lg:col-span-2">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 bg-natural-sage rounded-2xl shadow-xl shadow-natural-sage/20">
              <GraduationCap className="text-white" size={28} />
            </div>
            <span className="text-3xl font-display font-medium text-white tracking-tight">UniScope</span>
          </div>
          <p className="text-base text-natural-section/70 max-w-sm mb-10 leading-relaxed font-medium">
            Helping students worldwide find their future with ease. We specialize in scholarship-focused university selection and accommodation support.
          </p>
          <div className="flex items-center gap-6">
            <button className="p-3 bg-white/5 hover:bg-natural-terra text-white rounded-2xl transition-all shadow-sm"><Facebook size={20} /></button>
            <button className="p-3 bg-white/5 hover:bg-natural-terra text-white rounded-2xl transition-all shadow-sm"><Twitter size={20} /></button>
            <button className="p-3 bg-white/5 hover:bg-natural-terra text-white rounded-2xl transition-all shadow-sm"><Instagram size={20} /></button>
            <button className="p-3 bg-white/5 hover:bg-natural-terra text-white rounded-2xl transition-all shadow-sm"><Linkedin size={20} /></button>
          </div>
        </div>

        <div>
          <h4 className="text-white font-display text-lg mb-8">Platform</h4>
          <ul className="space-y-4 text-sm font-medium tracking-wide">
            <li><a href="#" className="hover:text-natural-sage transition-all block translate-x-0 hover:translate-x-1">Universities</a></li>
            <li><a href="#" className="hover:text-natural-sage transition-all block translate-x-0 hover:translate-x-1">Scholarships</a></li>
            <li><a href="#" className="hover:text-natural-sage transition-all block translate-x-0 hover:translate-x-1">Accommodation</a></li>
            <li><a href="#" className="hover:text-natural-sage transition-all block translate-x-0 hover:translate-x-1">Destinations</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-display text-lg mb-8">Resources</h4>
          <ul className="space-y-4 text-sm font-medium tracking-wide">
            <li><a href="#" className="hover:text-natural-sage transition-all block translate-x-0 hover:translate-x-1">Application Tips</a></li>
            <li><a href="#" className="hover:text-natural-sage transition-all block translate-x-0 hover:translate-x-1">Visa Guide</a></li>
            <li><a href="#" className="hover:text-natural-sage transition-all block translate-x-0 hover:translate-x-1">Student Blogs</a></li>
            <li><a href="#" className="hover:text-natural-sage transition-all block translate-x-0 hover:translate-x-1">Community Hub</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-display text-lg mb-8">Legal</h4>
          <ul className="space-y-4 text-sm font-medium tracking-wide">
            <li><a href="#" className="hover:text-natural-sage transition-all block translate-x-0 hover:translate-x-1">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-natural-sage transition-all block translate-x-0 hover:translate-x-1">Terms of Use</a></li>
            <li><a href="#" className="hover:text-natural-sage transition-all block translate-x-0 hover:translate-x-1">Security</a></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[11px] font-bold uppercase tracking-[0.2em] text-natural-section/40 relative z-10">
        <p>© 2026 UniScope Platform. Made with 🤍 for students.</p>
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2 group cursor-pointer hover:text-white transition-colors">
            <Globe size={14} className="text-natural-sage" />
            <span>English (USA)</span>
          </div>
          <p className="italic lowercase tracking-normal">Scholarships made simple 🌍</p>
        </div>
      </div>

      <div className="absolute top-0 right-0 w-96 h-96 bg-natural-sage opacity-[0.03] rounded-full blur-[120px] -mr-48 -mt-48" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-natural-terra opacity-[0.03] rounded-full blur-[120px] -ml-48 -mb-48" />
    </footer>
  );
}
