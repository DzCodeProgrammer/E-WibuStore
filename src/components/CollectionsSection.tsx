import { ArrowRight } from "lucide-react";

const collections = [
  {
    id: 1,
    name: "Naruto",
    image: "https://images.unsplash.com/photo-1601850494422-3cf14624b0b3?w=300&h=400&fit=crop",
    itemCount: 45,
    color: "from-orange-500/50 to-red-500/50",
  },
  {
    id: 2,
    name: "Jujutsu Kaisen",
    image: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=300&h=400&fit=crop",
    itemCount: 38,
    color: "from-purple-500/50 to-blue-500/50",
  },
  {
    id: 3,
    name: "One Piece",
    image: "https://images.unsplash.com/photo-1607604276583-c40b7fef9f6f?w=300&h=400&fit=crop",
    itemCount: 62,
    color: "from-red-500/50 to-yellow-500/50",
  },
  {
    id: 4,
    name: "Demon Slayer",
    image: "https://images.unsplash.com/photo-1612178537253-bccd437b730e?w=300&h=400&fit=crop",
    itemCount: 51,
    color: "from-green-500/50 to-cyan-500/50",
  },
  {
    id: 5,
    name: "Custom Anime",
    image: "https://images.unsplash.com/photo-1560972550-aba3456b5564?w=300&h=400&fit=crop",
    itemCount: 100,
    color: "from-pink-500/50 to-purple-500/50",
  },
];

const CollectionsSection = () => {
  return (
    <section id="collections" className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon-purple/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-4">
          <div className="animate-slide-up">
            <span className="text-secondary font-orbitron text-sm uppercase tracking-wider">
              Koleksi Spesial
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-orbitron font-bold mt-2">
              <span className="text-foreground">Pilih </span>
              <span className="text-secondary neon-text-pink">Anime</span>
              <span className="text-foreground"> Favoritmu</span>
            </h2>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors group"
          >
            <span className="font-medium">Lihat Semua Koleksi</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {collections.map((collection, index) => (
            <a
              key={collection.id}
              href="#"
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden card-anime animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <img
                src={collection.image}
                alt={collection.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* Gradient Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-t ${collection.color} opacity-60 group-hover:opacity-80 transition-opacity`} />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-4 md:p-6">
                <h3 className="font-orbitron font-bold text-lg md:text-xl text-foreground group-hover:text-primary transition-colors">
                  {collection.name}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {collection.itemCount} Produk
                </p>

                {/* Hover arrow */}
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full glass flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all">
                  <ArrowRight className="w-5 h-5 text-primary" />
                </div>
              </div>

              {/* Neon border on hover */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/50 rounded-2xl transition-colors" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CollectionsSection;
