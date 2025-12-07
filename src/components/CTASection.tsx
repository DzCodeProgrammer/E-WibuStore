import { Crown, Gift, Truck, Percent } from "lucide-react";

const benefits = [
  {
    icon: Crown,
    title: "Akses Eksklusif",
    description: "Pre-order produk limited edition",
  },
  {
    icon: Percent,
    title: "Diskon Member",
    description: "Potongan harga hingga 30%",
  },
  {
    icon: Gift,
    title: "Birthday Gift",
    description: "Hadiah spesial di hari ulang tahun",
  },
  {
    icon: Truck,
    title: "Free Shipping",
    description: "Gratis ongkir untuk semua order",
  },
];

const CTASection = () => {
  return (
    <section id="promo" className="py-20 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/10 via-neon-purple/10 to-neon-pink/10" />
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-neon-blue/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-neon-pink/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Main CTA Card */}
          <div className="glass-strong rounded-3xl p-8 md:p-12 text-center neon-border animate-slide-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/20 border border-secondary/50 mb-6">
              <Crown className="w-4 h-4 text-secondary" />
              <span className="text-sm font-medium text-secondary">Membership Eksklusif</span>
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-orbitron font-bold mb-4">
              <span className="text-foreground">Join </span>
              <span className="gradient-text">Otaku</span>
              <span className="text-foreground"> Membership</span>
            </h2>

            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              Bergabung dengan 10.000+ otaku lainnya dan nikmati berbagai keuntungan eksklusif. 
              Gratis selamanya, tidak ada biaya tersembunyi!
            </p>

            {/* Benefits Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
              {benefits.map((benefit, index) => (
                <div
                  key={benefit.title}
                  className="glass rounded-xl p-4 hover-glow animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
                    <benefit.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="font-orbitron font-semibold text-sm text-foreground mb-1">
                    {benefit.title}
                  </h4>
                  <p className="text-xs text-muted-foreground">{benefit.description}</p>
                </div>
              ))}
            </div>

            {/* Email Input */}
            <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input
                type="email"
                placeholder="Masukkan email kamu..."
                className="flex-1 px-6 py-4 bg-muted/50 border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
              />
              <button className="btn-neon rounded-xl px-8 py-4">
                <span>Sign Up Gratis</span>
              </button>
            </div>

            <p className="text-xs text-muted-foreground mt-4">
              Dengan mendaftar, kamu setuju dengan{" "}
              <a href="#" className="text-primary hover:underline">
                Syarat & Ketentuan
              </a>{" "}
              kami.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
