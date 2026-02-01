import { getProductRecommendations } from '@/ai/flows/ai-product-recommendations';
import { products } from '@/lib/data';
import ProductCard from './ProductCard';

type AIRecommendationsProps = {
  currentProductId: string;
};

export default async function AIRecommendations({ currentProductId }: AIRecommendationsProps) {
  // Mock data for the AI flow
  const mockUserHistory = `User has viewed products with IDs: prod_2, prod_4. Currently viewing ${currentProductId}.`;
  const productCatalogString = JSON.stringify(
    products.map(p => ({ id: p.id, name: p.name, description: p.description, category: p.categoryId, price: p.basePrice }))
  );
  
  let recommendedProducts = [];

  try {
    const recommendations = await getProductRecommendations({
      userHistory: mockUserHistory,
      productCatalog: productCatalogString,
    });
    
    const recommendedIds = recommendations.recommendedProducts.split(',').map(id => id.trim());
    
    recommendedProducts = products
      .filter(p => recommendedIds.includes(p.id) && p.id !== currentProductId)
      .slice(0, 3); // Show up to 3 recommendations

  } catch (error) {
    console.error("Failed to get AI recommendations:", error);
    // Fallback to showing some other products if AI fails
    recommendedProducts = products.filter(p => p.id !== currentProductId).slice(0, 3);
  }

  if (recommendedProducts.length === 0) {
    return null;
  }

  return (
    <section>
      <h2 className="text-3xl font-headline font-bold text-center mb-10">You Might Also Like</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {recommendedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
