import React, { useState } from "react";
import {
  X,
  UserRound,
  AtSign,
  Smartphone,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import LOGO from '../assets/Logo.png'

function ProfileLogIn({setProfile}) {
  return (
    <section
      onClick={() => setProfile(false)}
      className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm flex items-center justify-center p-0 sm:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative bg-white w-full max-w-[500px] h-full sm:h-auto sm:min-h-[600px] max-h-[100dvh] sm:max-h-[calc(100dvh-32px)] rounded-none sm:rounded-3xl shadow-2xl overflow-y-auto px-0 sm:px-8"
      >
        <button
          onClick={() => setProfile(false)}
          className="absolute top-5 right-5 z-10 w-10 h-10 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center cursor-pointer hover:bg-gray-200 transition"
        >
          <X size={20} className="text-gray-700" />
        </button>

        <div className="pt-14 sm:pt-12 pb-6">

          <div className="flex justify-center">
            <img
              src={LOGO}
              alt="Broadway Pizza"
              className="h-[55px] sm:h-[60px] object-contain"
            />
          </div>

          <div className="text-center mt-3 mb-8">
            <h1 className="text-[25px] sm:text-[26px] font-extrabold text-gray-900 uppercase">
              Sign In To Continue
            </h1>

            <p className="mt-2 px-6 sm:px-0 text-[12px] sm:text-[13px] leading-4 text-gray-500">
              Returning users can continue with phone only.
              <br />
              New users should add name and email.
            </p>
          </div>

          <div className="mt-8 space-y-5 px-6 sm:px-0">

            <div>
              <label className="block mb-2 ml-4 text-[10px] sm:text-[11px] font-bold tracking-wider text-yellow-500 uppercase">
                Full Name
              </label>

              <div className="flex items-center gap-4 h-[58px] px-4 rounded-2xl bg-gray-100 border border-gray-200">
                <UserRound
                  size={20}
                  className="text-gray-500 shrink-0"
                />

                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full bg-transparent outline-none text-gray-700 font-semibold placeholder:text-gray-500"
                />
              </div>
            </div>

            <div>
              <label className="block mb-2 ml-4 text-[10px] sm:text-[11px] font-bold tracking-wider text-yellow-500 uppercase">
                Email
              </label>

              <div className="flex items-center gap-4 h-[58px] px-4 rounded-2xl bg-gray-100 border border-gray-200">
                <AtSign
                  size={20}
                  className="text-gray-500 shrink-0"
                />

                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full bg-transparent outline-none text-gray-700 font-semibold placeholder:text-gray-500"
                />
              </div>
            </div>

            <div>
              <label className="block mb-2 ml-4 text-[10px] sm:text-[11px] font-bold tracking-wider text-yellow-500 uppercase">
                Mobile Number
              </label>

              <div className="flex items-center gap-4 h-[58px] px-4 rounded-2xl bg-gray-100 border border-gray-200">
                <Smartphone
                  size={20}
                  className="text-gray-500 shrink-0"
                />

                <input
                  type="tel"
                  placeholder="Enter mobile number"
                  className="w-full bg-transparent outline-none text-gray-700 font-semibold tracking-wide placeholder:text-gray-500"
                />
              </div>
            </div>

            <button
              className="w-full h-[58px] rounded-2xl bg-gray-300 text-gray-500 font-extrabold text-[16px] sm:text-[17px] uppercase tracking-wide flex items-center justify-center gap-2 cursor-pointer hover:bg-yellow-500 hover:text-black transition"
            >
              Get Verification Code
              <ArrowRight size={22} />
            </button>

          </div>

          <div className="mt-5 px-6 sm:px-0">
            <div className="border-t border-dashed border-gray-200 pt-4 flex items-center justify-center gap-2">
              <ShieldCheck
                size={14}
                className="text-green-500"
              />

              <p className="text-[10px] font-bold text-gray-500 uppercase">
                100% Secure Login • No Spam
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default ProfileLogIn;