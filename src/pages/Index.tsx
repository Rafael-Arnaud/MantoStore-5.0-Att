import { useState } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ProductGrid from "@/components/ProductGrid";
import RequestForm from "@/components/RequestForm";
import Footer from "@/components/Footer";

const Index = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [formOpen, setFormOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Header onSearch={setSearchQuery} onRequestClick={() => setFormOpen(true)} />
      <HeroSection onRequestClick={() => setFormOpen(true)} />
      <ProductGrid searchQuery={searchQuery} />
      <Footer />
      <RequestForm open={formOpen} onClose={() => setFormOpen(false)} />
    </div>
  );
};

export default Index;
