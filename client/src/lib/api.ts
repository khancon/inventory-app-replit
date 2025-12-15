import type { Store, Product, Inventory, InventoryWithDetails } from "@shared/schema";

const API_BASE = "/api";

export async function fetchStores(): Promise<Store[]> {
  const res = await fetch(`${API_BASE}/stores`);
  if (!res.ok) throw new Error("Failed to fetch stores");
  return res.json();
}

export async function fetchStore(id: number): Promise<Store> {
  const res = await fetch(`${API_BASE}/stores/${id}`);
  if (!res.ok) throw new Error("Failed to fetch store");
  return res.json();
}

export async function fetchProducts(query?: string): Promise<Product[]> {
  const url = query 
    ? `${API_BASE}/products?q=${encodeURIComponent(query)}`
    : `${API_BASE}/products`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
}

export async function fetchProduct(id: number): Promise<Product> {
  const res = await fetch(`${API_BASE}/products/${id}`);
  if (!res.ok) throw new Error("Failed to fetch product");
  return res.json();
}

export async function fetchStoreInventory(storeId: number): Promise<InventoryWithDetails[]> {
  const res = await fetch(`${API_BASE}/stores/${storeId}/inventory`);
  if (!res.ok) throw new Error("Failed to fetch inventory");
  return res.json();
}

export async function fetchProductAvailability(productId: number): Promise<InventoryWithDetails[]> {
  const res = await fetch(`${API_BASE}/products/${productId}/availability`);
  if (!res.ok) throw new Error("Failed to fetch availability");
  return res.json();
}

export async function updateInventoryQuantity(
  storeId: number, 
  productId: number, 
  quantity: number
): Promise<Inventory> {
  const res = await fetch(`${API_BASE}/stores/${storeId}/inventory/${productId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ quantity })
  });
  if (!res.ok) throw new Error("Failed to update inventory");
  return res.json();
}
