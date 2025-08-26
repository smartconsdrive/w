import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Services from "@/pages/Services";
import Pricing from "@/pages/Pricing";
import Blog from "@/pages/Blog";
import BlogPost from "@/pages/BlogPost";
import Contact from "@/pages/Contact";
import FAQPage from "@/pages/FAQ";
import Testimonials from "@/pages/Testimonials";
import TaxCalculator from "@/pages/TaxCalculator";
import CoduriCaen from "@/pages/CoduriCaen";
import CaenDetail from "@/pages/CaenDetail";

function Router() {
  return (
    <div className="min-h-screen flex flex-col">
      <SEOHead />
      <Navigation />
      <main className="flex-1">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/despre" component={About} />
          <Route path="/servicii" component={Services} />
          <Route path="/preturi" component={Pricing} />
          <Route path="/calculator" component={TaxCalculator} />
          <Route path="/coduri-caen" component={CoduriCaen} />
          <Route path="/coduri-caen/:code" component={CaenDetail} />
          <Route path="/blog" component={Blog} />
          <Route path="/blog/:slug" component={BlogPost} />
          <Route path="/contact" component={Contact} />
          <Route path="/faq" component={FAQPage} />
          <Route path="/testimoniale" component={Testimonials} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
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
