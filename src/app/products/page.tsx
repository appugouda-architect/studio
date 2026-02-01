'use client';

import { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import ProductCard from '@/components/products/ProductCard';
import { products, categories } from '@/lib/data';
import type { Product, Category } from '@/lib/types';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';

function ProductGrid() {
  const searchParams = useSearchParams();
  
  const [sortOption, setSortOption] = useState('featured');
  const [selectedCategory, setSelectedCategory] = useState<string>(searchParams.get('category') || 'all');

  const filteredAndSortedProducts = useMemo(() => {
    let filtered =
      selectedCategory === 'all'
        ? products
        : products.filter(
            (p) => categories.find((c) => c.id === p.categoryId)?.slug === selectedCategory
          );

    switch (sortOption) {
      case 'price-asc':
        filtered.sort((a, b) => a.basePrice - b.basePrice);
        break;
      case 'price-desc':
        filtered.sort((a, b) => b.basePrice - a.basePrice);
        break;
      case 'name-asc':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        filtered.sort((a, b) => b.name.localeCompare(a.name));
        break;
      default: // featured
        break;
    }

    return filtered;
  }, [sortOption, selectedCategory]);

  const handleCategoryChange = (slug: string) => {
    setSelectedCategory(slug);
    const params = new URLSearchParams(window.location.search);
    if (slug === 'all') {
      params.delete('category');
    } else {
      params.set('category', slug);
    }
    window.history.pushState({}, '', `${window.location.pathname}?${params.toString()}`);
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-headline font-bold">Our Products</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Find the perfect tools to enhance your productivity and comfort.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        <aside className="w-full md:w-1/4 lg:w-1/5">
          <div className="sticky top-20">
            <h2 className="text-xl font-headline font-semibold mb-4">Categories</h2>
            <div className="flex flex-col space-y-2">
              <Button 
                variant={selectedCategory === 'all' ? 'secondary' : 'ghost'}
                onClick={() => handleCategoryChange('all')}
                className="justify-start"
              >
                All Products
              </Button>
              {categories.map((cat: Category) => (
                <Button
                  key={cat.id}
                  variant={selectedCategory === cat.slug ? 'secondary' : 'ghost'}
                  onClick={() => handleCategoryChange(cat.slug)}
                  className="justify-start"
                >
                  {cat.name}
                </Button>
              ))}
            </div>
          </div>
        </aside>

        <main className="w-full md:w-3/4 lg:w-4/5">
          <div className="flex justify-between items-center mb-6">
            <p className="text-sm text-muted-foreground">
              Showing {filteredAndSortedProducts.length} products
            </p>
            <Select value={sortOption} onValueChange={setSortOption}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Featured</SelectItem>
                <SelectItem value="price-asc">Price: Low to High</SelectItem>
                <SelectItem value="price-desc">Price: High to Low</SelectItem>
                <SelectItem value="name-asc">Alphabetically, A-Z</SelectItem>
                <SelectItem value="name-desc">Alphabetically, Z-A</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {filteredAndSortedProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
              {filteredAndSortedProducts.map((product: Product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <h2 className="text-2xl font-semibold">No Products Found</h2>
              <p className="mt-2 text-muted-foreground">
                Try adjusting your filters or checking back later.
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}


export default function ProductsPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ProductGrid />
    </Suspense>
  )
}
