import { useTranslations } from "next-intl";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const projectsData = [
  {
    slug: "hingaad",
    name: "Hingaad",
    category: "Education Platform",
    description: "Online learning platform for Somali students",
    technologies: ["Next.js", "Node.js", "MongoDB"],
    isDemo: true,
  },
  {
    slug: "kasmal",
    name: "Kasmal",
    category: "Digital Agency Platform",
    description: "Complete agency management system",
    technologies: ["React", "NestJS", "PostgreSQL"],
    isDemo: true,
  },
  {
    slug: "exampleshop",
    name: "ExampleShop",
    category: "E-commerce Platform",
    description: "Full-featured online store with payment integration",
    technologies: ["Next.js", "Stripe", "Prisma"],
    isDemo: true,
  },
  {
    slug: "restaurant-pos",
    name: "Restaurant POS",
    category: "Business Management System",
    description: "Point of sale and inventory management",
    technologies: ["React", "Express", "MySQL"],
    isDemo: true,
  },
];

export function FeaturedWork() {
  const t = useTranslations();

  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex justify-between items-end mb-12"
        >
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {t("work.heading")}
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl">
              Selected projects showcasing our expertise in building digital products.
            </p>
          </div>
          <Link
            href="/work"
            className="hidden sm:flex items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            View all work
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projectsData.map((project, index) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link
                href={`/work/${project.slug}`}
                className="group block rounded-xl overflow-hidden border border-border bg-card hover:border-primary/50 transition-all duration-300"
              >
                {/* Project Image Placeholder */}
                <div className="aspect-video bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-background/80 flex items-center justify-center">
                      <span className="text-2xl font-bold text-primary">
                        {project.name.charAt(0)}
                      </span>
                    </div>
                  </div>
                  {project.isDemo && (
                    <div className="absolute top-3 right-3 px-2 py-1 bg-background/90 rounded text-xs text-muted-foreground">
                      Demo Project
                    </div>
                  )}
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <div className="text-sm text-primary font-medium mb-2">
                    {project.category}
                  </div>
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-muted rounded text-xs text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 text-sm font-medium text-primary">
                    View case study
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Mobile view all link */}
        <div className="sm:hidden mt-8 text-center">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            View all work
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
