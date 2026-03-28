import { Link } from "wouter";
import { Layout } from "@/components/layout/Layout";
import { ProductCard } from "@/components/product/ProductCard";
import { useListProducts } from "@workspace/api-client-react";
import { motion } from "framer-motion";
import { ArrowRight, MoveRight, Star, Truck, Shield, Scissors } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  const { data: featuredData } = useListProducts({ featured: true, limit: 8 });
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
      <section className="relative h-screen min-h-[700px] w-full -mt-24 overflow-hidden">
        <motion.div
          className="absolute inset-0 z-0"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <img
            src="/hero-bg.png"
            alt="Sterling & Hale"
            className="w-full h-full object-cover object-center"
          />
        </motion.div>

        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-black/55 via-black/25 to-black/65" />
        <div className="absolute inset-0 z-[1] bg-gradient-to-r from-black/30 via-transparent to-black/20" />

        {/* Content — fully centered */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-8 md:px-16 lg:px-24">
          {/* Top label */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex items-center gap-4 mb-12"
          >
            <div className="h-[1px] w-10 bg-white/40" />
            <span className="text-white/70 text-xs uppercase tracking-[0.35em] font-medium">Est. 2019</span>
            <div className="h-[1px] w-10 bg-white/40" />
            <span className="text-[#C9A96E] text-sm">✻</span>
            <div className="h-[1px] w-10 bg-white/40" />
            <span className="text-white/70 text-xs uppercase tracking-[0.35em] font-medium">SS 2025</span>
          </motion.div>

          {/* Main heading — centered */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mb-10"
          >
            <h1 className="text-6xl md:text-8xl lg:text-[9rem] xl:text-[10rem] font-display font-semibold text-white leading-[0.88] tracking-tight drop-shadow-2xl">
              <span className="block">TIMELESS</span>
              <span className="block italic font-light text-white/90">ELEGANCE</span>
            </h1>
          </motion.div>

          {/* Tagline + buttons — centered */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-6 max-w-sm"
          >
            <p className="text-white/75 text-sm md:text-base leading-relaxed font-light text-center">
              Одежда для тех, кто ценит настоящее качество и вневременной стиль.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 w-full">
              <Button
                size="lg"
                className="bg-white text-black hover:bg-white/90 rounded-none text-xs tracking-[0.2em] uppercase px-8 h-12 flex-1 font-semibold"
                asChild
              >
                <Link href="/catalog?gender=men">Shop Men</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-none border-white/40 text-white hover:bg-white/10 hover:border-white text-xs tracking-[0.2em] uppercase px-8 h-12 flex-1 transition-all duration-300"
                asChild
              >
                <Link href="/catalog?gender=women">Shop Women</Link>
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        >
          <span className="text-white/50 text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-[1px] h-10 bg-gradient-to-b from-white/50 to-transparent"
          />
        </motion.div>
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
            {[1, 2, 3, 4].map(i => (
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

      {/* GENDER CATEGORIES SECTION — Men | Новинки | Women, equal size */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-[100rem] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-auto md:h-[80vh]">

          {/* Men */}
          <Link href="/catalog?gender=men" className="relative group overflow-hidden block rounded-xl">
            <img
              src="https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800&q=80&auto=format&fit=crop"
              alt="Men"
              className="w-full h-full min-h-[50vh] md:min-h-0 object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-10">
              <div className="transform translate-y-3 group-hover:translate-y-0 transition-transform duration-500">
                <p className="text-white/60 text-xs uppercase tracking-[0.25em] mb-2 font-medium">Для него</p>
                <h3 className="text-3xl lg:text-4xl font-display text-white mb-3">МУЖСКОЕ</h3>
                <p className="text-white/70 text-sm font-light leading-relaxed mb-5 max-w-[22ch] opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-75">
                  Классические силуэты из натуральных материалов для уверенного в себе мужчины.
                </p>
                <span className="inline-flex items-center gap-2 text-[#C9A96E] text-xs uppercase tracking-[0.2em] font-medium opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                  Смотреть коллекцию <MoveRight className="w-4 h-4" />
                </span>
              </div>
            </div>
            <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <div className="w-8 h-8 rounded-full border border-white/40 flex items-center justify-center">
                <ArrowRight className="w-3.5 h-3.5 text-white" />
              </div>
            </div>
          </Link>

          {/* Новинки — center */}
          <Link href="/catalog?featured=true" className="relative group overflow-hidden block rounded-xl">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80&auto=format&fit=crop"
              alt="New Arrivals"
              className="w-full h-full min-h-[50vh] md:min-h-0 object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
            {/* Gold accent tag */}
            <div className="absolute top-6 left-6">
              <span className="bg-[#C9A96E] text-[#1C1C1E] text-[10px] uppercase tracking-[0.2em] font-semibold px-3 py-1.5">
                SS 2025
              </span>
            </div>
            <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-10">
              <div className="transform translate-y-3 group-hover:translate-y-0 transition-transform duration-500">
                <p className="text-[#C9A96E] text-xs uppercase tracking-[0.25em] mb-2 font-medium">Новая коллекция</p>
                <h3 className="text-3xl lg:text-4xl font-display text-white mb-3">НОВИНКИ</h3>
                <p className="text-white/70 text-sm font-light leading-relaxed mb-5 max-w-[22ch] opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-75">
                  Первыми откройте для себя свежие поступления сезона весна-лето 2025.
                </p>
                <span className="inline-flex items-center gap-2 text-[#C9A96E] text-xs uppercase tracking-[0.2em] font-medium opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                  Смотреть новинки <MoveRight className="w-4 h-4" />
                </span>
              </div>
            </div>
            <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <div className="w-8 h-8 rounded-full border border-white/40 flex items-center justify-center">
                <ArrowRight className="w-3.5 h-3.5 text-white" />
              </div>
            </div>
          </Link>

          {/* Women */}
          <Link href="/catalog?gender=women" className="relative group overflow-hidden block rounded-xl">
            <img
              src="https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800&q=80&auto=format&fit=crop"
              alt="Women"
              className="w-full h-full min-h-[50vh] md:min-h-0 object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-10">
              <div className="transform translate-y-3 group-hover:translate-y-0 transition-transform duration-500">
                <p className="text-white/60 text-xs uppercase tracking-[0.25em] mb-2 font-medium">Для неё</p>
                <h3 className="text-3xl lg:text-4xl font-display text-white mb-3">ЖЕНСКОЕ</h3>
                <p className="text-white/70 text-sm font-light leading-relaxed mb-5 max-w-[22ch] opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-75">
                  Женственные силуэты с вневременной элегантностью и роскошными деталями.
                </p>
                <span className="inline-flex items-center gap-2 text-[#C9A96E] text-xs uppercase tracking-[0.2em] font-medium opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                  Смотреть коллекцию <MoveRight className="w-4 h-4" />
                </span>
              </div>
            </div>
            <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <div className="w-8 h-8 rounded-full border border-white/40 flex items-center justify-center">
                <ArrowRight className="w-3.5 h-3.5 text-white" />
              </div>
            </div>
          </Link>

        </div>
      </section>

      {/* OUR VALUES — editorial redesign */}
      <section className="py-32 md:py-40 bg-[#0F0F0F] text-white overflow-hidden relative">
        {/* Background texture */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 80px, #C9A96E 80px, #C9A96E 81px), repeating-linear-gradient(90deg, transparent, transparent 80px, #C9A96E 80px, #C9A96E 81px)" }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Header */}
          <motion.div className="mb-24 md:mb-32" {...fadeIn}>
            <div className="flex items-center gap-6 mb-8">
              <div className="h-[1px] w-16 bg-[#C9A96E]" />
              <span className="text-[#C9A96E] text-xs uppercase tracking-[0.3em] font-medium">Our Values</span>
            </div>
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-display font-semibold leading-[0.9] tracking-tight">
              <span className="block">Наши</span>
              <span className="block italic font-light text-white/60">ценности</span>
            </h2>
          </motion.div>

          {/* Values — editorial rows */}
          <div className="space-y-0 divide-y divide-white/10">

            <motion.div
              className="group flex flex-col md:flex-row items-start md:items-center justify-between py-12 md:py-16 gap-8 cursor-default"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="flex items-start gap-8 md:gap-16 flex-1">
                <span className="font-display text-[#C9A96E]/40 text-5xl md:text-6xl leading-none group-hover:text-[#C9A96E] transition-colors duration-500 pt-1">01</span>
                <div>
                  <h3 className="font-display text-2xl md:text-4xl mb-3 group-hover:text-[#C9A96E] transition-colors duration-500">Безупречное качество</h3>
                  <p className="text-white/40 text-xs uppercase tracking-[0.2em] font-medium">Premium Quality</p>
                </div>
              </div>
              <p className="text-white/55 text-base md:text-lg font-light leading-relaxed max-w-md md:text-right">
                Только лучшие материалы: кашемир, лён, мериносовая шерсть. Каждое изделие проходит многоступенчатый контроль качества перед тем, как попасть к вам.
              </p>
            </motion.div>

            <motion.div
              className="group flex flex-col md:flex-row items-start md:items-center justify-between py-12 md:py-16 gap-8 cursor-default"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="flex items-start gap-8 md:gap-16 flex-1">
                <span className="font-display text-[#C9A96E]/40 text-5xl md:text-6xl leading-none group-hover:text-[#C9A96E] transition-colors duration-500 pt-1">02</span>
                <div>
                  <h3 className="font-display text-2xl md:text-4xl mb-3 group-hover:text-[#C9A96E] transition-colors duration-500">Вневременной стиль</h3>
                  <p className="text-white/40 text-xs uppercase tracking-[0.2em] font-medium">Timeless Style</p>
                </div>
              </div>
              <p className="text-white/55 text-base md:text-lg font-light leading-relaxed max-w-md md:text-right">
                Мы не следуем трендам — мы создаём классику. Эстетика old money воплощается в каждой детали, актуальной из сезона в сезон.
              </p>
            </motion.div>

            <motion.div
              className="group flex flex-col md:flex-row items-start md:items-center justify-between py-12 md:py-16 gap-8 cursor-default"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="flex items-start gap-8 md:gap-16 flex-1">
                <span className="font-display text-[#C9A96E]/40 text-5xl md:text-6xl leading-none group-hover:text-[#C9A96E] transition-colors duration-500 pt-1">03</span>
                <div>
                  <h3 className="font-display text-2xl md:text-4xl mb-3 group-hover:text-[#C9A96E] transition-colors duration-500">Ручная работа</h3>
                  <p className="text-white/40 text-xs uppercase tracking-[0.2em] font-medium">Handcrafted</p>
                </div>
              </div>
              <p className="text-white/55 text-base md:text-lg font-light leading-relaxed max-w-md md:text-right">
                Часть нашей коллекции создаётся вручную в европейских ателье с многолетней историей. Мастерство, переданное через поколения.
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

      {/* HOW WE WORK — expanded & redesigned */}
      <section className="py-32 md:py-44 bg-[#F5F0E8] px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Decorative large number */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 text-[20rem] font-display text-[#1C1C1E]/5 leading-none select-none pointer-events-none pr-8 hidden lg:block">
          S&H
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div className="mb-20 md:mb-28" {...fadeIn}>
            <div className="flex items-center gap-6 mb-8">
              <div className="h-[1px] w-16 bg-[#1C1C1E]/30" />
              <span className="text-[#1C1C1E]/50 text-xs uppercase tracking-[0.3em] font-medium">Process</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-display mb-4 text-[#1C1C1E]">Как мы работаем</h2>
            <p className="text-[#1C1C1E]/50 uppercase tracking-widest text-sm">How it works</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 md:gap-0 border border-[#1C1C1E]/10 divide-y md:divide-y-0 md:divide-x divide-[#1C1C1E]/10">

            <motion.div
              className="group p-10 md:p-12 lg:p-14 bg-transparent hover:bg-[#1C1C1E] transition-colors duration-700 relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="mb-10">
                <span className="font-display text-6xl text-[#1C1C1E]/10 group-hover:text-[#C9A96E]/20 transition-colors duration-700 leading-none">01</span>
              </div>
              <div className="w-12 h-12 rounded-full border border-[#1C1C1E]/20 group-hover:border-[#C9A96E]/40 flex items-center justify-center mb-8 transition-colors duration-700">
                <Star className="w-5 h-5 text-[#1C1C1E]/50 group-hover:text-[#C9A96E] transition-colors duration-700" />
              </div>
              <h3 className="font-display text-2xl md:text-3xl mb-5 text-[#1C1C1E] group-hover:text-white transition-colors duration-700">Выберите изделие</h3>
              <p className="text-[#1C1C1E]/60 group-hover:text-white/60 font-light text-sm leading-relaxed transition-colors duration-700 mb-6">
                Откройте для себя нашу тщательно составленную коллекцию в духе old money. Каждая вещь выбрана с вниманием к деталям и качеству.
              </p>
              <p className="text-[#1C1C1E]/40 group-hover:text-[#C9A96E]/60 text-xs uppercase tracking-[0.2em] font-medium transition-colors duration-700">Browse collection</p>
            </motion.div>

            <motion.div
              className="group p-10 md:p-12 lg:p-14 bg-transparent hover:bg-[#1C1C1E] transition-colors duration-700 relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="mb-10">
                <span className="font-display text-6xl text-[#1C1C1E]/10 group-hover:text-[#C9A96E]/20 transition-colors duration-700 leading-none">02</span>
              </div>
              <div className="w-12 h-12 rounded-full border border-[#1C1C1E]/20 group-hover:border-[#C9A96E]/40 flex items-center justify-center mb-8 transition-colors duration-700">
                <Truck className="w-5 h-5 text-[#1C1C1E]/50 group-hover:text-[#C9A96E] transition-colors duration-700" />
              </div>
              <h3 className="font-display text-2xl md:text-3xl mb-5 text-[#1C1C1E] group-hover:text-white transition-colors duration-700">Мы доставим</h3>
              <p className="text-[#1C1C1E]/60 group-hover:text-white/60 font-light text-sm leading-relaxed transition-colors duration-700 mb-6">
                Бесплатная доставка по всей России за 1–3 рабочих дня. Ваш заказ упакован в фирменную коробку с лентой — идеально для подарка.
              </p>
              <p className="text-[#1C1C1E]/40 group-hover:text-[#C9A96E]/60 text-xs uppercase tracking-[0.2em] font-medium transition-colors duration-700">Free shipping</p>
            </motion.div>

            <motion.div
              className="group p-10 md:p-12 lg:p-14 bg-transparent hover:bg-[#1C1C1E] transition-colors duration-700 relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="mb-10">
                <span className="font-display text-6xl text-[#1C1C1E]/10 group-hover:text-[#C9A96E]/20 transition-colors duration-700 leading-none">03</span>
              </div>
              <div className="w-12 h-12 rounded-full border border-[#1C1C1E]/20 group-hover:border-[#C9A96E]/40 flex items-center justify-center mb-8 transition-colors duration-700">
                <Shield className="w-5 h-5 text-[#1C1C1E]/50 group-hover:text-[#C9A96E] transition-colors duration-700" />
              </div>
              <h3 className="font-display text-2xl md:text-3xl mb-5 text-[#1C1C1E] group-hover:text-white transition-colors duration-700">Носите с гордостью</h3>
              <p className="text-[#1C1C1E]/60 group-hover:text-white/60 font-light text-sm leading-relaxed transition-colors duration-700 mb-6">
                Каждое изделие сопровождается пожизненной гарантией качества. Если вас что-то не устроит — мы решим это безоговорочно.
              </p>
              <p className="text-[#1C1C1E]/40 group-hover:text-[#C9A96E]/60 text-xs uppercase tracking-[0.2em] font-medium transition-colors duration-700">Lifetime guarantee</p>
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

      {/* BRAND QUOTE — no quote sticker */}
      <section className="py-32 md:py-48 bg-background relative overflow-hidden flex items-center justify-center px-4">
        <motion.div className="max-w-4xl text-center relative z-10" {...fadeIn}>
          <p className="font-display text-3xl md:text-5xl lg:text-6xl leading-tight mb-12 text-balance">
            «Настоящий стиль не требует усилий — он рождается из правильного выбора.»
          </p>
          <p className="text-sm uppercase tracking-[0.2em] font-medium text-muted-foreground">
            — Sterling & Hale, 2025
          </p>
        </motion.div>
      </section>

      {/* NEWSLETTER — expanded & redesigned */}
      <section className="relative py-0 overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1600&q=80&auto=format&fit=crop"
            alt=""
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#1C1C1E]/88" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-44">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

            {/* Left — copy */}
            <motion.div {...fadeIn}>
              <div className="flex items-center gap-4 mb-8">
                <div className="h-[1px] w-12 bg-[#C9A96E]" />
                <span className="text-[#C9A96E] text-xs uppercase tracking-[0.3em] font-medium">Stay in the Know</span>
              </div>
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-display text-white mb-8 leading-[0.92]">
                <span className="block">Будьте</span>
                <span className="block italic font-light text-white/70">первыми</span>
              </h2>
              <p className="text-white/55 text-lg font-light leading-relaxed max-w-md mb-10">
                Подпишитесь и получайте эксклюзивный ранний доступ к новым коллекциям, приглашения на закрытые продажи и вдохновение от мира old money стиля.
              </p>
              <div className="flex flex-col gap-3 text-sm text-white/40 font-light">
                <div className="flex items-center gap-3">
                  <div className="w-1 h-1 rounded-full bg-[#C9A96E]" />
                  <span>Закрытые продажи и превью коллекций</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-1 h-1 rounded-full bg-[#C9A96E]" />
                  <span>Эксклюзивные предложения для подписчиков</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-1 h-1 rounded-full bg-[#C9A96E]" />
                  <span>Советы по стилю и уходу за гардеробом</span>
                </div>
              </div>
            </motion.div>

            {/* Right — form */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="border border-white/10 p-10 md:p-14 bg-white/5 backdrop-blur-sm"
            >
              <p className="text-white text-2xl font-display mb-2">Ваш email</p>
              <p className="text-white/40 text-sm font-light mb-10">Без спама. Только то, что важно.</p>

              <form className="flex flex-col gap-5">
                <input
                  type="email"
                  placeholder="name@example.com"
                  className="w-full bg-transparent border-b border-white/20 px-0 py-4 text-white placeholder:text-white/30 focus:outline-none focus:border-[#C9A96E] transition-colors rounded-none text-base"
                  required
                />
                <Button type="submit" className="w-full bg-[#C9A96E] hover:bg-[#b0925c] text-[#1C1C1E] rounded-none h-14 uppercase tracking-[0.15em] text-xs font-semibold mt-2">
                  Подписаться
                </Button>
              </form>

              <p className="text-white/25 text-xs mt-6 leading-relaxed text-center">
                Нажимая «Подписаться», вы соглашаетесь с политикой конфиденциальности.
              </p>
            </motion.div>

          </div>
        </div>
      </section>
    </Layout>
  );
}
