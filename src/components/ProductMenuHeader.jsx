import React from "react";
import { Images } from "lucide-react";
import { Download } from "lucide-react";

function ProductMenuHeader() {
  return (
    <>
      <header className="w-full bg-white mb-6 flex justify-between sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-300 pb-4">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-yellow-500 flex items-center justify-center text-black shrink-0">
            <Images size={20} className="sm:w-[23px] sm:h-[23px]" />
          </div>

          <div className="flex flex-col gap-0">
            <h1 className="font-semibold text-xl sm:text-2xl uppercase">
              menu
            </h1>

            <p className="text-[11px] sm:text-[13px] text-gray-500 tracking-wider">
              Download menu and browse image gallery
            </p>
          </div>
        </div>
        <div className=" sm:w-auto">
          <button className="bg-yellow-500 py-3 px-4 rounded-[8px] cursor-pointer text-[12px] sm:text-[13px] font-bold tracking-wide uppercase flex items-center justify-center gap-2">
            <Download size={20} />
            <span className="hidden sm:inline">Download Menu</span>
          </button>
        </div>
      </header>
    </>
  );
}

export default ProductMenuHeader;
