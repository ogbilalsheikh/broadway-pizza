import React from "react";
import PizzaCard from "./PizzaCard";
import { ChevronRight } from "lucide-react";

function CrazyDouble() {
  return (
    <section className="mt-4">
      <div className="flex justify-between items-center px-3 sm:px-4 py-3 border-b-[2px] border-gray-200">
        <h1 className="uppercase font-extrabold tracking-tighter text-[24px] sm:text-[28px] lg:text-[34px]">
          crazy doubles{" "}
          <span className="text-[11px] sm:text-[12px] lg:text-[14px] font-semibold text-gray-400 tracking-normal">
            1 Items
          </span>
        </h1>

        <a
          href="#"
          className="flex gap-0.5 sm:gap-1 items-center text-yellow-500 font-semibold text-[12px] sm:text-[14px]"
        >
          ALL <ChevronRight size={16} />
        </a>
      </div>
            <div className="mx-auto grid grid-cols-2 gap-5 py-5 md:grid-cols-3 lg:grid-cols-4">
        <PizzaCard
          name={"Crazy Double - Small"}
          prize="789"
          secPrize="898"
          img={
            "https://www.broadwaypizza.com.pk/_next/image?url=https%3A%2F%2Fadmin.broadwaypizza.com.pk%2FImages%2FProductImages%2Fcrazydoubles2small.jpg.jpeg&w=256&q=75"
          }
        />
      </div>
    </section>
  );
}

export default CrazyDouble;
