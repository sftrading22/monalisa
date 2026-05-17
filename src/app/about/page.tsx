import { CheckCircle2, Leaf, Layers, Palette, Droplet, Sparkles } from "lucide-react";
import Image from "next/image";

export const metadata = {
  title: "About Us | Monalisa",
  description: "Learn about the legacy of Monalisa textile excellence.",
};

export default function AboutPage() {
  return (
    <div className="pt-24 bg-background min-h-screen">
      {/* Hero Section for About Page */}
      <div className="relative h-[40vh] md:h-[50vh] w-full flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/factory_interior.png')" }}
        />
        <div className="absolute inset-0 bg-foreground/70 mix-blend-multiply" />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-4">
            About Monalisa
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
            Working in the textile industry for more than 20 years, integrating knitting, weaving, printing, dyeing, and finishing.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-16 md:py-24">
        {/* Core Bio Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24 items-center">
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-6">ZHEJIANG MONALISA TEXTILE CO., LTD.</h2>
            <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
              <p>
                Working in the textile industry for over two decades, Monalisa owns its manufacturing factories and large-scale warehouses. Based in Shaoxing, the world's largest textile distribution center, we achieve an annual sales volume of 800 million yuan.
              </p>
              <p>
                We are dedicated to manufacturing high-quality, sustainable, and functional fabrics. We primarily serve large international supermarkets (including Amazon, Costco, and Lidl) and leading clothing brands across the United States, Europe, Bangladesh, Vietnam, and Africa.
              </p>
            </div>
            <div className="mt-8 flex flex-col gap-2 p-6 bg-secondary/50 rounded-2xl border border-border">
              <h3 className="font-semibold text-foreground text-lg mb-2">Get in Touch</h3>
              <p className="text-muted-foreground"><strong className="text-foreground">Address:</strong> Dadi Cangyuan Times, Western Shengli Road, China</p>
              <p className="text-muted-foreground"><strong className="text-foreground">Email:</strong> sima@monalisalk.com</p>
              <p className="text-muted-foreground"><strong className="text-foreground">WhatsApp:</strong> +86-13957559138</p>
            </div>
          </div>
          <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: "url('/images/hero_bg.png')" }}
            />
          </div>
        </div>

        {/* Industrial Layout & Equipment */}
        <div className="mb-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">Complete Industrial Chain</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Monalisa operates a robust industrial chain system equipped with intelligent production lines ensuring high efficiency and top-tier quality.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-8 text-center">
            {[
              { name: "Fiber Raw Materials", icon: Leaf },
              { name: "Weaving / Knitting", icon: Layers },
              { name: "Printing", icon: Palette },
              { name: "Dyeing", icon: Droplet },
              { name: "Post-finishing", icon: Sparkles }
            ].map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xl font-bold mb-4 shadow-sm">
                    <Icon className="w-8 h-8" />
                  </div>
                  <h4 className="font-semibold text-foreground">{step.name}</h4>
                </div>
              );
            })}
          </div>
        </div>

        {/* Core Product Series */}
        <div className="bg-secondary/30 rounded-3xl p-8 md:p-16 border border-border/50">
          <h2 className="text-3xl font-bold text-foreground mb-10 text-center">Three Core Product Series</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-background p-8 rounded-2xl shadow-sm border border-border">
              <CheckCircle2 className="h-10 w-10 text-primary mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-3">Environmentally Friendly Recycled Fabrics</h3>
              <p className="text-muted-foreground">Sustainable fabrics crafted using eco-safe materials to support green fashion.</p>
            </div>
            <div className="bg-background p-8 rounded-2xl shadow-sm border border-border">
              <CheckCircle2 className="h-10 w-10 text-primary mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-3">Functional Sports Fabrics</h3>
              <p className="text-muted-foreground">Highly breathable, moisture-wicking, and stretchable fabrics tailored for activewear.</p>
            </div>
            <div className="bg-background p-8 rounded-2xl shadow-sm border border-border">
              <CheckCircle2 className="h-10 w-10 text-primary mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-3">Fashionable Women's Clothing</h3>
              <p className="text-muted-foreground">Premium flowy, soft, and colorful fabrics designed for modern fashion designs.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
