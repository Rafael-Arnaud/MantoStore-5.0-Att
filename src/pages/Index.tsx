import { motion } from "framer-motion";
import StudioHeader from "@/components/StudioHeader";
import StudioHero from "@/components/StudioHero";
import StudioFeatures from "@/components/StudioFeatures";
import StudioModalities from "@/components/StudioModalities";
import StudioAbout from "@/components/StudioAbout";
import StudioCTA from "@/components/StudioCTA";
import StudioFooter from "@/components/StudioFooter";

const Index = () => {
  return (
    <main className="bg-black min-h-screen selection:bg-primary selection:text-white">
      <StudioHeader />
      <StudioHero />
      <StudioFeatures />
      <StudioModalities />
      <StudioAbout />
      <StudioCTA />
      <StudioFooter />
    </main>
  );
};

export default Index;