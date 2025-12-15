import storefrontImg from '@assets/generated_images/modern_minimalist_storefront_with_plants.png';
import mugImg from '@assets/generated_images/ceramic_coffee_mug_on_wooden_table.png';
import headphonesImg from '@assets/generated_images/modern_headphones_on_a_stand.png';

export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
};

export type InventoryItem = {
  productId: string;
  quantity: number;
  lastUpdated: string;
};

export type Store = {
  id: string;
  name: string;
  type: string;
  address: string;
  image: string;
  rating: number;
  inventory: InventoryItem[];
};

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Artisan Ceramic Mug',
    category: 'Home & Kitchen',
    price: 24.00,
    image: mugImg,
    description: 'Hand-thrown ceramic mug with a matte glaze finish. Perfect for your morning coffee.'
  },
  {
    id: 'p2',
    name: 'Noise-Cancelling Headphones',
    category: 'Electronics',
    price: 299.00,
    image: headphonesImg,
    description: 'Premium wireless headphones with active noise cancellation and 30-hour battery life.'
  },
  {
    id: 'p3',
    name: 'Organic Matcha Powder',
    category: 'Grocery',
    price: 18.50,
    image: 'https://images.unsplash.com/photo-1515814472071-4d632ff9673d?auto=format&fit=crop&q=80&w=800',
    description: 'Ceremonial grade matcha powder sourced directly from Uji, Japan.'
  },
  {
    id: 'p4',
    name: 'Minimalist Desk Lamp',
    category: 'Home & Office',
    price: 85.00,
    image: 'https://images.unsplash.com/photo-1507473888900-52ea75561061?auto=format&fit=crop&q=80&w=800',
    description: 'Adjustable LED desk lamp with touch controls and warm/cool light settings.'
  },
  {
    id: 'p5',
    name: 'Sourdough Bread',
    category: 'Bakery',
    price: 8.00,
    image: 'https://images.unsplash.com/photo-1585478402431-74046395dc81?auto=format&fit=crop&q=80&w=800',
    description: 'Freshly baked sourdough loaf with a crispy crust and soft, airy crumb.'
  }
];

export const STORES: Store[] = [
  {
    id: 's1',
    name: 'Urban Home Goods',
    type: 'Home Decor',
    address: '123 Market St, San Francisco, CA',
    image: storefrontImg,
    rating: 4.8,
    inventory: [
      { productId: 'p1', quantity: 15, lastUpdated: '2 hours ago' },
      { productId: 'p4', quantity: 8, lastUpdated: '1 day ago' }
    ]
  },
  {
    id: 's2',
    name: 'Tech Haven',
    type: 'Electronics',
    address: '450 Sutter St, San Francisco, CA',
    image: 'https://images.unsplash.com/photo-1531297461136-82lw8fca33f3?auto=format&fit=crop&q=80&w=800',
    rating: 4.5,
    inventory: [
      { productId: 'p2', quantity: 3, lastUpdated: '5 mins ago' },
      { productId: 'p4', quantity: 12, lastUpdated: '3 hours ago' }
    ]
  },
  {
    id: 's3',
    name: 'Green Leaf Grocers',
    type: 'Grocery',
    address: '789 Valencia St, San Francisco, CA',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800',
    rating: 4.9,
    inventory: [
      { productId: 'p3', quantity: 45, lastUpdated: '1 hour ago' },
      { productId: 'p5', quantity: 0, lastUpdated: 'Sold out today' }
    ]
  }
];
