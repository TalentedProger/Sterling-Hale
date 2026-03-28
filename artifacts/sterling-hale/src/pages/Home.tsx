import { Link } from "wouter";
import { Layout } from "@/components/layout/Layout";
import { ProductCard } from "@/components/product/ProductCard";
import { useListProducts } from "@workspace/api-client-react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  const { data: featuredData } = useListProducts({ featured: true, limit: 4 });
  const featuredProducts = featuredData?.products || [];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[600px] w-full -mt-24 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* landing page hero fashion editorial cinematic shot */}
          <img 
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop" 
            alt="Sterling & Hale Spring Collection" 
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-black/30 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-white/80 uppercase tracking-[0.3em] text-xs font-semibold mb-6 block">
              The New Collection — Spring / Summer 2025
            </span>
          </motion.div>
          
          <motion.h1 
            className="text-4xl md:text-6xl lg:text-7xl font-display text-white mb-8 text-balance leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Одежда для тех, кто знает цену времени
          </motion.h1>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <Button size="lg" className="bg-white text-black hover:bg-white/90 border-transparent text-sm tracking-wider uppercase px-8" asChild>
              <Link href="/catalog">Shop Now</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-display mb-4">Новинки</h2>
            <p className="text-muted-foreground max-w-xl">
              Откройте для себя последние поступления нашей коллекции. 
              Безупречный крой и премиальные материалы.
            </p>
          </div>
          <Link href="/catalog?featured=true" className="group flex items-center gap-2 text-sm font-semibold uppercase tracking-wider hover:text-accent transition-colors">
            View All <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        
        {featuredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
             {[1,2,3,4].map(i => (
               <div key={i} className="aspect-[3/4] bg-muted/50 animate-pulse rounded-xl"></div>
             ))}
          </div>
        )}
      </section>

      {/* Categories Split Section */}
      <section className="py-12">
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Men */}
          <Link href="/catalog?gender=men" className="relative h-[60vh] md:h-[80vh] group overflow-hidden block">
            {/* mens fashion elegant suit old money style */}
            <img 
              src="https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=1974&auto=format&fit=crop" 
              alt="Men Collection" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
              <h2 className="text-4xl lg:text-5xl font-display mb-4">Мужская коллекция</h2>
              <span className="border-b border-white/50 pb-1 text-sm uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                Explore
              </span>
            </div>
          </Link>
          
          {/* Women */}
          <Link href="/catalog?gender=women" className="relative h-[60vh] md:h-[80vh] group overflow-hidden block">
            {/* womens fashion elegant luxury old money style */}
            <img 
              src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2070&auto=format&fit=crop" 
              alt="Women Collection" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
              <h2 className="text-4xl lg:text-5xl font-display mb-4">Женская коллекция</h2>
              <span className="border-b border-white/50 pb-1 text-sm uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                Explore
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-32 bg-secondary/30 relative overflow-hidden">
        <img 
          src={`${import.meta.env.BASE_URL}images/brand-monogram.png`} 
          alt="Monogram" 
          className="absolute -right-20 -bottom-20 w-96 h-96 opacity-5 pointer-events-none mix-blend-multiply"
        />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-accent mb-8">Наследие & Качество</h2>
          <p className="font-display text-2xl md:text-4xl leading-relaxed text-balance">
            «Мы создаем вещи, которые не теряют своей актуальности. Sterling & Hale — это эстетика сдержанной роскоши, где каждая деталь имеет значение, а качество говорит само за себя.»
          </p>
        </div>
      </section>
    </Layout>
  );
}
