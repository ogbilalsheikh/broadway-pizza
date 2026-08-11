import React from "react";
import Logo from "../assets/Logo.png";
import { Flame, MapPin } from "lucide-react";

function Navbar() {
  return (
    <header
      className="
        fixed
        top-0
        left-0
        lg:left-20
        right-0
        h-16
        lg:h-20
        bg-white
        border-b
        border-gray-200
        flex
        items-center
        justify-between
        px-3
        sm:px-4
        lg:px-8
        z-40
      "
    >

      <img
        src={Logo}
        alt="Logo"
        className="
          w-24
          sm:w-28
          lg:w-32
          transition-transform
          duration-300
          hover:scale-105
        "
      />


      <div className="flex items-center gap-2 sm:gap-4 lg:gap-6">

        <button
          className="
            group
            w-10
            h-10
            sm:w-auto
            sm:h-10
            border
            border-red-200
            flex
            items-center
            justify-center
            sm:gap-1
            cursor-pointer
            bg-red-100
            sm:px-4
            rounded-full
            text-[12px]
            font-bold
            transition-all
            duration-200
            hover:bg-[#dc2626]
            hover:text-white
            hover:border-[#dc2626]
          "
        >
          <Flame
            size={18}
            fill="currentColor"
            className="text-[#dc2626] group-hover:text-white"
          />

          <span className="hidden sm:inline">
            HOT DEALS
          </span>
        </button>

        <button
          className="
            group
            flex
            items-center
            gap-2
            sm:gap-3
            px-1
            sm:px-2
            py-1
            sm:py-2
            cursor-pointer
            rounded-[8px]
            hover:bg-gray-100
          "
        >

          <div
            className="
              w-9 h-9
              sm:w-10 sm:h-10
              rounded-full
              bg-gray-100
              shadow
              flex
              items-center
              justify-center
              group-hover:bg-yellow-400
              transition
            "
          >
            <MapPin
              size={19}
              className="
                text-[#FBBF24]
                group-hover:text-white
                transition
              "
            />
          </div>

          <div className="hidden sm:block text-left leading-tight">
            <span className="block text-[10px] text-gray-500 uppercase">
              Delivering to
            </span>

            <span className="text-sm font-bold text-gray-900">
              Select location
            </span>
          </div>
          <span className="hidden sm:block text-gray-400 text-xs">
            ⌄
          </span>
        </button>
      </div>
    </header>
  );
}

export default Navbar;