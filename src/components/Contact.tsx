import { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Obrigado! Entraremos em contacto brevemente.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-stone-800 mb-4 tracking-wide">
            Entre em Contacto
          </h2>
          <p className="text-lg text-stone-600 font-light max-w-2xl mx-auto">
            Pronto para transformar o seu espaço exterior? Fale connosco.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-stone-700 font-light mb-2">Nome</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:outline-none focus:border-emerald-600 transition-colors font-light"
                />
              </div>

              <div>
                <label className="block text-stone-700 font-light mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:outline-none focus:border-emerald-600 transition-colors font-light"
                />
              </div>

              <div>
                <label className="block text-stone-700 font-light mb-2">Telefone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:outline-none focus:border-emerald-600 transition-colors font-light"
                />
              </div>

              <div>
                <label className="block text-stone-700 font-light mb-2">Mensagem</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:outline-none focus:border-emerald-600 transition-colors resize-none font-light"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-700 text-white py-4 rounded-lg hover:bg-emerald-800 transition-all duration-300 font-light tracking-wide flex items-center justify-center gap-2 group"
              >
                Enviar Mensagem
                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-light text-stone-800 mb-6 tracking-wide">
                Informações de Contacto
              </h3>

              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-emerald-100 rounded-lg">
                    <Phone className="w-6 h-6 text-emerald-700" />
                  </div>
                  <div>
                    <p className="font-light text-stone-500 text-sm">Telefone</p>
                    <p className="text-stone-800 font-light text-lg">+351 289 123 456</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-emerald-100 rounded-lg">
                    <Mail className="w-6 h-6 text-emerald-700" />
                  </div>
                  <div>
                    <p className="font-light text-stone-500 text-sm">Email</p>
                    <p className="text-stone-800 font-light text-lg">info@jardinsluxo.pt</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-emerald-100 rounded-lg">
                    <MapPin className="w-6 h-6 text-emerald-700" />
                  </div>
                  <div>
                    <p className="font-light text-stone-500 text-sm">Localização</p>
                    <p className="text-stone-800 font-light text-lg">Algarve, Portugal</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-stone-100 rounded-lg overflow-hidden h-64">
              <iframe
                title="Mapa do Algarve"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d404609.3437184768!2d-8.253424!3d37.0893!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd05493b82e3dbf%3A0x400ebbde49125f0!2sAlgarve%2C%20Portugal!5e0!3m2!1spt-PT!2spt!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
