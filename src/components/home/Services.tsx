"use client";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Globe,
  Smartphone,
  ShoppingCart,
  Code,
  Palette,
  Cog,
} from "lucide-react";

const servicesData = [
  {
    slug: "web-development",
    icon: Globe,
    titleKey: "web_development.title",
    descriptionKey: "web_development.description",
  },
  {
    slug: "mobile-apps",
    icon: Smartphone,
    titleKey: "mobile_apps.title",
    descriptionKey: "mobile_apps.description",
  },
  {
    slug: "ecommerce",
    icon: ShoppingCart,
    titleKey: "ecommerce.title",
    descriptionKey: "ecommerce.description",
  },
  {
    slug: "custom-software",
    icon: Code,
    titleKey: "custom_software.title",
    descriptionKey: "custom_software.description",
  },
  {
    slug: "ui-ux-design",
    icon: Palette,
    titleKey: "ui_ux_design.title",
    descriptionKey: "ui_ux_design.description",
  },
  {
    slug: "business-automation",
    icon: Cog,
    titleKey: "business_automation.title",
    descriptionKey: "business_automation.description",
  },
];

export function Services() {
  const t = useTranslations();

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t("services.heading")}
          </h2>
          <p className="text-muted-foreground text-lg">{t("hero.subtitle")}</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link
                  href={`/services/${service.slug}`}
                  className="group block p-6 rounded-xl border border-border bg-card hover:border-primary/50 transition-all duration-300 hover:shadow-lg"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                    {t(`services.items.${service.titleKey}`)}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {t(`services.items.${service.descriptionKey}`)}
                  </p>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
