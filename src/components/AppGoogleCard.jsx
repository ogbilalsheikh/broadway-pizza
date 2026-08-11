import React from "react";

function AppGoogleCard() {
  return (
    <section className="w-full rounded-[24px] sm:rounded-[28px] border my-8 sm:my-12 lg:my-16 border-gray-200 bg-gray-50 px-4 sm:px-6 lg:px-8 py-5 sm:py-6 lg:py-7">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 lg:gap-8">
        <div className="w-full">
          <h2 className="text-[23px] sm:text-[26px] lg:text-[30px] font-extrabold leading-tight text-[#171717]">
            Order faster with our App
          </h2>

          <p className="mt-2 sm:mt-3 max-w-[500px] text-[14px] sm:text-[16px] lg:text-[17px] leading-6 sm:leading-7 text-gray-500">
            Download the Broadway Pizza App for exclusive deals, real-time order
            tracking, and seamless reordering.
          </p>
        </div>

        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          <a href="#" className="block">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
              alt="Get it on Google Play"
              className="transition-transform duration-300 hover:scale-105 h-[32px] sm:h-[36px] lg:h-[40px] w-auto"
            />
          </a>

          <a href="#" className="block">
            <img
              src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
              alt="Download on the App Store"
              className="transition-transform duration-300 hover:scale-105 h-[32px] sm:h-[36px] lg:h-[40px] w-auto"
            />
          </a>
        </div>
      </div>
    </section>
  );
}

export default AppGoogleCard;
