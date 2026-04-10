export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-violet-600 flex items-center justify-center text-white">
      <div className="text-center px-6">
        <h1 className="text-6xl font-bold mb-4">🎮 GameMind AI</h1>
        <p className="text-2xl mb-8">
          Transforme n’importe quel texte en mini-jeu instantanément
        </p>

        <div className="max-w-md mx-auto bg-white/10 backdrop-blur-lg rounded-3xl p-8">
          <p className="text-lg mb-6">
            Collez votre texte ici (bientôt avec IA !)
          </p>
          <textarea
            className="w-full h-40 bg-white/10 border border-white/30 rounded-2xl p-4 text-white placeholder:text-white/60 focus:outline-none"
            placeholder="Exemple : La photosynthèse est le processus par lequel les plantes..."
          />
          <button className="mt-6 w-full bg-white text-purple-600 font-bold py-4 rounded-2xl hover:bg-yellow-300 transition">
            ✨ Générer le mini-jeu (bientôt actif)
          </button>
        </div>

        <p className="mt-12 text-sm opacity-75">
          Phase 1 • MVP Web • Avril 2026
        </p>
      </div>
    </main>
  );
}
