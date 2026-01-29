import Link from "next/link";

export default function Home() {
  return (
    <section>
      <header className="mb-12">
        <h1 className="text-4xl font-title">Maison Luxe</h1>
        <p className="mt-4 text-lg">Sélection d'articles d'exception.</p>
      </header>

      <Link href="/products" className="inline-block bg-sage text-white px-6 py-3 rounded">Voir la collection</Link>
    </section>
  );
}