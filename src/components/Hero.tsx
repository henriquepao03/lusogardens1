import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const scrollToProjects = () => {
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-screen w-full overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/1301856/pexels-photo-1301856.jpeg?auto=compress&cs=tinysrgb&w=1920)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
      </div>

      <div className="relative h-full flex flex-col items-center justify-center text-white px-6 md:px-12">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-light text-center mb-6 tracking-wide animate-fade-in">
          Transformamos o seu espaço exterior
          <br />
          <span className="text-3xl md:text-5xl lg:text-6xl text-emerald-300/90 font-extralight mt-2 block">
            em um paraíso
          </span>
        </h1>

        <p className="text-lg md:text-xl font-light text-white/90 text-center max-w-2xl mb-12">
          Jardinagem exclusiva para casas de luxo no Algarve
        </p>

        <button
          onClick={scrollToProjects}
          className="group px-10 py-4 bg-white/10 backdrop-blur-sm border border-white/30 text-white rounded-full hover:bg-emerald-700 hover:border-emerald-700 transition-all duration-500 text-lg font-light tracking-wide"
        >
          Ver Projetos
        </button>

        <div className="absolute bottom-12 animate-bounce">
          <ChevronDown size={36} className="text-white/70" />
        </div>
      </div>
    </section>
  );
}
