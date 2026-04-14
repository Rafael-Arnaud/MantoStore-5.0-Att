import { useState } from "react";
import { Search, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "@/assets/logo.jpeg";

interface HeaderProps {
  onSearch: (query: string) => void;
  onRequestClick: () => void;
}

const Header = ({ onSearch, onRequestClick }: HeaderProps) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <header className="sticky top-0 z-50 border-b border-gold-subtle bg-background/95 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between md:h-20">
        <div className="flex items-center gap-3">
          <img src={logo} alt="Manto Store" className="h-12 w-12 rounded-full object-cover md:h-14 md:w-14" />
          <span className="font-heading text-lg font-bold tracking-wide text-foreground md:text-xl">
            MANTO <span className="text-gradient-gold">STORE</span>
          </span>
        </div>

        <nav className="hidden items-center gap-8 md:flex">
          {["Início", "Camisas", "Galeria", "Copa 2026", "Contato"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(" ", "")}`}
              className="font-body text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <AnimatePresence>
            {searchOpen && (
              <motion.input
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 200, opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                className="rounded-full bg-secondary px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                placeholder="Buscar camisas..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  onSearch(e.target.value);
                }}
                autoFocus
              />
            )}
          </AnimatePresence>
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-primary"
          >
            <Search size={18} />
          </button>

          <button
            onClick={onRequestClick}
            className="hidden rounded-full bg-gradient-gold px-5 py-2 font-heading text-xs font-bold uppercase tracking-wider text-primary-foreground transition-all hover:shadow-[var(--shadow-gold)] md:block"
          >
            Solicitar Manto
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-full p-2 text-muted-foreground md:hidden"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-gold-subtle md:hidden"
          >
            <div className="container flex flex-col gap-4 py-4">
              {["Início", "Camisas", "Galeria", "Copa 2026", "Contato"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(" ", "")}`}
                  className="font-body text-sm text-muted-foreground"
                  onClick={() => setMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <button
                onClick={() => { onRequestClick(); setMenuOpen(false); }}
                className="rounded-full bg-gradient-gold px-5 py-2.5 font-heading text-xs font-bold uppercase tracking-wider text-primary-foreground"
              >
                Solicitar Manto
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
