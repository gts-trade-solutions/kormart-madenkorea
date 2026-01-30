import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone } from 'lucide-react';
import { showToast } from '../lib/toast';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      showToast({
        message: 'Subscribed! For updates, email us.',
        type: 'success'
      });
      setEmail('');
      setTimeout(() => {
        window.location.href = 'mailto:info@madenkorea.com';
      }, 1500);
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <img
              src="https://madenkorea.com/logo-footer.png"
              alt="MadeNKorea Logo"
              className="h-12 w-auto mb-4"
            />
            <h3 className="text-lg font-bold text-slate-900 mb-2">
              MadeNKorea
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed mb-2">
              by Kormart Global LLP
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Curating Korea's best in beauty, lifestyle, electronics, and consumer durables for customers worldwide.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-900 mb-4 uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/"
                  className="text-sm text-slate-600 hover:text-sky-600 transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-sm text-slate-600 hover:text-sky-600 transition-colors"
                >
                  About
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-900 mb-4 uppercase tracking-wider">
              Categories
            </h4>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => scrollToSection('#categories')}
                  className="text-sm text-slate-600 hover:text-sky-600 transition-colors text-left"
                >
                  All Categories
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('#certifications')}
                  className="text-sm text-slate-600 hover:text-sky-600 transition-colors text-left"
                >
                  Certifications
                </button>
              </li>
              <li>
                <a
                  href="mailto:info@madenkorea.com"
                  className="text-sm text-slate-600 hover:text-sky-600 transition-colors"
                >
                  Request Info
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-900 mb-4 uppercase tracking-wider">
              Contact
            </h4>
            <ul className="space-y-3 mb-6">
              <li>
                <a
                  href="mailto:info@madenkorea.com"
                  className="text-sm text-slate-600 hover:text-sky-600 transition-colors flex items-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  info@madenkorea.com
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/919840490241"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-slate-600 hover:text-sky-600 transition-colors flex items-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  +91 98404 90241
                </a>
              </li>
            </ul>

            <form onSubmit={handleNewsletterSubmit} className="space-y-2">
              <label className="text-xs font-medium text-slate-700 block">
                Newsletter
              </label>
              <div className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                  required
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-sky-600 text-white text-sm font-medium rounded-lg hover:bg-sky-700 transition-colors"
                >
                  Join
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-200">
          <p className="text-sm text-slate-600 text-center">
            © {new Date().getFullYear()} Kormart Global LLP. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
