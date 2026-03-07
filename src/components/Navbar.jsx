import React, { useState } from 'react';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <header className="w-full sticky top-0 z-50 bg-white/90 backdrop-blur-sm border-b border-slate-200 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          <div className="flex items-center sm:hidden">
            <button
              onClick={toggleMenu}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-slate-500 hover:bg-slate-100 focus:outline-none"
              aria-expanded={isMobileMenuOpen ? "true" : "false"}
            >
              <span className="sr-only">Open main menu</span>
              <span className="material-icons">{isMobileMenuOpen ? 'close' : 'menu'}</span>
            </button>
          </div>

          <div className="flex-shrink-0 flex items-center justify-center flex-1 sm:justify-start">
            <span className="font-display font-bold text-xl tracking-wider uppercase text-slate-900">Mike Salvatore</span>
          </div>

          <nav className="hidden sm:flex space-x-8">
            <a href="#problema" className="text-slate-500 hover:text-slate-900 inline-flex items-center px-1 pt-1 border-b-2 border-transparent hover:border-slate-300 text-sm font-semibold tracking-widest uppercase transition-colors">
              Masterclass
            </a>
            <a href="#programa" className="text-slate-500 hover:text-slate-900 inline-flex items-center px-1 pt-1 border-b-2 border-transparent hover:border-slate-300 text-sm font-semibold tracking-widest uppercase transition-colors">
              Programa
            </a>
            <a href="#inversion" className="text-slate-500 hover:text-slate-900 inline-flex items-center px-1 pt-1 border-b-2 border-transparent hover:border-slate-300 text-sm font-semibold tracking-widest uppercase transition-colors">
              Inversión
            </a>
            <a href="#reservar" className="text-primary inline-flex items-center px-1 pt-1 border-b-2 border-primary text-sm font-semibold tracking-widest uppercase">
              Reserva
            </a>
          </nav>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div className={`${isMobileMenuOpen ? 'block' : 'hidden'} sm:hidden bg-white border-b border-slate-200 shadow-lg absolute w-full left-0`}>
        <div className="pt-2 pb-4 space-y-1">
          <a
            href="#problema"
            onClick={closeMenu}
            className="block pl-4 pr-4 py-3 border-l-4 border-transparent text-base font-semibold text-slate-600 hover:text-slate-800 hover:bg-slate-50 hover:border-slate-300 transition-colors uppercase tracking-widest"
          >
            Masterclass
          </a>
          <a
            href="#programa"
            onClick={closeMenu}
            className="block pl-4 pr-4 py-3 border-l-4 border-transparent text-base font-semibold text-slate-600 hover:text-slate-800 hover:bg-slate-50 hover:border-slate-300 transition-colors uppercase tracking-widest"
          >
            Programa
          </a>
          <a
            href="#inversion"
            onClick={closeMenu}
            className="block pl-4 pr-4 py-3 border-l-4 border-transparent text-base font-semibold text-slate-600 hover:text-slate-800 hover:bg-slate-50 hover:border-slate-300 transition-colors uppercase tracking-widest"
          >
            Inversión
          </a>
          <a
            href="#reservar"
            onClick={closeMenu}
            className="block pl-4 pr-4 py-3 border-l-4 border-primary text-base font-semibold text-primary bg-slate-50 uppercase tracking-widest"
          >
            Reserva
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;