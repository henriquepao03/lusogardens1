import { useState, useEffect } from 'react';
import { Menu, X, Leaf } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-sm shadow-md py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <Leaf className={`w-8 h-8 ${isScrolled ? 'text-emerald-700' : 'text-white'}`} />
          <span className={`text-2xl font-light tracking-wider ${isScrolled ? 'text-stone-800' : 'text-white'}`}>
            Luso Gardens
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          {['services', 'portfolio', 'about', 'contact'].map((section) => (
            <button
              key={section}
              onClick={() => scrollToSection(section)}
              className={`font-light capitalize tracking-wide transition-colors duration-300 ${
                isScrolled
                  ? 'text-stone-700 hover:text-emerald-700'
                  : 'text-white hover:text-emerald-300'
              }`}
            >
              {section === 'services' && 'Serviços'}
              {section === 'portfolio' && 'Portfólio'}
              {section === 'about' && 'Sobre'}
              {section === 'contact' && 'Contacto'}
            </button>
          ))}
        </nav>

        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className={`md:hidden ${isScrolled ? 'text-stone-800' : 'text-white'}`}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-white/98 backdrop-blur-md shadow-lg animate-fade-in">
          <nav className="flex flex-col py-6 px-6 space-y-4">
            {['services', 'portfolio', 'about', 'contact'].map((section) => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className="text-stone-700 hover:text-emerald-700 font-light text-lg capitalize tracking-wide transition-colors text-left"
              >
                {section === 'services' && 'Serviços'}
                {section === 'portfolio' && 'Portfólio'}
                {section === 'about' && 'Sobre'}
                {section === 'contact' && 'Contacto'}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
