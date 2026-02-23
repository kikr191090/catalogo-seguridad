import { Shield, ChevronRight } from "lucide-react";

const Hero = () => {
  const handleContact = () => {
    window.open(
      "https://wa.me/5213481296722?text=Hola,%20solicito%20asesoría%20profesional.",
    );
  };

  return (
    <section className="relative h-[85vh] md:h-[80vh] min-h-[500px] flex items-center overflow-hidden bg-slate-900">
      {/* Imagen de Fondo Verificada */}
      <img
        src="/hero-bg.jfif"
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-50"
        alt="Seguridad Avanzada"
      />

      {/* Overlay Dinámico */}
      <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-slate-950 via-slate-950/70 to-transparent z-10"></div>

      {/* Contenido Responsivo */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-3xl animate-in fade-in slide-in-from-left-8 duration-1000">
          <div className="flex items-center gap-2 text-blue-400 mb-4 md:mb-6">
            <Shield size={18} className="md:w-5 md:h-5" />
            <span className="uppercase tracking-[0.15em] text-[10px] md:text-sm font-bold font-mono">
              Sistemas de Alta Disponibilidad
            </span>
          </div>

          <h1 className="text-4xl md:text-7xl font-extrabold text-white leading-tight mb-4 md:mb-6">
            Seguridad que <br className="hidden md:block" />
            <span className="text-blue-500">te da confianza.</span>
          </h1>

          <p className="text-base md:text-lg text-slate-300 mb-8 md:mb-10 max-w-md leading-relaxed">
            Especialistas en videovigilancia 4K y equipos de cómputo para PyMEs
            y hogares en Ayotlán y la región.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={handleContact}
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 px-10 rounded-2xl transition-all shadow-xl shadow-blue-600/30 flex items-center justify-center gap-2 group"
            >
              Contactar Experto
              <ChevronRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </button>
            <a
              href="#catalogo"
              className="w-full sm:w-auto bg-white/5 hover:bg-white/10 backdrop-blur-md text-white border border-white/20 font-bold py-4 px-10 rounded-2xl transition-all text-center"
            >
              Ver Catálogo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
