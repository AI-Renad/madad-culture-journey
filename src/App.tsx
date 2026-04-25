import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import Regions from "./pages/Regions.tsx";
import AlUla from "./pages/AlUla.tsx";
import EventDetail from "./pages/EventDetail.tsx";
import Passport from "./pages/Passport.tsx";
import Rewards from "./pages/Rewards.tsx";
import Marketplace from "./pages/Marketplace.tsx";
import Market from "./pages/Market.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/regions" element={<Regions />} />
          <Route path="/alula" element={<AlUla />} />
          <Route path="/event-detail" element={<EventDetail />} />
          <Route path="/passport" element={<Passport />} />
          <Route path="/rewards" element={<Rewards />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/market" element={<Market />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
