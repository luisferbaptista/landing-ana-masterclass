import React from 'react';

const PricingFAQ = () => {
  return (
    <div className="w-full flex flex-col items-center">
      <section className="px-4 py-16 w-full max-w-4xl mx-auto">
        <h2 className="font-display text-3xl font-bold mb-8 text-center text-slate-900 dark:text-white">Inversión</h2>

        <div className="flex flex-col md:flex-row gap-6 justify-center items-stretch">

          {/* Online Tier */}
          <div className="flex-1 border border-slate-200 dark:border-slate-800 rounded-xl p-6 bg-white dark:bg-slate-900 shadow-sm flex flex-col">
            <h3 className="text-lg font-bold uppercase tracking-wider mb-2 text-slate-900 dark:text-white">Online</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">Acceso a todas las clases grabadas y material digital.</p>

            <div className="mb-6">
              <span className="text-sm line-through text-slate-400 dark:text-slate-500 block">PRECIO NORMAL $300</span>
              <span className="text-2xl font-display font-bold text-slate-900 dark:text-white block">PRECIO ESPECIAL $150</span>
            </div>

            <ul className="space-y-3 mb-6 flex-grow">
              <li className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                <span className="material-icons text-sm mt-0.5 text-primary">check</span>
                Módulos teóricos online
              </li>
              <li className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                <span className="material-icons text-sm mt-0.5 text-primary">check</span>
                Material de apoyo descargable
              </li>
            </ul>

            <button className="w-full py-3 px-4 border border-slate-900 dark:border-white text-slate-900 dark:text-white font-bold rounded-lg hover:bg-slate-900 hover:text-white dark:hover:bg-white dark:hover:text-slate-900 transition-colors uppercase text-sm tracking-wider mt-auto">
              Seleccionar
            </button>
          </div>

          {/* Full Experience Tier */}
          <div className="flex-1 border-2 border-primary dark:border-primary rounded-xl p-6 bg-slate-50 dark:bg-slate-800 relative shadow-xl flex flex-col transform md:-translate-y-4">
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary text-white text-[10px] font-bold uppercase tracking-widest py-1 px-3 rounded-full shadow-sm">
              Más Popular
            </div>

            <h3 className="text-xl font-bold uppercase tracking-wider mb-2 text-slate-900 dark:text-white">Experiencia Completa</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">La inmersión total. Teoría y práctica presencial conmigo.</p>

            <div className="mb-6">
              <span className="text-sm line-through text-slate-400 dark:text-slate-500 block">PRECIO NORMAL $920</span>
              <span className="text-3xl font-display font-bold text-slate-900 dark:text-white block">PRECIO ESPECIAL $500</span>
            </div>

            <ul className="space-y-3 mb-6 flex-grow">
              <li className="flex items-start gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                <span className="material-icons text-sm mt-0.5 text-primary">check</span>
                Todo lo incluido en Online
              </li>
              <li className="flex items-start gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                <span className="material-icons text-sm mt-0.5 text-primary">check</span>
                Clases presenciales (Teoría)
              </li>
              <li className="flex items-start gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                <span className="material-icons text-sm mt-0.5 text-primary">check</span>
                Práctica en vivo con modelos
              </li>
              <li className="flex items-start gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                <span className="material-icons text-sm mt-0.5 text-primary">check</span>
                Certificado de participación
              </li>
            </ul>

            <button className="w-full py-3 px-4 bg-primary text-white font-bold rounded-lg hover:bg-red-700 transition-colors uppercase text-sm tracking-wider mt-auto shadow-md">
              Inscribirme Ahora
            </button>
          </div>

        </div>
      </section>

      {/* FAQ Section */}
      <section className="px-4 py-16 w-full bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-3xl mx-auto w-full">
          <h2 className="font-display text-3xl font-bold mb-8 text-center text-slate-900 dark:text-white">Preguntas Frecuentes</h2>

          <div className="space-y-4">
            <details className="group border-b border-slate-200 dark:border-slate-800 pb-4">
              <summary className="w-full flex justify-between items-center text-left py-2 focus:outline-none cursor-pointer list-none">
                <span className="font-semibold text-slate-900 dark:text-white group-hover:text-primary transition-colors">¿Necesito experiencia previa?</span>
                <span className="material-icons text-slate-400 group-open:rotate-180 transition-transform">expand_more</span>
              </summary>
              <div className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                No, la masterclass está diseñada tanto para principiantes como para profesionales que buscan perfeccionar su técnica. Empezamos desde las bases fundamentales.
              </div>
            </details>

            <details className="group border-b border-slate-200 dark:border-slate-800 pb-4">
              <summary className="w-full flex justify-between items-center text-left py-2 focus:outline-none cursor-pointer list-none">
                <span className="font-semibold text-slate-900 dark:text-white group-hover:text-primary transition-colors">¿Cuándo tendré acceso al material online?</span>
                <span className="material-icons text-slate-400 group-open:rotate-180 transition-transform">expand_more</span>
              </summary>
              <div className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                El acceso es inmediato tras la confirmación del pago. Recibirás un correo con tus credenciales.
              </div>
            </details>

            <details className="group border-b border-slate-200 dark:border-slate-800 pb-4">
              <summary className="w-full flex justify-between items-center text-left py-2 focus:outline-none cursor-pointer list-none">
                <span className="font-semibold text-slate-900 dark:text-white group-hover:text-primary transition-colors">¿Cuáles son los métodos de pago?</span>
                <span className="material-icons text-slate-400 group-open:rotate-180 transition-transform">expand_more</span>
              </summary>
              <div className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Aceptamos todas las tarjetas de crédito, débito y transferencias bancarias a través de nuestra pasarela segura.
              </div>
            </details>

             <details className="group border-b border-slate-200 dark:border-slate-800 pb-4">
              <summary className="w-full flex justify-between items-center text-left py-2 focus:outline-none cursor-pointer list-none">
                <span className="font-semibold text-slate-900 dark:text-white group-hover:text-primary transition-colors">¿Dónde será la clase presencial?</span>
                <span className="material-icons text-slate-400 group-open:rotate-180 transition-transform">expand_more</span>
              </summary>
              <div className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                La ubicación exacta se compartirá únicamente con los alumnos inscritos 15 días antes del evento por motivos de seguridad.
              </div>
            </details>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PricingFAQ;