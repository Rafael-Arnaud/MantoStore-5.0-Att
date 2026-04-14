import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import ShirtCard from "./ShirtCard";
import shirtsData from "@/data/shirtsData.json";

type Category = "brasileirao" | "laliga" | "copa2026";

const CATEGORIES: { key: Category; label: string; emoji: string }[] = [
  { key: "brasileirao", label: "Brasileirão", emoji: "🇧🇷" },
  { key: "laliga", label: "LaLiga", emoji: "🇪🇸" },
  { key: "copa2026", label: "Copa 2026", emoji: "🏆" },
];

interface ProductGridProps {
  searchQuery: string;
}

const ProductGrid = ({ searchQuery }: ProductGridProps) => {
  const [activeCategory, setActiveCategory] = useState<Category>("brasileirao");
  const [showAll, setShowAll] = useState(false);

  const data = shirtsData as Record<Category, Array<{
    id: string; publicId: string; name: string; type: string; year: string; url: string;
  }>>;

  const filteredShirts = useMemo(() => {
    const shirts = data[activeCategory] || [];
    if (!searchQuery) return shirts;
    return shirts.filter((s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [activeCategory, searchQuery, data]);

  const displayed = showAll ? filteredShirts : filteredShirts.slice(0, 8);

  return (
    <section className="py-16 md:py-24" id="camisas">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <h2 className="mb-3 font-heading text-3xl font-black uppercase tracking-tight text-foreground md:text-4xl">
            Nossa <span className="text-gradient-gold">Coleção</span>
          </h2>
          <p className="font-body text-muted-foreground">
            Escolha a liga e encontre o manto perfeito
          </p>
        </motion.div>

        {/* Category tabs */}
        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              onClick={() => { setActiveCategory(cat.key); setShowAll(false); }}
              className={`rounded-full px-6 py-2.5 font-heading text-xs font-bold uppercase tracking-wider transition-all ${
                activeCategory === cat.key
                  ? "bg-gradient-gold text-primary-foreground shadow-[var(--shadow-gold)]"
                  : "border border-gold-subtle text-muted-foreground hover:border-primary hover:text-primary"
              }`}
            >
              {cat.emoji} {cat.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          {displayed.map((shirt, i) => (
            <ShirtCard key={shirt.id} shirt={shirt} index={i} />
          ))}
        </div>

        {filteredShirts.length === 0 && (
          <p className="py-12 text-center font-body text-muted-foreground">
            Nenhuma camisa encontrada.
          </p>
        )}

        {filteredShirts.length > 8 && !showAll && (
          <div className="mt-10 text-center">
            <button
              onClick={() => setShowAll(true)}
              className="rounded-full border border-primary px-8 py-3 font-heading text-xs font-bold uppercase tracking-wider text-primary transition-all hover:bg-primary hover:text-primary-foreground"
            >
              Ver todas ({filteredShirts.length})
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductGrid;
