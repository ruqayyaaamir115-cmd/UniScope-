import { Filter, ChevronDown } from 'lucide-react';

interface Props {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function FilterBar({ activeTab, setActiveTab }: Props) {
  const tabs = ['All Universities', 'Full Scholarships', 'Easy Housing', 'Top Ranked', 'Best Value'];

  return (
    <div className="max-w-7xl mx-auto px-4 mb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-3 overflow-x-auto pb-4 no-scrollbar">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2.5 rounded-2xl text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                activeTab === tab
                  ? 'bg-natural-sage text-white shadow-lg shadow-natural-sage/20 border border-natural-sage'
                  : 'bg-white text-natural-muted hover:text-natural-text border border-natural-border'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <div className="relative group">
            <button className="flex items-center gap-2 px-5 py-3 bg-white border border-natural-border rounded-2xl text-xs font-bold uppercase tracking-widest text-natural-text hover:border-natural-sage transition-all shadow-sm">
              <Filter size={16} className="text-natural-muted" />
              <span>Smart Filters</span>
              <ChevronDown size={14} className="text-natural-muted" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
