"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-ivory">
      <div className="text-center">
        <h1 className="text-4xl font-title mb-4">Oups ! Une erreur est survenue</h1>
        <p className="text-gray-600 mb-6">
          {error.message || "Une erreur inattendue s'est produite"}
        </p>
        <button
          onClick={() => reset()}
          className="bg-sage text-white px-6 py-3 rounded hover:opacity-90"
        >
          Réessayer
        </button>
      </div>
    </div>
  );
}
