import { useState } from "react";
import { MessageCircle, FileText, X, CheckCircle, Shield } from "lucide-react";

const ProductCard = ({ product }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleWhatsApp = () => {
    const msg = encodeURIComponent(
      `Hola, me interesa el equipo: ${product.name}`,
    );
    window.open(`https://wa.me/5213481296722?text=${msg}`, "_blank");
  };

  return (
    <>
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden group hover:border-blue-500/50 transition-all duration-300 flex flex-col h-full shadow-lg">
        <div className="relative h-52 bg-slate-800 overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90"
          />
          <div className="absolute top-4 left-4">
            <span className="bg-blue-600/90 backdrop-blur-sm text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              {product.category}
            </span>
          </div>
        </div>

        <div className="p-6 flex flex-col flex-grow">
          <h3 className="text-xl font-bold text-white mb-2">{product.name}</h3>
          <p className="text-slate-400 text-sm mb-6 line-clamp-2">
            {product.description}
          </p>
          <div className="mt-auto space-y-3">
            <button
              onClick={handleWhatsApp}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95"
            >
              <MessageCircle size={18} /> Cotizar
            </button>
            <button
              onClick={() => setIsModalOpen(true)}
              className="w-full border border-slate-700 hover:border-slate-500 text-slate-300 py-3 rounded-xl flex items-center justify-center gap-2 transition-all text-sm font-medium"
            >
              <FileText size={16} /> Especificaciones
            </button>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-lg rounded-3xl overflow-hidden relative shadow-2xl animate-in zoom-in duration-300">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-2 z-10"
            >
              <X size={24} />
            </button>
            <div className="p-8">
              <h4 className="text-2xl font-bold text-white mb-4">
                {product.name}
              </h4>
              <p className="text-slate-400 text-sm mb-6">
                {product.description}
              </p>
              <div className="space-y-3 mb-8">
                <h5 className="text-white font-bold text-sm uppercase flex items-center gap-2">
                  <Shield size={16} className="text-blue-500" />{" "}
                  Características:
                </h5>
                <ul className="space-y-2">
                  <li className="flex items-center gap-3 text-slate-300 text-sm">
                    <CheckCircle size={16} className="text-green-500" /> Alta
                    durabilidad industrial
                  </li>
                  <li className="flex items-center gap-3 text-slate-300 text-sm">
                    <CheckCircle size={16} className="text-green-500" /> Soporte
                    técnico en Ayotlán
                  </li>
                  <li className="flex items-center gap-3 text-slate-300 text-sm">
                    <CheckCircle size={16} className="text-green-500" />{" "}
                    Garantía de satisfacción
                  </li>
                </ul>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="w-full bg-slate-800 py-3 rounded-xl text-white font-bold"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductCard;
