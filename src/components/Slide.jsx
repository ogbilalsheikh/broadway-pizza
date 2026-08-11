// import {
//   Menu,
//   House,
//   Utensils,
//   Flame,
//   MapPin,
//   Gift,
//   UserRound,
//   ShoppingBag,
//   Moon,
// } from "lucide-react";

// function Slide() {
//   return (
//     <>
//       <aside className="
//         hidden
//         lg:flex
//         fixed
//         left-0
//         top-0
//         h-screen
//         w-20
//         bg-white
//         border-r
//         border-gray-200
//         flex-col
//         items-center
//         py-7
//         z-50
//       ">

//         <button className="w-11 cursor-pointer h-11 rounded-[8px] bg-gray-100 flex items-center justify-center mb-7 hover:bg-gray-200 transition">
//           <Menu size={22} />
//         </button>

//         <button className="w-11 cursor-pointer h-11 rounded-[8px] bg-yellow-500 text-white flex items-center justify-center mb-7 shadow-lg shadow-yellow-200">
//           <House size={21} />
//         </button>

//         <button className="w-11 cursor-pointer h-11 rounded-[8px] mb-7 text-yellow-500 flex items-center justify-center hover:bg-gray-100 hover:text-gray-600 transition">
//           <Utensils size={21} />
//         </button>

//         <button className="w-11 cursor-pointer h-11 rounded-[8px] mb-7 text-red-400 flex items-center justify-center hover:bg-gray-100 hover:text-gray-600 transition">
//           <Flame size={21} />
//         </button>

//         <button className="w-11 cursor-pointer h-11 rounded-[8px] mb-7 text-gray-500 flex items-center justify-center hover:bg-gray-100 hover:text-gray-600 transition">
//           <MapPin size={21} />
//         </button>

//         <button className="w-11 cursor-pointer h-11 rounded-[8px] mb-7 text-pink-500 flex items-center justify-center hover:bg-gray-100 hover:text-gray-600 transition">
//           <Gift size={21} />
//         </button>

//         <button className="w-11 cursor-pointer h-11 rounded-[8px] mb-7 text-gray-500 flex items-center justify-center hover:bg-gray-100 hover:text-gray-600 transition">
//           <UserRound size={21} />
//         </button>

//         <button className="w-11 cursor-pointer h-11 rounded-[8px] mb-7 text-gray-500 flex items-center justify-center hover:bg-gray-100 hover:text-gray-600 transition">
//           <ShoppingBag size={21} />
//         </button>

//         <button className="w-11 cursor-pointer h-11 rounded-[8px] text-gray-500 flex items-center justify-center hover:bg-gray-100 hover:text-gray-600 transition">
//           <Moon size={21} />
//         </button>

//       </aside>

//       <aside
//         className="
//     lg:hidden
//     fixed
//     bottom-1
//     left-1
//     right-1
//     z-50
//     px-3
//   "
//       >
//         <div
//           className="
//       relative
//       w-full
//       h-[66px]
//       rounded-[34px]
//       bg-white/90
//       backdrop-blur-md
//       border
//       border-gray-200
//       shadow-lg
//       grid
//       grid-cols-5
//       items-center
//     "
//         >

//           <div className="flex justify-center">
//             <button
//               className="
//           w-11 h-11
//           rounded-full
//           bg-gray-50
//           border border-gray-200
//           flex items-center justify-center
//           text-yellow-500
//         "
//             >
//               <House size={20} />
//             </button>
//           </div>

//           <div className="flex justify-center">
//             <button
//               className="
//           w-11 h-11
//           rounded-full
//           bg-gray-50
//           border border-gray-200
//           flex items-center justify-center
//           text-yellow-500
//         "
//             >
//               <Utensils size={20} />
//             </button>
//           </div>

//           <div className="flex justify-center">
//             <button
//               className="
//           absolute
//           top-1/2
//           -translate-y-1/2
//           w-[58px] h-[58px]
//           rounded-full
//           bg-yellow-500
//           text-white
//           border-[4px]
//           border-white
//           flex items-center justify-center
//           shadow-lg
//           shadow-yellow-300
//         "
//             >
//               <ShoppingBag size={23} />
//             </button>
//           </div>

//           <div className="flex justify-center">
//             <button
//               className="
//           w-11 h-11
//           rounded-full
//           bg-gray-50
//           border border-gray-200
//           flex items-center justify-center
//           text-red-400
//         "
//             >
//               <Flame size={20} />
//             </button>
//           </div>

//           <div className="flex justify-center">
//             <button
//               className="
//           w-11 h-11
//           rounded-full
//           bg-gray-50
//           border border-gray-200
//           flex items-center justify-center
//           text-gray-500
//         "
//             >
//               <Menu size={21} />
//             </button>
//           </div>

//         </div>
//       </aside>

//     </>
//   );
// }

// export default Slide;

import React, { useState } from "react";

import {
  Menu,
  X,
  House,
  Utensils,
  Flame,
  MapPin,
  Gift,
  UserRound,
  ShoppingBag,
  Moon,
  FileText,
  MessageCircle,
  ThumbsUp,
} from "lucide-react";

function Slide() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <aside
        className="
          hidden
          lg:flex
          fixed
          left-0
          top-0
          h-screen
          w-20
          bg-white
          border-r
          border-gray-200
          flex-col
          items-center
          py-7
          z-50
        "
      >
        <button
          onClick={() => setMenuOpen(true)}
          className="
            w-11
            h-11
            cursor-pointer
            rounded-[8px]
            bg-gray-100
            flex
            items-center
            justify-center
            mb-7
            hover:bg-gray-200
            transition
          "
        >
          <Menu size={22} />
        </button>

        <button
          className="
            w-11
            h-11
            cursor-pointer
            rounded-[8px]
            bg-yellow-500
            text-white
            flex
            items-center
            justify-center
            mb-7
            shadow-lg
            shadow-yellow-200
          "
        >
          <House size={21} />
        </button>

        <button
          className="w-11 h-11 cursor-pointer rounded-[8px] mb-7 text-yellow-500 flex items-center justify-center hover:bg-gray-100 hover:text-gray-600 transition
          "
        >
          <Utensils size={21} />
        </button>

        <button
          className="
            w-11
            h-11
            cursor-pointer
            rounded-[8px]
            mb-7
            text-red-400
            flex
            items-center
            justify-center
            hover:bg-gray-100
            hover:text-gray-600
            transition
          "
        >
          <Flame size={21} />
        </button>

        <button
          className="
            w-11
            h-11
            cursor-pointer
            rounded-[8px]
            mb-7
            text-gray-500
            flex
            items-center
            justify-center
            hover:bg-gray-100
            hover:text-gray-600
            transition
          "
        >
          <MapPin size={21} />
        </button>

        <button
          className="
            w-11
            h-11
            cursor-pointer
            rounded-[8px]
            mb-7
            text-pink-500
            flex
            items-center
            justify-center
            hover:bg-gray-100
            hover:text-gray-600
            transition
          "
        >
          <Gift size={21} />
        </button>

        <button
          className="
            w-11
            h-11
            cursor-pointer
            rounded-[8px]
            mb-7
            text-gray-500
            flex
            items-center
            justify-center
            hover:bg-gray-100
            hover:text-gray-600
            transition
          "
        >
          <UserRound size={21} />
        </button>

        <button
          className="
            w-11
            h-11
            cursor-pointer
            rounded-[8px]
            mb-7
            text-gray-500
            flex
            items-center
            justify-center
            hover:bg-gray-100
            hover:text-gray-600
            transition
          "
        >
          <ShoppingBag size={21} />
        </button>

        <button
          className="
            w-11
            h-11
            cursor-pointer
            rounded-[8px]
            text-gray-500
            flex
            items-center
            justify-center
            hover:bg-gray-100
            hover:text-gray-600
            transition
          "
        >
          <Moon size={21} />
        </button>
      </aside>

      <aside
        className="
          lg:hidden
          fixed
          bottom-1
          left-1
          right-1
          z-50
          px-3
        "
      >
        <div
          className="
            relative
            w-full
            h-[66px]
            rounded-[34px]
            bg-white/90
            backdrop-blur-md
            border
            border-gray-200
            shadow-lg
            grid
            grid-cols-5
            items-center
          "
        >
          <div className="flex justify-center">
            <button
              className="
                w-11
                h-11
                rounded-full
                bg-gray-50
                border
                border-gray-200
                flex
                items-center
                justify-center
                text-yellow-500
              "
            >
              <House size={20} />
            </button>
          </div>

          <div className="flex justify-center">
            <button
              className="
                w-11
                h-11
                rounded-full
                bg-gray-50
                border
                border-gray-200
                flex
                items-center
                justify-center
                text-yellow-500
              "
            >
              <Utensils size={20} />
            </button>
          </div>

          <div className="flex justify-center">
            <button
              className="
                absolute
                top-1/2
                -translate-y-1/2
                w-[58px]
                h-[58px]
                rounded-full
                bg-yellow-500
                text-white
                border-[4px]
                border-white
                flex
                items-center
                justify-center
                shadow-lg
                shadow-yellow-300
              "
            >
              <ShoppingBag size={23} />
            </button>
          </div>

          <div className="flex justify-center">
            <button
              className="
                w-11
                h-11
                rounded-full
                bg-gray-50
                border
                border-gray-200
                flex
                items-center
                justify-center
                text-red-400
              "
            >
              <Flame size={20} />
            </button>
          </div>

          <div className="flex justify-center">
            <button
              onClick={() => setMenuOpen(true)}
              className="
                w-11
                h-11
                rounded-full
                bg-gray-50
                border
                border-gray-200
                flex
                items-center
                justify-center
                text-gray-500
                cursor-pointer
              "
            >
              <Menu size={21} />
            </button>
          </div>
        </div>
      </aside>

      <div
        onClick={() => setMenuOpen(false)}
        className={`
          fixed
          inset-0
          bg-black/40
          z-[60]
          transition-opacity
          duration-300
          ${menuOpen ? "opacity-100 visible" : "opacity-0 invisible"}
        `}
      />

      <aside
        className={`
          fixed
          top-0
          left-0
          h-screen
          w-[320px]
          sm:w-[350px]
          bg-white
          z-[70]
          shadow-2xl
          flex
          flex-col
          transition-transform
          duration-300
          ease-out
          ${menuOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <div
          className="
            h-[105px]
            shrink-0
            border-b
            border-gray-200
            flex
            items-center
            justify-between
            px-6
          "
        >
          <div className="flex items-center gap-3">
            <div
              className="
                w-[58px]
                h-[58px]
                rounded-full
                bg-yellow-500
                text-black
                flex
                items-center
                justify-center
                shadow-lg
                shadow-yellow-100
                border-[3px]
                border-white
                shrink-0
              "
            >
              <UserRound size={25} />
            </div>

            <div className="leading-tight">
              <h2
                className="
                  text-[19px]
                  font-extrabold
                  text-gray-800
                "
              >
                Sign In
              </h2>

              <p
                className="
                  text-[11px]
                  font-extrabold
                  text-yellow-600
                  tracking-wide
                "
              >
                TAP TO LOGIN
              </p>
            </div>
          </div>

          <button
            onClick={() => setMenuOpen(false)}
            className="
              text-gray-400
              hover:text-gray-600
              transition
              cursor-pointer
            "
          >
            <X size={25} />
          </button>
        </div>

        <div
          className="
            flex-1
            overflow-y-auto
            px-5
            py-2
          "
        >
          <button
            className="
              w-full
              h-[56px]
              flex
              items-center
              gap-4
              text-gray-600
              hover:text-gray-900
              transition
            "
          >
            <MapPin size={21} strokeWidth={1.8} className="text-gray-400" />

            <span className="font-bold text-[16px]">Our Locations</span>

            <span className="ml-auto text-gray-300 text-xl">›</span>
          </button>

          <button
            className="
              w-full
              h-[56px]
              flex
              items-center
              gap-4
              text-gray-600
              hover:text-gray-900
              transition
            "
          >
            <Utensils size={21} strokeWidth={1.8} className="text-gray-400" />

            <span className="font-bold text-[16px]">Menu</span>

            <span className="ml-auto text-gray-300 text-xl">›</span>
          </button>

          <button
            className="
              w-full
              h-[56px]
              flex
              items-center
              gap-4
              text-gray-600
              hover:text-gray-900
              transition
            "
          >
            <FileText size={21} strokeWidth={1.8} className="text-gray-400" />

            <span className="font-bold text-[16px]">Broadway Blog</span>

            <span className="ml-auto text-gray-300 text-xl">›</span>
          </button>

          <button
            className="
              w-full
              h-[56px]
              flex
              items-center
              gap-4
              text-gray-600
              hover:text-gray-900
              transition
            "
          >
            <MessageCircle
              size={21}
              strokeWidth={1.8}
              className="text-gray-400"
            />

            <span className="font-bold text-[16px]">Support & Contact</span>

            <span className="ml-auto text-gray-300 text-xl">›</span>
          </button>

          <button
            className="
              w-full
              h-[56px]
              flex
              items-center
              gap-4
              text-gray-600
              hover:text-gray-900
              transition
            "
          >
            <ThumbsUp size={21} strokeWidth={1.8} className="text-gray-400" />

            <span className="font-bold text-[16px]">Share Feedback</span>

            <span className="ml-auto text-gray-300 text-xl">›</span>
          </button>

          <div className="border-t border-gray-100 my-2" />

          <button
            className="
              w-full
              h-[56px]
              flex
              items-center
              gap-4
              text-gray-600
              hover:text-gray-900
              transition
            "
          >
            <Utensils size={21} strokeWidth={1.8} className="text-gray-400" />

            <span className="font-bold text-[16px]">Catering Services</span>

            <span className="ml-auto text-gray-300 text-xl">›</span>
          </button>

          <button
            className="
              w-full
              h-[56px]
              flex
              items-center
              gap-4
              text-gray-600
              hover:text-gray-900
              transition
            "
          >
            <Gift size={21} strokeWidth={1.8} className="text-gray-400" />

            <span className="font-bold text-[16px]">Birthday Parties</span>

            <span className="ml-auto text-gray-300 text-xl">›</span>
          </button>

          <button
            className="
              w-full
              h-[56px]
              flex
              items-center
              gap-4
              text-gray-600
              hover:text-gray-900
              transition
            "
          >
            <Gift size={21} strokeWidth={1.8} className="text-gray-400" />

            <span className="font-bold text-[16px]">Offers</span>

            <span className="ml-auto text-gray-300 text-xl">›</span>
          </button>

          <button
            className="
              w-full
              h-[56px]
              flex
              items-center
              gap-4
              text-gray-600
              hover:text-gray-900
              transition
            "
          >
            <UserRound size={21} strokeWidth={1.8} className="text-gray-400" />

            <span className="font-bold text-[16px]">My Account</span>

            <span className="ml-auto text-gray-300 text-xl">›</span>
          </button>
        </div>

        <div
          className="
            shrink-0
            bg-white
            px-6
            pt-3
            pb-2
            border-t
            border-gray-100
          "
        >
          <button
            className="
              w-full
              h-[52px]
              rounded-xl
              bg-[#FFF7E3]
              flex
              items-center
              justify-center
              gap-3
              text-gray-900
              font-bold
              text-[16px]
              hover:bg-yellow-100
              transition
              cursor-pointer
            "
          >
            <UserRound size={19} />
            Sign In
          </button>

          <p
            className="
              text-center
              text-[9px]
              font-extrabold
              tracking-wider
              text-gray-300
              mt-4
            "
          >
            BROADWAY APP V2.4.0
          </p>
        </div>
      </aside>
    </>
  );
}

export default Slide;
