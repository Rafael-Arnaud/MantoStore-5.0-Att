import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

const StudioCTA = () => {
  const WHATSAPP_URL = "https://wa.me/5511999999999";

  return (
    <section className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-primary rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden group"
        >
          {/* Abstract background shapes */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
            <div className="absolute -top-24 -left-24 w-96 h-96 bg-white/10 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-1000" />
            <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-black/10 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-1000" />
          </div>

          <div className="relative z-10">
            <h2 className="text-4xl md:text-7xl font-black text-white mb-8 tracking-tighter">
              PRONTO PARA <br />COMECAR?
            </h2>
            <p className="text-xl md:text-2xl text-white/80 mb-12 max-w-2xl mx-auto">
              Agende agora sua aula experimental gratuita e conheça nossa metodologia de perto.
            </p>
            <Button 
              asChild
              size="lg"
              className="bg-white text-primary hover:bg-white/90 font-black text-xl h-20 px-12 rounded-full shadow-2xl transition-transform hover:scale-105"
            >
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3">
                <MessageCircle size={24} fill="currentColor" />
                FALAR NO WHATSAPP
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default StudioCTA;