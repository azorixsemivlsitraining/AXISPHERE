import { metaPresets } from "@/data/metaPresets";
import { motion } from "framer-motion";

export default function MetaPresetsSection() {
  return (
    <section
      id="seo-library"
      className="py-24 bg-secondary/40 dark:bg-luxury-950/60"
    >
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <span className="uppercase tracking-[0.3em] text-xs text-gold-500">
            SEO Playbook
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-foreground">
            Ready-to-launch meta titles and descriptions
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            Deploy this curated library of SEO-friendly page titles and
            descriptions across your web experiences to align luxury positioning
            with discoverability.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {metaPresets.map((preset, index) => (
            <motion.article
              key={preset.useCase}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="h-full rounded-3xl border border-border/60 bg-card/80 backdrop-blur-xs p-6 md:p-8 shadow-glow"
            >
              <p className="text-sm font-semibold tracking-wide text-gold-500 uppercase">
                {preset.useCase}
              </p>
              <h3 className="mt-4 text-xl md:text-2xl font-semibold text-foreground">
                {preset.title}
              </h3>
              <p className="mt-3 text-muted-foreground leading-relaxed text-base">
                {preset.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
