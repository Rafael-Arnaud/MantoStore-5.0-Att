import { motion } from "framer-motion";
import { Shield, Target, Zap } from "lucide-react";

const features = [
  {
    title: "Atendimento Personalizado",
    description: "Planos de treino montados especificamente para seus objetivos, biomecânica e limitações.",
    icon: <Target className="text-primary w-12 h-12 mb-4" />,
  },
  {
    title: "Ambiente Exclusivo",
    description: "Sem lotação. Um studio moderno e intimista para você treinar com foco total e conforto.",
    icon: <Shield className="text-primary w-12 h-12 mb-4" />,
  },
  {
    title: "Metodologia Eficiente",
    description: "Técnicas avançadas de treinamento validadas pela ciência para resultados rápidos e seguros.",
    icon: <Zap className="text-primary w-12 h-12 mb-4" />,
  },
];

const StudioFeatures = () => {
  return (
    <section className="py-24 bg-black relative">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-primary/50 transition-all duration-300"
            >
              {feature.icon}
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-white/60 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StudioFeatures;