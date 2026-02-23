import { useState } from "react";
import {
  ShieldCheck,
  Camera,
  Monitor,
  MessageSquare,
  Menu,
  X,
} from "lucide-react";

const Navbar = ({ onFilterChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleAction = (category) => {
    onFilterChange(category);
    setIsOpen(false);
  };

  return (
    <nav className="bg-slate-900/90 backdrop-blur-md border-b border-blue-500/20 text-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#inicio" className="flex items-center gap-2 cursor-pointer">
            <ShieldCheck className="text-blue-500 w-8 h-8" />
            <span className="font-bold text-xl tracking-tight">
              Tech<span className="text-blue-500">Solutions</span>
            </span>
          </a>

          {/* Desktop */}
          <div className="hidden md:flex items-center space-x-8">
            <a
              href="#servicios"
              className="text-sm font-medium hover:text-blue-400 transition-colors"
            >
              Servicios
            </a>
            <button
              onClick={() => handleAction("Vigilancia")}
              className="text-sm font-medium hover:text-blue-400 flex items-center gap-2 transition-colors"
            >
              <Camera size={16} /> Videovigilancia
            </button>
            <button
              onClick={() => handleAction("Cómputo")}
              className="text-sm font-medium hover:text-blue-400 flex items-center gap-2 transition-colors"
            >
              <Monitor size={16} /> Cómputo
            </button>
            <a
              href="#contacto"
              className="bg-blue-600 hover:bg-blue-500 px-5 py-2 rounded-xl flex items-center gap-2 transition-all font-bold"
            >
              <MessageSquare size={16} /> Cotizar
            </a>
          </div>

          {/* Mobile Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-gray-300"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800 animate-in slide-in-from-top duration-300">
          <div className="px-4 py-6 space-y-4">
            <a
              href="#servicios"
              onClick={() => setIsOpen(false)}
              className="block text-lg border-b border-slate-800 pb-2"
            >
              Servicios
            </a>
            <button
              onClick={() => handleAction("Vigilancia")}
              className="flex items-center gap-3 w-full text-lg border-b border-slate-800 pb-2"
            >
              <Camera size={20} /> Videovigilancia
            </button>
            <button
              onClick={() => handleAction("Cómputo")}
              className="flex items-center gap-3 w-full text-lg border-b border-slate-800 pb-2"
            >
              <Monitor size={20} /> Cómputo
            </button>
            <a
              href="#contacto"
              onClick={() => setIsOpen(false)}
              className="block w-full bg-blue-600 text-center py-4 rounded-xl font-bold"
            >
              Cotizar Proyecto
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
