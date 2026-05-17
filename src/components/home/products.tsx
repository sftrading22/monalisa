"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";

const products = [
  {
    title: "Cotton Mixed Knitted Fabric",
    description: "Premium blend offering durability and breathability for everyday wear.",
    image: "/images/fabric_texture.png",
    href: "/products",
  },
  {
    title: "Viscose Spandex Dyeing",
    description: "Exceptional stretch and vibrant color retention for active wear.",
    image: "/images/eco_dyeing.png",
    href: "/products",
  },
  {
    title: "Viscose Spandex Printing",
    description: "Intricate patterns with soft touch feel for high-end fashion.",
    image: "/images/printed_fabric.png",
    href: "/products",
  },
  {
    title: "100% Cotton Woven Fabric",
    description: "Classic, pure cotton weaving for structured garments and home textiles.",
    image: "/images/hero_bg.png",
    href: "/products",
  },
];

export function ProductsSection() {
  return (
    <section id="products" className="py-24 bg-secondary/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <div className="inline-block border border-primary/30 rounded-full px-4 py-1.5 text-sm font-medium text-primary bg-primary/5 mb-6">
              OUR COLLECTION
            </div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-4">
              Premium Textile Categories
            </h2>
            <p className="text-lg text-muted-foreground">
              Discover our diverse range of high-quality fabrics, engineered with natural touch technology to meet the demands of global fashion brands.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Link 
              href="#" 
              className="inline-flex items-center gap-2 text-primary font-semibold hover:text-foreground transition-colors group"
            >
              View All Products
              <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link href={product.href} className="block group">
                <Card className="overflow-hidden border-0 shadow-none bg-transparent h-full">
                  <CardContent className="p-0 relative h-[400px] rounded-2xl overflow-hidden">
                    <div 
                      className="absolute inset-0 bg-cover bg-center transform group-hover:scale-110 transition-transform duration-700"
                      style={{ backgroundImage: `url(${product.image})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
                    
                    <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <h3 className="text-2xl font-bold text-white mb-2">{product.title}</h3>
                      <p className="text-white/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                        {product.description}
                      </p>
                    </div>
                    
                    <div className="absolute top-6 right-6 h-12 w-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-300">
                      <ArrowRight className="h-5 w-5 text-white" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
