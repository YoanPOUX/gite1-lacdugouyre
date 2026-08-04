import Image from "next/image";
import Link from "next/link";

const previewImages = [
  { src: "/images/gallery-1.svg", alt: "Extérieur du gîte", offset: "md:mt-0" },
  { src: "/images/gallery-2.svg", alt: "Salon et séjour", offset: "md:mt-10" },
  { src: "/images/gallery-6.svg", alt: "Vue sur le Lac du Gouyre", offset: "md:-mt-4" },
];

export function GalleryPreview() {
  return (
    <div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {previewImages.map((image) => (
          <div key={image.src} className={`relative aspect-[4/3] border border-walnut/15 ${image.offset}`}>
            <Image src={image.src} alt={image.alt} fill className="object-cover" />
          </div>
        ))}
      </div>
      <Link href="/gite" className="label-mono mt-6 inline-flex items-center gap-2 text-water hover:text-gold">
        Voir toutes les photos <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}

const fullGallery = [
  { src: "/images/gallery-1.svg", alt: "Extérieur du gîte" },
  { src: "/images/gallery-2.svg", alt: "Salon et séjour" },
  { src: "/images/gallery-3.svg", alt: "Chambre" },
  { src: "/images/gallery-4.svg", alt: "Cuisine" },
  { src: "/images/gallery-5.svg", alt: "Terrasse" },
  { src: "/images/gallery-6.svg", alt: "Vue sur le Lac du Gouyre" },
];

export function GalleryFull() {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
      {fullGallery.map((image, i) => (
        <div
          key={image.src}
          className={`relative aspect-square border border-walnut/15 ${i % 2 === 1 ? "md:mt-6" : ""}`}
        >
          <Image src={image.src} alt={image.alt} fill className="object-cover" />
        </div>
      ))}
    </div>
  );
}
