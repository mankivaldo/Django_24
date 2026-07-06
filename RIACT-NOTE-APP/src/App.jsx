import Navbar from './components/Navbar';

function App() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      {/* Ton composant Navbar est appelé ici */}
      <Navbar />
      
      {/* Reste du contenu de ton application à venir */}
      <main className="max-w-7xl mx-auto p-6">
        <h1 className="text-2xl font-bold text-center mt-10">
          Bienvenue dans ton application de notes !
        </h1>
      </main>
    </div>
  );
}

export default App;
