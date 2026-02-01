'use client';

import { useState, useEffect, useMemo } from 'react';
import type { Product } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useCart } from '@/hooks/use-cart';
import { useToast } from '@/hooks/use-toast';
import { ShoppingCart } from 'lucide-react';

type VariantSelectorProps = {
  product: Product;
};

export default function VariantSelector({ product }: VariantSelectorProps) {
  const { addItem } = useCart();
  const { toast } = useToast();
  const [selectedVariants, setSelectedVariants] = useState<{ [key: string]: string }>({});
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const defaultVariants: { [key: string]: string } = {};
    Object.keys(product.variants).forEach(variantType => {
      defaultVariants[variantType] = product.variants[variantType].options[0].value;
    });
    setSelectedVariants(defaultVariants);
  }, [product]);

  const handleVariantChange = (variantType: string, value: string) => {
    setSelectedVariants(prev => ({ ...prev, [variantType]: value }));
  };

  const calculatedPrice = useMemo(() => {
    let price = product.basePrice;
    Object.keys(selectedVariants).forEach(variantType => {
      const selectedOption = product.variants[variantType]?.options.find(opt => opt.value === selectedVariants[variantType]);
      if (selectedOption) {
        price += selectedOption.priceModifier;
      }
    });
    return price;
  }, [product, selectedVariants]);
  
  const handleAddToCart = () => {
    addItem(product, quantity, selectedVariants);
    toast({
      title: "Added to cart",
      description: `${quantity} x ${product.name} has been added to your cart.`,
    });
  };

  return (
    <div className="space-y-6">
      {Object.entries(product.variants).map(([type, variant]) => (
        <div key={type}>
          <h3 className="text-sm font-medium text-muted-foreground">{variant.name}</h3>
          <div className="flex flex-wrap gap-2 mt-2">
            {variant.options.map(option => (
              <Button
                key={option.value}
                variant={selectedVariants[type] === option.value ? 'default' : 'outline'}
                onClick={() => handleVariantChange(type, option.value)}
                className={cn('transition')}
              >
                {option.value}
              </Button>
            ))}
          </div>
        </div>
      ))}

      <div>
        <p className="text-3xl font-bold font-headline">${calculatedPrice.toFixed(2)}</p>
      </div>
      
      <div className="flex items-center gap-4">
        <Button onClick={handleAddToCart} size="lg" className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90">
            <ShoppingCart className="mr-2 h-5 w-5" />
            Add to Cart
        </Button>
      </div>
    </div>
  );
}
