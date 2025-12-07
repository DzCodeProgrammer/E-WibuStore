import { useState } from "react";
import ProductCard from "./ProductCard";
import ProductFilters from "./ProductFilters";

const products = [
  {
    id: 1,
    name: "Naruto Shippuden Premium Hoodie",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop",
    price: 450000,
    originalPrice: 550000,
    rating: 4.8,
    category: "Hoodie",
    isNew: true,
    isSale: true,
  },
  {
    id: 2,
    name: "Attack on Titan Scout Regiment Jacket",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop",
    price: 380000,
    rating: 4.9,
    category: "Hoodie",
    isNew: true,
  },
  {
    id: 3,
    name: "Demon Slayer Tanjiro Figure",
    image: "https://images.unsplash.com/photo-1608889175123-8ee362201f81?w=400&h=400&fit=crop",
    price: 750000,
    originalPrice: 900000,
    rating: 4.7,
    category: "Figure",
    isSale: true,
  },
  {
    id: 4,
    name: "One Piece Luffy Gear 5 T-Shirt",
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=400&fit=crop",
    price: 185000,
    rating: 4.6,
    category: "Kaos",
  },
  {
    id: 5,
    name: "Jujutsu Kaisen Gojo Poster Set",
    image: "https://images.unsplash.com/photo-1541562232579-512a21360020?w=400&h=400&fit=crop",
    price: 125000,
    rating: 4.5,
    category: "Poster",
    isNew: true,
  },
  {
    id: 6,
    name: "My Hero Academia Deku Keychain",
    image: "https://images.unsplash.com/photo-1594568284297-7c64464062b1?w=400&h=400&fit=crop",
    price: 45000,
    rating: 4.4,
    category: "Aksesoris",
  },
  {
    id: 7,
    name: "Spy x Family Anya Forger Figure",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop",
    price: 650000,
    rating: 4.9,
    category: "Figure",
    isNew: true,
  },
  {
    id: 8,
    name: "Chainsaw Man Pochita Hoodie",
    image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=400&h=400&fit=crop",
    price: 420000,
    originalPrice: 520000,
    rating: 4.7,
    category: "Hoodie",
    isSale: true,
  },
];

const ProductCatalog = () => {
  const [, setFilters] = useState({
    category: "all",
    priceRange: "all",
    sortBy: "popular",
  });

  return (
    <section id="products" className="py-20 relative">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-neon-blue/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-neon-pink/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12 animate-slide-up">
          <span className="text-primary font-orbitron text-sm uppercase tracking-wider">
            Katalog Produk
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-orbitron font-bold mt-2 mb-4">
            <span className="text-foreground">Koleksi </span>
            <span className="gradient-text">Premium</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Temukan merchandise anime favoritmu dengan kualitas terbaik dan desain eksklusif
          </p>
        </div>

        <ProductFilters onFilterChange={setFilters} />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <ProductCard {...product} />
            </div>
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center mt-12">
          <button className="btn-outline-neon rounded-lg">
            <span>Lihat Lebih Banyak</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductCatalog;
