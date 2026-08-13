import React, { useState } from "react";
import { Plus } from "lucide-react";
import { X } from "lucide-react";
import { MapPin } from "lucide-react";

function PizzaCard({ name, prize, secPrize, img }) {
  const [openCard, setOpenCard] = useState(false);
  const btnClicked = () => {
    setOpenCard(true);
  };
  return (
    <>
      <div
        onClick={btnClicked}
        className="group bg-[#F9FAFB] rounded-xl sm:rounded-2xl cursor-pointer p-1.5 sm:p-2 w-full max-w-[270px] border-[1.5px] border-gray-300"
      >
        <div className="overflow-hidden rounded-xl sm:rounded-2xl mb-1 sm:mb-1.5">
          <img
            className="rounded-xl sm:rounded-2xl w-full aspect-square object-cover transition-transform duration-300 group-hover:scale-105"
            src={img}
            alt={name}
          />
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
            <Plus size={16} className="sm:w-[18px] sm:h-[18px] md:w-5 md:h-5" />
          </button>
        </div>
      </div>

      {openCard && (
        <div className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4">
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white w-full max-w-[750px] h-[calc(100dvh-16px)] sm:h-auto sm:min-h-[650px] max-h-[calc(100dvh-16px)] rounded-2xl sm:rounded-3xl shadow-2xl overflow-y-auto"
          >
            <div className="flex flex-row justify-between gap-4 rounded-3xl bg-gray-100 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-6">
              <div>
                <h1 className="text-[22px] font-extrabold uppercase tracking-[-0.8px] sm:text-[28px] sm:tracking-[-1px]">
                  Delivery Location
                </h1>

                <div className="mt-1 flex items-center gap-1">
                  <MapPin
                    size={24}
                    className="h-4 w-4 shrink-0 text-yellow-500"
                  />

                  <p className="text-[11px] font-semibold uppercase tracking-[0.3px] text-gray-500 sm:text-[13px] sm:tracking-[0.5px]">
                    Select your area
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="flex items-center rounded-[12px] border border-yellow-500 bg-yellow-50 p-2.5 text-yellow-500 transition-colors duration-200 hover:bg-yellow-100 sm:px-3 sm:py-2">
                  <MapPin size={24} className="h-4 w-4 sm:mr-1" />

                  <span className="hidden sm:inline text-[13px] font-extrabold uppercase">
                    Use Location
                  </span>
                </button>

                <button
                  onClick={() => setOpenCard(false)}
                  className="cursor-pointer rounded-full bg-gray-200 p-2.5"
                >
                  <X size={20} className="sm:h-6 sm:w-6" />
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-5 my-8">
              <div className="mx-8 bg-red-100 rounded-[9px] px-4 py-4 border border-red-300">
                <h2 className="text-red-500 font-bold text-[14px]">
                  Location permission denied. Please select manually.
                </h2>
              </div>
              <div className="mx-8 bg-yellow-50 flex flex-col gap-1.5 rounded-[9px] px-4 py-4 border border-yellow-300">
                <p className="text-yellow-500 font-bold text-[12px] uppercase">
                  • Delivering To
                </p>
                <p className="flex items-center font-semibold gap-2">
                  <MapPin size={24} className="text-yellow-500 h-4" /> Not
                  selected yet
                </p>
              </div>
            </div>

            <form className="mx-8">
              <div className="bg-gray-100 flex justify-center rounded-[8px] mb-6">
                <button className="font-semibold text-[17px] cursor-pointer uppercase bg-yellow-500 text-black w-[50%] m-2 py-3 rounded-[8px]">
                  Delivery
                </button>
                <button className="font-semibold text-[17px] cursor-pointer uppercase border border-white bg-white text-black w-[50%] m-2 py-3 rounded-[8px]">
                  pick up
                </button>
              </div>
              <a
                href="#"
                className="flex gap-1 items-center text-emerald-500 font-semibold mb-6"
              >
                <i>Login</i>{" "}
                <span className="text-gray-500 font-medium cursor-text">
                  to save your address for faster checkout.
                </span>
              </a>

              <div className="w-full mb-6 overflow-hidden rounded-2xl border border-yellow-200 bg-white shadow-xl mx-0 sm:mx-auto">
                <div className="bg-yellow-400 px-6 py-5">
                  <h1 className="text-2xl font-bold text-black">
                    Enter Your Details
                  </h1>
                  <p className="mt-1 text-sm text-black/70">
                    Please provide your location and contact information
                  </p>
                </div>

                <div className="space-y-5 p-6">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-gray-800">
                        City
                      </label>

                      <input
                        type="text"
                        placeholder="Enter city"
                        className="h-[55px] w-full rounded-lg border border-gray-300 bg-white px-4 text-gray-800 outline-none transition focus:border-yellow-400 focus:ring-2 focus:ring-yellow-100"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-semibold text-gray-800">
                        Area
                      </label>

                      <input
                        type="text"
                        placeholder="Enter area"
                        className="h-[55px] w-full rounded-lg border border-gray-300 bg-white px-4 text-gray-800 outline-none transition focus:border-yellow-400 focus:ring-2 focus:ring-yellow-100"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-800">
                      Phone Number
                    </label>

                    <div className="flex h-[55px] w-full overflow-hidden rounded-lg border border-gray-300 bg-white transition focus-within:border-yellow-400 focus-within:ring-2 focus-within:ring-yellow-100">
                      <select className="cursor-pointer bg-yellow-50 px-3 font-medium text-gray-800 outline-none">
                        <option value="+92">🇵🇰 +92</option>
                        <option value="+91">🇮🇳 +91</option>
                        <option value="+1">🇺🇸 +1</option>
                        <option value="+44">🇬🇧 +44</option>
                      </select>

                      <input
                        type="tel"
                        placeholder="Phone number"
                        className="min-w-0 flex-1 bg-white px-3 text-gray-800 outline-none"
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    className="h-[55px] text-[19px] uppercase cursor-pointer w-full rounded-lg bg-yellow-400 font-bold text-black shadow-sm transition hover:bg-yellow-500 hover:shadow-md active:scale-[0.98]"
                  >
                    save location
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default PizzaCard;
