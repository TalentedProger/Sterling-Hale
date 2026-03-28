import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import { ShoppingBag, Search, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCartStore } from "@/store/use-cart-store";
import { useGetCart } from "@workspace/api-client-react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [location, setLocation] = useLocation();
  const searchInputRef = useRef<HTMLInputElement>(null);

  const { openCart, sessionId } = useCartStore();

  const { data: cart } = useGetCart({ sessionId });
  const itemCount = cart?.itemCount || 0;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsSearchOpen(false);
  }, [location]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isSearchOpen) {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isSearchOpen]);

  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 100);
    }
  }, [isSearchOpen]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setLocation(`/catalog?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
      setSearchQuery("");
    }
  };

  const navLinks = [
    { name: "Мужское", href: "/catalog?gender=men" },
    { name: "Женское", href: "/catalog?gender=women" },
    { name: "Новинки", href: "/catalog?featured=true" },
  ];

  const isHomePage = location === "/";
  const isTransparent = isHomePage && !isScrolled && !isSearchOpen;

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 border-b ${
          isScrolled || isSearchOpen
            ? "glass-panel py-3 border-border/50"
            : "bg-transparent py-5 border-transparent"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className={`p-2 -ml-2 transition-opacity hover:opacity-70 ${isTransparent ? "text-white" : "text-foreground"}`}
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex gap-8 items-center flex-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium tracking-wide uppercase transition-colors relative group ${
                    isTransparent
                      ? "text-white/85 hover:text-white"
                      : "text-foreground/80 hover:text-foreground"
                  }`}
                >
                  {link.name}
                  <span className={`absolute -bottom-1 left-0 w-0 h-[1px] transition-all duration-300 group-hover:w-full ${isTransparent ? "bg-white" : "bg-foreground"}`} />
                </Link>
              ))}
            </nav>

            {/* Logo */}
            <Link
              href="/"
              className={`text-2xl md:text-3xl font-display font-semibold tracking-widest transition-all hover:opacity-80 text-center flex-1 md:flex-none ${
                isTransparent ? "text-white" : "text-foreground"
              }`}
            >
              STERLING & HALE
            </Link>

            {/* Actions */}
            <div className="flex gap-4 md:gap-6 items-center flex-1 justify-end">
              <button
                onClick={() => setIsSearchOpen(true)}
                className={`transition-opacity hover:opacity-70 hidden sm:block p-2 -mr-2 ${isTransparent ? "text-white" : "text-foreground"}`}
              >
                <Search className="w-5 h-5" />
              </button>
              <button
                onClick={openCart}
                className={`relative transition-opacity hover:opacity-70 p-2 -mr-2 ${isTransparent ? "text-white" : "text-foreground"}`}
              >
                <ShoppingBag className="w-5 h-5" />
                {itemCount > 0 && (
                  <span className="absolute top-0 right-0 bg-accent text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-xl border-b border-border/50 pt-20 pb-8 px-4 sm:px-6 lg:px-8 shadow-xl"
          >
            <div className="max-w-4xl mx-auto">
              <div className="flex justify-between items-center mb-6">
                <span className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Поиск</span>
                <button
                  onClick={() => setIsSearchOpen(false)}
                  className="p-2 -mr-2 text-foreground hover:opacity-70 transition-opacity flex items-center gap-2 text-sm uppercase tracking-wider"
                >
                  Закрыть <X className="w-4 h-4" />
                </button>
              </div>
              <form onSubmit={handleSearchSubmit} className="relative">
                <Search className="absolute left-0 top-1/2 -translate-y-1/2 w-8 h-8 text-muted-foreground" />
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="Что вы ищете?"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent border-b-2 border-foreground/10 focus:border-foreground py-4 pl-12 pr-4 text-3xl md:text-5xl font-display outline-none transition-colors placeholder:text-muted-foreground/50"
                />
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/95 backdrop-blur-xl md:hidden"
          >
            <div className="p-5 flex justify-between items-center border-b border-border/50">
              <span className="font-display text-xl tracking-widest">STERLING & HALE</span>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 -mr-2"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-8 pb-0">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (searchQuery.trim()) {
                    setLocation(`/catalog?search=${encodeURIComponent(searchQuery.trim())}`);
                    setIsMobileMenuOpen(false);
                    setSearchQuery("");
                  }
                }}
                className="relative mb-8"
              >
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Поиск..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-muted/50 rounded-lg py-3 pl-10 pr-4 text-base outline-none focus:ring-1 focus:ring-primary transition-all"
                />
              </form>
            </div>

            <nav className="flex flex-col p-8 pt-0 gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-2xl font-display uppercase tracking-widest text-foreground/80 hover:text-foreground transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
