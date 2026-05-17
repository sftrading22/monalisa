"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

const slides = [
  {
    title: "NATURAL TOUCH TECHNOLOGY",
    subtitle: "Empowerment through innovation in textile manufacturing.",
    image: "/images/hero_factory.jpg",
  },
  {
    title: "SUSTAINABLE EXCELLENCE",
    subtitle: "Leading the industry with eco-friendly dyeing and printing.",
    image: "/images/eco_dyeing.png",
  },
  {
    title: "PREMIUM KNITTED FABRICS",
    subtitle: "Supplying top quality materials to global markets.",
    image: "/images/fabric_texture.png",
  },
];

export function HeroSection() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-foreground">
      <Carousel
        opts={{
          loop: true,
        }}
        plugins={[
          Autoplay({
            delay: 6000,
          }),
        ]}
        className="h-full w-full"
      >
        <CarouselContent className="h-full ml-0">
          {slides.map((slide, index) => (
            <CarouselItem key={index} className="pl-0 h-full relative">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${slide.image})` }}
              >
                {/* Deep Sapphire/Navy Overlay */}
                <div className="absolute inset-0 bg-foreground/60 mix-blend-multiply" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/20" />
              </div>
              
              <div className="relative h-full flex flex-col items-center justify-center text-center px-4 md:px-6 z-10">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="max-w-4xl"
                >
                  <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight mb-6 leading-tight">
                    {slide.title}
                  </h1>
                  <p className="text-lg md:text-2xl text-white/90 mb-10 max-w-2xl mx-auto font-light">
                    {slide.subtitle}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8 py-6 text-lg">
                      Explore Products
                    </Button>
                    <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10 hover:text-white rounded-full px-8 py-6 text-lg bg-transparent">
                      Learn More
                    </Button>
                  </div>
                </motion.div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="absolute bottom-10 right-10 flex gap-2 z-20 hidden md:flex">
          <CarouselPrevious className="relative static translate-y-0 translate-x-0 h-12 w-12 border-white/20 bg-black/20 text-white hover:bg-primary hover:text-white hover:border-primary" />
          <CarouselNext className="relative static translate-y-0 translate-x-0 h-12 w-12 border-white/20 bg-black/20 text-white hover:bg-primary hover:text-white hover:border-primary" />
        </div>
      </Carousel>
    </section>
  );
}
