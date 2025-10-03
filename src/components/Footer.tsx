import { Leaf, Instagram, Facebook, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Leaf className="w-6 h-6 text-emerald-500" />
              <span className="text-xl font-light tracking-wider">Luso Gardens</span>
            </div>
            <p className="text-stone-400 font-light leading-relaxed">
              Jardinagem exclusiva para casas de luxo no Algarve.
              Transformamos espaços exteriores em paraísos únicos.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-light mb-4 tracking-wide">Links Rápidos</h4>
            <ul className="space-y-2 text-stone-400 font-light">
              <li>
                <button onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-emerald-400 transition-colors">
                  Serviços
                </button>
              </li>
              <li>
                <button onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-emerald-400 transition-colors">
                  Portfólio
                </button>
              </li>
              <li>
                <button onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-emerald-400 transition-colors">
                  Sobre Nós
                </button>
              </li>
              <li>
                <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-emerald-400 transition-colors">
                  Contacto
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-light mb-4 tracking-wide">Siga-nos</h4>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white/10 rounded-full hover:bg-emerald-700 transition-all duration-300"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white/10 rounded-full hover:bg-emerald-700 transition-all duration-300"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="mailto:info@lusogardens.pt"
                className="p-3 bg-white/10 rounded-full hover:bg-emerald-700 transition-all duration-300"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-stone-800 pt-8 text-center text-stone-500 font-light">
          <p>&copy; 2025 Luso Gardens. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
