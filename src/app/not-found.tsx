export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-ivory">
      <div className="text-center">
        <h1 className="text-6xl font-title mb-4">404</h1>
        <p className="text-xl text-gray-600 mb-6">Page non trouvée</p>
        <a
          href="/"
          className="inline-block bg-sage text-white px-6 py-3 rounded hover:opacity-90"
        >
          Retour à l'accueil
        </a>
      </div>
    </div>
  );
}
