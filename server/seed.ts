import { db } from "./storage";
import { stores, products, inventory } from "@shared/schema";

async function seed() {
  console.log("🌱 Seeding database...");

  // Clear existing data
  await db.delete(inventory);
  await db.delete(products);
  await db.delete(stores);

  // Seed stores
  const [store1, store2, store3] = await db.insert(stores).values([
    {
      name: "Urban Home Goods",
      type: "Home Decor",
      address: "123 Market St, San Francisco, CA",
      phone: "(555) 123-4567",
      image: "/assets/generated_images/modern_minimalist_storefront_with_plants.png",
      rating: "4.8"
    },
    {
      name: "Tech Haven",
      type: "Electronics",
      address: "450 Sutter St, San Francisco, CA",
      phone: "(555) 234-5678",
      image: "https://images.unsplash.com/photo-1531297461136-82lw8fca33f3?auto=format&fit=crop&q=80&w=800",
      rating: "4.5"
    },
    {
      name: "Green Leaf Grocers",
      type: "Grocery",
      address: "789 Valencia St, San Francisco, CA",
      phone: "(555) 345-6789",
      image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800",
      rating: "4.9"
    }
  ]).returning();

  // Seed products
  const [product1, product2, product3, product4, product5] = await db.insert(products).values([
    {
      name: "Artisan Ceramic Mug",
      category: "Home & Kitchen",
      price: "24.00",
      image: "/assets/generated_images/ceramic_coffee_mug_on_wooden_table.png",
      description: "Hand-thrown ceramic mug with a matte glaze finish. Perfect for your morning coffee."
    },
    {
      name: "Noise-Cancelling Headphones",
      category: "Electronics",
      price: "299.00",
      image: "/assets/generated_images/modern_headphones_on_a_stand.png",
      description: "Premium wireless headphones with active noise cancellation and 30-hour battery life."
    },
    {
      name: "Organic Matcha Powder",
      category: "Grocery",
      price: "18.50",
      image: "https://images.unsplash.com/photo-1515814472071-4d632ff9673d?auto=format&fit=crop&q=80&w=800",
      description: "Ceremonial grade matcha powder sourced directly from Uji, Japan."
    },
    {
      name: "Minimalist Desk Lamp",
      category: "Home & Office",
      price: "85.00",
      image: "https://images.unsplash.com/photo-1507473888900-52ea75561061?auto=format&fit=crop&q=80&w=800",
      description: "Adjustable LED desk lamp with touch controls and warm/cool light settings."
    },
    {
      name: "Sourdough Bread",
      category: "Bakery",
      price: "8.00",
      image: "https://images.unsplash.com/photo-1585478402431-74046395dc81?auto=format&fit=crop&q=80&w=800",
      description: "Freshly baked sourdough loaf with a crispy crust and soft, airy crumb."
    }
  ]).returning();

  // Seed inventory
  await db.insert(inventory).values([
    // Urban Home Goods inventory
    { storeId: store1.id, productId: product1.id, quantity: 15 },
    { storeId: store1.id, productId: product4.id, quantity: 8 },
    
    // Tech Haven inventory
    { storeId: store2.id, productId: product2.id, quantity: 3 },
    { storeId: store2.id, productId: product4.id, quantity: 12 },
    
    // Green Leaf Grocers inventory
    { storeId: store3.id, productId: product3.id, quantity: 45 },
    { storeId: store3.id, productId: product5.id, quantity: 0 }
  ]);

  console.log("✅ Database seeded successfully!");
  console.log(`   - ${3} stores created`);
  console.log(`   - ${5} products created`);
  console.log(`   - ${6} inventory items created`);
  
  process.exit(0);
}

seed().catch((error) => {
  console.error("❌ Seed failed:", error);
  process.exit(1);
});
