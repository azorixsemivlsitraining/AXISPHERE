import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "What makes Axisphere's AI marketing approach unique?",
    answer:
      "We combine proprietary automation frameworks with luxury-focused creative direction, ensuring every campaign blends data-driven insights with polished brand storytelling.",
  },
  {
    question: "How quickly can we expect measurable campaign results?",
    answer:
      "Most clients see leading indicators such as improved engagement and lead velocity within the first 30 days, followed by compounding ROI as we fine-tune automations over subsequent quarters.",
  },
  {
    question: "Do your packages scale for enterprise teams?",
    answer:
      "Yes. Each package has modular add-ons for enterprise governance, marketing operations integrations, and multilingual customer journeys, allowing us to scale alongside your teams and territories.",
  },
  {
    question: "How does Axisphere integrate with our existing tech stack?",
    answer:
      "We perform a full audit of your CRM, analytics, and marketing automation platforms, then build secure connectors and workflows that enhance—not replace—your trusted tools.",
  },
  {
    question: "Can you support in-house marketing teams?",
    answer:
      "Absolutely. We operate as a strategic partner, providing AI copilots, dashboards, and enablement sessions so your internal team can execute confidently with continuous support.",
  },
  {
    question: "What kind of reporting and transparency do you provide?",
    answer:
      "Clients receive real-time dashboards plus executive summaries that outline growth metrics, budget efficiency, and recommended optimizations tailored to leadership stakeholders.",
  },
];

export default function FAQSection() {
  return (
    <section id="faq" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="uppercase tracking-[0.3em] text-xs text-gold-500"
          >
            Frequently Asked Questions
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl md:text-5xl font-bold text-foreground mt-4"
          >
            Everything you need to know about partnering with Axisphere
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 text-lg text-muted-foreground leading-relaxed"
          >
            From strategic onboarding to long-term optimization, these answers
            outline how we orchestrate intelligent, high-performing brand
            experiences across every touchpoint.
          </motion.p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq) => (
              <AccordionItem
                key={faq.question}
                value={faq.question}
                className="border border-border/60 rounded-2xl px-4 md:px-6"
              >
                <AccordionTrigger className="text-left text-lg md:text-xl font-semibold text-foreground hover:text-gold-500">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
