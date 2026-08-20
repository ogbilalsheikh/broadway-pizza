import React from "react";
import { Images } from "lucide-react";
import { Download } from "lucide-react";

function ProductMenuHeader() {
  return (
    <>
      <header className="w-full bg-white mb-6 flex justify-between items-center border-b border-gray-300 pb-4 ">
        <div className="flex items-center gap-2">
          <div className="w-12 h-12 rounded-lg bg-yellow-500 flex items-center justify-center text-black">
            <Images size={23} />
          </div>
          <div className="flex flex-col gap-0">
            <h1 className="font-semibold text-2xl uppercase">menu</h1>
            <p className="text-[13px] text-gray-500 tracking-wider">Download menu and browse image gallery</p>
          </div>
        </div>
        <div>
            <button className="bg-yellow-500 py-3 px-4 rounded-[8px] cursor-pointer text-[13px] font-bold tracking-wide uppercase flex items-center gap-2"><Download size={20} /> Download Menu</button>
        </div>
      </header>
    </>
  );
}

export default ProductMenuHeader;
