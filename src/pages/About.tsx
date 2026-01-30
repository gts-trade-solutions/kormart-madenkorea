import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { whatWeCover, coreValues, whyChooseUs } from '../data/content';

const About = () => {
  return (
    <main className="pt-20">
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-sky-50 to-blue-50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="border-l-4 border-sky-500 pl-6 mb-8">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
                About MadeNKorea
              </h1>
            </div>
            <p className="text-xl text-slate-600 leading-relaxed">
              Bringing Korea's best to customers worldwide—backed by Kormart Global LLP.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-sky-50 to-blue-50 border-2 border-sky-200 rounded-2xl p-8 md:p-12"
          >
            <div className="flex items-center gap-3 mb-6">
              <Icons.Star className="w-8 h-8 text-sky-600" />
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
                MadeNKorea
              </h2>
            </div>
            <p className="text-lg text-slate-700 leading-relaxed mb-6">
              Made in Korea brand under KORMART GLOBAL LLP is your one-stop shop for the trendiest Asian fashion, innovative , consumer durables and beauty products. We offer an affordable, wide selection worldwide, plus the latest tips and secrets in beauty and styling.
            </p>
            <div className="flex items-center gap-2 text-sky-700">
              <Icons.Sparkles className="w-5 h-5" />
              <p className="font-medium">
                From beauty essentials to lifestyle innovation — we curate what's next.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              What We Cover
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Our curated selection spans multiple categories from Korea's best brands.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whatWeCover.map((offer, index) => {
              const Icon = Icons[offer.icon as keyof typeof Icons] as React.ElementType;

              return (
                <motion.div
                  key={offer.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="bg-white rounded-2xl p-6 border border-slate-200 hover:shadow-xl hover:border-sky-200 transition-all"
                >
                  <div className="w-12 h-12 bg-sky-50 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-sky-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    {offer.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {offer.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Our Promise
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Committed to bringing you the best of Asia with integrity and care.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-sky-50 to-blue-50 border-2 border-sky-200 rounded-2xl p-8 md:p-10 mb-12"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-sky-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Icons.Target className="w-6 h-6 text-sky-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">
                  Our Mission
                </h3>
                <p className="text-lg text-slate-700 leading-relaxed">
                  To make trend-led Asian products accessible, affordable, and reliable for customers worldwide.
                </p>
              </div>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((value, index) => {
              const Icon = Icons[value.icon as keyof typeof Icons] as React.ElementType;

              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="bg-slate-50 rounded-2xl p-6 border border-slate-200 hover:shadow-xl hover:border-sky-200 transition-all"
                >
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-4 shadow-sm">
                    <Icon className="w-6 h-6 text-sky-600" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Why Choose MadeNKorea
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Experience the difference with our customer-focused approach and quality commitment.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 md:p-12 border border-slate-200 shadow-lg"
          >
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {whyChooseUs.map((reason, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div className="flex-shrink-0 w-6 h-6 bg-sky-100 rounded-full flex items-center justify-center mt-0.5">
                    <Icons.Check className="w-4 h-4 text-sky-600" />
                  </div>
                  <p className="text-slate-700 leading-relaxed">{reason}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-center pt-6 border-t border-slate-200"
            >
              <a
                href="mailto:info@madenkorea.com"
                className="inline-flex items-center gap-2 px-8 py-4 bg-sky-600 text-white rounded-xl font-medium hover:bg-sky-700 transition-colors shadow-lg shadow-sky-600/20"
              >
                <Icons.Mail className="w-5 h-5" />
                Email Us
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Get In Touch
            </h2>
            <p className="text-lg text-slate-600">
              Have questions or need assistance? Reach out through your preferred channel.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            <motion.a
              href="mailto:info@madenkorea.com"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="bg-sky-50 border-2 border-sky-200 rounded-2xl p-8 text-center hover:shadow-xl transition-all group"
            >
              <div className="w-16 h-16 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Icons.Mail className="w-8 h-8 text-sky-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Email Us</h3>
              <p className="text-sky-600 font-medium">info@madenkorea.com</p>
            </motion.a>

            <motion.a
              href="https://wa.me/919840490241"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              whileHover={{ y: -8 }}
              className="bg-green-50 border-2 border-green-200 rounded-2xl p-8 text-center hover:shadow-xl transition-all group"
            >
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Icons.MessageCircle className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">WhatsApp</h3>
              <p className="text-green-600 font-medium">+91 98404 90241</p>
            </motion.a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
