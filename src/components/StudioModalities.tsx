import { motion } from "framer-motion";

const modalities = [
  {
    name: "Musculação",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef03a7403f?q=80&w=2070&auto=format&fit=crop",
    desc: "Treino de força com foco em hipertrofia e definição."
  },
  {
    name: "Funcional",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop",
    desc: "Melhore sua mobilidade e condicionamento físico."
  },
  {
    name: "Personal Trainer",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop",
    desc: "Acompanhamento 100% exclusivo para você."
  },
  {
    name: "Bem-estar",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1920&auto=format&fit=crop",
    desc: "Equilíbrio entre saúde mental e física."
  }
];

const StudioModalities = () => {
  return (
    <section id="modalidades" className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-primary font-bold tracking-widest uppercase text-sm">O que fazemos</span>
            <h2 className="text-4xl md:text-6xl font-black text-white mt-4 tracking-tighter">
              MODALIDADES <br /> DE TREINO
            </h2>
          </div>
          <p className="text-white/50 max-w-md text-lg">
            Escolha o caminho que mais se adapta aos seus objetivos e deixe nossa equipe guiar sua jornada.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {modalities.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative h-[450px] group overflow-hidden rounded-3xl"
            >
              <img 
                src={item.image} 
                alt={item.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <h3 className="text-2xl font-black text-white mb-2">{item.name}</h3>
                <p className="text-white/70 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StudioModalities;