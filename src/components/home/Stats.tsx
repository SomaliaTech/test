"use client";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";

const statsConfig = [
  { value: "50+", key: "projects" },
  { value: "20+", key: "businesses" },
  { value: "10+", key: "industries" },
  { value: "5+", key: "years" },
];

export function Stats() {
  const t = useTranslations();

  return (
    <section className="py-12 md:py-16 border-y border-border bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {statsConfig.map((stat, index) => (
            <motion.div
              key={stat.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-2">
                {stat.value}
              </div>
              <div className="text-sm md:text-base text-muted-foreground">
                {t(`stats.${stat.key}`)}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
