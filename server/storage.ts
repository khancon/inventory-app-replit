import { drizzle } from "drizzle-orm/node-postgres";
import pkg from "pg";
const { Pool } = pkg;
import { eq, and, sql } from "drizzle-orm";
import { 
  stores, 
  products, 
  inventory,
  type InsertStore,
  type Store,
  type InsertProduct,
  type Product,
  type InsertInventory,
  type Inventory,
  type InventoryWithDetails
} from "@shared/schema";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

export const db = drizzle(pool);

export interface IStorage {
  // Stores
  getAllStores(): Promise<Store[]>;
  getStore(id: number): Promise<Store | undefined>;
  createStore(store: InsertStore): Promise<Store>;
  
  // Products
  getAllProducts(): Promise<Product[]>;
  getProduct(id: number): Promise<Product | undefined>;
  searchProducts(query: string): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;
  
  // Inventory
  getStoreInventory(storeId: number): Promise<InventoryWithDetails[]>;
  getProductAvailability(productId: number): Promise<InventoryWithDetails[]>;
  updateInventoryQuantity(storeId: number, productId: number, quantity: number): Promise<Inventory | undefined>;
  addInventoryItem(item: InsertInventory): Promise<Inventory>;
  getInventoryItem(storeId: number, productId: number): Promise<Inventory | undefined>;
}

export class DatabaseStorage implements IStorage {
  // Stores
  async getAllStores(): Promise<Store[]> {
    return await db.select().from(stores);
  }

  async getStore(id: number): Promise<Store | undefined> {
    const result = await db.select().from(stores).where(eq(stores.id, id));
    return result[0];
  }

  async createStore(store: InsertStore): Promise<Store> {
    const result = await db.insert(stores).values(store).returning();
    return result[0];
  }

  // Products
  async getAllProducts(): Promise<Product[]> {
    return await db.select().from(products);
  }

  async getProduct(id: number): Promise<Product | undefined> {
    const result = await db.select().from(products).where(eq(products.id, id));
    return result[0];
  }

  async searchProducts(query: string): Promise<Product[]> {
    const searchPattern = `%${query.toLowerCase()}%`;
    return await db
      .select()
      .from(products)
      .where(
        sql`LOWER(${products.name}) LIKE ${searchPattern} OR LOWER(${products.category}) LIKE ${searchPattern}`
      );
  }

  async createProduct(product: InsertProduct): Promise<Product> {
    const result = await db.insert(products).values(product).returning();
    return result[0];
  }

  // Inventory
  async getStoreInventory(storeId: number): Promise<InventoryWithDetails[]> {
    const result = await db
      .select({
        id: inventory.id,
        storeId: inventory.storeId,
        productId: inventory.productId,
        quantity: inventory.quantity,
        lastUpdated: inventory.lastUpdated,
        product: products,
        store: stores
      })
      .from(inventory)
      .innerJoin(products, eq(inventory.productId, products.id))
      .innerJoin(stores, eq(inventory.storeId, stores.id))
      .where(eq(inventory.storeId, storeId));
    
    return result;
  }

  async getProductAvailability(productId: number): Promise<InventoryWithDetails[]> {
    const result = await db
      .select({
        id: inventory.id,
        storeId: inventory.storeId,
        productId: inventory.productId,
        quantity: inventory.quantity,
        lastUpdated: inventory.lastUpdated,
        product: products,
        store: stores
      })
      .from(inventory)
      .innerJoin(products, eq(inventory.productId, products.id))
      .innerJoin(stores, eq(inventory.storeId, stores.id))
      .where(eq(inventory.productId, productId));
    
    return result;
  }

  async updateInventoryQuantity(storeId: number, productId: number, quantity: number): Promise<Inventory | undefined> {
    const result = await db
      .update(inventory)
      .set({ 
        quantity, 
        lastUpdated: new Date() 
      })
      .where(
        and(
          eq(inventory.storeId, storeId),
          eq(inventory.productId, productId)
        )
      )
      .returning();
    
    return result[0];
  }

  async addInventoryItem(item: InsertInventory): Promise<Inventory> {
    const result = await db.insert(inventory).values(item).returning();
    return result[0];
  }

  async getInventoryItem(storeId: number, productId: number): Promise<Inventory | undefined> {
    const result = await db
      .select()
      .from(inventory)
      .where(
        and(
          eq(inventory.storeId, storeId),
          eq(inventory.productId, productId)
        )
      );
    
    return result[0];
  }
}

export const storage = new DatabaseStorage();
