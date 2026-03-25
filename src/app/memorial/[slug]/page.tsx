import fs from "fs";
import path from "path";
import { notFound } from "next/navigation";
import { DeadApi } from "@/types";
import MemorialPageClient from "@/components/MemorialPageClient";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function MemorialPage({ params }: Props) {
  const { slug } = await params;
  const deadApisPath = path.join(process.cwd(), "data/seed/dead-apis.json");
  const deadApis: DeadApi[] = JSON.parse(fs.readFileSync(deadApisPath, "utf8"));
  const api = deadApis.find((a) => a.slug === slug);

  if (!api) {
    notFound();
  }

  return <MemorialPageClient api={api} />;
}
