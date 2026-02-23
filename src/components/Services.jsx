import {
  Wrench,
  Settings,
  ShieldCheck,
  Wifi,
  HardDrive,
  Zap,
} from "lucide-react";

const Services = () => {
  const services = [
    {
      title: "Instalación Profesional",
      description:
        "Montaje especializado de cámaras de seguridad, cableado estructurado y canalización estética.",
      icon: <Wrench className="text-blue-500" size={32} />,
    },
    {
      title: "Configuración de Redes",
      description:
        "Optimización de routers, repetidores y sistemas Mesh para que tus cámaras nunca pierdan señal.",
      icon: <Wifi className="text-blue-500" size={32} />,
    },
    {
      title: "Mantenimiento Técnico",
      description:
        "Servicio preventivo y correctivo para equipos de cómputo y sistemas de grabación NVR/DVR.",
      icon: <Settings className="text-blue-500" size={32} />,
    },
    {
      title: "Seguridad de Datos",
      description:
        "Configuración de respaldos en la nube y protección contra accesos no autorizados a tu red.",
      icon: <ShieldCheck className="text-blue-500" size={32} />,
    },
  ];

  return (
    <section className="py-24 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-blue-500 font-bold uppercase tracking-widest text-sm mb-3">
            Más que solo equipos
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-white">
            Nuestros Servicios Especializados
          </h3>
          <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
            Nos encargamos de todo el proceso técnico para que tú solo te
            preocupes por la tranquilidad de tu hogar o negocio en la región.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="p-8 bg-slate-900 border border-slate-800 rounded-2xl hover:border-blue-500/30 transition-all group"
            >
              <div className="mb-6 inline-block p-3 bg-blue-500/10 rounded-xl group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h4 className="text-xl font-bold text-white mb-3">
                {service.title}
              </h4>
              <p className="text-slate-400 text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Banner de Acción Rápida */}
        <div className="mt-16 bg-blue-600 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl shadow-blue-600/20">
          <div className="text-center md:text-left">
            <h4 className="text-2xl md:text-3xl font-bold text-white mb-2">
              ¿Necesitas un diagnóstico técnico?
            </h4>
            <p className="text-blue-100">
              Evaluamos tu infraestructura actual sin compromiso en Ayotlán y
              alrededores.
            </p>
          </div>
          <button className="bg-white text-blue-600 font-bold px-8 py-4 rounded-2xl hover:bg-blue-50 transition-colors whitespace-nowrap">
            Agendar Visita
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;
