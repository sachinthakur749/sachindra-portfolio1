"use client";

import { useState } from "react";
import { KanjiAccent } from "./kanji-accent";
import { RevealOnScroll } from "./use-in-view";

const faqs = [
  {
    question: "What services do you offer?",
    answer:
      "I specialize in web design, branding, UI/UX, and app development, creating modern, user-friendly experiences tailored to your needs.",
  },
  {
    question: "How do I start working with you?",
    answer:
      "Start by reaching out through the contact page. We'll discuss your project, goals, and ideas to find the best path forward.",
  },
  {
    question: "What development tools do you use?",
    answer:
      "I use React Native, Flutter, Next.js, TypeScript, and Figma. For backend services, I work with Node.js, Python, and cloud services.",
  },
  {
    question: "How long does a project take?",
    answer:
      "Timelines vary by scope. A simple app might take 4-6 weeks, while a complex platform could take 3+ months. We'll define a clear timeline during the discovery phase.",
  },
  {
    question: "Do you provide revisions?",
    answer:
      "Yes. All packages include at least two rounds of revisions. Additional rounds can be added as needed, with transparent pricing upfront.",
  },
  {
    question: "What industries do you work with?",
    answer:
      "I work across diverse industries including education, e-commerce, healthcare, startups, and enterprise — tailoring solutions to each sector's unique needs.",
  },
  {
    question: "Do you offer development services?",
    answer:
      "Yes. Beyond design, I offer full-stack development including API integration, database design, deployment, and ongoing maintenance.",
  },
  {
    question: "What is your pricing structure?",
    answer:
      "Pricing varies by project scope. I offer fixed-price packages for common project types and custom quotes for complex or ongoing work. All pricing is transparent.",
  },
  {
    question: "Can you redesign my existing app?",
    answer:
      "Absolutely. I can revamp your existing application — improving the UI, updating the UX, or migrating to modern frameworks for better performance.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="w-full px-6 py-24 md:px-12 lg:px-24 bg-section-bg">
      <div className="max-w-4xl mx-auto flex flex-col">
        <RevealOnScroll>
          <div className="flex flex-col gap-2 mb-8">
            <span className="text-muted/20 text-sm font-medium tracking-widest">
              <KanjiAccent>質問</KanjiAccent> — FAQ
            </span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              Questions, Answers.
            </h2>
            <p className="text-muted text-base">
              Get quick answers to your most pressing questions.
            </p>
          </div>
        </RevealOnScroll>
        <RevealOnScroll delay={0.15} className="flex flex-col border border-[#222] rounded-2xl overflow-hidden bg-card-bg">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-[#222] last:border-b-0">
              <button
                className="w-full py-5 px-6 flex items-center justify-between text-left cursor-pointer transition-colors hover:bg-[#161616]"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span className="text-sm font-medium">{faq.question}</span>
                <span className="text-lg text-muted/50 ml-4 shrink-0 font-mono w-6 text-center">
                  {openIndex === i ? "−" : "+"}
                </span>
              </button>
              <div className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === i ? 'max-h-48 pb-5 px-6' : 'max-h-0'}`}>
                <p className="text-muted text-sm leading-relaxed">{faq.answer}</p>
              </div>
            </div>
          ))}
        </RevealOnScroll>
      </div>
    </section>
  );
}
