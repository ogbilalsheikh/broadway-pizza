import React from "react";
import Logo from "../assets/Logo.png";

function FooterSection() {
    return (
        <footer className="w-full bg-white px-5 sm:px-8 lg:px-10 pt-10 sm:pt-12 pb-6 sm:pb-8">

            <div className="
        grid
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-4
        gap-10
        sm:gap-12
        lg:gap-16
      ">

                <div>
                    <img
                        src={Logo}
                        alt="Broadway Pizza"
                        className="w-[90px] sm:w-[95px] h-auto mb-4 transition-transform duration-300 hover:scale-105"
                    />

                    <p className="
            max-w-[260px]
            sm:max-w-[220px]
            text-[14px]
            leading-5
            text-gray-500
          ">
                        Taste the perfection in every slice. We are committed to
                        serving the best pizza in town with premium ingredients.
                    </p>
                </div>

                <div>
                    <h3 className="text-[14px] sm:text-[15px] font-extrabold tracking-wider text-[#202020] mb-5 sm:mb-6">
                        COMPANY
                    </h3>

                    <div className="flex flex-col gap-3.5 sm:gap-4 text-[14px] sm:text-[15px] text-gray-500">
                        <a href="#" className="hover:text-black transition-colors">
                            Home
                        </a>

                        <a href="#" className="hover:text-black transition-colors">
                            Blog
                        </a>

                        <a href="#" className="hover:text-black transition-colors">
                            Hot Deals
                        </a>

                        <a href="#" className="hover:text-black transition-colors">
                            My Account
                        </a>

                        <a href="#" className="hover:text-black transition-colors">
                            Privacy Policy
                        </a>
                    </div>
                </div>

                <div>
                    <h3 className="text-[14px] sm:text-[15px] font-extrabold tracking-wider text-[#202020] mb-5 sm:mb-6">
                        SUPPORT
                    </h3>

                    <div className="flex flex-col gap-3.5 sm:gap-4 text-[14px] sm:text-[15px] text-gray-500">
                        <a href="#" className="hover:text-black transition-colors">
                            Contact Us
                        </a>

                        <a href="#" className="hover:text-black transition-colors">
                            Feedback
                        </a>

                        <a href="#" className="hover:text-black transition-colors">
                            Our Locations
                        </a>
                    </div>
                </div>

                <div>
                    <h3 className="text-[14px] sm:text-[15px] font-extrabold tracking-wider text-[#202020] mb-5 sm:mb-6">
                        SOCIAL
                    </h3>

                    <div className="flex gap-3">

                        <a
                            href="#"
                            className="w-14 h-10 rounded-xl bg-[#f5f5f5] flex items-center justify-center text-gray-600 transition-all duration-300 hover:bg-yellow-500 hover:text-white hover:scale-110"
                        >
                            <i className="fa-brands fa-facebook-f text-[14px] px-1"></i>
                        </a>

                        <a
                            href="#"
                            className="w-14 h-10 rounded-xl bg-[#f5f5f5] flex items-center justify-center text-gray-600 transition-all duration-300 hover:bg-yellow-500 hover:text-white hover:scale-110"
                        >
                            <i className="fa-brands fa-instagram text-[14px] px-1"></i>
                        </a>

                        <a
                            href="#"
                            className="w-14 h-10 rounded-xl bg-[#f5f5f5] flex items-center justify-center text-gray-600 transition-all duration-300 hover:bg-yellow-500 hover:text-white hover:scale-110"
                        >
                            <i className="fa-brands fa-whatsapp text-[14px] px-1"></i>
                        </a>

                        <a
                            href="#"
                            className="w-14 h-10 rounded-xl bg-[#f5f5f5] flex items-center justify-center text-gray-600 transition-all duration-300 hover:bg-yellow-500 hover:text-white hover:scale-110"
                        >
                            <i className="fa-solid fa-phone text-[14px] px-1"></i>
                        </a>

                    </div>

                    <p className="mt-5 sm:mt-6 max-w-[250px] text-[13px] italic leading-5 text-gray-500">
                        “Wherever your craving calls — we're already there, one
                        perfect slice away.”
                    </p>
                </div>
            </div>

            <div className="
        mt-12
        sm:mt-16
        border-t border-gray-200
        pt-6 sm:pt-8
        flex
        flex-col
        md:flex-row
        items-center
        justify-between
        gap-5
      ">

                <p className="
          text-[12px]
          sm:text-[13px]
          text-gray-400
          text-center
          md:text-left
        ">
                    © 2026 Broadway Pizza Pakistan [J & S CORPORATION]. All rights reserved.
                </p>

                <div className="
          flex
          items-center
          justify-center
          gap-2
          rounded-full
          border border-yellow-200
          bg-yellow-50
          px-3 sm:px-4
          py-1.5
        ">
                    <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 shrink-0"></span>

                    <span className="
            text-[8px]
            sm:text-[10px]
            font-bold
            tracking-wide
            text-yellow-600
            whitespace-nowrap
          ">
                        CREATED AND MANAGED WITH CARE BY CLOBUZZ
                    </span>
                </div>

            </div>
        </footer>
    );
}

export default FooterSection;