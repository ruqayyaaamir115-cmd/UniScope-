import { Quote, Star } from 'lucide-react';
import { motion } from 'motion/react';

export default function Testimonials() {
  const reviews = [
    {
      name: 'Amara Okafor',
      origin: 'Nigeria',
      dest: 'Germany',
      text: 'UniScope helped me find a fully funded Masters in Engineering. The accommodation tips saved me so much stress before I even landed in Munich!',
      image: 'https://i.pravatar.cc/150?u=amara'
    },
    {
      name: 'Chen Wei',
      origin: 'China',
      dest: 'Canada',
      text: 'I was overwhelmed by the scholarship options until I used the comparison tool here. Found exactly what I needed at Toronto with guaranteed housing.',
      image: 'https://i.pravatar.cc/150?u=chen'
    },
    {
      name: 'Mateo Rossi',
      origin: 'Italy',
      dest: 'Netherlands',
      text: 'The step-by-step guidance is really comprehensive. It felt like having a personal counselor holding my hand through the entire application.',
      image: 'https://i.pravatar.cc/150?u=mateo'
    }
  ];

  return (
    <section className="py-24 px-4 bg-natural-bg">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h2 className="text-4xl font-display font-medium text-natural-text mb-4 underline decoration-natural-terra decoration-4 underline-offset-8 decoration-dotted">Student Stories</h2>
        <p className="text-natural-muted font-medium max-w-2xl mx-auto mt-6">
          Hear from students who transformed their futures with UniScope. Real stories, real success.
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10">
        {reviews.map((r, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-10 rounded-[32px] bg-white border border-natural-border shadow-sm hover:card-shadow transition-all group"
          >
            <div>
              <div className="flex gap-1 mb-8 opacity-60">
                {[1, 2, 3, 4, 5].map(i => <Star key={i} size={14} className="text-natural-terra fill-natural-terra" />)}
              </div>
              <Quote className="text-natural-sage opacity-20 mb-6 scale-150" size={40} />
              <p className="text-natural-text leading-[1.8] italic mb-10 text-lg font-medium">"{r.text}"</p>
            </div>
            <div className="flex items-center gap-4 pt-6 border-t border-natural-border">
              <img src={r.image} alt={r.name} className="w-14 h-14 rounded-full ring-4 ring-natural-section" referrerPolicy="no-referrer" />
              <div className="text-left">
                <p className="font-display text-lg font-medium text-natural-text">{r.name}</p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-natural-sage">{r.origin} ➔ {r.dest}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
