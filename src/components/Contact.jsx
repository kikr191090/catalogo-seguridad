import { Send, Phone, Mail, MapPin, CheckCircle2 } from "lucide-react";
import { useState } from "react";

const Contact = () => {
  const [status, setStatus] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aquí podrías integrar un servicio como Formspree o EmailJS
    setStatus("success");
    setTimeout(() => setStatus(null), 5000);
  };

  return (
    <section id="contacto" className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Columna 1: Información de Contacto */}
          <div>
            <h2 className="text-blue-500 font-bold uppercase tracking-widest text-sm mb-3">
              Contacto
            </h2>
            <h3 className="text-4xl font-bold text-white mb-6">
              ¿Listo para iniciar tu proyecto?
            </h3>
            <p className="text-slate-400 mb-10 text-lg">
              Ya sea para una residencia o una nave industrial, tenemos la
              solución técnica que necesitas. Déjanos tus datos y te
              contactaremos en menos de 24 horas.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-500/10 rounded-lg text-blue-500">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-white font-semibold italic">
                    Llámanos directamente
                  </p>
                  <p className="text-slate-400">345 918 2549</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-500/10 rounded-lg text-blue-500">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-white font-semibold">Visítanos</p>
                  <p className="text-slate-400">
                    Gzlez Gallo, Ayotlán, Jal. 47930
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Columna 2: Formulario */}
          <div className="bg-slate-900 p-8 md:p-10 rounded-3xl border border-slate-800 shadow-2xl relative overflow-hidden">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-slate-300 text-sm font-medium mb-2 italic">
                    Nombre Completo
                  </label>
                  <input
                    type="text"
                    placeholder="Juan Pérez"
                    className="w-full bg-slate-950 border border-slate-800 text-white p-3 rounded-xl focus:border-blue-500 outline-none transition-all"
                    required
                  />
                </div>
                <div>
                  <label className="block text-slate-300 text-sm font-medium mb-2 italic">
                    Teléfono / WhatsApp
                  </label>
                  <input
                    type="tel"
                    placeholder="33 1234 5678"
                    className="w-full bg-slate-950 border border-slate-800 text-white p-3 rounded-xl focus:border-blue-500 outline-none transition-all"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 text-sm font-medium mb-2 italic">
                  Tipo de Servicio
                </label>
                <select className="w-full bg-slate-950 border border-slate-800 text-white p-3 rounded-xl focus:border-blue-500 outline-none transition-all">
                  <option>Selecciona una opción</option>
                  <option>Videovigilancia (Cámaras)</option>
                  <option>Equipos de Cómputo</option>
                  <option>Soporte Técnico / Redes</option>
                  <option>Otro</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-300 text-sm font-medium mb-2 italic">
                  Cuéntanos sobre tu necesidad
                </label>
                <textarea
                  rows="4"
                  placeholder="Ej: Requiero instalar 4 cámaras en una bodega..."
                  className="w-full bg-slate-950 border border-slate-800 text-white p-3 rounded-xl focus:border-blue-500 outline-none transition-all resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-600/20 group"
              >
                Enviar Solicitud
                <Send
                  size={18}
                  className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                />
              </button>
            </form>

            {/* Mensaje de éxito */}
            {status === "success" && (
              <div className="absolute inset-0 bg-slate-900 flex flex-col items-center justify-center animate-in fade-in zoom-in duration-300">
                <CheckCircle2 size={60} className="text-green-500 mb-4" />
                <h4 className="text-2xl font-bold text-white">
                  ¡Mensaje Enviado!
                </h4>
                <p className="text-slate-400 mt-2">
                  En breve nos pondremos en contacto.
                </p>
                <button
                  onClick={() => setStatus(null)}
                  className="mt-6 text-blue-500 text-sm underline"
                >
                  Enviar otro mensaje
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
