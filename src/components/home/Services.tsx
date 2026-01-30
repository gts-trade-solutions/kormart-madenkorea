import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { services } from '../../data/content';

const Services = () => {
  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Our Services
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Comprehensive import and distribution solutions designed to help your business succeed in the Indian K-beauty market.
            </p>
          </motion.div>

          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-6">
            {services.map((service, index) => {
              const Icon = Icons[service.icon as keyof typeof Icons] as React.ElementType;

              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="bg-white rounded-2xl p-8 border border-slate-200 hover:shadow-xl hover:border-sky-200 transition-all"
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-sky-50 to-blue-50 rounded-xl flex items-center justify-center mb-6">
                    <Icon className="w-7 h-7 text-sky-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <a
                    href="mailto:info@madenkorea.com"
                    className="inline-flex items-center text-sky-600 font-medium hover:text-sky-700 transition-colors"
                  >
                    Enquire
                    <Icons.ArrowRight className="w-4 h-4 ml-2" />
                  </a>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
