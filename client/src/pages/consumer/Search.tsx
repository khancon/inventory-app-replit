import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { 
  Search as SearchIcon, 
  MapPin, 
  Filter, 
  Star,
  ShoppingBag
} from "lucide-react";
import { fetchProducts, fetchStores, fetchProductAvailability } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function ConsumerSearch() {
  const [searchTerm, setSearchTerm] = useState("");
  const [, setLocation] = useLocation();

  const { data: products = [] } = useQuery({
    queryKey: ["products", searchTerm],
    queryFn: () => fetchProducts(searchTerm || undefined)
  });

  const { data: stores = [] } = useQuery({
    queryKey: ["stores"],
    queryFn: fetchStores
  });

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <Link href="/">
             <div className="flex items-center gap-2 cursor-pointer">
               <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center text-white">
                 <ShoppingBag className="w-5 h-5" />
               </div>
               <span className="font-heading font-bold text-xl tracking-tight text-slate-900">LocalStock</span>
             </div>
          </Link>
          <div className="flex items-center gap-4">
             <Button variant="ghost" className="text-slate-600" data-testid="button-login">Log In</Button>
             <Button className="bg-slate-900 text-white rounded-full hover:bg-slate-800" data-testid="button-signup">Sign Up</Button>
          </div>
        </div>
      </nav>

      {/* Hero Search Section */}
      <div className="bg-slate-50 py-12 md:py-20 px-4 border-b border-slate-100">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-slate-900 tracking-tight">
            Find it locally. <span className="text-orange-500">Pick it up today.</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-xl mx-auto">
            Search nearby stores for products in stock right now. Support local businesses and skip the shipping wait.
          </p>
          
          <div className="relative max-w-2xl mx-auto shadow-xl shadow-slate-200/50 rounded-2xl">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <SearchIcon className="h-5 w-5 text-slate-400" />
            </div>
            <Input 
              className="w-full h-16 pl-12 pr-4 rounded-2xl border-slate-200 text-lg bg-white focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 transition-all" 
              placeholder="Search for 'coffee mugs', 'headphones', 'bread'..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              data-testid="input-search"
            />
            <div className="absolute inset-y-0 right-2 flex items-center">
              <Button size="sm" className="bg-orange-500 hover:bg-orange-600 text-white rounded-xl px-6 h-12" data-testid="button-search">
                Search
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 text-sm text-slate-500">
            <span className="font-medium">Trending:</span>
            <Badge variant="secondary" className="bg-white border border-slate-200 hover:bg-slate-50 cursor-pointer text-slate-600 font-normal" onClick={() => setSearchTerm("headphones")}>Wireless Headphones</Badge>
            <Badge variant="secondary" className="bg-white border border-slate-200 hover:bg-slate-50 cursor-pointer text-slate-600 font-normal" onClick={() => setSearchTerm("ceramic")}>Ceramics</Badge>
            <Badge variant="secondary" className="bg-white border border-slate-200 hover:bg-slate-50 cursor-pointer text-slate-600 font-normal" onClick={() => setSearchTerm("bread")}>Fresh Bakery</Badge>
          </div>
        </div>
      </div>

      {/* Results Section */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="w-full md:w-64 flex-shrink-0 space-y-6">
            <div>
              <h3 className="font-heading font-semibold text-slate-900 mb-4 flex items-center">
                <Filter className="w-4 h-4 mr-2" /> Filters
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="open" className="rounded border-slate-300 text-orange-500 focus:ring-orange-500" defaultChecked data-testid="checkbox-open" />
                  <label htmlFor="open" className="text-sm text-slate-600">Open Now</label>
                </div>
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="pickup" className="rounded border-slate-300 text-orange-500 focus:ring-orange-500" defaultChecked data-testid="checkbox-pickup" />
                  <label htmlFor="pickup" className="text-sm text-slate-600">Curbside Pickup</label>
                </div>
              </div>
            </div>
            
            <Separator />
            
            <div>
              <h4 className="text-sm font-medium text-slate-900 mb-3">Distance</h4>
              <div className="space-y-2">
                 <div className="flex items-center justify-between text-xs text-slate-500">
                   <span>1 mi</span>
                   <span>50 mi</span>
                 </div>
                 <input type="range" className="w-full accent-orange-500" data-testid="slider-distance" />
              </div>
            </div>

             <Separator />
            
            <div>
              <h4 className="text-sm font-medium text-slate-900 mb-3">Categories</h4>
               <div className="space-y-2">
                  {['Electronics', 'Home & Kitchen', 'Grocery', 'Bakery'].map(cat => (
                    <div key={cat} className="flex items-center gap-2">
                      <input type="checkbox" id={cat} className="rounded border-slate-300 text-orange-500 focus:ring-orange-500" data-testid={`checkbox-${cat.toLowerCase()}`} />
                      <label htmlFor={cat} className="text-sm text-slate-600">{cat}</label>
                    </div>
                  ))}
               </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="flex-1">
            <h2 className="text-xl font-heading font-bold text-slate-900 mb-6">
              {searchTerm ? `Results for "${searchTerm}"` : "Popular Nearby"}
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map(product => {
                const storesWithProduct = stores.filter(s => s.id);
                
                return (
                  <Card key={product.id} className="group overflow-hidden border-slate-200 shadow-sm hover:shadow-md transition-all duration-300" data-testid={`card-product-${product.id}`}>
                    <div className="aspect-square bg-slate-100 relative overflow-hidden">
                       <img src={product.image || ''} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                       <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-medium shadow-sm text-slate-700">
                         {stores.length} stores nearby
                       </div>
                    </div>
                    <CardContent className="p-4">
                      <div className="mb-2">
                        <Badge variant="secondary" className="bg-slate-100 text-slate-500 font-normal text-xs">{product.category}</Badge>
                      </div>
                      <h3 className="font-heading font-semibold text-slate-900 text-lg mb-1 truncate" data-testid={`text-name-${product.id}`}>{product.name}</h3>
                      <p className="text-slate-500 text-sm mb-4 line-clamp-2">{product.description}</p>
                      
                      <div className="flex items-center justify-between mt-auto">
                        <span className="font-bold text-slate-900" data-testid={`text-price-${product.id}`}>${parseFloat(product.price).toFixed(2)}</span>
                        <Button 
                          size="sm" 
                          variant="outline"
                          className="rounded-full hover:bg-orange-50 hover:text-orange-600 hover:border-orange-200"
                          onClick={() => setLocation(`/consumer/product/${product.id}`)}
                          data-testid={`button-view-${product.id}`}
                        >
                          View Stores
                        </Button>
                      </div>
                      
                      {storesWithProduct.length > 0 && (
                        <div className="mt-4 pt-4 border-t border-slate-100">
                          <div className="flex items-center gap-2 text-xs text-slate-500">
                            <MapPin className="w-3 h-3 text-orange-500" />
                            <span>Available at <span className="font-medium text-slate-700">{storesWithProduct[0].name}</span></span>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
