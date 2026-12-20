import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Partners from "./pages/Partners";
import Privacidade from "./pages/Privacidade";
import Premios from "./pages/Premios";
import Galeria from "./pages/Galeria";
import NotFound from "./pages/NotFound";
import Developers from "./pages/Developers";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/parcerias" element={<Partners />} />
          <Route path="/privacidade" element={<Privacidade />} />
          <Route path="/premios" element={<Premios />} />
          <Route path="/galeria" element={<Galeria />} />
          <Route path="/telas" element={<Galeria />} />
          <Route path="/desenvolvedores" element={<Developers />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
