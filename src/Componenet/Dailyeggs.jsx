import React from "react";

const ThreeCards = () => {
  const cards = [
    {
      title: "Daily Milk & Eggs",
      btn: "Order Now!",
      bg: "src/assets/dauly-eggs,/card1-img.png",
    },
    {
      title: "Colorful Creams!",
      btn: "Order Now!",
      bg: "src/assets/dauly-eggs,/card2-img.png",
    },
    {
      title: "Hot cookies are ready!",
      subtitle1: "0 Products",
      subtitle2: "Uncategorized",
      btn: "Order Now!",
      bg: "src/assets/dauly-eggs,/card3-img.png",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-[95%] mx-auto py-8">

      {cards.map((card, index) => (
        <div key={index} className="relative h-[260px] cursor-pointer rounded-xl overflow-hidden group shadow-sm">
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
            style={{ backgroundImage: `url(${card.bg})` }}
          ></div>

          {/* CONTENT (stays normal) */}
          <div className="relative z-10 p-6 flex flex-col justify-between h-full">

            {/* First two cards have title only */}
            {index < 2 && (
              <h2 className="text-xl font-semibold">{card.title}</h2>
            )}

            {/* Third card has extra data */}
            {index === 2 && (
              <div>
                <p className="text-sm">{card.subtitle1}</p>
                <p className="text-sm">{card.subtitle2}</p>
                <h2 className="text-xl font-semibold mt-2">{card.title}</h2>
              </div>
            )}

            <button className="bg-black text-white px-5 py-2 rounded-full w-fit mt-4">
              {card.btn}
            </button>
          </div>

        </div>
      ))}

    </div>
  );
};

export default ThreeCards;
