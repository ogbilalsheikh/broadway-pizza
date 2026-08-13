import React from "react";
import PizzaCard from "./PizzaCard";
import { ChevronRight } from "lucide-react";

function FlavourSection() {
  return (
    <section className="mt-4">
      <div className="flex justify-between items-center px-3 sm:px-4 py-3 border-b-[2px] border-gray-200">
        <h1 className="uppercase font-extrabold tracking-tighter text-[24px] sm:text-[28px] lg:text-[34px]">
          Gourmet Flavors{" "}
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
          name={"Creamy Supreme"}
          prize="1699"
          secPrize="1898"
          img={
            "https://www.broadwaypizza.com.pk/_next/image?url=https%3A%2F%2Fadmin.broadwaypizza.com.pk%2FImages%2FProductImages%2Fnewcreamysupreme.jpg%20(2).jpeg&w=256&q=75"
          }
        />
        <PizzaCard
          name={"Chicken Surprise"}
          prize="499"
          secPrize="893"
          img={
            "https://www.broadwaypizza.com.pk/_next/image?url=https%3A%2F%2Fadmin.broadwaypizza.com.pk%2FImages%2FProductImages%2Fnewmegabite.jpg%20(1).jpeg&w=256&q=75"
          }
        />
        <PizzaCard
          name={"Chicago Bold Fold"}
          prize="499"
          secPrize="856"
          img={
            "https://www.broadwaypizza.com.pk/_next/image?url=https%3A%2F%2Fadmin.broadwaypizza.com.pk%2FImages%2FProductImages%2Fnewchicagoboldfold.jpg.jpeg&w=256&q=75"
          }
        />
        <PizzaCard
          name={"phantom"}
          prize="499"
          secPrize="783"
          img={
            "https://www.broadwaypizza.com.pk/_next/image?url=https%3A%2F%2Fadmin.broadwaypizza.com.pk%2FImages%2FProductImages%2Fnewphantom.jpg.jpeg&w=256&q=75"
          }
        />
        <PizzaCard
          name={"Dancing Fajita"}
          prize="499"
          secPrize="786"
          img={
            "https://www.broadwaypizza.com.pk/_next/image?url=https%3A%2F%2Fadmin.broadwaypizza.com.pk%2FImages%2FProductImages%2Fnewchickenfajita.jpg.jpeg&w=256&q=75"
          }
        />
        <PizzaCard
          name={"Tarzen Tikka"}
          prize="499"
          secPrize="759"
          img={
            "https://www.broadwaypizza.com.pk/_next/image?url=https%3A%2F%2Fadmin.broadwaypizza.com.pk%2FImages%2FProductImages%2Fnewtarzantikka.jpg.jpeg&w=256&q=75"
          }
        />
        <PizzaCard
          name={"Mughlia Beast"}
          prize="499"
          secPrize="784"
          img={
            "https://www.broadwaypizza.com.pk/_next/image?url=https%3A%2F%2Fadmin.broadwaypizza.com.pk%2FImages%2FProductImages%2Fnewmughlai.jpg%20(1).jpeg&w=256&q=75"
          }
        />
        <PizzaCard
          name={"All Cheese"}
          prize="499"
          secPrize="798"
          img={
            "https://www.broadwaypizza.com.pk/_next/image?url=https%3A%2F%2Fadmin.broadwaypizza.com.pk%2FImages%2FProductImages%2Fnewcheese.jpg.jpeg&w=256&q=75"
          }
        />
        <PizzaCard
          name={"All veggie"}
          prize="499"
          secPrize="798"
          img={
            "https://www.broadwaypizza.com.pk/_next/image?url=https%3A%2F%2Fadmin.broadwaypizza.com.pk%2FImages%2FProductImages%2Fallveggie.jpg.jpeg&w=256&q=75"
          }
        />
      </div>
    </section>
  );
}

export default FlavourSection;
