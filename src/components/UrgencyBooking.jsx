import React from 'react';

const UrgencyBooking = () => {
  return (
    <div className="w-full flex justify-center py-16 bg-slate-100/50 dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-800">
      <div className="w-full max-w-[480px] flex flex-col relative shadow-2xl rounded-2xl bg-white dark:bg-[#151515] overflow-hidden border border-slate-200 dark:border-slate-800">

        {/* Top Header */}
        <div className="flex items-center p-4 justify-between bg-white/90 dark:bg-[#151515]/90 backdrop-blur-md z-10 border-b border-slate-100 dark:border-slate-800">
          <div className="flex size-10 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white cursor-default">
            <span className="material-symbols-outlined text-xl text-primary">campaign</span>
          </div>
          <h2 className="text-base font-bold leading-tight flex-1 text-center pr-10 uppercase tracking-widest text-slate-900 dark:text-white">Pre-reservación</h2>
        </div>

        <div className="flex-1 flex flex-col pt-6 pb-10">
          {/* Header Image */}
          <div
            className="mx-4 h-32 rounded-xl bg-cover bg-center mb-6 relative overflow-hidden shadow-inner"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80')" }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#151515] via-transparent to-transparent"></div>
          </div>

          {/* Urgency Section */}
          <div className="flex flex-col items-center px-6 text-center mb-8">
            <div className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-red-100 dark:bg-red-900/30 text-primary text-xs font-bold uppercase tracking-wider mb-4 border border-red-200 dark:border-red-900/50">
              <span className="material-symbols-outlined text-[14px] mr-1">local_fire_department</span>
              Alta Demanda
            </div>

            <h1 className="text-[28px] font-extrabold leading-tight tracking-tight mb-6 text-slate-900 dark:text-white">
              ÚLTIMOS CUPOS DISPONIBLES
            </h1>

            <div className="w-full bg-slate-50 dark:bg-slate-800 p-5 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
              <div className="flex gap-4 justify-between mb-3 items-end">
                <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">Cupos confirmados</p>
                <p className="text-lg font-bold text-slate-900 dark:text-white">22<span className="text-sm font-normal text-slate-500">/25</span></p>
              </div>

              <div className="h-3 w-full rounded-full bg-slate-200 dark:bg-slate-900 overflow-hidden mb-3 relative">
                <div className="h-full rounded-full bg-primary absolute left-0 top-0 transition-all duration-1000 ease-out" style={{ width: '88%' }}></div>
              </div>

              <p className="text-primary font-bold text-sm flex items-center justify-center gap-1 animate-pulse">
                <span className="material-symbols-outlined text-[18px]">warning</span>
                Solo quedan 3 cupos
              </p>
            </div>
          </div>

          {/* CTA Section */}
          <div className="px-6 py-4" id="reservar">
            <button className="w-full flex items-center justify-center gap-3 py-4 px-6 bg-primary hover:bg-red-700 text-white rounded-xl shadow-lg shadow-primary/30 transition-transform active:scale-95 group">
              <span className="material-symbols-outlined text-2xl group-hover:rotate-12 transition-transform">chat</span>
              <span className="font-bold text-[15px] tracking-wide">QUIERO MI CUPO - HABLAR CON ASESOR</span>
            </button>
            <p className="text-center text-xs text-slate-500 dark:text-slate-400 mt-4">
              Respuesta en menos de 5 minutos
            </p>
          </div>

          <hr className="mx-6 border-slate-200 dark:border-slate-800 my-6" />

          {/* Benefits Section */}
          <div className="px-6 flex flex-col gap-5">
            <h3 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">stars</span>
              Beneficios de reservar ahora
            </h3>

            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3 bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm transition-shadow hover:shadow-md">
                <div className="flex-shrink-0 size-8 rounded-full bg-red-50 dark:bg-red-900/20 flex items-center justify-center text-primary mt-0.5">
                  <span className="material-symbols-outlined text-[18px]">credit_card</span>
                </div>
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white text-sm mb-0.5">Acceso a cuotas disponibles</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">Facilidades de pago exclusivas para quienes reserven su cupo hoy mismo.</p>
                </div>
              </li>
              <li className="flex items-start gap-3 bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm transition-shadow hover:shadow-md">
                <div className="flex-shrink-0 size-8 rounded-full bg-red-50 dark:bg-red-900/20 flex items-center justify-center text-primary mt-0.5">
                  <span className="material-symbols-outlined text-[18px]">flight_takeoff</span>
                </div>
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white text-sm mb-0.5">Asesoría en traslados</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">Soporte logístico para estilistas viajando desde otras ciudades.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UrgencyBooking;