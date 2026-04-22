import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const StudioHero = () => {
  const WHATSAPP_URL = "https://wa.me/5511999999999";

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-black">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 -right-20 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[100px]" />
        <div 
          className="absolute inset-0 opacity-[0.15]" 
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "grayscale(100%)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black to-black" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1 px-4 rounded-full border border-primary/30 text-primary text-sm font-bold tracking-widest uppercase mb-6 bg-primary/10">
              Seu corpo, seu ritmo, nossa missão
            </span>
            <h1 className="text-5xl md:text-8xl font-black text-white leading-[1.1] mb-8 tracking-tighter">
              MOVIMENTE SUA <br />
              <span className="text-primary">MELHOR VERSÃO</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/60 mb-10 max-w-2xl leading-relaxed">
              No Studio Mova, transformamos treinos em experiências personalizadas de bem-estar. Resultados reais em um ambiente exclusivo projetado para você.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                asChild
                size="lg"
                className="bg-primary hover:bg-primary/90 text-white font-black text-lg h-16 px-10 rounded-full transition-transform hover:scale-105"
              >
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  COMEÇAR AGORA <ArrowRight size={20} />
                </a>
              </Button>
              <Button 
                variant="outline"
                size="lg"
                className="border-white/20 text-white hover:bg-white/10 font-bold text-lg h-16 px-10 rounded-full"
              >
                <a href="#modalidades">CONHECER MODALIDADES</a>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating Indicators */}
      <div className="absolute bottom-10 left-6 hidden lg:flex items-center gap-8">
        <div className="flex flex-col">
          <span className="text-3xl font-black text-white">+500</span>
          <span className="text-white/40 text-xs uppercase tracking-widest">Alunos Satisfeitos</span>
        </div>
        <div className="w-px h-10 bg-white/20" />
        <div className="flex flex-col">
          <span className="text-3xl font-black text-white">100%</span>
          <span className="text-white/40 text-xs uppercase tracking-widest">Personalizado</span>
        </div>
      </div>
    </section>
  );
};

export default StudioHero;