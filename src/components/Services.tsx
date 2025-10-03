import { Leaf, Droplets, TreePine, Flower2, Sprout, Palmtree } from 'lucide-react';

const services = [
  {
    icon: Leaf,
    title: 'Design de Jardins',
    description: 'Criação de espaços exteriores únicos e personalizados para o seu estilo de vida.',
  },
  {
    icon: Sprout,
    title: 'Manutenção Premium',
    description: 'Cuidado contínuo e profissional para manter o seu jardim impecável.',
  },
  {
    icon: Droplets,
    title: 'Sistemas de Irrigação',
    description: 'Instalação de sistemas inteligentes para eficiência hídrica.',
  },
  {
    icon: TreePine,
    title: 'Jardins Sustentáveis',
    description: 'Soluções ecológicas com plantas nativas e de baixa manutenção.',
  },
  {
    icon: Palmtree,
    title: 'Jardins Mediterrânicos',
    description: 'Projetos adaptados ao clima e estética mediterrânica do Algarve.',
  },
  {
    icon: Flower2,
    title: 'Áreas de Lazer',
    description: 'Espaços de convívio exterior integrados com piscinas e zonas de estar.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-stone-800 mb-4 tracking-wide">
            Os Nossos Serviços
          </h2>
          <p className="text-lg text-stone-600 font-light max-w-2xl mx-auto">
            Soluções exclusivas de jardinagem para propriedades de prestígio
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group p-8 bg-stone-50 hover:bg-emerald-50/50 transition-all duration-500 rounded-lg border border-stone-200/50 hover:border-emerald-600/30 hover:shadow-xl"
            >
              <div className="flex justify-center mb-6">
                <div className="p-4 bg-white rounded-full group-hover:bg-emerald-600 transition-all duration-500 shadow-md">
                  <service.icon className="w-8 h-8 text-emerald-700 group-hover:text-white transition-colors duration-500" />
                </div>
              </div>
              <h3 className="text-xl font-light text-stone-800 text-center mb-3 tracking-wide">
                {service.title}
              </h3>
              <p className="text-stone-600 text-center font-light leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
