import { Instagram, Facebook, MapPin, Phone, Mail, Clock } from "lucide-react";

const StudioFooter = () => {
  return (
    <footer id="localizacao" className="bg-black pt-24 pb-12 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <span className="text-3xl font-black tracking-tighter text-white block mb-6">
              STUDIO<span className="text-primary">MOVA</span>
            </span>
            <p className="text-white/50 mb-8 max-w-xs">
              Onde o movimento se encontra com o bem-estar personalizado.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Contato</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-white/50 hover:text-white transition-colors">
                <Phone size={18} className="text-primary" />
                <span>(11) 99999-9999</span>
              </li>
              <li className="flex items-center gap-3 text-white/50 hover:text-white transition-colors">
                <Mail size={18} className="text-primary" />
                <span>contato@studiomova.com.br</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Localização</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-white/50">
                <MapPin size={18} className="text-primary shrink-0 mt-1" />
                <span>Rua do Studio, 123 - Bairro Nobre, São Paulo - SP</span>
              </li>
              <li>
                <a 
                  href="https://maps.google.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary font-bold hover:underline"
                >
                  Ver no Google Maps
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Horários</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-white/50">
                <Clock size={18} className="text-primary shrink-0 mt-1" />
                <div>
                  <p className="text-white">Segunda - Sexta</p>
                  <p>06:00 - 22:00</p>
                </div>
              </li>
              <li className="flex items-start gap-3 text-white/50">
                <Clock size={18} className="text-primary shrink-0 mt-1" />
                <div>
                  <p className="text-white">Sábado</p>
                  <p>08:00 - 14:00</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/30 text-sm">
            © 2024 Studio Mova. Todos os direitos reservados.
          </p>
          <p className="text-white/30 text-sm">
            Desenvolvido com foco em resultados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default StudioFooter;