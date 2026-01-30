import { motion } from 'framer-motion';
import { certifications } from '../../data/content';

const Certifications = () => {
  return (
    <section id="certifications" className="py-20 px-4 sm:px-6 lg:px-8 bg-white border-t-2 border-sky-100">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Trusted Quality & Global Certifications
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Our commitment to excellence is backed by recognized certifications and quality standards.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              whileHover={{ scale: 1.05 }}
              className="bg-white border border-slate-200 rounded-2xl p-4 hover:shadow-lg hover:border-sky-200 transition-all"
            >
              <div className="aspect-square flex items-center justify-center">
                <img
                  src={cert}
                  alt={`Certification ${index + 1}`}
                  className="max-w-full max-h-full object-contain"
                  loading="lazy"
                />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-sky-50 border border-sky-200 rounded-xl">
            <div className="w-2 h-2 bg-sky-500 rounded-full animate-pulse" />
            <p className="text-sm font-medium text-sky-900">
              Certified for Quality & Compliance
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;
