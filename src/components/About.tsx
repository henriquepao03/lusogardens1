export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-4xl md:text-5xl font-light text-stone-800 mb-6 tracking-wide">
              Sobre Nós
            </h2>
            <div className="space-y-4 text-stone-600 font-light leading-relaxed text-lg">
              <p>
                Somos especialistas em jardinagem de luxo no Algarve, dedicados a criar
                espaços exteriores extraordinários para propriedades de prestígio.
              </p>
              <p>
                Com anos de experiência e uma equipa altamente qualificada, transformamos
                visões em realidade, combinando design sofisticado com conhecimento
                profundo do clima mediterrânico.
              </p>
              <p>
                Cada projeto é único e personalizado, refletindo o estilo de vida exclusivo
                dos nossos clientes e a beleza natural do Algarve.
              </p>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-8">
              <div className="text-center">
                <p className="text-4xl font-light text-emerald-700 mb-2">15+</p>
                <p className="text-stone-600 text-sm font-light">Anos de Experiência</p>
              </div>
              <div className="text-center">
                <p className="text-4xl font-light text-emerald-700 mb-2">200+</p>
                <p className="text-stone-600 text-sm font-light">Projetos Realizados</p>
              </div>
              <div className="text-center">
                <p className="text-4xl font-light text-emerald-700 mb-2">100%</p>
                <p className="text-stone-600 text-sm font-light">Clientes Satisfeitos</p>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/1301856/pexels-photo-1301856.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Nossa equipa"
                className="rounded-lg shadow-2xl w-full h-[500px] object-cover"
              />
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-emerald-700/10 rounded-lg -z-10" />
              <div className="absolute -top-6 -right-6 w-48 h-48 bg-stone-200/50 rounded-lg -z-10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
