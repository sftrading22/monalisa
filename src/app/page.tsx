import { HeroSection } from "@/components/home/hero";
import { AboutSection } from "@/components/home/about";
import { StatsSection } from "@/components/home/stats";
import { ProductsSection } from "@/components/home/products";
import { WhyChooseUsSection } from "@/components/home/why-choose-us";
import { NewsSection } from "@/components/home/news";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <StatsSection />
      <ProductsSection />
      <WhyChooseUsSection />
      <NewsSection />
    </>
  );
}
