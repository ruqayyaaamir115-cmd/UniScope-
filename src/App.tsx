import { useState, useMemo } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FilterBar from './components/FilterBar';
import UniversityCard from './components/UniversityCard';
import UniversityDetails from './components/UniversityDetails';
import FeaturedSections from './components/FeaturedSections';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import { universities, University } from './types';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState('All Universities');
  const [selectedUniversity, setSelectedUniversity] = useState<University | null>(null);

  const filteredUniversities = useMemo(() => {
    switch (activeTab) {
      case 'Full Scholarships':
        return universities.filter(u => u.scholarships.some(s => s.type === 'Full'));
      case 'Easy Housing':
        return universities.filter(u => u.accommodation.availability === 'Easy');
      case 'Top Ranked':
        return [...universities].sort((a, b) => b.rating - a.rating);
      case 'Best Value':
        return universities.filter(u => u.highAcceptanceRate);
      default:
        return universities;
    }
  }, [activeTab]);

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-indigo-100 selection:text-indigo-900">
      <Header />
      
      <main>
        <Hero />
        
        <section className="py-24 bg-natural-section border-y border-natural-border">
          <div className="max-w-7xl mx-auto px-4 mb-14 text-center">
            <h2 className="text-4xl font-display font-medium text-natural-text mb-4 underline decoration-natural-sage decoration-4 underline-offset-8">Featured Universities</h2>
            <p className="text-natural-muted max-w-2xl mx-auto">Discover schools that match your profile and funding needs with our verified database.</p>
          </div>
          
          <FilterBar activeTab={activeTab} setActiveTab={setActiveTab} />
          
          <div className="max-w-7xl mx-auto px-4 min-h-[400px]">
            <motion.div 
              layout
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10"
            >
              <AnimatePresence mode="popLayout">
                {filteredUniversities.map((uni) => (
                  <UniversityCard 
                    key={uni.id} 
                    university={uni} 
                    onSelect={setSelectedUniversity}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
            
            {filteredUniversities.length === 0 && (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                  <span className="text-4xl text-gray-400">🔍</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900">No results found</h3>
                <p className="text-gray-500">Try adjusting your filters to find more opportunities.</p>
                <button 
                  onClick={() => setActiveTab('All Universities')}
                  className="mt-6 text-indigo-600 font-bold hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </section>

        <FeaturedSections />
        <Testimonials />
        
        {/* Step-by-Step Guidance CTA */}
        <section className="py-24 px-4 bg-natural-bg">
          <div className="max-w-5xl mx-auto bg-natural-olive rounded-[40px] p-12 text-white relative overflow-hidden shadow-2xl">
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-natural-sage rounded-full opacity-20 blur-3xl"></div>
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
              <div className="flex-1">
                <h2 className="text-4xl font-display font-medium mb-6 leading-tight">Free Guidance for <br /><span className="italic text-natural-terra">your journey</span></h2>
                <p className="text-natural-section opacity-80 mb-8 leading-relaxed max-w-sm">
                  Book a 15-min call with our advisors to map your future. We help with profile assessment and documentation.
                </p>
                <ul className="space-y-4 mb-10">
                  {[
                    'Free Profile Assessment',
                    'Document Verification',
                    'Visa Interview Prep',
                    'Exclusive Housing Support'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-sm font-medium">
                      <div className="w-5 h-5 bg-natural-sage rounded-full flex items-center justify-center text-white">
                        ✓
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
                <button className="px-10 py-4 bg-white text-natural-olive rounded-full font-bold hover:scale-105 transition-all shadow-xl">
                  Book Your Call
                </button>
              </div>
              <div className="flex-1 relative">
                <img 
                  src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=800" 
                  alt="Support team" 
                  className="rounded-[32px] shadow-2xl border-4 border-white/10"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-natural-border text-natural-text">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-natural-sage rounded-full animate-pulse" />
                    <p className="text-xs font-bold uppercase tracking-wider">Advisors Online</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <UniversityDetails 
        university={selectedUniversity} 
        onClose={() => setSelectedUniversity(null)} 
      />
    </div>
  );
}
