import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Maria Silva',
    location: 'Vilamoura',
    image: 'https://images.pexels.com/photos/1105019/pexels-photo-1105019.jpeg?auto=compress&cs=tinysrgb&w=600',
    text: 'Transformaram completamente o jardim da nossa villa. O resultado superou todas as expectativas. Profissionalismo e atenção ao detalhe excepcionais.',
    rating: 5,
  },
  {
    id: 2,
    name: 'John Anderson',
    location: 'Quinta do Lago',
    image: 'https://images.pexels.com/photos/1438832/pexels-photo-1438832.jpeg?auto=compress&cs=tinysrgb&w=600',
    text: 'Excelente trabalho na área da piscina. O design minimalista ficou perfeito com a arquitetura moderna da casa. Altamente recomendado.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Sophie Laurent',
    location: 'Vale do Lobo',
    image: 'https://images.pexels.com/photos/164338/pexels-photo-164338.jpeg?auto=compress&cs=tinysrgb&w=600',
    text: 'Serviço de manutenção impecável. O jardim está sempre perfeito e as plantas nunca estiveram tão saudáveis. Uma equipa fantástica.',
    rating: 5,
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section className="py-24 bg-stone-800 text-white">
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light mb-4 tracking-wide">
            Testemunhos
          </h2>
          <p className="text-lg text-stone-300 font-light">
            O que dizem os nossos clientes
          </p>
        </div>

        <div className="relative">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="w-full flex-shrink-0 px-4"
                >
                  <div className="bg-stone-900/50 backdrop-blur-sm p-8 md:p-12 rounded-lg">
                    <div className="flex justify-center mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
                      ))}
                    </div>
                    <p className="text-lg md:text-xl text-stone-200 font-light text-center mb-8 leading-relaxed italic">
                      "{testimonial.text}"
                    </p>
                    <div className="flex flex-col items-center">
                      <div className="w-20 h-20 rounded-full overflow-hidden mb-4 border-2 border-emerald-500/50">
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <h4 className="text-xl font-light text-white tracking-wide">
                        {testimonial.name}
                      </h4>
                      <p className="text-stone-400 font-light">{testimonial.location}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={goToPrevious}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-emerald-700 transition-all duration-300"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={goToNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-emerald-700 transition-all duration-300"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="flex justify-center mt-8 gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex ? 'bg-emerald-500 w-8' : 'bg-stone-600'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
