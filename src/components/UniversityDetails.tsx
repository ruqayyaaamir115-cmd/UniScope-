import { X, Calendar, MapPin, CheckCircle2, Home, Star, Info, GraduationCap, DollarSign, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { University } from '../types';

interface Props {
  university: University | null;
  onClose: () => void;
}

export default function UniversityDetails({ university, onClose }: Props) {
  if (!university) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl bg-white border border-natural-border rounded-[40px] shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto no-scrollbar"
        >
          <button
            onClick={onClose}
            className="absolute top-6 right-6 z-10 p-3 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white hover:text-natural-text transition-all border border-white/30"
          >
            <X size={20} />
          </button>

          <div className="h-72 relative">
            <img
              src={university.image}
              alt={university.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-natural-text/90 via-transparent to-transparent" />
            <div className="absolute bottom-8 left-10 flex items-center gap-6">
              <div className="p-4 bg-white rounded-3xl shadow-2xl border border-natural-border">
                <img src={university.logo} alt="" className="w-14 h-14 object-contain" referrerPolicy="no-referrer" />
              </div>
              <div className="text-white">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-natural-terra">{university.country}</span>
                  <span className="w-1.5 h-1.5 bg-white/40 rounded-full" />
                  <span className="text-xs font-medium text-white/80">{university.city}</span>
                </div>
                <h2 className="text-4xl font-display font-medium text-white">{university.name}</h2>
              </div>
            </div>
          </div>

          <div className="p-10 grid md:grid-template-columns-[1.2fr_0.8fr] gap-12">
            <div className="space-y-12">
              <section>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-natural-sage/10 flex items-center justify-center">
                    <Info className="text-natural-sage" size={20} />
                  </div>
                  <h3 className="text-2xl font-display font-medium text-natural-text">Overview</h3>
                </div>
                <p className="text-natural-muted leading-relaxed text-lg font-medium">{university.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {university.degreeLevels.map(lvl => (
                    <span key={lvl} className="px-4 py-2 bg-natural-section text-natural-muted border border-natural-border rounded-xl text-xs font-bold uppercase tracking-widest">
                      {lvl}
                    </span>
                  ))}
                </div>
              </section>

              <section className="bg-natural-section p-8 rounded-[32px] border border-natural-border">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 rounded-full bg-natural-sage flex items-center justify-center">
                    <GraduationCap className="text-white" size={24} />
                  </div>
                  <h3 className="text-2xl font-display font-medium text-natural-text">Scholarships</h3>
                </div>
                {university.scholarships.map((s, idx) => (
                  <div key={idx} className="space-y-6">
                    <div className="bg-white p-6 rounded-2xl border border-natural-border shadow-sm">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-display text-xl text-natural-text">{s.title}</h4>
                        <span className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-widest ${s.type === 'Full' ? 'bg-natural-sage text-white' : 'bg-natural-terra text-white'}`}>
                          {s.type} Scholarship
                        </span>
                      </div>
                      <p className="text-sm text-natural-muted mb-6 leading-relaxed font-medium">{s.description}</p>
                      <div className="grid grid-cols-2 gap-6">
                        <div className="flex items-center gap-3 text-xs font-bold text-natural-muted">
                          <CheckCircle2 size={16} className="text-natural-sage" />
                          <span>{s.eligibility}</span>
                        </div>
                        <div className="flex items-center gap-3 text-xs font-bold text-natural-terra">
                          <Calendar size={16} />
                          <span>Deadline: {s.deadline}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </section>

              <section>
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-10 h-10 rounded-full bg-natural-terra/10 flex items-center justify-center">
                    <Home className="text-natural-terra" size={24} />
                  </div>
                  <h3 className="text-2xl font-display font-medium text-natural-text">Accommodation</h3>
                </div>
                <div className="bg-white border border-natural-border p-8 rounded-[32px] card-shadow">
                  <div className="flex items-center justify-between mb-6">
                    <p className="font-display text-xl text-natural-text">{university.accommodation.type} Options</p>
                    <span className="px-3 py-1 bg-natural-section text-natural-muted border border-natural-border rounded-lg text-[10px] font-bold uppercase tracking-widest">
                      {university.accommodation.availability} Availability
                    </span>
                  </div>
                  <p className="text-natural-muted font-medium mb-8 leading-relaxed">{university.accommodation.description}</p>
                  <div className="flex items-baseline gap-2 text-natural-sage">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-natural-muted">Starting from</span>
                    <span className="text-3xl font-display font-medium">{university.accommodation.startingCost}</span>
                  </div>
                </div>
              </section>
            </div>

            <div className="space-y-8">
              <div className="bg-natural-section p-8 rounded-[32px] border border-natural-border relative overflow-hidden group">
                <Quote className="absolute top-4 right-4 text-natural-terra/10" size={60} />
                <div className="flex items-center gap-2 mb-6">
                  <Star className="text-natural-terra fill-natural-terra" size={18} />
                  <span className="text-xs font-bold uppercase tracking-widest text-natural-text">4.9 Focus</span>
                </div>
                <p className="text-natural-text font-medium text-sm mb-8 leading-relaxed italic">
                  "The application process was actually quite straightforward with UniScope's guidance. The housing support was a massive relief!"
                </p>
                <div className="flex items-center gap-4">
                  <img src="https://i.pravatar.cc/100?u=student1" className="w-12 h-12 rounded-full ring-4 ring-white" alt="" referrerPolicy="no-referrer" />
                  <div>
                    <p className="font-display text-base font-medium text-natural-text">Sarah Jenkins</p>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-natural-muted">2nd Year Student</p>
                  </div>
                </div>
              </div>

              <div className="p-8 bg-natural-olive rounded-[32px] text-white shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-natural-sage rounded-full opacity-20 blur-3xl" />
                <h4 className="font-display text-2xl font-medium mb-4">Ready to apply?</h4>
                <p className="text-natural-section opacity-80 mb-10 font-medium leading-relaxed">Get step-by-step guidance on how to secure your scholarship.</p>
                <button className="w-full py-4 bg-white text-natural-olive rounded-2xl font-bold hover:scale-105 transition-all shadow-xl uppercase tracking-widest text-xs">
                  Start Application
                </button>
              </div>

              <div className="space-y-6">
                <h4 className="font-bold text-[10px] uppercase tracking-widest text-natural-muted px-2">Fields of Study</h4>
                <div className="flex flex-wrap gap-2">
                  {university.fieldsOfStudy.map(field => (
                    <span key={field} className="px-4 py-2 bg-white border border-natural-border text-natural-text rounded-xl text-[10px] font-bold uppercase tracking-tight">
                      {field}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
