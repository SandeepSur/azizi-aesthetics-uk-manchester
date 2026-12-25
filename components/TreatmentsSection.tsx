import { TREATMENTS } from "@/data/services";
import { SiteImage } from "@/components/SiteImage";
import { TreatmentsInteractive } from "@/components/TreatmentsInteractive";

export function TreatmentsSection() {
  const desktopImages = TREATMENTS.map((treatment) => (
    <SiteImage
      key={treatment.slug}
      filename={treatment.image}
      alt={treatment.alt}
      aspectClass="aspect-[4/5]"
      sizes="400px"
      shape="arch"
      fallbackBg="blush"
    />
  ));

  const mobileImages = TREATMENTS.map((treatment) => (
    <SiteImage
      key={treatment.slug}
      filename={treatment.image}
      alt={treatment.alt}
      aspectClass="aspect-square"
      sizes="(max-width: 640px) 100vw, 50vw"
      shape="rounded"
      fallbackBg="blush"
      className="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
    />
  ));

  return (
    <TreatmentsInteractive
      treatments={TREATMENTS}
      desktopImages={desktopImages}
      mobileImages={mobileImages}
    />
  );
}
