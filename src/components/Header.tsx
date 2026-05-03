import { GraduationCap, Search, Bookmark, Menu } from 'lucide-react';
import { motion } from 'motion/react';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-natural-bg/80 backdrop-blur-md border-b border-natural-border">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <motion.div
            initial={{ rotate: -10 }}
            animate={{ rotate: 0 }}
            className="w-10 h-10 bg-natural-sage rounded-full flex items-center justify-center text-white"
          >
            <GraduationCap size={24} strokeWidth={2.5} />
          </motion.div>
          <span className="font-display text-xl font-bold tracking-tight text-natural-text">UniScope</span>
        </div>

        <nav className="hidden md:flex items-center gap-10 text-sm font-medium text-natural-text">
          <a href="#" className="hover:text-natural-sage transition-all relative after:absolute after:bottom-[-8px] after:left-0 after:w-0 after:h-[2px] after:bg-natural-sage hover:after:w-full after:transition-all">Universities</a>
          <a href="#" className="hover:text-natural-sage transition-all relative after:absolute after:bottom-[-8px] after:left-0 after:w-0 after:h-[2px] after:bg-natural-sage hover:after:w-full after:transition-all">Scholarships</a>
          <a href="#" className="hover:text-natural-sage transition-all relative after:absolute after:bottom-[-8px] after:left-0 after:w-0 after:h-[2px] after:bg-natural-sage hover:after:w-full after:transition-all">Accommodation</a>
          <a href="#" className="hover:text-natural-sage transition-all relative after:absolute after:bottom-[-8px] after:left-0 after:w-0 after:h-[2px] after:bg-natural-sage hover:after:w-full after:transition-all">Destinations</a>
        </nav>

        <div className="flex items-center gap-3">
          <button className="p-2 text-natural-muted hover:text-natural-sage transition-colors">
            <Search size={20} />
          </button>
          <button className="p-2 text-natural-muted hover:text-natural-sage transition-colors">
            <Bookmark size={20} />
          </button>
          <button className="md:hidden p-2 text-natural-muted">
            <Menu size={20} />
          </button>
          <button className="hidden sm:block ml-2 px-8 py-2.5 rounded-full border-2 border-natural-sage text-natural-sage text-sm font-bold hover:bg-natural-sage hover:text-white transition-all">
            Sign In
          </button>
        </div>
      </div>
    </header>
  );
}
