import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Layout } from "@/components/layout/Layout";
import { ProductCard } from "@/components/product/ProductCard";
import { useListProducts, ListProductsGender, Product } from "@workspace/api-client-react";
import { motion } from "framer-motion";
import { SlidersHorizontal, ChevronDown, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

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

  // Client-side filtering for search
  const filteredProducts = data?.products.filter((p: Product) => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      p.name.toLowerCase().includes(query) ||
      (p.nameRu && p.nameRu.toLowerCase().includes(query)) ||
      p.category.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query)
    );
  }) || [];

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
              <button className="flex items-center gap-2 text-sm font-medium">
                Сортировка <ChevronDown className="w-4 h-4" />
              </button>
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
