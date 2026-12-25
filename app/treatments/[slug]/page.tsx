import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { TreatmentPageTemplate } from "@/components/TreatmentPageTemplate";
import { TREATMENTS } from "@/data/services";

export function generateStaticParams() {
  return TREATMENTS.map((treatment) => ({
    slug: treatment.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const treatment = TREATMENTS.find((item) => item.slug === slug);

  if (!treatment) {
    return {
      title: "Treatment | Azizi Aesthetics & Laser in Manchester",
    };
  }

  return {
    title: `${treatment.name} | Azizi Aesthetics & Laser in Manchester`,
    description: treatment.cardLine,
  };
}

export default async function TreatmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const treatment = TREATMENTS.find((item) => item.slug === slug);

  if (!treatment) {
    notFound();
  }

  return (
    <>
      <Header activePath={`/treatments/${treatment.slug}`} />
      <main>
        <TreatmentPageTemplate treatment={treatment} />
      </main>
      <Footer />
    </>
  );
}
