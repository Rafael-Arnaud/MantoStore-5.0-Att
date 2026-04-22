import { MapPin, Phone, Mail, Clock } from "lucide-react";

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);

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
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary transition-colors">
                <InstagramIcon />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary transition-colors">
                <FacebookIcon />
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