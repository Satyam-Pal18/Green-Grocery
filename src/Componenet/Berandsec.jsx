import React from "react";

const BrandsSection = () => {
  const brands = [
    { name: "BRAND #1", img: "src/assets/brand-image/brand-logos.png" },
    { name: "BRAND #2", img: "src/assets/brand-image/brand-logos.png" },
    { name: "BRAND #3", img: "src/assets/brand-image/brand-logos.png" },
    { name: "BRAND #4", img: "src/assets/brand-image/brand-logos.png" },
    { name: "BRAND #5", img: "src/assets/brand-image/brand-logos.png" },
    { name: "BRAND #6", img: "src/assets/brand-image/brand-logos.png" },
    { name: "BRAND #7", img: "src/assets/brand-image/brand-logos.png" },
    { name: "BRAND #8", img: "src/assets/brand-image/brand-logos.png" },
  ];

  return (
    <div className="border border-red-500 rounded-xl p-6 w-[95%] mx-auto my-10">

      {/* Heading */}
      <h2 className="text-xl font-semibold mb-8">Shop By Brands</h2>

      {/* Brands Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-6 text-center">

        {brands.map((b, index) => (
          <div key={index} className="flex flex-col items-center">
            <img
              src={b.img}
              alt={b.name}
              className="w-20 h-20 object-contain mb-3"
            />
            <p className="font-semibold text-sm">{b.name}</p>
          </div>
        ))}

      </div>
    </div>
  );
};

export default BrandsSection;
