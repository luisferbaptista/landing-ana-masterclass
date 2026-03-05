import React from 'react';

const ProblemSolution = () => {
  return (
    <div className="w-full flex flex-col items-center justify-center">
      {/* Problem Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-3xl w-full mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight mb-4 uppercase text-slate-900 dark:text-white">El Problema</h2>
          <div className="w-24 h-1 bg-slate-900 dark:bg-white mx-auto"></div>
        </div>

        <p className="text-lg text-slate-700 dark:text-slate-300 mb-10 text-center leading-relaxed font-sans">
          ¿Te has sentido frustrado al ver que el resultado no coincide con la foto que te trajo el cliente? No estás solo. La mayoría de los estilistas cometen estos errores fatales:
        </p>

        <ul className="space-y-6">
          {[
            { title: "Rubios con Manchas", desc: "Aclaraciones desiguales y tonos indeseados que destruyen la confianza de tu cliente y tu reputación." },
            { title: "Daño Capilar Extremo", desc: "Puntas quemadas y cabello quebrado por no entender los límites químicos de cada tipo de fibra." },
            { title: "Decoloraciones Eternas", desc: "Perder horas en el salón sin lograr el nivel de aclaración necesario, perdiendo dinero y tiempo valioso." }
          ].map((item, index) => (
            <li key={index} className="flex items-start bg-white dark:bg-slate-800 p-6 shadow-sm border border-slate-100 dark:border-slate-700 rounded-lg transition-transform hover:-translate-y-1">
              <span className="material-icons text-primary text-3xl mr-4 shrink-0">close</span>
              <div>
                <h3 className="font-bold text-xl mb-2 font-display text-slate-900 dark:text-white">{item.title}</h3>
                <p className="text-slate-600 dark:text-slate-400">{item.desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Quote/Image Divider */}
      <div className="w-full h-64 sm:h-96 relative overflow-hidden bg-slate-900 flex items-center justify-center">
        {/* Abstract Background Image */}
        <div
          className="absolute inset-0 w-full h-full object-cover object-center bg-center bg-cover opacity-50 mix-blend-overlay"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80')" }}
        />
        <div className="absolute inset-0 bg-slate-900/40"></div>
        <p className="relative z-10 text-white text-2xl sm:text-3xl font-display italic text-center max-w-2xl px-4 drop-shadow-lg">
          "La colorimetría no es adivinanza. Es ciencia aplicada."
        </p>
      </div>

      {/* Solution Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 w-full bg-slate-50 dark:bg-slate-900/50 flex flex-col items-center">
        <div className="max-w-4xl w-full mx-auto">
          <div className="text-center mb-16">
            <span className="text-primary font-bold tracking-widest uppercase text-sm mb-2 block">Presentando</span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight mb-6 text-slate-900 dark:text-white">
              LA SOLUCIÓN:<br />
              <span className="italic font-light">Secretless Colorimetry™</span>
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Mi método probado que transforma la incertidumbre en resultados predecibles y perfectos.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-12 items-center mb-16">
            <div className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-800">
              <img
                src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80"
                alt="Herramientas de estilista"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-8">
              {[
                { step: 1, title: "Diagnóstico de Precisión", desc: "Aprende a leer el cabello antes de tocarlo. El diagnóstico es el 80% del éxito en cualquier diseño de color." },
                { step: 2, title: "Aplicación Estratégica", desc: "Técnicas de empapelado y difuminación que garantizan transiciones suaves y naturales, sin marcas duras." },
                { step: 3, title: "Neutralización Perfecta", desc: "Domina la estrella de Oswald para crear fórmulas exactas que eliminen cualquier viso indeseado." }
              ].map((item, index) => (
                <div key={index}>
                  <div className="flex items-center mb-3">
                    <div className="w-8 h-8 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 flex items-center justify-center font-bold mr-4 shrink-0 shadow-sm">{item.step}</div>
                    <h3 className="text-xl font-bold font-display text-slate-900 dark:text-white">{item.title}</h3>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 pl-12">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProblemSolution;