import { KanjiAccent } from "./kanji-accent";
import { RevealOnScroll } from "./use-in-view";

const testimonials = [
  {
    author: "Will Smith",
    role: "Harper Education",
    rating: "5.0",
    quote:
      "The designs exceeded our expectations! Every element felt purposeful, creating a seamless and visually stunning brand identity.",
  },
  {
    author: "Ikta Sollork",
    role: "PARAL CEO",
    rating: "4.7",
    quote:
      "Working with this process was effortless. The vision was understood perfectly, and the designs truly represent my brand.",
  },
  {
    author: "Liloch",
    role: "AIO Founder",
    rating: "5.0",
    quote:
      "Exceptional creativity and attention to detail! The final product not only looks great but also enhances user engagement.",
  },
  {
    author: "Diane Swag",
    role: "Swag Studio",
    rating: "5.0",
    quote:
      "A game-changing experience! The design process was smooth, collaborative, and resulted in a brand presence we're proud of.",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="w-full px-6 py-24 md:px-12 lg:px-24 bg-section-bg">
      <div className="max-w-6xl mx-auto flex flex-col gap-16">
        <RevealOnScroll>
          <div className="flex flex-col gap-2">
            <span className="text-muted/20 text-sm font-medium tracking-widest">
              <KanjiAccent>信頼</KanjiAccent> — TESTIMONIALS
            </span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              Clients Love Me.
            </h2>
            <p className="text-muted text-base">
              Trusted by 100+ happy clients, adding $250M+ in revenue.
            </p>
          </div>
        </RevealOnScroll>
        {/* Stats */}
        <RevealOnScroll delay={0.1} className="grid grid-cols-3 gap-8">
          <div className="flex flex-col gap-1 items-center text-center">
            <span className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">100+</span>
            <span className="text-muted text-sm">Happy Clients</span>
          </div>
          <div className="flex flex-col gap-1 items-center text-center">
            <span className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">$250M+</span>
            <span className="text-muted text-sm">Revenue Added</span>
          </div>
          <div className="flex flex-col gap-1 items-center text-center">
            <span className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">4.8</span>
            <span className="text-muted text-sm">Average Rating</span>
          </div>
        </RevealOnScroll>
        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {testimonials.map((t, i) => (
            <RevealOnScroll key={i} delay={0.15 + i * 0.1}>
              <div
                className="border border-[#222] rounded-2xl p-6 flex flex-col gap-4 bg-card-bg transition-all duration-300 hover:border-accent/15 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,153,255,0.08)]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#0e66ff]/10 flex items-center justify-center text-sm font-bold text-accent">
                    {t.author.charAt(0)}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold">{t.author}</span>
                    <span className="text-xs text-muted">{t.role}</span>
                  </div>
                </div>
                <p className="text-muted text-sm leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-center gap-2 pt-1">
                  {Array.from({ length: 5 }, (_, j) => (
                    <span key={j} className="text-accent text-sm">★</span>
                  ))}
                  <span className="text-xs text-muted ml-1 font-mono">{t.rating}</span>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
