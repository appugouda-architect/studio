import Link from 'next/link';
import { Package2, Twitter, Github, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Footer() {
  return (
    <footer className="bg-muted text-muted-foreground">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex flex-col">
             <Link href="/" className="flex items-center space-x-2 mb-4">
              <Package2 className="h-6 w-6 text-primary" />
              <span className="font-bold text-foreground font-headline text-lg">Apex Ecomm</span>
            </Link>
            <p className="text-sm">Elevating your workspace with premium, modern products.</p>
          </div>
          <div>
            <h3 className="font-headline font-semibold text-foreground mb-4">Shop</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/products" className="hover:text-primary">All Products</Link></li>
              <li><Link href="/products?category=electronics" className="hover:text-primary">Electronics</Link></li>
              <li><Link href="/products?category=furniture" className="hover:text-primary">Furniture</Link></li>
              <li><Link href="/products?category=accessories" className="hover:text-primary">Accessories</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-headline font-semibold text-foreground mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="hover:text-primary">Contact Us</Link></li>
              <li><Link href="#" className="hover:text-primary">FAQ</Link></li>
              <li><Link href="#" className="hover:text-primary">Shipping & Returns</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-headline font-semibold text-foreground mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <Button variant="ghost" size="icon" asChild>
                <Link href="#" aria-label="Twitter"><Twitter className="h-5 w-5" /></Link>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <Link href="#" aria-label="GitHub"><Github className="h-5 w-5" /></Link>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <Link href="#" aria-label="LinkedIn"><Linkedin className="h-5 w-5" /></Link>
              </Button>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Apex Ecomm. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
