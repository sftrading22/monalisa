"use client";

import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";

const newsItems = [
  {
    title: "Monalisa Showcases Sustainable Dyeing Tech at Intertextile Shanghai",
    date: "October 12, 2023",
    image: "/images/printed_fabric.png",
    category: "Exhibition",
  },
  {
    title: "New 100% Cotton Woven Line Launched for the European Market",
    date: "September 05, 2023",
    image: "/images/fabric_texture.png",
    category: "Product Launch",
  },
  {
    title: "Achieving Carbon Neutrality: Monalisa's 2030 Vision",
    date: "August 20, 2023",
    image: "/images/eco_dyeing.png",
    category: "Sustainability",
  },
];

export function NewsSection() {
  return (
    <section id="news" className="py-24 bg-secondary/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <div className="inline-block border border-primary/30 rounded-full px-4 py-1.5 text-sm font-medium text-primary bg-primary/5 mb-6">
              LATEST UPDATES
            </div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-4">
              News & Insights
            </h2>
            <p className="text-lg text-muted-foreground">
              Stay updated with our latest technological advancements, exhibition appearances, and corporate milestones.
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
              View All News
              <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsItems.map((news, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="overflow-hidden border-border/50 bg-background hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 group h-full flex flex-col">
                <div className="relative h-60 overflow-hidden">
                  <div 
                    className="absolute inset-0 bg-cover bg-center transform group-hover:scale-105 transition-transform duration-700"
                    style={{ backgroundImage: `url(${news.image})` }}
                  />
                  <div className="absolute top-4 left-4 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
                    {news.category}
                  </div>
                </div>
                <CardContent className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-muted-foreground text-sm mb-4">
                    <Calendar className="h-4 w-4" />
                    <span>{news.date}</span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                    {news.title}
                  </h3>
                  <div className="mt-auto">
                    <Link href="#" className="inline-flex items-center gap-2 text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                      Read More
                      <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
