import {
  MapPin,
  Phone,
  MessageCircle,
  ShieldCheck,
  ExternalLink,
} from "lucide-react";

const Footer = () => {
  const googleMapsUrl =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3744.384784385108!2d-102.3243!3d20.5332!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x842eb9693e506691%3A0x6b8f3656c077d85c!2zR29uesOhbGV6IEdhbGxvLCBBeW90bMOhbiwgSmFsLg!5e0!3m2!1ses-419!2smx!4v1710000000000!5m2!1ses-419!2smx";

  return (
    <footer className="bg-slate-900 border-t border-slate-800 pt-16 pb-8 text-slate-400">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          {/* Columna Izquierda: Información */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <div className="flex items-center gap-2 text-white mb-6">
                <ShieldCheck className="text-blue-500 w-7 h-7" />
                <span className="font-bold text-xl tracking-tight">
                  TechSolutions
                </span>
              </div>
              <p className="text-sm leading-relaxed mb-6">
                Líderes en infraestructura de seguridad y equipos de alto
                desempeño en la región de Ayotlán y Degollado.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3 text-sm">
                  <MapPin className="text-blue-500 shrink-0" size={20} />
                  <p>Calle González Gallo, Ayotlán, Jalisco, CP 47930</p>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Phone className="text-blue-500" size={18} />
                  <span>345 918 2549</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <MessageCircle className="text-blue-500" size={18} />
                  <span>+52 1 348 129 6722</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-end">
              <h4 className="text-white font-bold mb-4">Horario de Atención</h4>
              <p className="text-sm">Lunes a Viernes: 9:00 AM - 7:00 PM</p>
              <p className="text-sm">Sábados: 10:00 AM - 2:00 PM</p>
            </div>
          </div>

          {/* Columna Derecha: Mapa */}
          <div className="h-64 lg:h-full min-h-[250px] rounded-2xl overflow-hidden border border-slate-800 shadow-2xl">
            <iframe
              src={googleMapsUrl}
              width="100%"
              height="100%"
              style={{
                border: 0,
                filter: "grayscale(0.5) contrast(1.2) invert(0.9)",
              }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>
            © {new Date().getFullYear()} Soluciones Tecnológicas Profesional -
            Ayotlán, Jal.
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-blue-400">
              Privacidad
            </a>
            <a href="#" className="hover:text-blue-400">
              Términos de Servicio
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
