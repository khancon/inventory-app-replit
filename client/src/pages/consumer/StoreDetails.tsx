import { Link, useRoute } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { 
  ArrowLeft, 
  MapPin, 
  Clock, 
  Phone, 
  Star, 
  Share2,
  CheckCircle2
} from "lucide-react";
import { fetchStore, fetchStoreInventory } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { formatDistanceToNow } from "date-fns";

export default function StoreDetails() {
  const [, params] = useRoute("/consumer/store/:id");
  const storeId = params?.id ? parseInt(params.id) : undefined;

  const { data: store, isLoading: storeLoading } = useQuery({
    queryKey: ["store", storeId],
    queryFn: () => fetchStore(storeId!),
    enabled: !!storeId
  });

  const { data: inventory = [], isLoading: inventoryLoading } = useQuery({
    queryKey: ["inventory", storeId],
    queryFn: () => fetchStoreInventory(storeId!),
    enabled: !!storeId
  });

  if (storeLoading || !store) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-slate-500">Loading store details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <div className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-4">
          <Link href="/consumer">
            <Button variant="ghost" size="icon" className="rounded-full" data-testid="button-back">
              <ArrowLeft className="w-5 h-5 text-slate-600" />
            </Button>
          </Link>
          <h1 className="font-heading font-semibold text-lg text-slate-900">Store Details</h1>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Store Info */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="overflow-hidden border-slate-200 shadow-sm">
              <div className="h-48 bg-slate-200 relative">
                <img src={store.image || ''} alt={store.name} className="w-full h-full object-cover" />
              </div>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h2 className="text-2xl font-heading font-bold text-slate-900 mb-1" data-testid="text-store-name">{store.name}</h2>
                    <Badge variant="outline" className="text-slate-500 font-normal">{store.type}</Badge>
                  </div>
                  <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-md border border-yellow-100">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className="font-bold text-yellow-700 text-sm" data-testid="text-rating">{parseFloat(store.rating || "0").toFixed(1)}</span>
                  </div>
                </div>

                <div className="space-y-4 mt-6">
                  <div className="flex items-start gap-3 text-slate-600">
                    <MapPin className="w-5 h-5 text-slate-400 mt-0.5" />
                    <span className="text-sm" data-testid="text-address">{store.address}</span>
                  </div>
                  <div className="flex items-start gap-3 text-slate-600">
                    <Clock className="w-5 h-5 text-slate-400 mt-0.5" />
                    <div className="text-sm">
                      <p className="text-green-600 font-medium">Open Now</p>
                      <p className="text-slate-500">Closes 8:00 PM</p>
                    </div>
                  </div>
                  {store.phone && (
                    <div className="flex items-start gap-3 text-slate-600">
                      <Phone className="w-5 h-5 text-slate-400 mt-0.5" />
                      <span className="text-sm" data-testid="text-phone">{store.phone}</span>
                    </div>
                  )}
                </div>

                <div className="mt-8 flex gap-3">
                  <Button className="flex-1 bg-slate-900 text-white hover:bg-slate-800" data-testid="button-directions">Directions</Button>
                  <Button variant="outline" size="icon" className="border-slate-200 text-slate-600" data-testid="button-share">
                    <Share2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
              <h3 className="font-heading font-semibold text-blue-900 mb-2">Store Policy</h3>
              <p className="text-sm text-blue-700 leading-relaxed">
                Items can be reserved for up to 2 hours. Please bring ID for pickup.
              </p>
            </div>
          </div>

          {/* Right Column: Inventory */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-heading font-bold text-slate-900">Available In Store</h3>
              <div className="text-sm text-slate-500">
                Updated in real-time
              </div>
            </div>

            {inventoryLoading ? (
              <div className="text-center py-12 text-slate-500">Loading inventory...</div>
            ) : inventory.length === 0 ? (
              <div className="text-center py-12 text-slate-500">No products in inventory</div>
            ) : (
              <div className="space-y-4">
                {inventory.map(item => {
                  const product = item.product;
                  const isLowStock = item.quantity > 0 && item.quantity < 5;
                  const isOutOfStock = item.quantity === 0;

                  return (
                    <div key={item.id} className="bg-white border border-slate-200 rounded-xl p-4 flex gap-4 hover:shadow-md transition-shadow" data-testid={`card-product-${product.id}`}>
                      <div className="w-24 h-24 bg-slate-100 rounded-lg flex-shrink-0 overflow-hidden border border-slate-100">
                        <img src={product.image || ''} alt={product.name} className="w-full h-full object-cover" />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-bold text-slate-900 font-heading text-lg" data-testid={`text-name-${product.id}`}>{product.name}</h4>
                            <p className="text-slate-500 text-sm mb-2">{product.category}</p>
                          </div>
                          <span className="font-bold text-lg text-slate-900" data-testid={`text-price-${product.id}`}>${parseFloat(product.price).toFixed(2)}</span>
                        </div>
                        
                        <p className="text-slate-600 text-sm line-clamp-1 mb-3">{product.description}</p>
                        
                        <div className="flex items-center justify-between mt-auto">
                          <div className="flex items-center gap-2">
                             {isOutOfStock ? (
                               <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-red-50 text-red-700 border border-red-100" data-testid={`badge-stock-${product.id}`}>
                                 Out of Stock
                               </span>
                             ) : (
                               <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${
                                 isLowStock 
                                   ? 'bg-amber-50 text-amber-700 border-amber-100' 
                                   : 'bg-green-50 text-green-700 border-green-100'
                               }`} data-testid={`badge-stock-${product.id}`}>
                                 <CheckCircle2 className="w-3.5 h-3.5" />
                                 {isLowStock ? `Low Stock (${item.quantity} left)` : 'In Stock'}
                               </span>
                             )}
                             <span className="text-xs text-slate-400">
                               Updated {formatDistanceToNow(new Date(item.lastUpdated), { addSuffix: true })}
                             </span>
                          </div>

                          <Button 
                            disabled={isOutOfStock}
                            className="bg-orange-500 hover:bg-orange-600 text-white shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                            data-testid={`button-reserve-${product.id}`}
                          >
                            Reserve Item
                          </Button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>
      </main>
    </div>
  );
}
