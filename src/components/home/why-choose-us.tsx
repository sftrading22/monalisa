"use client";

import { motion } from "framer-motion";
import { Leaf, Award, Recycle, ShieldCheck, Zap, Globe } from "lucide-react";

const features = [
  {
    icon: <Leaf className="h-6 w-6" />,
    title: "Natural Touch Technology",
    description: "Our proprietary process ensures fabrics feel softer and more natural against the skin."
  },
  {
    icon: <Globe className="h-6 w-6" />,
    title: "Global Distribution",
    description: "Efficiently exporting to over 50 countries with a robust supply chain network."
  },
  {
    icon: <Recycle className="h-6 w-6" />,
    title: "Sustainable Practices",
    description: "Committed to eco-friendly dyeing and printing to reduce our environmental footprint."
  },
  {
    icon: <ShieldCheck className="h-6 w-6" />,
    title: "Quality Assurance",
    description: "Rigorous testing and inspection processes at every stage of production."
  },
  {
    icon: <Zap className="h-6 w-6" />,
    title: "High Production Capacity",
    description: "Operating 64 production lines to meet large-scale global demands swiftly."
  },
  {
    icon: <Award className="h-6 w-6" />,
    title: "Industry Certified",
    description: "Holding major international certifications for textile quality and safety."
  }
];

export function WhyChooseUsSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-block border border-primary/30 rounded-full px-4 py-1.5 text-sm font-medium text-primary bg-primary/5 mb-6">
              WHY CHOOSE US
            </div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
              Empowering Your Brand With Superior Textiles
            </h2>
            <p className="text-lg text-muted-foreground">
              We don't just manufacture fabrics; we engineer solutions that elevate your products and align with modern sustainable values.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 rounded-2xl bg-secondary/30 border border-border/50 hover:border-primary/50 transition-colors group"
            >
              <div className="h-14 w-14 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
