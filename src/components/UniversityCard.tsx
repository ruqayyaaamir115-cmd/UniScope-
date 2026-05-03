import { Star, MapPin, Building2, BadgeCheck, Home, DollarSign } from 'lucide-react';
import { motion } from 'motion/react';
import { University } from '../types';

interface Props {
  university: University;
  onSelect: (u: University) => void;
  key?: string | number;
}

export default function UniversityCard({ university, onSelect }: Props) {
  const mainScholarship = university.scholarships[0];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      className="bg-white rounded-[32px] overflow-hidden border border-natural-border card-shadow transition-all duration-300 group cursor-pointer"
      onClick={() => onSelect(university)}
    >
      <div className="relative h-44 overflow-hidden">
        <img
          src={university.image}
          alt={university.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {mainScholarship.type === 'Full' && (
            <span className="px-3 py-1 bg-natural-sage text-white text-[9px] font-bold uppercase rounded-lg shadow-sm">
              Fully Funded
            </span>
          )}
          {university.highAcceptanceRate && (
            <span className="px-3 py-1 bg-natural-terra text-white text-[9px] font-bold uppercase rounded-lg shadow-sm">
              High Acceptance
            </span>
          )}
        </div>
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-2 py-1 rounded-xl flex items-center gap-1 border border-natural-border">
          <Star className="text-natural-terra fill-natural-terra" size={14} />
          <span className="text-xs font-bold text-natural-text">{university.rating}</span>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[10px] font-bold text-natural-muted uppercase tracking-widest">{university.country}</span>
            </div>
            <h3 className="font-display text-xl leading-tight text-natural-text group-hover:text-natural-sage transition-colors">
              {university.name}
            </h3>
          </div>
        </div>

        <div className="space-y-3 mb-6 border-t border-natural-border pt-4">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 text-natural-muted">
              <BadgeCheck size={14} className="text-natural-sage" />
              <span>Tuition</span>
            </div>
            <span className="font-semibold">{university.estimatedCost}</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 text-natural-muted">
              <Home size={14} className="text-natural-terra" />
              <span>Housing</span>
            </div>
            <span className="font-semibold text-natural-terra">Easy Availability</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-natural-muted">
            <MapPin size={14} />
            <span className="text-[11px] font-medium uppercase tracking-wider">{university.city}</span>
          </div>
          <button className="text-xs font-bold uppercase tracking-widest text-natural-sage hover:text-natural-olive transition-colors flex items-center gap-1">
            Explore ➔
          </button>
        </div>
      </div>
    </motion.div>
  );
}
