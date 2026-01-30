import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/', hash: '' },
    { name: 'Categories', path: '/', hash: '#categories' },
    { name: 'Certifications', path: '/', hash: '#certifications' },
    { name: 'About', path: '/about', hash: '' }
  ];

  const isActive = (path: string, hash: string) => {
    if (hash) {
      return location.pathname === path;
    }
    return location.pathname === path;
  };

  const handleNavClick = (path: string, hash: string) => {
    setIsMobileMenuOpen(false);
    if (hash && location.pathname === path) {
      const element = document.querySelector(hash);
      element?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm'
            : 'bg-white/60 backdrop-blur-sm border-b border-slate-100'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link to="/" className="flex items-center gap-3">
              <img
                src="https://madenkorea.com/logo-footer.png"
                alt="MadeNKorea Logo"
                className="h-10 sm:h-12 w-auto"
              />
              <div className="flex flex-col">
                <span className="text-lg sm:text-xl font-bold text-slate-900">
                  MadeNKorea
                </span>
                <span className="text-xs text-slate-600">
                  by Kormart Global LLP
                </span>
              </div>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path + link.hash}
                  onClick={() => handleNavClick(link.path, link.hash)}
                  className={`text-sm font-medium transition-colors relative ${
                    isActive(link.path, link.hash)
                      ? 'text-sky-600'
                      : 'text-slate-700 hover:text-sky-600'
                  }`}
                >
                  {link.name}
                  {isActive(link.path, link.hash) && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute -bottom-6 left-0 right-0 h-0.5 bg-sky-600"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              ))}
              <a
                href="mailto:info@madenkorea.com"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-sky-600 text-white text-sm font-medium rounded-xl hover:bg-sky-700 transition-all hover:shadow-lg hover:shadow-sky-600/30 active:scale-95"
              >
                <Mail className="w-4 h-4" />
                Contact
              </a>
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            <div
              className="absolute inset-0 bg-slate-900/20 backdrop-blur-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25 }}
              className="absolute top-0 right-0 bottom-0 w-full max-w-sm bg-white shadow-2xl"
            >
              <div className="flex flex-col h-full pt-24 pb-8 px-6">
                <div className="flex flex-col gap-2">
                  {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      to={link.path + link.hash}
                      onClick={() => handleNavClick(link.path, link.hash)}
                      className={`px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                        isActive(link.path, link.hash)
                          ? 'bg-sky-50 text-sky-600'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
                <div className="mt-8">
                  <a
                    href="mailto:info@madenkorea.com"
                    className="flex items-center justify-center gap-2 w-full px-6 py-4 bg-sky-600 text-white text-base font-medium rounded-xl hover:bg-sky-700 transition-all active:scale-95"
                  >
                    <Mail className="w-5 h-5" />
                    Contact Us
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
