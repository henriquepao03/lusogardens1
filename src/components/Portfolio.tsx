import { useState } from 'react';
import { X } from 'lucide-react';

const categories = ['Todos', 'Mediterrânico', 'Tropical', 'Minimalista', 'Piscinas'];

const projects = [
  {
    id: 1,
    image: 'https://images.pexels.com/photos/1301856/pexels-photo-1301856.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Mediterrânico',
    title: 'Villa Mediterrânea',
  },
  {
    id: 2,
    image: 'https://images.pexels.com/photos/2132227/pexels-photo-2132227.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Piscinas',
    title: 'Jardim com Piscina Infinity',
  },
  {
    id: 3,
    image: 'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Tropical',
    title: 'Oásis Tropical',
  },
  {
    id: 4,
    image: 'https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Minimalista',
    title: 'Jardim Zen Moderno',
  },
  {
    id: 5,
    image: 'https://images.pexels.com/photos/1974596/pexels-photo-1974596.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Piscinas',
    title: 'Área de Lazer Premium',
  },
  {
    id: 6,
    image: 'https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Mediterrânico',
    title: 'Terraço Mediterrânico',
  },
];

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const filteredProjects = selectedCategory === 'Todos'
    ? projects
    : projects.filter(project => project.category === selectedCategory);

  return (
    <section id="portfolio" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-stone-800 mb-4 tracking-wide">
            Portfólio
          </h2>
          <p className="text-lg text-stone-600 font-light max-w-2xl mx-auto mb-12">
            Descubra alguns dos nossos projetos exclusivos no Algarve
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-light tracking-wide transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-emerald-700 text-white shadow-lg'
                    : 'bg-white text-stone-700 border border-stone-300 hover:border-emerald-600'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group relative overflow-hidden rounded-lg cursor-pointer aspect-[4/3] bg-stone-200"
              onClick={() => setLightboxImage(project.image)}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-emerald-300 text-sm font-light mb-1">{project.category}</p>
                  <h3 className="text-white text-xl font-light tracking-wide">{project.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {lightboxImage && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setLightboxImage(null)}
        >
          <button
            className="absolute top-6 right-6 text-white hover:text-emerald-300 transition-colors"
            onClick={() => setLightboxImage(null)}
          >
            <X size={36} />
          </button>
          <img
            src={lightboxImage}
            alt="Project"
            className="max-w-full max-h-full object-contain"
          />
        </div>
      )}
    </section>
  );
}
