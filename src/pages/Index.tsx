import { useState } from "react";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { Pricing } from "@/components/Pricing";
import { Footer } from "@/components/Footer";
import { PaymentDialog } from "@/components/PaymentDialog";
import Navbar from "../components/ui/navbar";

const Index = () => {
  const [showPayment, setShowPayment] = useState(false);

  const handleGetStarted = () => {
    setShowPayment(true);
  };

  return (
    <div className="min-h-screen">
      <Navbar onLogin={() => alert("Login functionality coming soon!")} />
      <Hero onGetStarted={handleGetStarted} />
      <Features />
      <Pricing onPayment={handleGetStarted} />
      <Footer />
      <PaymentDialog open={showPayment} onOpenChange={setShowPayment} />
    </div>
  );
};

export default Index;
