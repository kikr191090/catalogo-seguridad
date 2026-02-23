const Brands = () => {
  const brands = [
    {
      name: "Hikvision",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Hikvision_logo.svg/1200px-Hikvision_logo.svg.png",
    },
    {
      name: "Dahua",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Dahua_Technology_logo.svg/2560px-Dahua_Technology_logo.svg.png",
    },
    {
      name: "Dell",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Dell_logo_2016.svg/1200px-Dell_logo_2016.svg.png",
    },
    {
      name: "HP",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/HP_logo_2012.svg/1200px-HP_logo_2012.svg.png",
    },
    {
      name: "TP-Link",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/TP-Link_logo.svg/2560px-TP-Link_logo.svg.png",
    },
    {
      name: "Western Digital",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Western_Digital_logo.svg/2560px-Western_Digital_logo.svg.png",
    },
  ];

  return (
    <section className="py-16 bg-slate-950/50 border-y border-slate-900">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="text-slate-500 font-semibold uppercase tracking-widest text-xs mb-10">
          Equipos Respaldados por Marcas Líderes
        </p>

        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
          {brands.map((brand, index) => (
            <img
              key={index}
              src={brand.logo}
              alt={brand.name}
              className="h-8 md:h-12 w-auto object-contain hover:scale-110 transition-transform cursor-pointer"
              title={brand.name}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Brands;
