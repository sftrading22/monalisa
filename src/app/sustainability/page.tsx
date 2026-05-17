import { WhyChooseUsSection } from "@/components/home/why-choose-us";
import { Droplets, Leaf, ShieldAlert } from "lucide-react";

export const metadata = {
  title: "Sustainability | Monalisa",
  description: "Our commitment to sustainable and eco-friendly textile manufacturing.",
};

export default function SustainabilityPage() {
  return (
    <div className="pt-24 bg-background min-h-screen">
      {/* Hero Header */}
      <div className="container mx-auto px-4 md:px-6 mb-16">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground mb-6">
          Sustainability & Responsibility
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl">
          We don't just manufacture fabrics; we engineer solutions that align with modern sustainable values, ensuring our operations protect the planet.
        </p>
      </div>

      {/* Social Responsibility & Environmental Control Section */}
      <div className="bg-secondary/30 py-20 border-y border-border/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">Environmental Control System</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Monalisa is deeply committed to sustainable development. As a leader in the textile industry, we recognize our responsibility to minimize ecological impact. We have established a rigorous, full-process environmental control system.
              </p>
              
              <div className="space-y-6 pt-4">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                      <Droplets className="w-6 h-6" />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-foreground mb-2">Wastewater Treatment</h4>
                    <p className="text-muted-foreground">Our advanced wastewater treatment facilities ensure that all water used in dyeing and finishing exceeds strict national environmental safety standards before release or recycling.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                      <ShieldAlert className="w-6 h-6" />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-foreground mb-2">Emission Control</h4>
                    <p className="text-muted-foreground">Production emissions are meticulously filtered and monitored to maintain a clean atmospheric environment, reflecting our green corporate identity.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                      <Leaf className="w-6 h-6" />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-foreground mb-2">Eco-Safe Materials</h4>
                    <p className="text-muted-foreground">Our 'Environmentally Friendly Recycled Fabrics' line actively utilizes sustainable, organic, and recycled fibers to support the global shift towards green fashion.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl">
              <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: "url('/images/sustainability.png')" }}
              />
              <div className="absolute inset-0 bg-foreground/20" />
            </div>
          </div>
        </div>
      </div>

      <WhyChooseUsSection />
    </div>
  );
}
