import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ContactFormProvider } from "@/components/ContactFormProvider";
import Navbar from "@/components/Navbar";
import Chatbot from "@/components/Chatbot";
import Footer from "@/components/Footer";
import ErrorBoundary from "@/components/ErrorBoundary";
import ErrorBoundarySection from "@/components/ErrorBoundarySection";
import Index from "./pages/Index";
import DevelopmentOptions from "./pages/DevelopmentOptions";
import GrantsIncentives from "./pages/GrantsIncentives";
import FloorPlans from "./pages/FloorPlans";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <ErrorBoundary>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ContactFormProvider>
            <Navbar />
            <ErrorBoundarySection fallbackMessage="Unable to load page content">
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/development" element={<DevelopmentOptions />} />
                <Route path="/grants" element={<GrantsIncentives />} />
                <Route path="/plans" element={<FloorPlans />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </ErrorBoundarySection>
            <Footer />
            {/* <ErrorBoundarySection fallbackMessage="Chat is temporarily unavailable">
              <Chatbot />
            </ErrorBoundarySection> */}
          </ContactFormProvider>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </ErrorBoundary>
);

export default App;
