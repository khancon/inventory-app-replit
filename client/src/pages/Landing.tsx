import { Link } from "wouter";
import { Building2, ShoppingBag, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Landing() {
  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Business Side */}
      <div className="flex-1 bg-slate-900 text-white flex flex-col justify-center items-center p-12 relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-950 z-0"></div>
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200')] bg-cover bg-center mix-blend-overlay"></div>
        
        <div className="relative z-10 max-w-md text-center md:text-left">
          <div className="inline-flex items-center justify-center p-3 bg-blue-500/20 rounded-xl mb-6 backdrop-blur-sm border border-blue-500/30">
            <Building2 className="w-8 h-8 text-blue-400" />
          </div>
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4 tracking-tight">For Businesses</h2>
          <p className="text-slate-300 text-lg mb-8 leading-relaxed">
            Manage your inventory effortlessly. Connect directly with local customers searching for your products.
          </p>
          <ul className="text-slate-400 mb-8 space-y-3 text-left">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
              Real-time inventory tracking
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
              Reach nearby shoppers
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
              Smart analytics
            </li>
          </ul>
          <Link href="/business">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-500 text-white border-none shadow-lg shadow-blue-900/20 rounded-full px-8 h-12 text-base">
              Enter Business Portal <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>

      {/* Consumer Side */}
      <div className="flex-1 bg-slate-50 flex flex-col justify-center items-center p-12 relative overflow-hidden">
         <div className="absolute inset-0 bg-gradient-to-tl from-white to-slate-100 z-0"></div>
         <div className="absolute inset-0 opacity-5 bg-[url('https://images.unsplash.com/photo-1472851294608-415522f96319?auto=format&fit=crop&q=80&w=1200')] bg-cover bg-center"></div>

         <div className="relative z-10 max-w-md text-center md:text-left">
          <div className="inline-flex items-center justify-center p-3 bg-orange-500/10 rounded-xl mb-6 border border-orange-500/20">
            <ShoppingBag className="w-8 h-8 text-orange-500" />
          </div>
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-slate-900 tracking-tight">For Shoppers</h2>
          <p className="text-slate-600 text-lg mb-8 leading-relaxed">
            Find exactly what you need, right now, at stores near you. No more wasted trips.
          </p>
           <ul className="text-slate-500 mb-8 space-y-3 text-left">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
              Search local inventory
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
              Check stock availability
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
              Discover new local shops
            </li>
          </ul>
          <Link href="/consumer">
            <Button size="lg" variant="outline" className="border-orange-200 text-orange-700 hover:bg-orange-50 hover:text-orange-800 hover:border-orange-300 rounded-full px-8 h-12 text-base bg-white shadow-sm">
              Start Shopping <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
