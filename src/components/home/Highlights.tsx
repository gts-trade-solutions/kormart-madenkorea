import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { trustHighlights } from '../../data/content';

const Highlights = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {trustHighlights.map((highlight, index) => {
            const Icon = Icons[highlight.icon as keyof typeof Icons] as React.ElementType;

            return (
              <motion.div
                key={highlight.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-xl hover:border-sky-200 transition-all"
              >
                <div className="w-12 h-12 bg-sky-50 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-sky-600" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {highlight.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {highlight.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Highlights;
