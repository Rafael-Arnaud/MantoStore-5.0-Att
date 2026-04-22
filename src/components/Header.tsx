import { useState } from "react";
import { Search, MessageCircle } from "lucide-react";
import logo from "@/assets/logo.jpeg";
import { useNavigate } from "react-router-dom";

interface HeaderProps {
  onSearch: (query: string) => void;
  onRequestClick: () => void;
}

const Header = ({ onSearch, onRequestClick }: HeaderProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-gold-subtle bg-background/95 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between gap-4 md:h-20">
        <div 
          onClick={() => {
            window.scrollTo({ top: 0, behavior: "smooth" });
            navigate("/");
          }}
          className="flex shrink-0 cursor-pointer items-center gap-3 transition-opacity hover:opacity-80"
        >
          <img src={logo} alt="Manto Store" className="h-10 w-10 rounded-full object-cover md:h-12 md:w-12" />
          <span className="hidden font-heading text-lg font-bold tracking-wide text-foreground sm:block md:text-xl">
            MANTO <span className="text-gradient-gold">STORE</span>
          </span>
        </div>

        <div className="flex max-w-xl flex-1 items-center justify-center">
          <div className="relative w-full max-w-md">
            <input
              type="text"
              className="w-full rounded-full bg-secondary/50 border border-gold-subtle/30 px-10 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/50"
              placeholder="Buscar camisas..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                onSearch(e.target.value);
              }}
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2 md:gap-4">
          <a
            href="https://wa.me/558185402833"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-whatsapp"
            aria-label="WhatsApp"
          >
            <MessageCircle size={20} />
          </a>
          <a
            href="https://www.instagram.com/mantostore.importados"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-primary"
            aria-label="Instagram"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
          </a>
          <button
            onClick={onRequestClick}
            className="hidden rounded-full bg-gradient-gold px-4 py-2 font-heading text-[10px] font-bold uppercase tracking-wider text-primary-foreground transition-all hover:shadow-[var(--shadow-gold)] sm:block md:px-5 md:text-xs"
          >
            Solicitar Manto
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
