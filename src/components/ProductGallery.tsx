export default function ProductGallery({ images }: { images: string[] }) {
  if (!images || images.length === 0) return <div className="h-64 bg-gray-100 flex items-center justify-center">No image</div>;
  return (
    <div className="grid grid-cols-2 gap-2">
      {images.map((src) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={src} src={src} alt="product" className="w-full h-64 object-cover rounded" />
      ))}
    </div>
  );
}