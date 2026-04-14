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

  const toggleZoom = (val: boolean) => {
    setIsZoomed(val);
    if (val) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  };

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
          <div 
            className="h-full w-full cursor-zoom-in overflow-hidden"
            onClick={() => setIsZoomed(true)}
          >
            <motion.img
              layoutId={`shirt-img-${shirt.id}`}
              src={shirt.url}
              alt={shirt.name}
              className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
              onError={() => setImageError(true)}
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-opacity group-hover:opacity-100">
              <span className="rounded-full bg-primary/20 p-2 text-primary-foreground backdrop-blur-sm">
                <ZoomIn size={18} />
              </span>
            </div>
          </div>
        )}
        <span className="absolute left-3 top-3 rounded-full bg-gradient-gold px-3 py-1 font-heading text-[10px] font-bold uppercase tracking-wider text-primary-foreground">
          {shirt.type}
        </span>
      </div>

      <AnimatePresence>
        {isZoomed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm md:p-10"
            onClick={() => setIsZoomed(false)}
          >
            <motion.button
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="absolute right-4 top-4 z-[110] rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
              onClick={(e) => {
                e.stopPropagation();
                setIsZoomed(false);
              }}
            >
              <X size={24} />
            </motion.button>
            
            <motion.img
              layoutId={`shirt-img-${shirt.id}`}
              src={shirt.url}
              alt={shirt.name}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="max-h-full max-w-full rounded-lg object-contain shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="absolute bottom-10 left-0 right-0 px-6 text-center"
            >
              <h3 className="font-heading text-xl font-bold text-white md:text-2xl">
                {shirt.name}
              </h3>
              <p className="font-body text-gold-subtle">{shirt.year}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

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
