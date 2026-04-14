import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { AspectRatio } from "@/components/ui/aspect-ratio";

const galleryImages = [
  { url: "https://res.cloudinary.com/drvnhj6p2/image/upload/q_auto,f_auto,c_fill,g_center,h_600,w_450/2526_Flamengo_Home_All_Sponsors_S-4XL", title: "Flamengo Home" },
  { url: "https://res.cloudinary.com/drvnhj6p2/image/upload/q_auto,f_auto,c_fill,g_center,h_600,w_450/Santos_2526_Home_Player_Version_Jersey_S-4XL", title: "Santos Home" },
  { url: "https://res.cloudinary.com/drvnhj6p2/image/upload/q_auto,f_auto,c_fill,g_center,h_600,w_450/Real_Madrid_2526_Home_Jersey_S-4XL", title: "Real Madrid Home" },
  { url: "https://res.cloudinary.com/drvnhj6p2/image/upload/q_auto,f_auto,c_fill,g_center,h_600,w_450/Barcelona_2526_Home_Jersey_S-4XL", title: "Barcelona Home" },
  { url: "https://res.cloudinary.com/drvnhj6p2/image/upload/q_auto,f_auto,c_fill,g_center,h_600,w_450/2526_Flamengo_away_S-4XL", title: "Flamengo Away" },
  { url: "https://res.cloudinary.com/drvnhj6p2/image/upload/q_auto,f_auto,c_fill,g_center,h_600,w_450/Vasco_da_Gama_2526_Home_All_Sponsor_Jersey_S-4XL", title: "Vasco Home" },
  { url: "https://res.cloudinary.com/drvnhj6p2/image/upload/q_auto,f_auto,c_fill,g_center,h_600,w_450/2526_Cruzeiro_Home_S-4XL", title: "Cruzeiro Home" },
  { url: "https://res.cloudinary.com/drvnhj6p2/image/upload/q_auto,f_auto,c_fill,g_center,h_600,w_450/2526_Bahia_Home_S-4XL", title: "Bahia Home" },
];

const GallerySection = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section className="py-16 md:py-24 bg-muted/30" id="galeria">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="mb-4 font-heading text-3xl font-black uppercase tracking-tight text-foreground md:text-4xl">
            Galeria de <span className="text-gradient-gold">Destaques</span>
          </h2>
          <p className="mx-auto max-w-2xl font-body text-muted-foreground">
            Confira de perto a qualidade e os detalhes dos mantos mais desejados da temporada.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          {galleryImages.map((image, index) => (
            <Dialog key={index}>
              <DialogTrigger asChild>
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative cursor-pointer overflow-hidden rounded-xl border border-gold-subtle bg-card transition-all hover:border-primary hover:glow-gold"
                  onClick={() => setSelectedImage(image.url)}
                >
                  <AspectRatio ratio={3 / 4}>
                    <img
                      src={image.url}
                      alt={image.title}
                      className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                      <span className="rounded-full bg-primary/20 p-3 text-primary-foreground backdrop-blur-sm">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="lucide lucide-zoom-in"
                        >
                          <circle cx="11" cy="11" r="8" />
                          <line x1="21" x2="16.65" y1="21" y2="16.65" />
                          <line x1="11" x2="11" y1="8" y2="14" />
                          <line x1="8" x2="14" y1="11" y2="11" />
                        </svg>
                      </span>
                    </div>
                  </AspectRatio>
                </motion.div>
              </DialogTrigger>
              <DialogContent className="max-w-3xl border-none bg-transparent p-0">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-black/90">
                  <img
                    src={image.url}
                    alt={image.title}
                    className="h-full w-full object-contain"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                    <h3 className="font-heading text-xl font-bold text-white">
                      {image.title}
                    </h3>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;