import React from 'react';

const ProgramOverview = () => {
  return (
    <div id="programa" className="relative flex flex-col w-full max-w-md md:max-w-4xl lg:max-w-5xl mx-auto shadow-sm bg-white overflow-hidden md:rounded-xl pb-0 md:pb-10">
      <h2 className="text-3xl md:text-4xl font-bold leading-tight px-6 text-center pb-6 pt-8 font-display text-slate-900">Programa Completo</h2>

      {/* Content wrapper for md: grid */}
      <div className="md:grid md:grid-cols-2 md:gap-8 md:px-8">
        
        {/* Day 1 Timeline */}
        <div className="px-6 md:px-0 mb-8 md:mb-0">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-slate-900 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm shrink-0">1</div>
            <h3 className="text-[22px] font-bold leading-tight tracking-tight text-slate-900">Día 1: Teoría & Fundamentos</h3>
          </div>

        <div className="grid grid-cols-[32px_1fr] gap-x-4">
          {/* Item 1 */}
          <div className="flex flex-col items-center gap-1 pt-2">
            <span className="material-symbols-outlined text-slate-500 text-[20px]">schedule</span>
            <div className="w-[2px] bg-slate-200 h-full min-h-[40px] grow rounded-full"></div>
          </div>
          <div className="flex flex-col py-2 pb-6">
            <p className="text-sm font-bold text-slate-900">9:00 AM</p>
            <p className="text-base font-bold leading-normal mt-1 text-slate-900">Introducción</p>
            <p className="text-slate-600 text-sm mt-1">Bienvenida y presentación del curso con Mike Salvatore.</p>
          </div>

          {/* Item 2 */}
          <div className="flex flex-col items-center gap-1">
            <div className="w-[2px] bg-slate-200 h-2 rounded-full"></div>
            <span className="material-symbols-outlined text-slate-500 text-[20px]">menu_book</span>
            <div className="w-[2px] bg-slate-200 h-full min-h-[40px] grow rounded-full"></div>
          </div>
          <div className="flex flex-col py-2 pb-6">
            <p className="text-sm font-bold text-slate-900">10:30 AM</p>
            <p className="text-base font-bold leading-normal mt-1 text-slate-900">Colorimetría Sin Secretos™</p>
            <p className="text-slate-600 text-sm mt-1">Teoría del color aplicada al cabello, neutralización y fondos de aclaración.</p>
          </div>

          {/* Item 3 */}
          <div className="flex flex-col items-center gap-1">
            <div className="w-[2px] bg-slate-200 h-2 rounded-full"></div>
            <span className="material-symbols-outlined text-slate-500 text-[20px]">science</span>
            <div className="w-[2px] bg-transparent h-full min-h-[20px] rounded-full"></div>
          </div>
          <div className="flex flex-col py-2 pb-2">
            <p className="text-sm font-bold text-slate-900">2:00 PM</p>
            <p className="text-base font-bold leading-normal mt-1 text-slate-900">Fundamentos de Decoloración</p>
            <p className="text-slate-600 text-sm mt-1">Técnicas base, formulación segura y cuidado de la fibra capilar.</p>
          </div>
        </div>
        </div>
        
        {/* Divider for mobile only */}
        <div className="w-full h-px bg-slate-200 mb-8 md:hidden"></div>
  
        {/* Day 2 Timeline */}
        <div className="px-6 md:px-0 mb-10 md:mb-0">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-slate-900 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm shrink-0">2</div>
            <h3 className="text-[22px] font-bold leading-tight tracking-tight text-slate-900">Día 2: Aplicación Práctica</h3>
          </div>

        <div className="grid grid-cols-[32px_1fr] gap-x-4">
          {/* Day 2 Item 1 */}
          <div className="flex flex-col items-center gap-1 pt-2">
            <span className="material-symbols-outlined text-slate-500 text-[20px]">light_mode</span>
            <div className="w-[2px] bg-slate-200 h-full min-h-[40px] grow rounded-full"></div>
          </div>
          <div className="flex flex-col py-2 pb-8">
            <p className="text-sm font-bold text-slate-900">9:00 AM</p>
            <p className="text-base font-bold leading-normal mt-1 text-slate-900">Técnica '8AM Sunblonde'</p>
            <p className="text-slate-600 text-sm mt-1 mb-3">Creación de rubios iluminados naturales con transiciones suaves.</p>
            <div className="rounded-lg overflow-hidden h-32 w-full bg-slate-200 relative shadow-sm border border-slate-200">
              <img src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80" alt="Sunblonde tech" className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Day 2 Item 2 */}
          <div className="flex flex-col items-center gap-1">
            <div className="w-[2px] bg-slate-200 h-2 rounded-full"></div>
            <span className="material-symbols-outlined text-slate-500 text-[20px]">brush</span>
            <div className="w-[2px] bg-transparent h-full min-h-[20px] rounded-full"></div>
          </div>
          <div className="flex flex-col py-2 pb-2">
            <p className="text-sm font-bold text-slate-900">2:00 PM</p>
            <p className="text-base font-bold leading-normal mt-1 text-slate-900">Sunrise Soft Highlights</p>
            <p className="text-slate-600 text-sm mt-1 mb-3">Técnica de mechas difuminadas para un efecto de aclarado sutil.</p>
            <div className="rounded-lg overflow-hidden h-32 w-full bg-slate-200 relative shadow-sm border border-slate-200">
              <img src="https://images.unsplash.com/photo-1595476108010-b4d1f10d5e43?auto=format&fit=crop&q=80" alt="Soft highlights" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
};

export default ProgramOverview;