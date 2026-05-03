import { TrendingUp, Wallet, Users, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function FeaturedSections() {
  const trending = [
    { title: 'STEM Excellence', uni: 'TU Munich', type: 'Full' },
    { title: 'Global Leadership', uni: 'UofT Canada', type: 'Full' },
    { title: 'Creative Minds', uni: 'Uni Amsterdam', type: 'Partial' },
  ];

  const budgetDestinations = [
    { country: 'Germany', cost: '€0 - €300 / semostor', tag: 'Low Tuition' },
    { country: 'Taiwan', cost: '$1k - $3k / year', tag: 'High Stipends' },
    { country: 'Spain', cost: '€1k - €2k / year', tag: 'Easy Living' },
  ];

  return (
    <section className="py-24 px-4 bg-natural-section border-y border-natural-border">
      <div className="max-w-7xl mx-auto space-y-24">
        {/* Trending Scholarships */}
        <div>
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-white rounded-2xl border border-natural-border">
                <TrendingUp className="text-natural-terra" size={24} />
              </div>
              <div>
                <h2 className="text-3xl font-display font-medium text-natural-text">Trending Scholarships</h2>
                <p className="text-natural-muted font-medium">Most applied programs this month</p>
              </div>
            </div>
            <button className="hidden sm:flex items-center gap-2 text-natural-sage font-bold hover:gap-3 transition-all">
              View All <ArrowRight size={18} />
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {trending.map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.02 }}
                className="bg-white p-6 rounded-[32px] border border-natural-border card-shadow flex items-center justify-between group"
              >
                <div>
                  <p className="text-[10px] font-bold text-natural-terra uppercase mb-2 tracking-widest">{item.type} Funding</p>
                  <h3 className="font-display text-lg text-natural-text group-hover:text-natural-sage transition-colors leading-tight">{item.title}</h3>
                  <p className="text-sm text-natural-muted font-medium mt-1">{item.uni}</p>
                </div>
                <div className="p-3 bg-natural-section rounded-full group-hover:bg-natural-terra/10 transition-colors">
                  <ArrowRight className="text-natural-muted group-hover:text-natural-terra" size={18} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Budget Friendly */}
        <div>
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-white rounded-2xl border border-natural-border">
                <Wallet className="text-natural-sage" size={24} />
              </div>
              <div>
                <h2 className="text-3xl font-display font-medium text-natural-text">Budget-Friendly Countries</h2>
                <p className="text-natural-muted font-medium">Quality education at the best prices</p>
              </div>
            </div>
            <button className="hidden sm:flex items-center gap-2 text-natural-sage font-bold hover:gap-3 transition-all">
              Explore Destinations <ArrowRight size={18} />
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {budgetDestinations.map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.02 }}
                className="bg-white p-8 rounded-[32px] border border-natural-border card-shadow group overflow-hidden relative"
              >
                <div className="absolute top-0 left-0 w-1.5 h-full bg-natural-sage" />
                <span className="px-2 py-1 bg-natural-section text-natural-sage rounded-md text-[10px] font-bold uppercase mb-4 inline-block tracking-widest border border-natural-border">
                  {item.tag}
                </span>
                <h3 className="font-display text-2xl text-natural-text mb-2">{item.country}</h3>
                <p className="text-sm text-natural-muted mb-6 font-medium tracking-tight">Est. {item.cost}</p>
                <div className="flex items-center gap-2 text-natural-sage text-sm font-bold uppercase tracking-widest group-hover:gap-3 transition-all">
                  View Universities <ArrowRight size={14} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Student Favorites Section - CTA style */}
        <div className="bg-indigo-600 rounded-[40px] p-12 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500 rounded-full blur-[100px] opacity-50" />
          <div className="relative z-10 grid lg:grid-template-columns-[1.5fr_1fr] gap-12 items-center">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <Users className="text-indigo-200" size={24} />
                <span className="text-sm font-bold uppercase tracking-widest text-indigo-200">Community Choice</span>
              </div>
              <h2 className="text-4xl font-bold mb-6 leading-tight">Student Favorites <br /> Globally Approved 🌟</h2>
              <p className="text-indigo-100 mb-10 max-w-lg">
                Join a community of students who have already found their dream universities. See which locations are providing the best support and easiest transition.
              </p>
              <div className="flex items-center gap-4">
                <button className="px-8 py-3 bg-white text-indigo-600 rounded-xl font-bold hover:bg-indigo-50 transition-all">
                  Join the Community
                </button>
                <div className="flex -space-x-3">
                  {[1, 2, 3].map(i => (
                    <img key={i} src={`https://i.pravatar.cc/100?u=${i}`} className="w-10 h-10 rounded-full border-2 border-indigo-600" alt="" referrerPolicy="no-referrer" />
                  ))}
                  <div className="w-10 h-10 rounded-full bg-indigo-400 border-2 border-indigo-600 flex items-center justify-center text-xs font-bold">
                    +4k
                  </div>
                </div>
              </div>
            </div>
            <div className="hidden lg:grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-8">
                <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20">
                  <p className="text-xs font-bold text-indigo-200 mb-1">Melbourne, Australia</p>
                  <p className="text-sm font-bold">University of Melbourne</p>
                  <p className="text-[10px] opacity-70">#1 in Student Support</p>
                </div>
                <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20">
                  <p className="text-xs font-bold text-indigo-200 mb-1">Seoul, S. Korea</p>
                  <p className="text-sm font-bold">Seoul National Uni</p>
                  <p className="text-[10px] opacity-70">Top Tech Program</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20">
                  <p className="text-xs font-bold text-indigo-200 mb-1">Stockholm, Sweden</p>
                  <p className="text-sm font-bold">KTH Royal Institute</p>
                  <p className="text-[10px] opacity-70">Sustainability Focused</p>
                </div>
                <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20">
                  <p className="text-xs font-bold text-indigo-200 mb-1">Kyoto, Japan</p>
                  <p className="text-sm font-bold">Kyoto University</p>
                  <p className="text-[10px] opacity-70">Cultural Hub</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
