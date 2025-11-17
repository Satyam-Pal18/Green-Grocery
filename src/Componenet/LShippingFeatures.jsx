import React from "react";
import { FaShippingFast, FaCreditCard } from "react-icons/fa";
import { MdShoppingCart } from "react-icons/md";

const ShippingFeatures = () => {
  return (
    <div className="absolute top-705 flex-col items-center justify-center bg-white">
      {/* 1️ World Class Free Shipping */}
      <div className="flex items-center gap-3 bg-[#D8D2FF] text-[#5E4FC4] px-6 py-4 rounded-lg shadow-sm">
        <FaShippingFast size={24} />
        <p className="font-medium text-base">World Class Free Shipping</p>
      </div>

      {/* 2️ Secured Shopping */}
      <div className="flex items-center gap-3 bg-[#C8F3DF] text-[#2D6752] px-6 py-4 rounded-lg shadow-sm">
        <MdShoppingCart size={24} />
        <p className="font-medium text-base">Secured Shopping</p>
      </div>

      {/* 3️ Credit Cards */}
      <div className="flex items-center gap-3 bg-[#FFF9C4] text-[#6C5E00] px-6 py-4 rounded-lg shadow-sm">
        <FaCreditCard size={24} />
        <p className="font-medium text-base">Credit Cards</p>
      </div>
    </div>
  );
};

export default ShippingFeatures;
