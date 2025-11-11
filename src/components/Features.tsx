import { Card } from "@/components/ui/card";
import { Target, Link2, RefreshCw, Shield } from "lucide-react";

const features = [
  {
    icon: Target,
    title: "Direct Career Pages",
    description: "Get links straight to company career pages—no middlemen, no bloated job portals.",
  },
  {
    icon: Link2,
    title: "Fresher-Focused",
    description: "Every job link is handpicked for freshers. No irrelevant senior roles wasting your time.",
  },
  {
    icon: RefreshCw,
    title: "Regular Updates",
    description: "New job opportunities added continuously. Stay ahead with the latest openings.",
  },
  {
    icon: Shield,
    title: "One-Time Payment",
    description: "Pay ₹50 once and get lifetime access. No subscriptions, no hidden costs.",
  },
];

export const Features = () => {
  return (
    <section className="py-24 px-4 bg-background">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
            Why Choose Us?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Skip the noise and focus on what matters—finding your first job.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className="p-8 border-border hover:border-primary/50 transition-all duration-300 hover:shadow-elegant group"
            >
              <div className="space-y-4">
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
