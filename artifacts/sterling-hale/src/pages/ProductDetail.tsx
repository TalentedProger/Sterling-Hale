import { useState } from "react";
import { useParams } from "wouter";
import { Layout } from "@/components/layout/Layout";
import { ProductCard } from "@/components/product/ProductCard";
import { useGetProduct, useListProducts, useAddToCart, getGetCartQueryKey } from "@workspace/api-client-react";
import { useCartStore } from "@/store/use-cart-store";
import { useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Check, Star, Ruler, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getProductImages } from "@/lib/product-images";

export default function ProductDetail() {
  const params = useParams();
  const id = parseInt(params.id || "0", 10);
  
  const { data: product, isLoading } = useGetProduct(id);
  const { data: relatedData } = useListProducts({ limit: 4 }); // Mock related products
  
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [mainImageIdx, setMainImageIdx] = useState(0);
  
  const { sessionId, openCart } = useCartStore();
  const queryClient = useQueryClient();
  
  const addToCart = useAddToCart({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetCartQueryKey() });
        openCart();
      }
    }
  });

  const handleAddToCart = () => {
    if (!product || !selectedSize || !selectedColor) return;
    addToCart.mutate({
      data: {
        productId: product.id,
        size: selectedSize,
        color: selectedColor,
        quantity: 1,
        sessionId
      }
    });
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 py-12 flex flex-col md:flex-row gap-12">
          <div className="w-full md:w-1/2 aspect-[3/4] bg-muted animate-pulse rounded-2xl" />
          <div className="w-full md:w-1/2 space-y-6">
            <div className="h-10 bg-muted rounded w-3/4 animate-pulse" />
            <div className="h-6 bg-muted rounded w-1/4 animate-pulse" />
            <div className="h-32 bg-muted rounded w-full animate-pulse" />
          </div>
        </div>
      </Layout>
    );
  }

  if (!product) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 py-24 text-center">
          <h1 className="text-3xl font-display mb-4">Товар не найден</h1>
          <Button onClick={() => window.history.back()} variant="outline">
            <ArrowLeft className="w-4 h-4 mr-2" /> Назад в каталог
          </Button>
        </div>
      </Layout>
    );
  }

  const images = getProductImages(product);

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Product Layout */}
        <div className="flex flex-col md:flex-row gap-12 lg:gap-24 mb-24">
          
          {/* Images Gallery */}
          <div className="w-full md:w-1/2 flex flex-col-reverse md:flex-row gap-4">
            {/* Thumbnails */}
            <div className="flex md:flex-col gap-4 overflow-x-auto md:w-20 shrink-0 hide-scrollbar pb-2 md:pb-0">
              {images.map((img, idx) => (
                <button 
                  key={idx} 
                  onClick={() => setMainImageIdx(idx)}
                  className={`relative aspect-[3/4] rounded-lg overflow-hidden shrink-0 w-20 md:w-full transition-all ${mainImageIdx === idx ? 'ring-2 ring-primary ring-offset-2' : 'opacity-70 hover:opacity-100'}`}
                >
                  <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
            
            {/* Main Image */}
            <motion.div 
              className="relative w-full aspect-[3/4] bg-muted rounded-2xl overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              key={mainImageIdx}
              transition={{ duration: 0.4 }}
            >
              <img 
                src={images[mainImageIdx]} 
                alt={product.name} 
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

          {/* Details */}
          <div className="w-full md:w-1/2 flex flex-col pt-4 md:pt-10">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">{product.category}</span>
              <div className="flex items-center gap-1 text-sm font-medium">
                <Star className="w-4 h-4 fill-accent text-accent" />
                {product.rating} <span className="text-muted-foreground ml-1">({product.reviewCount})</span>
              </div>
            </div>
            
            <h1 className="text-4xl lg:text-5xl font-display mb-4 text-balance">{product.name}</h1>
            
            <div className="flex items-end gap-4 mb-8">
              <span className="text-3xl font-medium">{product.price.toLocaleString("ru-RU")} ₽</span>
              {product.originalPrice && (
                <span className="text-lg text-muted-foreground line-through mb-1">
                  {product.originalPrice.toLocaleString("ru-RU")} ₽
                </span>
              )}
            </div>

            <p className="text-muted-foreground leading-relaxed mb-10 text-balance">
              {product.description}
            </p>

            <div className="space-y-8 mb-10">
              {/* Colors */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <span className="font-semibold text-sm uppercase tracking-wider">Цвет: {selectedColor}</span>
                </div>
                <div className="flex gap-3">
                  {product.colors.map(color => {
                    // Map basic color names to hex for visual representation (mock logic)
                    const bgClass = color.toLowerCase() === 'black' ? 'bg-neutral-900' :
                                    color.toLowerCase() === 'white' ? 'bg-neutral-100 border' :
                                    color.toLowerCase() === 'beige' ? 'bg-[#D4C3B3]' :
                                    color.toLowerCase() === 'navy' ? 'bg-[#1C2841]' :
                                    color.toLowerCase() === 'grey' ? 'bg-neutral-500' : 'bg-primary';
                                    
                    return (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${bgClass} ${selectedColor === color ? 'ring-2 ring-primary ring-offset-2 scale-110' : 'hover:scale-105'}`}
                        aria-label={color}
                      >
                        {selectedColor === color && color.toLowerCase() !== 'white' && <Check className="w-4 h-4 text-white mix-blend-difference" />}
                        {selectedColor === color && color.toLowerCase() === 'white' && <Check className="w-4 h-4 text-black" />}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Sizes */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <span className="font-semibold text-sm uppercase tracking-wider">Размер</span>
                  <button className="text-sm text-muted-foreground flex items-center gap-1 hover:text-foreground transition-colors underline underline-offset-4">
                    <Ruler className="w-4 h-4" /> Таблица размеров
                  </button>
                </div>
                <div className="grid grid-cols-4 gap-3">
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`py-3 px-4 border rounded-xl text-sm font-medium transition-all
                        ${selectedSize === size 
                          ? 'bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/20' 
                          : 'bg-transparent text-foreground hover:border-primary/50 hover:bg-muted/50'
                        }
                      `}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <Button 
              size="lg" 
              className="w-full h-14 text-lg mb-4"
              disabled={!selectedSize || !selectedColor || addToCart.isPending}
              onClick={handleAddToCart}
            >
              {addToCart.isPending ? "Добавление..." : "Добавить в корзину"}
            </Button>
            
            {!selectedSize || !selectedColor ? (
              <p className="text-center text-sm text-destructive">Пожалуйста, выберите цвет и размер</p>
            ) : (
              <p className="text-center text-sm text-muted-foreground flex items-center justify-center gap-2">
                <Check className="w-4 h-4 text-green-600" /> В наличии. Доставка 1-3 дня.
              </p>
            )}
          </div>
        </div>

        {/* Related Products */}
        <div className="border-t pt-24 pb-12">
          <h2 className="text-3xl font-display mb-10 text-center">Дополните образ</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {relatedData?.products.map((p, idx) => (
              <ProductCard key={p.id} product={p} index={idx} />
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
