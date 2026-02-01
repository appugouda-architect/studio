'use client';

import { ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/hooks/use-cart';
import CartSheet from './CartSheet';
import { useState } from 'react';

export default function CartIcon() {
  const { getItemCount } = useCart();
  const [isSheetOpen, setSheetOpen] = useState(false);
  const itemCount = getItemCount();

  return (
    <CartSheet isOpen={isSheetOpen} onOpenChange={setSheetOpen}>
      <Button
        variant="ghost"
        size="icon"
        className="relative"
        onClick={() => setSheetOpen(true)}
        aria-label={`Shopping cart with ${itemCount} items`}
      >
        <ShoppingCart className="h-5 w-5" />
        {itemCount > 0 && (
          <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
            {itemCount}
          </span>
        )}
      </Button>
    </CartSheet>
  );
}
