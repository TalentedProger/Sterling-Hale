import { Link } from "wouter";
import { Layout } from "@/components/layout/Layout";
import { ProductCard } from "@/components/product/ProductCard";
import { useListProducts } from "@workspace/api-client-react";
import { motion } from "framer-motion";
import { ArrowRight, MoveRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  const { data: featuredData } = useListProducts({ featured: true, limit: 4 });
  const featuredProducts = featuredData?.products || [];

  const fadeIn = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }
  };

  return (
    <Layout>
      {/* HERO SECTION */}
      <section className="relative h-[100vh] min-h-[600px] w-full -mt-24 flex flex-col md:flex-row overflow-hidden bg-background">
        <div className="w-full md:w-1/2 h-full flex flex-col justify-center px-8 md:px-16 lg:px-24 pt-24 pb-12 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="max-w-xl"
          >
            <div className="flex items-center gap-4 mb-8">
              <span className="text-xs uppercase tracking-[0.2em] font-medium">EST. 2019</span>
              <div className="h-[1px] w-12 bg-foreground/20" />
              <span className="text-accent text-lg">✻</span>
              <div className="h-[1px] w-12 bg-foreground/20" />
            </div>
            
            <h1 className="text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-display font-semibold tracking-tight text-foreground leading-[0.9] mb-8">
              <span className="block">TIMELESS</span>
              <span className="block italic text-foreground/90 font-light">ELEGANCE</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-md font-light leading-relaxed">
              Sterling & Hale — одежда, которая не теряет актуальности
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-foreground text-background hover:bg-foreground/90 rounded-none text-xs tracking-[0.15em] uppercase px-8 h-14" asChild>
                <Link href="/catalog?gender=men">Shop Men</Link>
              </Button>
              <Button size="lg" variant="outline" className="rounded-none border-foreground/20 text-foreground hover:bg-foreground/5 text-xs tracking-[0.15em] uppercase px-8 h-14" asChild>
                <Link href="/catalog?gender=women">Shop Women</Link>
              </Button>
            </div>
          </motion.div>
        </div>
        
        <div className="w-full md:w-1/2 h-[50vh] md:h-full relative overflow-hidden">
          <motion.div
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, delay: 0.2 }}
            className="absolute inset-0 bg-[#1C1C1E]"
          >
            <img 
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&q=80&auto=format&fit=crop&fit=crop&crop=top" 
              alt="Sterling & Hale collection" 
              className="w-full h-full object-cover object-top opacity-80 mix-blend-luminosity"
              style={{ filter: 'contrast(1.1) brightness(0.9)' }}
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
            />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent via-[#1C1C1E]/20 to-[#1C1C1E]/60" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1E]/80 via-transparent to-transparent" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="absolute bottom-12 right-12 text-right"
          >
            <span className="text-white/60 text-xs uppercase tracking-[0.3em] font-medium block">SS Collection</span>
            <span className="text-[#C9A96E] text-xs uppercase tracking-[0.2em] font-medium block mt-1">2025</span>
          </motion.div>
        </div>
      </section>

      {/* SCROLLING TICKER */}
      <section className="bg-[#1C1C1E] py-4 overflow-hidden flex border-y border-white/10">
        <div className="whitespace-nowrap flex animate-[marquee_20s_linear_infinite]">
          {[1, 2, 3, 4].map((i) => (
            <span key={i} className="text-[#C9A96E] text-sm uppercase tracking-[0.2em] font-medium px-4">
              PREMIUM QUALITY · HANDCRAFTED · OLD MONEY · TIMELESS ELEGANCE · STERLING & HALE ·
            </span>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS SECTION */}
      <section className="py-24 md:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div className="flex flex-col items-center text-center mb-16" {...fadeIn}>
          <h2 className="text-4xl md:text-5xl font-display mb-3">New Arrivals</h2>
          <p className="text-muted-foreground uppercase tracking-widest text-sm">Новинки сезона</p>
        </motion.div>
        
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
        
        <motion.div className="mt-16 flex justify-center" {...fadeIn}>
          <Button variant="outline" className="rounded-none border-foreground/20 hover:bg-foreground/5 text-xs tracking-widest uppercase px-12 h-12" asChild>
            <Link href="/catalog">View All Collections</Link>
          </Button>
        </motion.div>
      </section>

      {/* GENDER CATEGORIES SECTION */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-[100rem] mx-auto">
        <div className="flex flex-col md:flex-row h-auto md:h-[70vh] gap-4">
          <Link href="/catalog?gender=men" className="relative group overflow-hidden block w-full md:w-[40%] h-[50vh] md:h-full rounded-2xl">
            <img 
              src="https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800&q=80&auto=format&fit=crop" 
              alt="Men" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors duration-500" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
              <span className="text-3xl lg:text-4xl font-display mb-3">МУЖСКОЕ</span>
              <span className="text-xs uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0 flex items-center gap-2">
                Shop Men <MoveRight className="w-4 h-4" />
              </span>
            </div>
          </Link>
          
          <Link href="/catalog?gender=women" className="relative group overflow-hidden block w-full md:w-[40%] h-[50vh] md:h-full rounded-2xl">
            <img 
              src="https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800&q=80&auto=format&fit=crop" 
              alt="Women" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors duration-500" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
              <span className="text-3xl lg:text-4xl font-display mb-3">ЖЕНСКОЕ</span>
              <span className="text-xs uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0 flex items-center gap-2">
                Shop Women <MoveRight className="w-4 h-4" />
              </span>
            </div>
          </Link>

          <Link href="/catalog?featured=true" className="relative group overflow-hidden block w-full md:w-[20%] h-[40vh] md:h-full rounded-2xl">
            <img 
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&q=80&auto=format&fit=crop" 
              alt="New Arrivals" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors duration-500" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
              <span className="text-2xl font-display mb-3">НОВИНКИ</span>
              <span className="text-xs uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                Explore
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* BRAND VALUES SECTION */}
      <section className="py-24 md:py-32 bg-[#1C1C1E] text-[#F5F0E8] px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div className="text-center mb-16 md:mb-24" {...fadeIn}>
            <h2 className="text-3xl md:text-5xl font-display mb-4 text-white">Наши ценности</h2>
            <p className="text-[#C9A96E] uppercase tracking-[0.2em] text-sm">Our Values</p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div className="bg-[#F5F0E8] text-[#1C1C1E] p-10 rounded-2xl border border-[#C9A96E]/30 flex flex-col items-center text-center shadow-lg" {...fadeIn} transition={{...fadeIn.transition, delay: 0.1}}>
              <span className="text-4xl mb-6 block">🏆</span>
              <h3 className="font-display text-2xl mb-2">Безупречное качество</h3>
              <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-6">Premium Quality</p>
              <p className="text-[#1C1C1E]/80 leading-relaxed font-light">
                Только лучшие материалы: кашемир, лён, мериносовая шерсть. Каждое изделие проходит многоступенчатый контроль.
              </p>
            </motion.div>
            
            <motion.div className="bg-[#F5F0E8] text-[#1C1C1E] p-10 rounded-2xl border border-[#C9A96E]/30 flex flex-col items-center text-center shadow-lg" {...fadeIn} transition={{...fadeIn.transition, delay: 0.2}}>
              <span className="text-4xl mb-6 text-[#C9A96E]">✦</span>
              <h3 className="font-display text-2xl mb-2">Вневременной стиль</h3>
              <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-6">Timeless Style</p>
              <p className="text-[#1C1C1E]/80 leading-relaxed font-light">
                Мы не следуем трендам — мы создаём классику. Old money эстетика на каждый сезон.
              </p>
            </motion.div>

            <motion.div className="bg-[#F5F0E8] text-[#1C1C1E] p-10 rounded-2xl border border-[#C9A96E]/30 flex flex-col items-center text-center shadow-lg" {...fadeIn} transition={{...fadeIn.transition, delay: 0.3}}>
              <span className="text-4xl mb-6 block">🧵</span>
              <h3 className="font-display text-2xl mb-2">Ручная работа</h3>
              <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-6">Handcrafted</p>
              <p className="text-[#1C1C1E]/80 leading-relaxed font-light">
                Часть нашей коллекции создаётся вручную в европейских ателье с многолетней историей.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* MATERIALS SECTION */}
      <section className="py-0 flex flex-col lg:flex-row bg-background border-b border-border/50">
        <div className="w-full lg:w-1/2 min-h-[50vh] lg:min-h-[70vh]">
          <img 
            src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1200&q=80&auto=format&fit=crop" 
            alt="Fabric texture" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="w-full lg:w-1/2 flex items-center justify-center p-12 lg:p-24">
          <motion.div className="max-w-lg" {...fadeIn}>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent mb-4 block">Materials</span>
            <h2 className="text-4xl lg:text-6xl font-display mb-8">Только лучшее</h2>
            <p className="text-muted-foreground leading-relaxed mb-10 font-light text-lg">
              Sterling & Hale — это философия. Мы отбираем исключительно натуральные материалы: итальянский кашемир, ирландский лён, мериносовую шерсть из Новой Зеландии.
            </p>
            <div className="grid grid-cols-2 gap-4 mb-12">
              <div className="border border-border p-4 text-center text-sm tracking-wider uppercase">Cashmere</div>
              <div className="border border-border p-4 text-center text-sm tracking-wider uppercase">Merino Wool</div>
              <div className="border border-border p-4 text-center text-sm tracking-wider uppercase">Italian Linen</div>
              <div className="border border-border p-4 text-center text-sm tracking-wider uppercase">Suede</div>
            </div>
            <Button className="bg-foreground text-background hover:bg-foreground/90 rounded-none text-xs tracking-[0.1em] uppercase px-8 h-12" asChild>
              <Link href="/catalog">View Collection</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* HOW WE WORK SECTION */}
      <section className="py-24 md:py-32 bg-secondary/20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div className="text-center mb-20" {...fadeIn}>
            <h2 className="text-4xl md:text-5xl font-display mb-4">Как мы работаем</h2>
            <p className="text-muted-foreground uppercase tracking-widest text-sm">How it works</p>
          </motion.div>
          
          <div className="relative flex flex-col md:flex-row justify-between gap-12 md:gap-4">
            <div className="hidden md:block absolute top-8 left-[15%] right-[15%] h-[1px] bg-border z-0" />
            
            <motion.div className="relative z-10 flex flex-col items-center text-center max-w-xs mx-auto" {...fadeIn} transition={{...fadeIn.transition, delay: 0.1}}>
              <div className="w-16 h-16 rounded-full bg-foreground text-background flex items-center justify-center font-display text-xl mb-8">01</div>
              <h3 className="font-display text-2xl mb-4">Выберите изделие</h3>
              <p className="text-muted-foreground font-light text-sm">Browse our curated collection of old money essentials</p>
            </motion.div>
            
            <motion.div className="relative z-10 flex flex-col items-center text-center max-w-xs mx-auto" {...fadeIn} transition={{...fadeIn.transition, delay: 0.2}}>
              <div className="w-16 h-16 rounded-full bg-foreground text-background flex items-center justify-center font-display text-xl mb-8">02</div>
              <h3 className="font-display text-2xl mb-4">Мы доставим</h3>
              <p className="text-muted-foreground font-light text-sm">Free delivery across Russia in 1-3 business days</p>
            </motion.div>
            
            <motion.div className="relative z-10 flex flex-col items-center text-center max-w-xs mx-auto" {...fadeIn} transition={{...fadeIn.transition, delay: 0.3}}>
              <div className="w-16 h-16 rounded-full bg-foreground text-background flex items-center justify-center font-display text-xl mb-8">03</div>
              <h3 className="font-display text-2xl mb-4">Носите с гордостью</h3>
              <p className="text-muted-foreground font-light text-sm">Every piece carries a lifetime quality guarantee</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* EDITORIAL LOOKBOOK SECTION */}
      <section className="py-24 md:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div className="text-center mb-16" {...fadeIn}>
          <h2 className="text-4xl md:text-5xl font-display mb-3">Lookbook — SS 2025</h2>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 items-center">
          <div className="space-y-4 md:space-y-6">
            <motion.div className="relative overflow-hidden group rounded-2xl h-[400px] md:h-[600px]" {...fadeIn}>
              <img 
                src="https://images.unsplash.com/photo-1551232864-3f0890e580d9?w=600&q=80&auto=format&fit=crop" 
                alt="Lookbook 1" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-white/20 transition-colors duration-500 rounded-2xl" />
            </motion.div>
            <motion.div className="relative overflow-hidden group rounded-2xl h-[300px] md:h-[400px]" {...fadeIn}>
              <img 
                src="https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80&auto=format&fit=crop" 
                alt="Lookbook 2" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-white/20 transition-colors duration-500 rounded-2xl" />
            </motion.div>
          </div>
          
          <div className="space-y-4 md:space-y-6 md:mt-24">
            <motion.div className="relative overflow-hidden group rounded-2xl h-[300px] md:h-[400px]" {...fadeIn}>
              <img 
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80&auto=format&fit=crop" 
                alt="Lookbook 3" 
                className="w-full h-full object-cover object-top transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-white/20 transition-colors duration-500 rounded-2xl" />
            </motion.div>
            <motion.div className="relative overflow-hidden group rounded-2xl h-[400px] md:h-[600px]" {...fadeIn}>
              <img 
                src="https://images.unsplash.com/photo-1550614000-4895a10e1bfd?w=600&q=80&auto=format&fit=crop" 
                alt="Lookbook 4" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-white/20 transition-colors duration-500 rounded-2xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* BRAND QUOTE SECTION */}
      <section className="py-32 md:py-48 bg-background relative overflow-hidden flex items-center justify-center px-4">
        <div className="absolute text-[20rem] md:text-[30rem] font-display text-[#C9A96E]/10 leading-none -top-20 md:-top-32 select-none pointer-events-none">
          “
        </div>
        <motion.div className="max-w-4xl text-center relative z-10" {...fadeIn}>
          <p className="font-display text-3xl md:text-5xl lg:text-6xl leading-tight mb-12 text-balance">
            «Настоящий стиль не требует усилий — он рождается из правильного выбора.»
          </p>
          <p className="text-sm uppercase tracking-[0.2em] font-medium text-muted-foreground">
            — Sterling & Hale, 2025
          </p>
        </motion.div>
      </section>

      {/* NEWSLETTER SECTION */}
      <section className="py-24 bg-[#1C1C1E] text-white px-4">
        <motion.div className="max-w-2xl mx-auto text-center" {...fadeIn}>
          <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C9A96E] mb-4">Stay in the Know</h2>
          <p className="text-3xl md:text-5xl font-display mb-10">Будьте первыми</p>
          
          <form className="flex flex-col sm:flex-row gap-4 mb-8">
            <input 
              type="email" 
              placeholder="Email Address" 
              className="flex-1 bg-transparent border-b border-white/30 px-4 py-4 text-white placeholder:text-white/40 focus:outline-none focus:border-[#C9A96E] transition-colors rounded-none"
              required
            />
            <Button type="submit" className="bg-[#C9A96E] hover:bg-[#b0925c] text-[#1C1C1E] rounded-none px-10 h-14 uppercase tracking-widest text-xs font-semibold">
              Subscribe
            </Button>
          </form>
          
          <p className="text-white/50 text-sm font-light uppercase tracking-wider">
            Закрытые продажи · Новые коллекции · Эксклюзивные предложения
          </p>
        </motion.div>
      </section>
    </Layout>
  );
}
