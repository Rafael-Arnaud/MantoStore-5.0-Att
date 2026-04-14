import { useState, useCallback } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ProductGrid from "@/components/ProductGrid";
import GallerySection from "@/components/GallerySection";
import RequestForm from "@/components/RequestForm";
import Footer from "@/components/Footer";

const Index = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<{ name: string; year?: string } | undefined>();

  const { scrollYProgress } = useScroll();
  const smoothY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const spotlightY = useTransform(smoothY, [0, 1], ["-10%", "80%"]);
  const spotlightOpacity = useTransform(smoothY, [0, 0.2, 0.8, 1], [0.4, 0.6, 0.6, 0.4]);

  const handleOpenForm = useCallback((productName?: string, year?: string) => {
    if (productName) {
      setSelectedProduct({ name: productName, year });
    } else {
      setSelectedProduct(undefined);
    }
    setFormOpen(true);
  }, []);

  const handleCloseForm = useCallback(() => {
    setFormOpen(false);
    setSelectedProduct(undefined);
  }, []);

  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Visual background details */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(to right, hsl(var(--primary)) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--primary)) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }} />
        
        {/* Dynamic lighting effects */}
        <motion.div 
          style={{ 
            top: spotlightY,
            opacity: spotlightOpacity 
          }}
          className="absolute left-1/2 -translate-x-1/2 w-full max-w-4xl h-[600px] bg-primary/20 blur-[150px] rounded-full"
        />
        
        <div className="absolute top-0 left-0 w-full h-screen bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-screen bg-gradient-to-t from-primary/5 via-transparent to-transparent" />
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="relative z-10"
      >
        <Header onSearch={setSearchQuery} onRequestClick={() => handleOpenForm()} />
        <HeroSection onRequestClick={() => handleOpenForm()} />
        <div className="container mx-auto px-4 space-y-32 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <ProductGrid searchQuery={searchQuery} onRequestClick={handleOpenForm} />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <GallerySection />
          </motion.div>
        </div>
        <Footer />
        <RequestForm 
          open={formOpen} 
          onClose={handleCloseForm} 
          initialProduct={selectedProduct} 
        />
      </motion.div>
    </div>
  );
};

export default Index;