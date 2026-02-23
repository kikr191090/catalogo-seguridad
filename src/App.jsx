import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Brands from "./components/Brands";
import ProductCard from "./components/ProductCard";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const PRODUCTS = [
  {
    id: 1,
    name: "Cámara Domo IP 4K",
    category: "Vigilancia",
    description: "Visión nocturna avanzada y detección humana por IA.",
    image:
      "https://images.unsplash.com/photo-1551808198-b37113106368?q=80&w=400",
  },
  {
    id: 2,
    name: "Laptop Business Pro",
    category: "Cómputo",
    description: "Procesador de última generación para multitarea exigente.",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=400",
  },
  {
    id: 3,
    name: "Kit NVR 8 Canales",
    category: "Vigilancia",
    description: "Grabación continua en alta definición con acceso remoto.",
    image:
      "https://images.unsplash.com/photo-1590480394626-820d5c225872?q=80&w=400",
  },
  {
    id: 4,
    name: 'Monitor de Monitoreo 32"',
    category: "Cómputo",
    description: "Panel IPS optimizado para visualización de cámaras 24/7.",
    image:
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=400",
  },
];

function App() {
  const [filter, setFilter] = useState("Todos");

  const handleFilterAndScroll = (category) => {
    setFilter(category);
    const section = document.getElementById("catalogo");
    if (section) section.scrollIntoView({ behavior: "smooth" });
  };

  const filteredProducts =
    filter === "Todos"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === filter);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <Navbar onFilterChange={handleFilterAndScroll} />

      <section id="inicio">
        <Hero />
      </section>
      <section id="servicios">
        <Services />
      </section>
      <Brands />

      <main id="catalogo" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-6">
            Catálogo Profesional
          </h2>
          <div className="flex justify-center gap-3">
            {["Todos", "Vigilancia", "Cómputo"].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${filter === cat ? "bg-blue-600 text-white shadow-lg shadow-blue-500/40" : "bg-slate-900 text-slate-400 hover:bg-slate-800"}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </main>

      <section id="contacto">
        <Contact />
      </section>
      <Footer />
    </div>
  );
}

export default App;
