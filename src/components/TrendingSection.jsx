import React from "react";
import PizzaCard from "./PizzaCard";
import { ChevronRight } from "lucide-react";

function TrendingSection() {
  return (
    <section>
      <div className="flex justify-between items-center px-3 sm:px-4 py-3 border-b-[2px] border-gray-200">
        <h1 className="uppercase font-extrabold tracking-tighter text-[24px] sm:text-[28px] lg:text-[34px]">
          Trending!{" "}
          <span className="text-[11px] sm:text-[12px] lg:text-[14px] font-semibold text-gray-400 tracking-normal">
            6 Items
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
          name={"Azadi Deal"}
          prize="1947"
          secPrize="2807"
          img={
            "https://www.broadwaypizza.com.pk/_next/image?url=https%3A%2F%2Fadmin.broadwaypizza.com.pk%2FImages%2FProductImages%2Fazadideal.jpeg&w=384&q=75"
          }
        />
        <PizzaCard
          name={"Azadi Box"}
          prize="699"
          secPrize="957"
          img={
            "https://www.broadwaypizza.com.pk/_next/image?url=https%3A%2F%2Fadmin.broadwaypizza.com.pk%2FImages%2FProductImages%2Fazadidealthumbnail.jpeg&w=384&q=75"
          }
        />
        <PizzaCard
          name={"Pocket Pizza"}
          prize="349"
          secPrize="499"
          img={
            "https://www.broadwaypizza.com.pk/_next/image?url=https%3A%2F%2Fadmin.broadwaypizza.com.pk%2FImages%2FProductImages%2Fwhatsapp%20image%202026-08-08%20at%202.58.31%20pm.jpeg&w=384&q=75"
          }
        />
        <PizzaCard
          name={"Two Lava Cake"}
          prize="599"
          secPrize="708"
          img={
            "https://www.broadwaypizza.com.pk/_next/image?url=https%3A%2F%2Fadmin.broadwaypizza.com.pk%2FImages%2FProductImages%2Flavacake2.png&w=384&q=75"
          }
        />
        <PizzaCard
          name={"Sandwich Day"}
          prize="749"
          secPrize="1008"
          img={
            "https://www.broadwaypizza.com.pk/_next/image?url=https%3A%2F%2Fadmin.broadwaypizza.com.pk%2FImages%2FProductImages%2Fsdmnew.jpg&w=384&q=75"
          }
        />
        <PizzaCard
          name={"Medium Pizza"}
          prize="999"
          secPrize="1299"
          img={
            "https://www.broadwaypizza.com.pk/_next/image?url=https%3A%2F%2Fadmin.broadwaypizza.com.pk%2FImages%2FProductImages%2Fmedium%20pizza.jpg&w=384&q=75"
          }
        />
      </div>
    </section>
  );
}

export default TrendingSection;
