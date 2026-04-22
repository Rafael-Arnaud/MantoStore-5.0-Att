import { motion } from "framer-motion";

const StudioAbout = () => {
  return (
    <section id="sobre" className="py-24 bg-zinc-950 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-primary font-bold tracking-widest uppercase text-sm">Nossa História</span>
            <h2 className="text-4xl md:text-6xl font-black text-white mt-4 mb-8 tracking-tighter">
              MUITO ALÉM DE <br />UMA ACADEMIA
            </h2>
            <div className="space-y-6 text-white/70 text-lg leading-relaxed">
              <p>
                O Studio Mova nasceu do desejo de criar um espaço onde o movimento é celebrado como uma forma de cuidado e não apenas uma obrigação estética.
              </p>
              <p>
                Nossa abordagem combina técnica científica com um atendimento genuinamente humano. Aqui, cada aluno é único, e seu plano de treino reflete exatamente o que seu corpo precisa para evoluir.
              </p>
              <p className="font-bold text-white">
                Seja bem-vindo a uma comunidade focada em saúde, força e longevidade.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 mt-12">
              <div>
                <span className="block text-4xl font-black text-primary mb-1">08+</span>
                <span className="text-white/50 text-sm uppercase tracking-widest">Anos de Experiência</span>
              </div>
              <div>
                <span className="block text-4xl font-black text-primary mb-1">15+</span>
                <span className="text-white/50 text-sm uppercase tracking-widest">Especialistas</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden border border-white/10">
              <img 
                src="https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=2069&auto=format&fit=crop" 
                alt="Ambiente Studio Mova" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative background box */}
            <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-primary/30 rounded-3xl -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default StudioAbout;