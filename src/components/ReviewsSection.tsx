import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";

const reviews = [
  { name: "Lucas S.", platform: "WhatsApp", message: "A camisa chegou perfeita! Qualidade absurda, idêntica à original. Recomendo demais!", time: "14:32" },
  { name: "Mariana R.", platform: "Instagram", message: "Presenteei meu namorado e ele amou. O atendimento foi nota 10, chegou super rápido aqui em SP. 👏", time: "Há 2h" },
  { name: "Pedro H.", platform: "WhatsApp", message: "Tive medo de comprar online, mas me surpreenderam. Manto impecável, já tô pensando na próxima! Valeu galera.", time: "Ontem" },
  { name: "Ana P.", platform: "Instagram", message: "Gente, surreal essa qualidade! Podem comprar sem medo. 😍", time: "Há 1d" },
];

const ReviewsSection = () => {
  return (
    <section className="py-16 md:py-24 bg-card" id="avaliacoes">
      <div className="container px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-black uppercase text-foreground mb-4">
            O que dizem os <span className="text-gradient-gold">Clientes</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className={`p-4 rounded-3xl ${review.platform === 'WhatsApp' ? 'bg-[#E7F3EF] border-0' : 'bg-[#FDF2F8] border-0'}`}>
                <div className="flex justify-between items-center mb-2 text-xs font-bold uppercase tracking-wider opacity-60">
                  <span>{review.name}</span>
                  <span className={`${review.platform === 'WhatsApp' ? 'text-emerald-700' : 'text-pink-600'}`}>
                    {review.platform}
                  </span>
                </div>
                <p className="text-sm md:text-base leading-relaxed text-slate-800">
                  {review.message}
                </p>
                <div className="text-right mt-2 text-[10px] opacity-40">{review.time}</div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;