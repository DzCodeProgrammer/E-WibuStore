import { ArrowRight, Sparkles } from "lucide-react";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-20" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-blue/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-pink/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neon-purple/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left animate-slide-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass neon-border mb-6">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">New Collection 2024</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-orbitron font-bold leading-tight mb-6">
              <span className="text-foreground">Anime Merch</span>
              <br />
              <span className="gradient-text animate-glow">Premium</span>
              <br />
              <span className="text-secondary neon-text-pink">Limited Edition</span>
            </h1>

            <p className="text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-8">
              Koleksi merchandise anime eksklusif dengan kualitas premium. 
              Dari hoodie hingga figure, semua untuk para otaku sejati.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="btn-neon rounded-lg">
                <span className="flex items-center justify-center gap-2">
                  Shop Now
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>
              <button className="btn-outline-neon rounded-lg">
                <span>Lihat Koleksi</span>
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-12 pt-8 border-t border-border/50">
              <div className="text-center lg:text-left">
                <div className="text-2xl sm:text-3xl font-orbitron font-bold text-primary neon-text">500+</div>
                <div className="text-sm text-muted-foreground">Produk</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl sm:text-3xl font-orbitron font-bold text-secondary neon-text-pink">10K+</div>
                <div className="text-sm text-muted-foreground">Pelanggan</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl sm:text-3xl font-orbitron font-bold text-accent neon-text-purple">50+</div>
                <div className="text-sm text-muted-foreground">Anime Series</div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative flex justify-center animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <div className="relative">
              {/* Glow behind image */}
              <div className="absolute inset-0 bg-gradient-to-br from-neon-blue via-neon-purple to-neon-pink rounded-3xl blur-3xl opacity-50 scale-110" />
              
              {/* Main image container */}
              <div className="relative w-full max-w-md lg:max-w-lg aspect-square rounded-3xl overflow-hidden neon-border animate-float">
                <img
                  src="https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&h=600&fit=crop"
                  alt="Anime Merchandise Collection"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              </div>

              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 glass neon-border-pink rounded-xl px-4 py-2 animate-float" style={{ animationDelay: "0.5s" }}>
                <span className="text-sm font-orbitron font-bold text-secondary">HOT</span>
              </div>
              <div className="absolute -bottom-4 -left-4 glass neon-border rounded-xl px-4 py-2 animate-float" style={{ animationDelay: "1s" }}>
                <span className="text-sm font-orbitron font-bold text-primary">-30%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-primary/50 flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-primary rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
