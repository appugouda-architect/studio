import type { Product, Category, User, Order } from './types';

export const categories: Category[] = [
  { id: 'cat1', name: 'Electronics', slug: 'electronics' },
  { id: 'cat2', name: 'Furniture', slug: 'furniture' },
  { id: 'cat3', name: 'Accessories', slug: 'accessories' },
];

export const products: Product[] = [
  {
    id: 'prod_1',
    name: 'Modern Desk Lamp',
    slug: 'modern-desk-lamp',
    description: 'A sleek and modern desk lamp with adjustable brightness and color temperature. Perfect for any contemporary workspace.',
    basePrice: 89.99,
    imageId: 'prod_lamp',
    categoryId: 'cat3',
    variants: {
      color: {
        name: 'Color',
        options: [
          { value: 'Black', priceModifier: 0 },
          { value: 'White', priceModifier: 0 },
          { value: 'Silver', priceModifier: 5 },
        ],
      },
    },
    inventory: 150,
  },
  {
    id: 'prod_2',
    name: 'Ergonomic Office Chair',
    slug: 'ergonomic-office-chair',
    description: 'Experience ultimate comfort with our ergonomic office chair, featuring lumbar support, adjustable armrests, and a breathable mesh back.',
    basePrice: 349.0,
    imageId: 'prod_chair',
    categoryId: 'cat2',
    variants: {
      color: {
        name: 'Color',
        options: [
          { value: 'Graphite', priceModifier: 0 },
          { value: 'Mineral', priceModifier: 0 },
        ],
      },
      size: {
        name: 'Size',
        options: [
            { value: 'Small', priceModifier: 0 },
            { value: 'Medium', priceModifier: 20 },
            { value: 'Large', priceModifier: 40 },
        ]
      }
    },
    inventory: 75,
  },
  {
    id: 'prod_3',
    name: 'Wireless Mechanical Keyboard',
    slug: 'wireless-mechanical-keyboard',
    description: 'A compact 75% wireless mechanical keyboard with hot-swappable switches, PBT keycaps, and customizable RGB lighting.',
    basePrice: 129.5,
    imageId: 'prod_keyboard',
    categoryId: 'cat1',
    variants: {
      switch: {
        name: 'Switch Type',
        options: [
          { value: 'Tactile Brown', priceModifier: 0 },
          { value: 'Linear Red', priceModifier: 0 },
          { value: 'Clicky Blue', priceModifier: 5 },
        ],
      },
    },
    inventory: 200,
  },
  {
    id: 'prod_4',
    name: '4K Ultrawide Monitor',
    slug: '4k-ultrawide-monitor',
    description: 'Immerse yourself in a stunning 34-inch 4K ultrawide display. With a 144Hz refresh rate and HDR support, it\'s perfect for work and play.',
    basePrice: 799.99,
    imageId: 'prod_monitor',
    categoryId: 'cat1',
    variants: {},
    inventory: 50,
  },
  {
    id: 'prod_5',
    name: 'Noise-Cancelling Headphones',
    slug: 'noise-cancelling-headphones',
    description: 'Block out distractions and focus with these premium noise-cancelling headphones. Enjoy crystal-clear audio and up to 30 hours of battery life.',
    basePrice: 299.0,
    imageId: 'prod_headphones',
    categoryId: 'cat1',
    variants: {
      color: {
        name: 'Color',
        options: [
          { value: 'Midnight Black', priceModifier: 0 },
          { value: 'Cloud White', priceModifier: 0 },
        ],
      },
    },
    inventory: 120,
  },
  {
    id: 'prod_6',
    name: 'Smart Reusable Notebook',
    slug: 'smart-reusable-notebook',
    description: 'A digital notebook that feels like paper. Write, scan, and erase to reuse endlessly. Syncs with your favorite cloud services.',
    basePrice: 34.99,
    imageId: 'prod_notebook',
    categoryId: 'cat3',
    variants: {
      size: {
        name: 'Size',
        options: [
          { value: 'Executive', priceModifier: 0 },
          { value: 'Letter', priceModifier: 5 },
        ],
      },
    },
    inventory: 300,
  },
  {
    id: 'prod_7',
    name: 'Wooden Desk Organizer',
    slug: 'wooden-desk-organizer',
    description: 'Keep your desk tidy with this elegant wooden organizer. Features compartments for pens, your phone, and other small items.',
    basePrice: 45.0,
    imageId: 'prod_desk_organizer',
    categoryId: 'cat3',
    variants: {
      wood: {
        name: 'Wood Type',
        options: [
          { value: 'Walnut', priceModifier: 10 },
          { value: 'Oak', priceModifier: 0 },
        ]
      }
    },
    inventory: 90,
  },
  {
    id: 'prod_8',
    name: 'Ergonomic Vertical Mouse',
    slug: 'ergonomic-vertical-mouse',
    description: 'Reduce wrist strain with this ergonomic vertical mouse. Its natural handshake position provides all-day comfort.',
    basePrice: 59.99,
    imageId: 'prod_mouse',
    categoryId: 'cat1',
    variants: {},
    inventory: 110,
  }
];

export const users: User[] = [
    { id: 'user_1', name: 'Admin User', email: 'admin@apex.com', isAdmin: true },
    { id: 'user_2', name: 'John Doe', email: 'john.doe@example.com', isAdmin: false },
    { id: 'user_3', name: 'Jane Smith', email: 'jane.smith@example.com', isAdmin: false },
];

export const orders: Order[] = [
    {
        id: 'order_1',
        userId: 'user_2',
        items: [
            { id: 'prod_4_1', productId: 'prod_4', name: '4K Ultrawide Monitor', price: 799.99, quantity: 1, image: { id: 'prod_monitor', imageUrl: 'https://picsum.photos/seed/monitor/100/100', description: '', imageHint: '' } },
            { id: 'prod_3_Tactile Brown_1', productId: 'prod_3', name: 'Wireless Mechanical Keyboard', price: 129.50, quantity: 1, selectedVariants: { 'switch': 'Tactile Brown' }, image: { id: 'prod_keyboard', imageUrl: 'https://picsum.photos/seed/keyboard/100/100', description: '', imageHint: '' } }
        ],
        total: 929.49,
        status: 'Shipped',
        orderDate: '2024-07-15T14:48:00.000Z',
        shippingAddress: { name: 'John Doe', address: '123 Tech Lane', city: 'Silicon Valley', state: 'CA', zip: '94043' }
    },
    {
        id: 'order_2',
        userId: 'user_3',
        items: [
            { id: 'prod_2_Graphite_Medium_1', productId: 'prod_2', name: 'Ergonomic Office Chair', price: 369.00, quantity: 1, selectedVariants: { 'color': 'Graphite', 'size': 'Medium' }, image: { id: 'prod_chair', imageUrl: 'https://picsum.photos/seed/chair/100/100', description: '', imageHint: '' } }
        ],
        total: 369.00,
        status: 'Delivered',
        orderDate: '2024-07-10T10:20:00.000Z',
        shippingAddress: { name: 'Jane Smith', address: '456 Design Ave', city: 'New York', state: 'NY', zip: '10001' }
    },
    {
        id: 'order_3',
        userId: 'user_2',
        items: [
            { id: 'prod_5_Cloud White_1', productId: 'prod_5', name: 'Noise-Cancelling Headphones', price: 299.00, quantity: 2, selectedVariants: { 'color': 'Cloud White' }, image: { id: 'prod_headphones', imageUrl: 'https://picsum.photos/seed/headphones/100/100', description: '', imageHint: '' } }
        ],
        total: 598.00,
        status: 'Pending',
        orderDate: '2024-07-18T11:05:00.000Z',
        shippingAddress: { name: 'John Doe', address: '123 Tech Lane', city: 'Silicon Valley', state: 'CA', zip: '94043' }
    }
];
