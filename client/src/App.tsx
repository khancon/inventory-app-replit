import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

// Pages
import Landing from "@/pages/Landing";
import BusinessDashboard from "@/pages/business/Dashboard";
import ConsumerSearch from "@/pages/consumer/Search";
import StoreDetails from "@/pages/consumer/StoreDetails";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/business" component={BusinessDashboard} />
      <Route path="/business/inventory" component={BusinessDashboard} /> {/* Reuse dashboard for now */}
      <Route path="/consumer" component={ConsumerSearch} />
      <Route path="/consumer/store/:id" component={StoreDetails} />
      
      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
