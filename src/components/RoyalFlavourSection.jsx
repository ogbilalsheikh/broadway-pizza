import React from "react";
import PizzaCard from "./PizzaCard";
import { ChevronRight } from "lucide-react";
import { Crown } from "lucide-react";

function RoyalFlavourSection() {
  return (
    <section className="mt-4">
      <div className="flex justify-between items-center px-3 sm:px-4 py-3 border-b-[2px] border-gray-200">
        <h1 className="uppercase font-extrabold tracking-tighter text-[24px] sm:text-[28px] lg:text-[34px] flex items-center gap-1 sm:gap-2">
          Royale Flavors{" "}
          <Crown
            size={22}
            className="sm:w-[26px] sm:h-[26px] lg:w-[30px] lg:h-[30px] text-yellow-500 shrink-0"
          />
          <span className="text-[11px] sm:text-[12px] lg:text-[14px] font-semibold text-gray-400 tracking-normal">
            9 Items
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
          name={"Kabab Pro Max"}
          prize="499"
          secPrize="769"
          img={
            "https://www.broadwaypizza.com.pk/_next/image?url=https%3A%2F%2Fadmin.broadwaypizza.com.pk%2FImages%2FProductImages%2Fnewkababpromax.jpg.jpeg&w=256&q=75"
          }
        />
        <PizzaCard
          name={"Jamaican BBQ"}
          prize="499"
          secPrize="893"
          img={
            "https://www.broadwaypizza.com.pk/_next/image?url=https%3A%2F%2Fadmin.broadwaypizza.com.pk%2FImages%2FProductImages%2Fnewjamaicanbbq.jpg.jpeg&w=256&q=75"
          }
        />
        <PizzaCard
          name={"West Side Garlic"}
          prize="499"
          secPrize="856"
          img={
            "https://www.broadwaypizza.com.pk/_next/image?url=https%3A%2F%2Fadmin.broadwaypizza.com.pk%2FImages%2FProductImages%2Fnewwestsidegarlic.jpg.jpeg&w=256&q=75"
          }
        />
        <PizzaCard
          name={"Mamamia Classic"}
          prize="499"
          secPrize="783"
          img={
            "https://www.broadwaypizza.com.pk/_next/image?url=https%3A%2F%2Fadmin.broadwaypizza.com.pk%2FImages%2FProductImages%2Fnewmamamia.jpg.jpeg&w=256&q=75"
          }
        />
        <PizzaCard
          name={"GodSpell Beaf Loading"}
          prize="499"
          secPrize="786"
          img={
            "https://www.broadwaypizza.com.pk/_next/image?url=https%3A%2F%2Fadmin.broadwaypizza.com.pk%2FImages%2FProductImages%2Fnewgodspell.jpg.jpeg&w=256&q=75"
          }
        />
        <PizzaCard
          name={"Gypsy Euro"}
          prize="499"
          secPrize="759"
          img={
            "https://www.broadwaypizza.com.pk/_next/image?url=https%3A%2F%2Fadmin.broadwaypizza.com.pk%2FImages%2FProductImages%2Fnewgypsieuro.jpg.jpeg&w=256&q=75"
          }
        />
        <PizzaCard
          name={"Wicked Blend"}
          prize="499"
          secPrize="784"
          img={
            "https://www.broadwaypizza.com.pk/_next/image?url=https%3A%2F%2Fadmin.broadwaypizza.com.pk%2FImages%2FProductImages%2Fnewwickedblend.jpg.jpeg&w=256&q=75"
          }
        />
        <PizzaCard
          name={"Arabic Ranch"}
          prize="499"
          secPrize="798"
          img={
            "https://www.broadwaypizza.com.pk/_next/image?url=https%3A%2F%2Fadmin.broadwaypizza.com.pk%2FImages%2FProductImages%2Fnewarabicrunch.jpg.jpeg&w=256&q=75"
          }
        />
        <PizzaCard
          name={"Habanero Kick"}
          prize="499"
          secPrize="798"
          img={
            "https://www.broadwaypizza.com.pk/_next/image?url=https%3A%2F%2Fadmin.broadwaypizza.com.pk%2FImages%2FProductImages%2Fnewhabanerokick.jpg.jpeg&w=256&q=75"
          }
        />
      </div>
    </section>
  );
}

export default RoyalFlavourSection;
