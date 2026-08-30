import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/data/projects";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function WorkSlugPage({ params }: PageProps) {
  const { slug } = await params;
  
  const project = projects.find((p) => p.slug === slug);
  
  if (!project) {
    notFound();
  }

  return (
    <div className="py-20">
      <div className="container mx-auto px-4 md:px-6">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to work
        </Link>

        <div className="max-w-4xl">
          <div className="mb-12">
            <div className="text-primary font-medium mb-2">
              {typeof project.category === 'object' ? project.category.en : project.category}
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{project.name}</h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              {typeof project.description === 'object' ? project.description.en : project.description}
            </p>
          </div>

          <div className="aspect-video bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 rounded-xl mb-12 flex items-center justify-center">
            <div className="w-24 h-24 rounded-full bg-background/80 flex items-center justify-center">
              <span className="text-4xl font-bold text-primary">
                {project.name.charAt(0)}
              </span>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div>
              <div className="text-sm text-muted-foreground mb-1">Client</div>
              <div className="font-medium">{project.client}</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground mb-1">Industry</div>
              <div className="font-medium">{project.industry}</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground mb-1">Services</div>
              <div className="font-medium">{project.services.join(", ")}</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground mb-1">Technologies</div>
              <div className="font-medium">{project.technologies.join(", ")}</div>
            </div>
          </div>

          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-4">The challenge</h2>
            <p className="text-muted-foreground leading-relaxed">
              {typeof project.description === 'object' ? project.description.en : project.description}
              This demo project showcases our approach to building modern digital products.
            </p>
          </div>

          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Key features</h2>
            <ul className="grid sm:grid-cols-2 gap-3">
              {project.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Technology stack</h2>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span key={tech} className="px-3 py-1 bg-muted rounded-full text-sm">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="border-t pt-12 text-center">
            <h2 className="text-2xl font-bold mb-4">Have a similar project?</h2>
            <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-md hover:bg-primary/90">
              Start a project →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
