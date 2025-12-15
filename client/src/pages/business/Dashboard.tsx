import { useState } from "react";
import { Link } from "wouter";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { 
  LayoutDashboard, 
  Package, 
  Settings, 
  Plus, 
  Search, 
  Bell, 
  TrendingUp,
  DollarSign,
  Users
} from "lucide-react";
import { fetchStores, fetchStoreInventory, updateInventoryQuantity } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "sonner";
import { formatDistanceToNow } from "date-fns";

export default function BusinessDashboard() {
  const [activeTab, setActiveTab] = useState("inventory");
  const queryClient = useQueryClient();
  
  const { data: stores = [] } = useQuery({
    queryKey: ["stores"],
    queryFn: fetchStores
  });

  const myStore = stores[0];
  const storeId = myStore?.id;

  const { data: inventory = [], isLoading } = useQuery({
    queryKey: ["inventory", storeId],
    queryFn: () => fetchStoreInventory(storeId!),
    enabled: !!storeId
  });

  const updateMutation = useMutation({
    mutationFn: ({ productId, quantity }: { productId: number; quantity: number }) =>
      updateInventoryQuantity(storeId!, productId, quantity),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["inventory", storeId] });
      toast.success("Inventory updated successfully");
    },
    onError: () => {
      toast.error("Failed to update inventory");
    }
  });

  const handleUpdateQuantity = (productId: number, currentQty: number, delta: number) => {
    const newQuantity = Math.max(0, currentQty + delta);
    updateMutation.mutate({ productId, quantity: newQuantity });
  };

  if (!myStore) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-slate-500">Loading store data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-900">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-300 flex-shrink-0 hidden md:flex flex-col border-r border-slate-800">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-8 text-white font-bold text-xl tracking-tight">
             <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
               <Package className="w-5 h-5 text-white" />
             </div>
             LocalStock<span className="text-blue-500">Biz</span>
          </div>
          
          <nav className="space-y-1">
            <Button 
              variant="ghost" 
              className={`w-full justify-start ${activeTab === 'overview' ? 'bg-slate-800 text-white' : 'hover:bg-slate-800/50 hover:text-white'}`}
              onClick={() => setActiveTab('overview')}
              data-testid="button-overview"
            >
              <LayoutDashboard className="mr-3 w-4 h-4" /> Overview
            </Button>
            <Button 
              variant="ghost" 
              className={`w-full justify-start ${activeTab === 'inventory' ? 'bg-slate-800 text-white' : 'hover:bg-slate-800/50 hover:text-white'}`}
              onClick={() => setActiveTab('inventory')}
              data-testid="button-inventory"
            >
              <Package className="mr-3 w-4 h-4" /> Inventory
            </Button>
            <Button variant="ghost" className="w-full justify-start hover:bg-slate-800/50 hover:text-white" data-testid="button-analytics">
              <TrendingUp className="mr-3 w-4 h-4" /> Analytics
            </Button>
            <Button variant="ghost" className="w-full justify-start hover:bg-slate-800/50 hover:text-white" data-testid="button-settings">
              <Settings className="mr-3 w-4 h-4" /> Settings
            </Button>
          </nav>
        </div>
        
        <div className="mt-auto p-6 border-t border-slate-800">
          <div className="flex items-center gap-3">
            <Avatar className="w-10 h-10 border border-slate-700">
              <AvatarImage src={myStore.image || undefined} />
              <AvatarFallback>{myStore.name.substring(0, 2).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-medium text-white truncate" data-testid="text-store-name">{myStore.name}</p>
              <p className="text-xs text-slate-500 truncate">Store Manager</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 lg:px-10 flex-shrink-0 z-10 shadow-sm/50">
          <div className="flex items-center gap-4 md:hidden">
            <span className="font-bold text-slate-900">LocalStock</span>
          </div>
          
          <div className="flex-1 max-w-xl mx-auto hidden md:block">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input placeholder="Search your inventory..." className="pl-10 bg-slate-50 border-slate-200 focus:bg-white transition-all" data-testid="input-search" />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="relative text-slate-500 hover:text-slate-900" data-testid="button-notifications">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </Button>
            <Link href="/">
              <Button variant="outline" size="sm" className="hidden md:flex" data-testid="button-switch-view">Switch View</Button>
            </Link>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-auto p-6 lg:p-10">
          <div className="max-w-6xl mx-auto space-y-8">
            
            {/* Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="shadow-sm border-slate-200">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-slate-500">Total Revenue</CardTitle>
                  <DollarSign className="h-4 w-4 text-slate-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold font-heading text-slate-900" data-testid="text-revenue">$45,231.89</div>
                  <p className="text-xs text-green-600 font-medium flex items-center mt-1">
                    +20.1% <span className="text-slate-400 ml-1 font-normal">from last month</span>
                  </p>
                </CardContent>
              </Card>
              
              <Card className="shadow-sm border-slate-200">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-slate-500">Active Products</CardTitle>
                  <Package className="h-4 w-4 text-slate-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold font-heading text-slate-900" data-testid="text-product-count">{inventory.length}</div>
                  <p className="text-xs text-slate-500 mt-1">
                    In stock across all categories
                  </p>
                </CardContent>
              </Card>
              
              <Card className="shadow-sm border-slate-200">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-slate-500">Store Visits</CardTitle>
                  <Users className="h-4 w-4 text-slate-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold font-heading text-slate-900" data-testid="text-visits">+573</div>
                  <p className="text-xs text-green-600 font-medium flex items-center mt-1">
                    +12% <span className="text-slate-400 ml-1 font-normal">since last week</span>
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Inventory Section */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-heading font-bold text-slate-900">Inventory Management</h2>
                  <p className="text-slate-500">Manage your stock levels and product listings.</p>
                </div>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-900/10" data-testid="button-add-product">
                  <Plus className="mr-2 w-4 h-4" /> Add Product
                </Button>
              </div>

              <Card className="shadow-sm border-slate-200 overflow-hidden">
                {isLoading ? (
                  <div className="p-12 text-center text-slate-500">Loading inventory...</div>
                ) : (
                  <Table>
                    <TableHeader className="bg-slate-50/50">
                      <TableRow className="hover:bg-transparent">
                        <TableHead className="w-[100px]">Image</TableHead>
                        <TableHead>Product Name</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead className="text-right">Price</TableHead>
                        <TableHead className="text-center">Stock Level</TableHead>
                        <TableHead className="text-right">Last Updated</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {inventory.map((item) => {
                        const product = item.product;
                        
                        return (
                          <TableRow key={item.id} className="group" data-testid={`row-product-${product.id}`}>
                            <TableCell>
                              <div className="w-12 h-12 rounded-lg bg-slate-100 overflow-hidden border border-slate-200">
                                <img src={product.image || ''} alt={product.name} className="w-full h-full object-cover" />
                              </div>
                            </TableCell>
                            <TableCell className="font-medium text-slate-900" data-testid={`text-name-${product.id}`}>{product.name}</TableCell>
                            <TableCell>
                              <Badge variant="secondary" className="font-normal bg-slate-100 text-slate-600 hover:bg-slate-200">
                                {product.category}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-right font-medium" data-testid={`text-price-${product.id}`}>${parseFloat(product.price).toFixed(2)}</TableCell>
                            <TableCell className="text-center">
                              <div className="flex items-center justify-center gap-3">
                                <Button 
                                  variant="outline" 
                                  size="icon" 
                                  className="h-7 w-7 rounded-full border-slate-200"
                                  onClick={() => handleUpdateQuantity(product.id, item.quantity, -1)}
                                  disabled={updateMutation.isPending}
                                  data-testid={`button-decrease-${product.id}`}
                                >
                                  -
                                </Button>
                                <span className={`w-8 text-center font-medium ${item.quantity === 0 ? 'text-red-500' : 'text-slate-900'}`} data-testid={`text-quantity-${product.id}`}>
                                  {item.quantity}
                                </span>
                                <Button 
                                  variant="outline" 
                                  size="icon" 
                                  className="h-7 w-7 rounded-full border-slate-200"
                                  onClick={() => handleUpdateQuantity(product.id, item.quantity, 1)}
                                  disabled={updateMutation.isPending}
                                  data-testid={`button-increase-${product.id}`}
                                >
                                  +
                                </Button>
                              </div>
                            </TableCell>
                            <TableCell className="text-right text-slate-500 text-sm">
                              {formatDistanceToNow(new Date(item.lastUpdated), { addSuffix: true })}
                            </TableCell>
                            <TableCell className="text-right">
                               <Button variant="ghost" size="sm" className="text-slate-400 hover:text-slate-900" data-testid={`button-edit-${product.id}`}>
                                 Edit
                               </Button>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                )}
              </Card>
            </div>
            
          </div>
        </div>
      </main>
    </div>
  );
}
