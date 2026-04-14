import { useState, useCallback } from "react";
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
    <div className="min-h-screen bg-background text-foreground">
      <Header onSearch={setSearchQuery} onRequestClick={() => handleOpenForm()} />
      <HeroSection onRequestClick={() => handleOpenForm()} />
      <ProductGrid searchQuery={searchQuery} onRequestClick={handleOpenForm} />
      <GallerySection />
      <Footer />
      <RequestForm 
        open={formOpen} 
        onClose={handleCloseForm} 
        initialProduct={selectedProduct} 
      />
    </div>
  );
};

export default Index;