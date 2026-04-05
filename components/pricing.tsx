import { KanjiAccent } from "./kanji-accent";
import { RevealOnScroll } from "./use-in-view";

const tiers = [
  {
    kanji: "起",
    name: "App Design",
    description: "Showcasing sleek, high-performance app designs tailored for impact.",
    price: "Starting from $1,999",
    features: [
      "Wireframes & prototypes",
      "User research & testing",
      "Responsive design system",
      "Unlimited revisions",
    ],
  },
  {
    kanji: "進",
    name: "Full App Build",
    description: "Building visually stunning, user-focused applications that elevate brands.",
    price: "Starting from $4,999",
    features: [
      "Full app development",
      "API integration",
      "Performance optimization",
      "30 days post-launch support",
    ],
    highlighted: true,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="w-full px-6 py-24 md:px-12 lg:px-24">
      <div className="max-w-4xl mx-auto flex flex-col gap-16">
        <RevealOnScroll>
          <div className="flex flex-col gap-2">
            <span className="text-muted tracking-widest text-sm font-medium">
              <KanjiAccent>価格</KanjiAccent> — PRICING
            </span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              Let's Grow Together.
            </h2>
          </div>
        </RevealOnScroll>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tiers.map((tier, i) => (
            <RevealOnScroll key={tier.name} delay={0.1 * i}>
              <div
                className={`border rounded-2xl p-8 flex flex-col gap-6 bg-card-bg transition-all duration-300 hover:-translate-y-1 ${
                  tier.highlighted
                    ? "border-accent/30 shadow-[0_0_30px_rgba(0,153,255,0.1)]"
                    : "border-[#222]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <KanjiAccent className="text-2xl">{tier.kanji}</KanjiAccent>
                  <h3 className="text-xl font-semibold">{tier.name}</h3>
                </div>
                <p className="text-muted text-sm leading-relaxed">{tier.description}</p>
                <span className="text-2xl font-bold">{tier.price}</span>
                <ul className="flex flex-col gap-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-muted">
                      <span className="text-accent font-bold mt-0.5">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={`mt-auto inline-flex items-center justify-center h-11 rounded-full text-sm font-medium transition-all px-8 ${
                    tier.highlighted
                      ? "bg-accent text-white hover:bg-[#0052cc] hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(0,153,255,0.3)]"
                      : "border border-[#222] hover:border-accent/30 hover:text-accent"
                  }`}
                >
                  Get Started Now
                </a>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
