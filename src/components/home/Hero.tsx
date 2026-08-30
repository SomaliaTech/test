import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle } from "lucide-react";

export function Hero() {
  const t = useTranslations();

  return (
    <section className="relative min-h-screen flex items-center pt-20">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
              <span className="block">{t("hero.title_line1")}</span>
              <span className="block">{t("hero.title_line2")}</span>
              <span className="block text-primary">{t("hero.title_line3")}</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl">
              {t("hero.subtitle")}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button size="lg" className="group">
                {t("hero.cta_primary")}
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg">
                {t("hero.cta_secondary")}
              </Button>
            </div>

            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span>{t("hero.availability")}</span>
            </div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Main card */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl border border-border p-6">
                <div className="space-y-4">
                  {/* Website preview */}
                  <div className="bg-background rounded-lg border border-border p-4 shadow-sm">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-3 h-3 rounded-full bg-red-400" />
                      <div className="w-3 h-3 rounded-full bg-yellow-400" />
                      <div className="w-3 h-3 rounded-full bg-green-400" />
                    </div>
                    <div className="space-y-2">
                      <div className="h-2 bg-muted rounded w-3/4" />
                      <div className="h-2 bg-muted rounded w-1/2" />
                    </div>
                  </div>

                  {/* Mobile app preview */}
                  <div className="flex gap-4">
                    <div className="flex-1 bg-background rounded-lg border border-border p-3 shadow-sm">
                      <div className="h-2 bg-muted rounded w-2/3 mb-2" />
                      <div className="h-8 bg-primary/20 rounded" />
                    </div>
                    <div className="flex-1 bg-background rounded-lg border border-border p-3 shadow-sm">
                      <div className="h-2 bg-muted rounded w-1/2 mb-2" />
                      <div className="flex gap-1">
                        <div className="h-6 w-6 bg-secondary rounded" />
                        <div className="h-6 w-6 bg-secondary rounded" />
                        <div className="h-6 w-6 bg-secondary rounded" />
                      </div>
                    </div>
                  </div>

                  {/* Dashboard preview */}
                  <div className="bg-background rounded-lg border border-border p-4 shadow-sm">
                    <div className="flex justify-between mb-3">
                      <div className="h-2 bg-muted rounded w-1/4" />
                      <div className="h-2 bg-muted rounded w-1/4" />
                    </div>
                    <div className="flex gap-2">
                      <div className="h-16 flex-1 bg-primary/10 rounded" />
                      <div className="h-16 flex-1 bg-secondary/20 rounded" />
                      <div className="h-16 flex-1 bg-accent/30 rounded" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating elements */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-4 -right-4 bg-background rounded-lg border border-border shadow-lg p-3"
              >
                <div className="text-xs font-medium">API</div>
                <div className="text-[10px] text-muted-foreground">Connected</div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                className="absolute -bottom-4 -left-4 bg-background rounded-lg border border-border shadow-lg p-3"
              >
                <div className="text-xs font-medium">Analytics</div>
                <div className="text-[10px] text-green-500">+24%</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
