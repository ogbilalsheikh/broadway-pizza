import React from 'react'
import { Plus } from "lucide-react";

function PizzaCard({ name, prize, secPrize, img }) {
  return (
    <div className="group bg-[#F9FAFB] rounded-xl sm:rounded-2xl cursor-pointer p-1.5 sm:p-2 w-full max-w-[270px] border-[1.5px] border-gray-300">
      <div className="overflow-hidden rounded-xl sm:rounded-2xl mb-1 sm:mb-1.5">
        <img
          className="rounded-xl sm:rounded-2xl w-full aspect-square object-cover transition-transform duration-300 group-hover:scale-105"
          src={img}
          alt={name}/>
      </div>
      <h2 className="font-extrabold text-[14px] sm:text-[15px] md:text-[17px] leading-tight truncate transition-colors duration-200 group-hover:text-yellow-500">
        {name}
      </h2>
      <div className="flex justify-between items-center gap-2 px-0.5 sm:px-1 py-0.5">
        <div className="flex items-baseline min-w-0 whitespace-nowrap">
          <span className="text-[9px] sm:text-[10px] md:text-[12px] font-extrabold text-yellow-600">
            RS.
          </span>
          <span className="font-extrabold text-[21px] sm:text-[25px] md:text-[31px] leading-none ml-0.5">
            {prize}
          </span>
          <span className="font-bold text-[8px] sm:text-[9px] md:text-[11px] text-gray-500 ml-1">
            <del>RS. {secPrize}</del>
          </span>
        </div>
        <button className="cursor-pointer bg-gray-200 w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 shrink-0 rounded-full flex items-center justify-center">
          <Plus
            size={16}
            className="sm:w-[18px] sm:h-[18px] md:w-5 md:h-5"
          />
        </button>
      </div>
    </div>
  );
}

export default PizzaCard;
