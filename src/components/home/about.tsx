"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-block border border-primary/30 rounded-full px-4 py-1.5 text-sm font-medium text-primary bg-primary/5">
              ABOUT MONALISA
            </div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">
              A Legacy of Textile Excellence Since 2010
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Based in Shaoxing, the world's largest textile distribution center, Monalisa has grown into a comprehensive enterprise integrating knitting, weaving, printing, dyeing, and finishing. We achieve an annual sales volume of 800 million yuan.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-4">
              <div className="space-y-2 border-l-2 border-primary pl-4">
                <h4 className="text-xl font-bold text-foreground">Global Supermarkets</h4>
                <p className="text-sm text-muted-foreground">Trusted supplier for Amazon, Costco, and Lidl.</p>
              </div>
              <div className="space-y-2 border-l-2 border-primary pl-4">
                <h4 className="text-xl font-bold text-foreground">Global Reach</h4>
                <p className="text-sm text-muted-foreground">Exporting premium fabrics to over 50 countries worldwide.</p>
              </div>
            </div>
            <Link href="/about">
              <Button className="rounded-full gap-2 mt-4" size="lg">
                Discover Our Story
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[600px] w-full rounded-2xl overflow-hidden group"
          >
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: "url('/images/factory_interior.png')" }}
            />
            <div className="absolute inset-0 bg-foreground/20 group-hover:bg-foreground/10 transition-colors duration-500" />
            
            {/* Floating Experience Badge */}
            <div className="absolute bottom-8 left-8 bg-background/90 backdrop-blur-md p-6 rounded-xl shadow-xl border border-white/10 max-w-[200px] transform group-hover:-translate-y-2 transition-transform duration-500">
              <div className="text-5xl font-extrabold text-primary mb-2">20+</div>
              <div className="text-sm font-medium text-foreground uppercase tracking-wider">Years of Experience</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
