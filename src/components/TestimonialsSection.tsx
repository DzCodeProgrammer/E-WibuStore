import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sakura-chan",
    avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Sakura&backgroundColor=b6e3f4",
    comment: "Kualitas hoodie-nya luar biasa! Bahannya tebal dan nyaman. Desain anime-nya juga keren banget, persis seperti di gambar. Pasti order lagi! ⭐",
    rating: 5,
    product: "Naruto Shippuden Hoodie",
  },
  {
    id: 2,
    name: "Ryuu_Otaku",
    avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Ryuu&backgroundColor=c0aede",
    comment: "Figure Tanjiro-nya detail banget! Cat-nya rapi, pose-nya epic. Packaging juga aman. Seller recommended!",
    rating: 5,
    product: "Demon Slayer Figure",
  },
  {
    id: 3,
    name: "MikuMiku_22",
    avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Miku&backgroundColor=ffd5dc",
    comment: "Suka banget sama kaos One Piece-nya! Print-nya HD dan gak luntur setelah dicuci. Ukurannya pas. Worth it!",
    rating: 4,
    product: "One Piece T-Shirt",
  },
  {
    id: 4,
    name: "KazutoKirito",
    avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Kazuto&backgroundColor=96d4b8",
    comment: "Poster set-nya keren parah! Kertasnya tebal dan warnanya vibrant. Cocok banget buat dekor kamar. Love it! 💯",
    rating: 5,
    product: "JJK Poster Set",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-10" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-neon-pink/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-neon-blue/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12 animate-slide-up">
          <span className="text-accent font-orbitron text-sm uppercase tracking-wider">
            Testimonial
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-orbitron font-bold mt-2 mb-4">
            <span className="text-foreground">Kata </span>
            <span className="text-accent neon-text-purple">Otaku</span>
            <span className="text-foreground"> Lainnya</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Ribuan pelanggan puas dengan produk kami. Ini kata mereka tentang OtakuMerch!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="card-anime rounded-2xl p-6 relative animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Quote icon */}
              <div className="absolute top-4 right-4 text-primary/20">
                <Quote className="w-8 h-8" />
              </div>

              {/* Avatar */}
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-full overflow-hidden neon-border p-0.5">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-full h-full rounded-full object-cover bg-muted"
                  />
                </div>
                <div>
                  <h4 className="font-orbitron font-semibold text-foreground">
                    {testimonial.name}
                  </h4>
                  <p className="text-xs text-muted-foreground">{testimonial.product}</p>
                </div>
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < testimonial.rating
                        ? "text-yellow-400 fill-yellow-400"
                        : "text-muted"
                    }`}
                  />
                ))}
              </div>

              {/* Comment */}
              <p className="text-muted-foreground text-sm leading-relaxed">
                "{testimonial.comment}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
