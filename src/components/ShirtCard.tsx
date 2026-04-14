import { useState, memo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, X, ZoomIn } from "lucide-react";

interface Shirt {
  id: string;
  publicId: string;
  name: string;
  type: string;
  year: string;
  url: string;
}

interface ShirtCardProps {
  shirt: Shirt;
  index: number;
  onRequestClick: (productName: string, year?: string) => void;
}

const ShirtCard = memo(({ shirt, index, onRequestClick }: ShirtCardProps) => {
  const [imageError, setImageError] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);

  const price = (299.9 + (index * 17) % 150).toFixed(2).replace(".", ",");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: (index % 4) * 0.1, duration: 0.4 }}
      whileHover={{ y: -6 }}
      className="group cursor-pointer overflow-hidden rounded-xl border border-gold-subtle bg-card transition-all duration-300 hover:border-primary hover:glow-gold"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-foreground/5">
        {imageError ? (
          <div className="flex h-full items-center justify-center bg-secondary">
            <span className="text-sm text-muted-foreground">Imagem indisponível</span>
          </div>
        ) : (
          <img
            src={shirt.url}
            alt={shirt.name}
            className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
            onError={() => setImageError(true)}
            loading="lazy"
            decoding="async"
          />
        )}
        <span className="absolute left-3 top-3 rounded-full bg-gradient-gold px-3 py-1 font-heading text-[10px] font-bold uppercase tracking-wider text-primary-foreground">
          {shirt.type}
        </span>
      </div>

      <div className="flex flex-col gap-2 p-4">
        <h3 className="line-clamp-2 font-heading text-sm font-semibold leading-tight text-foreground">
          {shirt.name}
        </h3>
        <p className="font-body text-xs text-muted-foreground">{shirt.year}</p>
        <div className="mt-1 flex items-center justify-between">
          <span className="font-heading text-lg font-bold text-primary">
            R$ {price}
          </span>
          <button 
            onClick={() => onRequestClick(shirt.name, shirt.year)}
            className="flex items-center gap-1.5 rounded-full border border-primary bg-transparent px-3 py-1.5 font-heading text-[10px] font-bold uppercase tracking-wider text-primary transition-all hover:bg-primary hover:text-primary-foreground"
          >
            <ShoppingBag size={12} />
            Solicitar Manto
          </button>
        </div>
      </div>
    </motion.div>
  );
});

ShirtCard.displayName = "ShirtCard";

export default ShirtCard;
