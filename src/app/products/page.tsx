import { ProductsSection } from "@/components/home/products";

export const metadata = {
  title: "Products | Monalisa",
  description: "Explore our premium collection of textiles.",
};

const featuredProducts = [
  {
    name: "Soft Touch Rayon Spandex Blend Dark Blue Fabric",
    description: "Combines the exceptional breathability and softness of rayon with the robust stretchability of spandex. Creates an incredibly soft, comfortable, and body-contouring material ideal for leisure pants and loungewear.",
    moq: "1 Meter",
    image: "/images/eco_dyeing.png"
  },
  {
    name: "Polyester Spandex Blend Red Color Fabric",
    description: "Designed to bring vibrant coloration and long-lasting durability. It fuses polyester's strength and color retention with spandex’s flexibility, making it perfect for custom sportswear and active fashion designs.",
    moq: "Contact for MOQ",
    image: "/images/printed_fabric.png"
  },
  {
    name: "Striped Cloth Polyester Knitted Fabric",
    description: "A synthetic-knit fabric featuring high popularity due to its versatile applications, quick-drying capabilities, easy care, and excellent wrinkle resistance. Great for sporty shirts and casual tops.",
    moq: "1 Meter",
    image: "/images/fabric_texture.png"
  }
];

export default function ProductsPage() {
  return (
    <div className="bg-background min-h-screen">
      {/* Hero Header */}
      <div className="pt-24 pb-12 bg-secondary/30">
        <div className="container mx-auto px-4 md:px-6">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground mb-4">
            Our Products
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            From 100% natural cotton woven fabrics to high-performance viscose spandex blends, discover the materials that define global fashion.
          </p>
        </div>
      </div>

      <ProductsSection />

      {/* Additional Featured Products Details */}
      <div className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-16 text-center">
            Featured Specifications
          </h2>
          
          <div className="space-y-16">
            {featuredProducts.map((product, index) => (
              <div key={index} className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-10 items-center`}>
                <div className="w-full lg:w-1/2">
                  <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-lg group">
                    <div 
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                      style={{ backgroundImage: `url('${product.image}')` }}
                    />
                  </div>
                </div>
                <div className="w-full lg:w-1/2 space-y-6">
                  <h3 className="text-2xl md:text-3xl font-bold text-foreground">{product.name}</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">{product.description}</p>
                  <div className="inline-block px-4 py-2 bg-primary/10 text-primary font-semibold rounded-lg">
                    Minimum Order Quantity: {product.moq}
                  </div>
                  <div className="pt-4">
                    <button className="px-8 py-3 bg-foreground text-background font-medium rounded-full hover:bg-foreground/90 transition-colors">
                      Inquire Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
