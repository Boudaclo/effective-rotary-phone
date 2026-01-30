import Image from "next/image";

export default function ProductGallery({ images }: { images: string[] }) {
  if (!images || images.length === 0) {
    return (
      <div className="h-64 bg-gray-100 flex items-center justify-center">
        <p className="text-gray-400">Image non disponible</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-2">
      {images.map((src) => (
        <div key={src} className="relative w-full h-64">
          <Image
            src={src}
            alt="Produit"
            fill
            className="object-cover rounded"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
        </div>
      ))}
    </div>
  );
}