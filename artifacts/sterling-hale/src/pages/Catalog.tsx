import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Layout } from "@/components/layout/Layout";
import { ProductCard } from "@/components/product/ProductCard";
import { useListProducts, ListProductsGender } from "@workspace/api-client-react";
import { motion } from "framer-motion";
import { SlidersHorizontal, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Catalog() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  
  const initialGender = searchParams.get("gender") as ListProductsGender || "all";
  const initialCategory = searchParams.get("category") || "";
  const initialFeatured = searchParams.get("featured") === "true";

  const [genderFilter, setGenderFilter] = useState<ListProductsGender>(initialGender);
  const [categoryFilter, setCategoryFilter] = useState<string>(initialCategory);
  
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
  }, [location]);

  const categories = ["Верхняя одежда", "Костюмы", "Трикотаж", "Рубашки", "Брюки", "Аксессуары"];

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
            {initialFeatured ? "Новинки" : genderFilter === "men" ? "Мужская коллекция" : genderFilter === "women" ? "Женская коллекция" : "Каталог"}
          </motion.h1>
          <div className="h-[1px] w-full bg-border mt-8" />
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-64 shrink-0 space-y-10">
            <div className="flex items-center gap-2 font-semibold uppercase tracking-wider text-sm mb-6 pb-4 border-b">
              <SlidersHorizontal className="w-4 h-4" />
              Фильтры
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
                      onChange={() => setGenderFilter(item.id as ListProductsGender)}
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
                    onChange={() => setCategoryFilter("")}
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
                      onChange={() => setCategoryFilter(cat)}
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
              }}
            >
              Сбросить фильтры
            </Button>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="flex justify-between items-center mb-8">
              <p className="text-sm text-muted-foreground">
                Показано: {data?.products.length || 0} товаров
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
            ) : data?.products.length === 0 ? (
              <div className="text-center py-24 bg-muted/30 rounded-2xl border border-dashed">
                <h3 className="font-display text-2xl mb-2">Ничего не найдено</h3>
                <p className="text-muted-foreground">Попробуйте изменить параметры фильтрации.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 gap-y-12">
                {data?.products.map((product, idx) => (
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
