import { Link } from "wouter";
import { Product } from "@workspace/api-client-react";
import { motion } from "framer-motion";
import { getProductImages } from "@/lib/product-images";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const images = getProductImages(product);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="group flex flex-col gap-4"
    >
      <Link href={`/product/${product.id}`} className="relative block aspect-[3/4] overflow-hidden rounded-xl bg-muted">
        {/* Badges */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
          {product.isNew && (
            <span className="bg-background/90 backdrop-blur-sm text-foreground text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded">
              New
            </span>
          )}
          {product.originalPrice && (
            <span className="bg-destructive/90 backdrop-blur-sm text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded">
              Sale
            </span>
          )}
        </div>
        
        {/* Image with hover scale */}
        <img 
          src={images[0]} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
        />
        
        {/* Hover overlay with second image if available */}
        {images[1] && (
          <img 
            src={images[1]} 
            alt={`${product.name} alternate`}
            className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 ease-in-out group-hover:opacity-100"
            loading="lazy"
          />
        )}
      </Link>

      <div className="flex flex-col gap-1">
        <div className="flex justify-between items-start gap-4">
          <Link href={`/product/${product.id}`} className="font-medium text-foreground hover:text-accent transition-colors line-clamp-1">
            {product.name}
          </Link>
          <div className="flex flex-col items-end shrink-0">
            <span className="font-semibold text-foreground">{product.price.toLocaleString("ru-RU")} ₽</span>
            {product.originalPrice && (
              <span className="text-xs text-muted-foreground line-through">
                {product.originalPrice.toLocaleString("ru-RU")} ₽
              </span>
            )}
          </div>
        </div>
        <p className="text-sm text-muted-foreground line-clamp-1">{product.category}</p>
      </div>
    </motion.div>
  );
}
