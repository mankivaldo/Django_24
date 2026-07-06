import { useState } from 'react';

export default function Navbar() {
  // Cet état gère l'ouverture/fermeture du menu sur téléphone
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-slate-300 text-black shadow-md">
      <div className="max-w-10xl mx-auto px-4 sm:px-4 lg:px-8">
        <div className="flex justify-between h-10 items-center">
          
          {/* Logo / Nom de l'application */}
          <div className="flex-shrink-0 flex items-center">
            <span className="text-xl font-bold text-blue-500 tracking-wider">
              NoteApp
            </span>
          </div>
          {/* bar de recherche */}

          <div className='items-center'>
            <input className='form-control  border-cyan-400 border-2 rounded-lg px-2 py-1 placeholder:text-black' type='search' placeholder='Rechercher...'></input>
            <button className='bg-cyan-400 text-black px-2 py-1 rounded-lg ml-2 hover:bg-cyan-500 transition-colors'>Rechercher</button>
        
          </div>

          {/* Liens pour écrans d'ordinateurs (masqués sur mobile) */}
          <div className="hidden md:flex space-x-8 font-medium">
            <a href="#" className="text-black hover:text-black hover:border-b-2 hover:border-cyan-400 pb-1 transition-all">Mes Notes</a>
            <a href="#" className="text-black hover:text-black hover:border-b-2 hover:border-cyan-400 pb-1 transition-all">Créer</a>
            <a href="#" className="text-black hover:text-black hover:border-b-2 hover:border-cyan-400 pb-1 transition-all">Archives</a>
          </div>

          {/* Bouton Menu pour écrans mobiles (masqué sur ordinateur) */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-black hover:text-white focus:outline-none text-2xl transition-transform duration-200"
            >
              {isOpen ? '✕' : '☰'}
            </button>
          </div>

        </div>
      </div>

      {/* Menu déroulant pour Mobile (s'affiche uniquement si isOpen est vrai) */}
      {isOpen && (
        <div className="md:hidden bg-slate-800 px-4 pt-2 pb-4 space-y-2 border-t border-slate-700 animate-fadeIn">
          <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:bg-slate-700 hover:text-white">Mes Notes</a>
          <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:bg-slate-700 hover:text-white">Créer</a>
          <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:bg-slate-700 hover:text-white">Archives</a>
        </div>
      )}
    </nav>
  );
}
