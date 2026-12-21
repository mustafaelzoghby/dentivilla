import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TREATMENTS } from "@/lib/clinic-data";
import { TreatmentDetailView } from "@/components/views/treatment-detail-view";

export function generateStaticParams() {
  return TREATMENTS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const treatment = TREATMENTS.find((t) => t.slug === slug);
  if (!treatment) return {};
  return {
    title: treatment.titleEn,
    description: treatment.shortEn,
  };
}

export default async function TreatmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const treatment = TREATMENTS.find((t) => t.slug === slug);
  if (!treatment) notFound();
  return <TreatmentDetailView treatment={treatment} />;
}
