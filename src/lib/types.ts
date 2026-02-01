export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

export type ProductVariant = {
  id: string;
  name: string; // e.g., 'Color', 'Size'
  value: string; // e.g., 'Red', 'Large'
  priceModifier: number; // e.g., 10 for +$10, -5 for -$5
};

export type Category = {
  id: string;
  name: string;
  slug: string;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  basePrice: number;
  imageId: string;
  categoryId: string;
  variants: {
    [key: string]: {
      name: string;
      options: { value: string; priceModifier: number }[];
    }
  };
  inventory: number;
};

export type CartItem = {
  id: string; // A unique ID for the cart item, e.g., product.id + selected variants
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: ImagePlaceholder;
  selectedVariants?: { [key: string]: string };
};

export type Order = {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: 'Pending' | 'Shipped' | 'Delivered' | 'Cancelled';
  orderDate: string;
  shippingAddress: {
    name: string;
    address: string;
    city: string;
    state: string;
    zip: string;
  };
};

export type User = {
  id: string;
  name: string;
  email: string;
  isAdmin: boolean;
};
