import { useState } from "react";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { Pricing } from "@/components/Pricing";
import { Footer } from "@/components/Footer";
import { PaymentDialog } from "@/components/PaymentDialog";

const Index = () => {
  const [showPayment, setShowPayment] = useState(false);

  const handleGetStarted = () => {
    setShowPayment(true);
  };

  return (
    <div className="min-h-screen">
      <Hero onGetStarted={handleGetStarted} />
      <Features />
      <Pricing onPayment={handleGetStarted} />
      <Footer />
      <PaymentDialog open={showPayment} onOpenChange={setShowPayment} />
    </div>
  );
};

export default Index;
