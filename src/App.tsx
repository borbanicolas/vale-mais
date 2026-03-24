import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SiteProvider } from "@/contexts/SiteContext";
import SiteNav from "@/components/SiteNav";
import Footer from "@/components/Footer";
import HomePage from "./pages/HomePage";
import PlansPage from "./pages/PlansPage";
import FranchisePage from "./pages/FranchisePage";
import BusinessPage from "./pages/BusinessPage";
import DashboardPage from "./pages/DashboardPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <SiteProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <SiteNav />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/planos" element={<PlansPage />} />
            <Route path="/franqueado" element={<FranchisePage />} />
            <Route path="/empresas" element={<BusinessPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <Footer />
        </BrowserRouter>
      </SiteProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
