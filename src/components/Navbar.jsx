import React from 'react';

const Navbar = () => {
  return (
    <header className="w-full sticky top-0 z-50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          <div className="flex items-center sm:hidden">
            <button
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              <span className="material-icons">menu</span>
            </button>
          </div>

          <div className="flex-shrink-0 flex items-center justify-center flex-1 sm:justify-start">
            <span className="font-display font-bold text-xl tracking-wider uppercase text-slate-900 dark:text-white">Mike Salvatore</span>
          </div>

          <nav className="hidden sm:flex space-x-8">
            <a href="#" className="text-slate-900 dark:text-white inline-flex items-center px-1 pt-1 border-b-2 border-primary text-sm font-semibold tracking-widest uppercase">
              Masterclass
            </a>
            <a href="#" className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-sm font-semibold tracking-widest uppercase transition-colors">
              Programas
            </a>
            <a href="#" className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-sm font-semibold tracking-widest uppercase transition-colors">
              Testimonios
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navbar;