import { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { Layout } from "@/components/layout/Layout";
import { ProductCard } from "@/components/product/ProductCard";
import { useListProducts, ListProductsGender, Product } from "@workspace/api-client-react";
import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, ChevronDown, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

type SortOption = "default" | "price_asc" | "price_desc" | "new_first" | "sale_first";

const SORT_LABELS: Record<SortOption, string> = {
  default: "По умолчанию",
  price_asc: "Цена: дешевле",
  price_desc: "Цена: дороже",
  new_first: "Сначала новинки",
  sale_first: "Сначала со скидкой",
};

export default function Catalog() {
  const [location, setLocation] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  
  const initialGender = searchParams.get("gender") as ListProductsGender || "all";
  const initialCategory = searchParams.get("category") || "";
  const initialFeatured = searchParams.get("featured") === "true";
  const initialSearch = searchParams.get("search") || "";

  const [genderFilter, setGenderFilter] = useState<ListProductsGender>(initialGender);
  const [categoryFilter, setCategoryFilter] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState<string>(initialSearch);
  const [sortBy, setSortBy] = useState<SortOption>("default");
  const [isSortOpen, setIsSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) {
        setIsSortOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  
  const { data, isLoading } = useListProducts({ 
    gender: genderFilter !== "all" ? genderFilter : undefined,
    category: categoryFilter || undefined,
    featured: initialFeatured || undefined
  });

  // Sync state if URL changes
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setGenderFilter(params.get("gender") as ListProductsGender || "all");
    setCategoryFilter(params.get("category") || "");
    setSearchQuery(params.get("search") || "");
  }, [location]);

  // Update URL without full navigation
  const updateUrl = (updates: Record<string, string | null>) => {
    const params = new URLSearchParams(window.location.search);
    Object.entries(updates).forEach(([key, value]) => {
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    });
    
    // Always remove featured when filters change to avoid confusion
    if (Object.keys(updates).some(k => k !== 'search')) {
      params.delete("featured");
    }
    
    const newSearch = params.toString();
    const newUrl = `/catalog${newSearch ? `?${newSearch}` : ''}`;
    
    // Push state directly to avoid re-render if we don't need to
    window.history.pushState(null, '', newUrl);
  };

  const handleGenderChange = (val: ListProductsGender) => {
    setGenderFilter(val);
    updateUrl({ gender: val === "all" ? null : val });
  };

  const handleCategoryChange = (val: string) => {
    setCategoryFilter(val);
    updateUrl({ category: val || null });
  };

  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    updateUrl({ search: val || null });
  };

  const categories = ["Верхняя одежда", "Костюмы", "Трикотаж", "Рубашки", "Брюки", "Аксессуары"];

  // Client-side filtering + sorting
  const filteredProducts = (data?.products.filter((p: Product) => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      p.name.toLowerCase().includes(query) ||
      (p.nameRu && p.nameRu.toLowerCase().includes(query)) ||
      p.category.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query)
    );
  }) || []).slice().sort((a: Product, b: Product) => {
    switch (sortBy) {
      case "price_asc":
        return parseFloat(a.price) - parseFloat(b.price);
      case "price_desc":
        return parseFloat(b.price) - parseFloat(a.price);
      case "new_first":
        return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      case "sale_first":
        return (b.originalPrice ? 1 : 0) - (a.originalPrice ? 1 : 0);
      default:
        return 0;
    }
  });

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Header */}
        <div className="mb-12">
          <motion.h1 
            className="text-4xl md:text-5xl font-display mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {searchQuery 
              ? `Поиск: ${searchQuery}` 
              : initialFeatured 
                ? "Новинки" 
                : genderFilter === "men" 
                  ? "Мужская коллекция" 
                  : genderFilter === "women" 
                    ? "Женская коллекция" 
                    : "Каталог"
            }
          </motion.h1>
          <div className="h-[1px] w-full bg-border mt-8" />
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-64 shrink-0 lg:sticky lg:top-24 lg:self-start lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
            <div className="space-y-10">
            <div className="flex items-center gap-2 font-semibold uppercase tracking-wider text-sm mb-6 pb-4 border-b">
              <SlidersHorizontal className="w-4 h-4" />
              Фильтры
            </div>

            {/* Search Filter */}
            <div className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Поиск товаров..."
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="w-full bg-background border border-border rounded-lg py-2.5 pl-9 pr-4 text-sm outline-none focus:border-foreground transition-colors"
                />
              </div>
            </div>

            {/* Gender Filter */}
            <div className="space-y-4">
              <h3 className="font-display text-xl">Линия</h3>
              <div className="flex flex-col gap-3">
                {[
                  { id: "all", label: "Все" },
                  { id: "men", label: "Мужское" },
                  { id: "women", label: "Женское" }
                ].map((item) => (
                  <label key={item.id} className="flex items-center gap-3 cursor-pointer group">
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${genderFilter === item.id ? 'border-primary' : 'border-muted-foreground group-hover:border-primary'}`}>
                      {genderFilter === item.id && <div className="w-2 h-2 bg-primary rounded-full" />}
                    </div>
                    <span className={`text-sm ${genderFilter === item.id ? 'font-medium' : 'text-muted-foreground'}`}>
                      {item.label}
                    </span>
                    <input 
                      type="radio" 
                      name="gender" 
                      className="hidden" 
                      checked={genderFilter === item.id}
                      onChange={() => handleGenderChange(item.id as ListProductsGender)}
                    />
                  </label>
                ))}
              </div>
            </div>

            {/* Category Filter */}
            <div className="space-y-4">
              <h3 className="font-display text-xl">Категория</h3>
              <div className="flex flex-col gap-3">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <div className={`w-4 h-4 border flex items-center justify-center transition-colors ${categoryFilter === "" ? 'bg-primary border-primary' : 'border-muted-foreground group-hover:border-primary'}`} />
                  <span className={`text-sm ${categoryFilter === "" ? 'font-medium' : 'text-muted-foreground'}`}>
                    Все категории
                  </span>
                  <input 
                    type="radio" 
                    name="category" 
                    className="hidden" 
                    checked={categoryFilter === ""}
                    onChange={() => handleCategoryChange("")}
                  />
                </label>
                {categories.map((cat) => (
                  <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                    <div className={`w-4 h-4 border flex items-center justify-center transition-colors ${categoryFilter === cat ? 'bg-primary border-primary' : 'border-muted-foreground group-hover:border-primary'}`} />
                    <span className={`text-sm ${categoryFilter === cat ? 'font-medium' : 'text-muted-foreground'}`}>
                      {cat}
                    </span>
                    <input 
                      type="radio" 
                      name="category" 
                      className="hidden" 
                      checked={categoryFilter === cat}
                      onChange={() => handleCategoryChange(cat)}
                    />
                  </label>
                ))}
              </div>
            </div>
            
            <Button 
              variant="outline" 
              className="w-full mt-4"
              onClick={() => {
                setGenderFilter("all");
                setCategoryFilter("");
                setSearchQuery("");
                window.history.pushState(null, '', '/catalog');
              }}
            >
              Сбросить фильтры
            </Button>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="flex justify-between items-center mb-8">
              <p className="text-sm text-muted-foreground">
                Показано: {filteredProducts.length} товаров
              </p>

              {/* Sort Dropdown */}
              <div ref={sortRef} className="relative">
                <button
                  onClick={() => setIsSortOpen((v) => !v)}
                  className="flex items-center gap-2 text-sm font-medium border border-border rounded-lg px-4 py-2 hover:bg-muted/50 transition-colors"
                >
                  {SORT_LABELS[sortBy]}
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isSortOpen ? "rotate-180" : ""}`} />
                </button>

                <AnimatePresence>
                  {isSortOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -6, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.97 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 top-full mt-2 w-52 bg-background border border-border rounded-xl shadow-xl z-50 overflow-hidden"
                    >
                      {(Object.keys(SORT_LABELS) as SortOption[]).map((key) => (
                        <button
                          key={key}
                          onClick={() => { setSortBy(key); setIsSortOpen(false); }}
                          className={`w-full text-left px-4 py-3 text-sm transition-colors hover:bg-muted/60 ${
                            sortBy === key ? "font-semibold text-foreground bg-muted/40" : "text-muted-foreground"
                          }`}
                        >
                          {SORT_LABELS[key]}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="aspect-[3/4] bg-muted animate-pulse rounded-xl" />
                ))}
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-24 bg-muted/30 rounded-2xl border border-dashed">
                <h3 className="font-display text-2xl mb-2">Ничего не найдено</h3>
                <p className="text-muted-foreground">Попробуйте изменить параметры фильтрации.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 gap-y-12">
                {filteredProducts.map((product, idx) => (
                  <ProductCard key={product.id} product={product} index={idx} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
