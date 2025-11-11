import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface PaymentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const PaymentDialog = ({ open, onOpenChange }: PaymentDialogProps) => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handlePayment = async () => {
    if (!email || !email.includes("@")) {
      toast({
        title: "Invalid email",
        description: "Please enter a valid email address.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    // Simulate payment processing
    setTimeout(() => {
      // Here you would integrate with PhonePe or your payment gateway
      // For now, we'll show a message with instructions
      toast({
        title: "Payment Instructions",
        description: "You'll be redirected to PhonePe to complete the payment. After payment, the access link will be sent to your email.",
      });
      
      // In production, redirect to PhonePe:
      // window.location.href = `phonepe://pay?pa=YOUR_UPI_ID&pn=FresherJobs&am=50&cu=INR&tn=Lifetime_Access`;
      
      setLoading(false);
      onOpenChange(false);
    }, 1500);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Get Lifetime Access</DialogTitle>
          <DialogDescription>
            Enter your email to receive the access link after payment
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input
              id="email"
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              Your access link will be sent to this email
            </p>
          </div>

          <div className="space-y-2 pt-4">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Amount</span>
              <span className="font-semibold">₹50</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Access</span>
              <span className="font-semibold">Lifetime</span>
            </div>
          </div>
        </div>

        <Button 
          onClick={handlePayment} 
          disabled={loading}
          variant="hero"
          size="lg"
          className="w-full"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Processing...
            </>
          ) : (
            "Proceed to Payment"
          )}
        </Button>
      </DialogContent>
    </Dialog>
  );
};
