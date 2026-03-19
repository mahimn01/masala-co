import { notFound } from "next/navigation";
import { spices, getSpiceBySlug, getRelatedSpices } from "@/lib/spices";
import type { Metadata } from "next";
import SpiceDetailClient from "./SpiceDetailClient";

export function generateStaticParams() {
  return spices.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const spice = getSpiceBySlug(slug);
  if (!spice) return { title: "Not Found" };
  return {
    title: `${spice.name} — Masala Co`,
    description: spice.description,
  };
}

export default async function SpiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const spice = getSpiceBySlug(slug);
  if (!spice) notFound();

  const related = getRelatedSpices(slug, 3);

  return <SpiceDetailClient spice={spice} related={related} />;
}
