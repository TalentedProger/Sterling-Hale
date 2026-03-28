import { useCartStore } from "@/store/use-cart-store";
import { 
  Sheet, 
  SheetContent, 
  SheetHeader, 
  SheetTitle,
  SheetClose
} from "@/components/ui/sheet";
import { 
  useGetCart, 
  useRemoveFromCart, 
  useUpdateCartItemQuantity,
  getGetCartQueryKey
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export function CartDrawer() {
  const { isCartOpen, closeCart, sessionId } = useCartStore();
  const queryClient = useQueryClient();

  const { data: cart, isLoading } = useGetCart({ sessionId }, {
    query: { enabled: isCartOpen }
  });

  const updateQuantity = useUpdateCartItemQuantity({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetCartQueryKey() });
      }
    }
  });

  const removeItem = useRemoveFromCart({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetCartQueryKey() });
      }
    }
  });

  const handleUpdateQuantity = (itemId: number, newQuantity: number) => {
    if (newQuantity < 1) return;
    updateQuantity.mutate({
      itemId,
      data: { quantity: newQuantity, sessionId }
    });
  };

  const handleRemove = (itemId: number) => {
    removeItem.mutate({
      itemId,
      params: { sessionId }
    });
  };

  return (
    <Sheet open={isCartOpen} onOpenChange={(open) => !open && closeCart()}>
      <SheetContent side="right" className="w-full sm:w-[440px] p-0 flex flex-col bg-background/95 backdrop-blur-xl border-l-border/50">
        <SheetHeader className="p-6 border-b border-border/50">
          <div className="flex items-center justify-between">
            <SheetTitle className="font-display text-2xl tracking-wide">Ваша корзина</SheetTitle>
          </div>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto p-6">
          {isLoading ? (
            <div className="space-y-6">
              {[1, 2].map(i => (
                <div key={i} className="flex gap-4 animate-pulse">
                  <div className="w-24 h-32 bg-muted rounded-lg"></div>
                  <div className="flex-1 space-y-3 py-2">
                    <div className="h-4 bg-muted rounded w-3/4"></div>
                    <div className="h-4 bg-muted rounded w-1/4"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : cart?.items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-6">
              <div className="w-20 h-20 bg-muted/50 rounded-full flex items-center justify-center text-muted-foreground">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h3 className="font-display text-xl">Корзина пуста</h3>
                <p className="text-muted-foreground text-sm max-w-[250px]">
                  Похоже, вы еще ничего не добавили. Перейдите в каталог, чтобы начать покупки.
                </p>
              </div>
              <Button onClick={closeCart} asChild className="mt-4" size="lg">
                <Link href="/catalog">Перейти в каталог</Link>
              </Button>
            </div>
          ) : (
            <div className="space-y-8">
              {cart?.items.map((item) => (
                <div key={item.id} className="flex gap-5 group">
                  <Link href={`/product/${item.product.id}`} onClick={closeCart} className="shrink-0">
                    <img 
                      src={item.product.images[0]} 
                      alt={item.product.name} 
                      className="w-24 h-32 object-cover rounded-md border border-border/50"
                    />
                  </Link>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <Link 
                          href={`/product/${item.product.id}`} 
                          onClick={closeCart}
                          className="font-medium hover:text-accent transition-colors leading-tight"
                        >
                          {item.product.name}
                        </Link>
                        <button 
                          onClick={() => handleRemove(item.id)}
                          className="text-muted-foreground hover:text-destructive transition-colors p-1"
                          disabled={removeItem.isPending}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        {item.size} / {item.color}
                      </p>
                    </div>
                    
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center border rounded-md">
                        <button 
                          onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                          className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
                          disabled={item.quantity <= 1 || updateQuantity.isPending}
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center text-sm font-medium">
                          {updateQuantity.isPending && updateQuantity.variables?.itemId === item.id ? "..." : item.quantity}
                        </span>
                        <button 
                          onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                          className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
                          disabled={updateQuantity.isPending}
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="font-semibold">
                        {(item.product.price * item.quantity).toLocaleString("ru-RU")} ₽
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart && cart.items.length > 0 && (
          <div className="p-6 border-t border-border/50 bg-background/50">
            <div className="flex justify-between items-center mb-6">
              <span className="text-muted-foreground">Итого</span>
              <span className="text-xl font-display font-semibold">{cart.total.toLocaleString("ru-RU")} ₽</span>
            </div>
            <Button className="w-full" size="lg">
              Оформить заказ
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
