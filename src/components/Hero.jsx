import React, { useState, useEffect } from 'react';

const Hero = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 5,
    hours: 12,
    minutes: 45,
    seconds: 30,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev;
        seconds--;
        if (seconds < 0) {
          seconds = 59;
          minutes--;
          if (minutes < 0) {
            minutes = 59;
            hours--;
            if (hours < 0) {
              hours = 23;
              days--;
            }
          }
        }
        return { days, hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative pt-12 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl w-full mx-auto flex flex-col items-center text-center">
      <div className="inline-flex items-center space-x-2 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest text-primary mb-8 border border-slate-200 dark:border-slate-700">
        <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
        <span>Masterclass Internacional</span>
      </div>

      <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-black tracking-tight mb-6 leading-none text-slate-900 dark:text-white">
        SECRETLESS<br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-900 to-slate-500 dark:from-white dark:to-slate-400">COLORIMETRY™</span>
      </h1>

      <p className="mt-4 max-w-2xl mx-auto text-xl md:text-2xl font-medium text-slate-600 dark:text-slate-400 mb-10">
        Método que duplicará el valor de tus servicios de colorimetría.
      </p>

      {/* Countdown Timer */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm mb-12 w-full max-w-md">
        <p className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">La clase comienza en:</p>
        <div className="flex justify-center space-x-4">
          <div className="flex flex-col items-center">
            <span className="text-3xl font-display font-bold text-primary">{timeLeft.days.toString().padStart(2, '0')}</span>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase mt-1">Días</span>
          </div>
          <span className="text-2xl font-bold text-slate-300 dark:text-slate-700 self-start">:</span>
          <div className="flex flex-col items-center">
            <span className="text-3xl font-display font-bold text-primary">{timeLeft.hours.toString().padStart(2, '0')}</span>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase mt-1">Horas</span>
          </div>
          <span className="text-2xl font-bold text-slate-300 dark:text-slate-700 self-start">:</span>
          <div className="flex flex-col items-center">
            <span className="text-3xl font-display font-bold text-primary">{timeLeft.minutes.toString().padStart(2, '0')}</span>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase mt-1">Min</span>
          </div>
          <span className="text-2xl font-bold text-slate-300 dark:text-slate-700 self-start">:</span>
          <div className="flex flex-col items-center">
            <span className="text-3xl font-display font-bold text-primary">{timeLeft.seconds.toString().padStart(2, '0')}</span>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase mt-1">Seg</span>
          </div>
        </div>
      </div>

      <a href="#reservar" className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold rounded-full text-white bg-primary hover:bg-red-700 transition-colors shadow-lg hover:shadow-xl w-full sm:w-auto">
        RESERVAR MI CUPO AHORA
        <span className="material-icons ml-2 text-xl">arrow_forward</span>
      </a>
      <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">Cupos limitados. Acceso gratuito.</p>
    </section>
  );
};

export default Hero;