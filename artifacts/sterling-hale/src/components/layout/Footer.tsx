import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-24 pb-12 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Brand */}
          <div className="lg:col-span-1">
            <h3 className="font-display text-2xl tracking-widest mb-6">S & H</h3>
            <p className="text-primary-foreground/70 text-sm leading-relaxed max-w-xs text-balance">
              Одежда для тех, кто знает цену времени. Sterling & Hale — это не просто одежда. Это философия.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold uppercase tracking-wider text-xs mb-6 text-primary-foreground/50">Shop</h4>
            <ul className="space-y-4 text-sm">
              <li><Link href="/catalog?gender=men" className="hover:text-accent transition-colors">Мужская коллекция</Link></li>
              <li><Link href="/catalog?gender=women" className="hover:text-accent transition-colors">Женская коллекция</Link></li>
              <li><Link href="/catalog?featured=true" className="hover:text-accent transition-colors">Новинки</Link></li>
            </ul>
          </div>

          {/* Links 2 */}
          <div>
            <h4 className="font-semibold uppercase tracking-wider text-xs mb-6 text-primary-foreground/50">Information</h4>
            <ul className="space-y-4 text-sm">
              <li><Link href="/about" className="hover:text-accent transition-colors">О бренде</Link></li>
              <li><Link href="/delivery" className="hover:text-accent transition-colors">Доставка и возврат</Link></li>
              <li><Link href="/contacts" className="hover:text-accent transition-colors">Контакты</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold uppercase tracking-wider text-xs mb-6 text-primary-foreground/50">Newsletter</h4>
            <p className="text-sm text-primary-foreground/70 mb-4">
              Подпишитесь на наши новости, чтобы получать приглашения на закрытые распродажи.
            </p>
            <div className="flex items-center border-b border-primary-foreground/20 pb-2 focus-within:border-accent transition-colors">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-transparent border-none outline-none text-sm w-full placeholder:text-primary-foreground/30 text-primary-foreground"
              />
              <button className="text-primary-foreground/50 hover:text-accent transition-colors">
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-primary-foreground/40">
          <p>© 2026 Sterling & Hale. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-primary-foreground transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-primary-foreground transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
