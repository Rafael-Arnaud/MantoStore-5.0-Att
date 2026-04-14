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

  const handleOpenForm = useCallback(() => setFormOpen(true), []);
  const handleCloseForm = useCallback(() => setFormOpen(false), []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header onSearch={setSearchQuery} onRequestClick={handleOpenForm} />
      <HeroSection onRequestClick={handleOpenForm} />
      <ProductGrid searchQuery={searchQuery} />
      <GallerySection />
      <Footer />
      <RequestForm open={formOpen} onClose={handleCloseForm} />
    </div>
  );
};

export default Index;

export default Index;
