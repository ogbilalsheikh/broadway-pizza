import React from "react";

function SearchSection() {
  return (
    <>
      <div className="flex justify-between items-center px-8 py-5 bg-[radial-gradient(circle_at_center,_#DDEFC5,_#FFFFFF_75%)] border-b-2 border-[#D4E157]">
        <div>
          <h2 className="text-2xl font-bold text-[#285943] tracking-wide">
            What do you want to search?
          </h2>

          <p className="text-sm text-[#6B7D45] mt-1">
            What pizza are you looking for?
          </p>
        </div>

        <div className="relative">
          <input
            type="search"
            placeholder="Search products..."
            className="w-[280px] h-[42px] px-4 rounded-full
      bg-white border-2 border-[#A4C639]
     text-sm text-[#285943]
     outline-none
      placeholder:text-gray-400
      "
          />
        </div>
      </div>
    </>
  );
}

export default SearchSection;
