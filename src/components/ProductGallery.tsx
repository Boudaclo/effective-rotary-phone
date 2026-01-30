import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function ProductGallery({ images }: { images: string[] }) {
  const [active, setActive] = useState(0);

  if (!images || images.length === 0) {
    return (
      <div className="h-64 bg-gray-100 flex items-center justify-center">
        <p className="text-gray-400">Image non disponible</p>
      </div>
    );
  }

  return (
    <div>
      <motion.div key={images[active]} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="relative w-full h-96 mb-4 rounded overflow-hidden bg-gray-100">
        <Image src={images[active]} alt={`Image ${active + 1}`} fill className="object-cover" sizes="100vw" priority />
      </motion.div>

      <div className="grid grid-cols-4 gap-2">
        {images.map((src, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={src} src={src} alt={`Thumb ${i + 1}`} className={`h-20 object-cover rounded cursor-pointer border ${i === active ? 'ring-2 ring-sage' : ''}`} onClick={() => setActive(i)} />
        ))}
      </div>
    </div>
  );
}