import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Check } from "lucide-react";

const benefits = [
  "Direct links to company career pages",
  "Jobs curated specifically for freshers",
  "Regular updates with new opportunities",
  "Lifetime access with one payment",
  "No ads or spam",
  "Instant access after payment",
];

interface PricingProps {
  onPayment: () => void;
}

export const Pricing = ({ onPayment }: PricingProps) => {
  return (
    <section className="py-24 px-4 bg-gradient-subtle">
      <div className="container mx-auto max-w-4xl">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-muted-foreground">
            One payment. Lifetime access. No tricks.
          </p>
        </div>

        {/* Pricing Card */}
        <Card className="p-8 md:p-12 border-2 border-primary/20 shadow-elegant relative overflow-hidden">
          {/* Decorative gradient */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-hero opacity-10 blur-3xl rounded-full" />
          
          <div className="relative z-10 space-y-8">
            {/* Price */}
            <div className="text-center space-y-2">
              <div className="inline-block px-4 py-1 rounded-full bg-accent/10 text-accent text-sm font-semibold mb-4">
                Limited Time Offer
              </div>
              <div className="flex items-center justify-center gap-2">
                <span className="text-5xl md:text-7xl font-bold bg-gradient-hero bg-clip-text text-transparent">
                  ₹50
                </span>
              </div>
              <p className="text-muted-foreground">One-time payment • Lifetime access</p>
            </div>

            {/* Benefits */}
            <div className="space-y-4 py-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-foreground">{benefit}</span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <Button 
              variant="hero" 
              size="xl" 
              className="w-full"
              onClick={onPayment}
            >
              Get Lifetime Access Now
            </Button>

            {/* Trust Message */}
            <p className="text-center text-sm text-muted-foreground">
              Secure payment • Access link delivered to your email instantly
            </p>
          </div>
        </Card>
      </div>
    </section>
  );
};
