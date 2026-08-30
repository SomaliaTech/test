import { notFound, redirect } from "next/navigation";

export function generateStaticParams() {
  return [{ locale: "so" }, { locale: "en" }];
}

export default async function RootPage({
  params,
}: {
  params: Promise<{ locale?: string }>;
}) {
  const { locale } = await params;
  
  if (!locale || locale === "root") {
    redirect("/so");
  }

  notFound();
}
