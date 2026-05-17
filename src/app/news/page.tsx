import { Calendar, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";

export const metadata = {
  title: "News & Insights | Monalisa",
  description: "Latest updates and editorial insights from Monalisa.",
};

const realNewsItems = [
  {
    title: "How Does Viscose Spandex Printing Fabric Boost Your Style Game?",
    date: "July 15, 2025",
    image: "/images/printed_fabric.png",
    category: "Fashion Trends",
    summary: "Explores the growing market demand for non-toxic and healthy fabrics. It highlights how conventional synthetic fabrics may contain up to 8,000 synthetic chemicals, while Monalisa's organic-certified viscose spandex printing fabric offers a highly fashionable and healthy alternative for consumers looking to safeguard their skin and the planet."
  },
  {
    title: "Are you tired of cheap fabrics that fall apart after one wash?",
    date: "July 14, 2025",
    image: "/images/fabric_texture.png",
    category: "Quality Insights",
    summary: "Addresses consumer frustration with low-quality, cheap fast-fashion fabrics that shrink, pill, and lose shape instantly. It encourages premium apparel brands to upgrade their fabric sourcing to Monalisa’s durable knitted and woven structures to improve wash-and-wear longevity."
  },
  {
    title: "Ready to Upgrade Your Wardrobe with Viscose Spandex?",
    date: "July 14, 2025",
    image: "/images/eco_dyeing.png",
    category: "Apparel Design",
    summary: "Dives into the styling benefits, comfort, and premium drape of high-quality viscose spandex stretch pull-on pants. Focuses on body shape inclusivity and flexible daily comfort for modern lifestyles."
  },
  {
    title: "Is Viscose Spandex the Secret Sauce for Comfy Fashion?",
    date: "July 13, 2025",
    image: "/images/sustainability.png",
    category: "Industry Analysis",
    summary: "Analyzes the comfort-first revolution in the global fashion industry. It showcases viscose fibers derived from sustainably managed forests as the 'secret sauce' for high-end fashion, providing a luxurious silk-like texture, coolness to the touch, and natural breathability."
  }
];

export default function NewsPage() {
  return (
    <div className="pt-24 bg-background min-h-screen pb-24">
      {/* Header */}
      <div className="container mx-auto px-4 md:px-6 mb-16">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground mb-6">
          News & Industry Insights
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl">
          Stay informed on the latest material innovations, sustainable manufacturing practices, and global fashion trends shaping the future of textiles.
        </p>
      </div>

      {/* Grid */}
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {realNewsItems.map((news, index) => (
            <Card key={index} className="overflow-hidden border-border/50 bg-secondary/20 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 group flex flex-col h-full rounded-2xl">
              <div className="relative h-72 overflow-hidden">
                <div 
                  className="absolute inset-0 bg-cover bg-center transform group-hover:scale-105 transition-transform duration-700"
                  style={{ backgroundImage: `url('${news.image}')` }}
                />
                <div className="absolute top-4 left-4 bg-primary text-primary-foreground text-xs font-bold px-4 py-1.5 rounded-full shadow-sm">
                  {news.category}
                </div>
              </div>
              <CardContent className="p-8 flex-1 flex flex-col">
                <div className="flex items-center gap-2 text-primary font-medium text-sm mb-4">
                  <Calendar className="h-4 w-4" />
                  <span>{news.date}</span>
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors leading-tight">
                  {news.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-8 flex-1">
                  {news.summary}
                </p>
                <div className="mt-auto">
                  <Link href="#" className="inline-flex items-center gap-2 text-sm font-bold text-foreground group-hover:text-primary transition-colors uppercase tracking-wider">
                    Read Full Article
                    <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
