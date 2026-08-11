import React from "react";
import Navbar from "./components/Navbar";
import Slide from "./components/Slide";
import HeroImage from "./components/HeroImage";
import PizzaCard from "./components/PizzaCard";
import TrendingSection from "./components/TrendingSection";
import MidNightSection from "./components/MidNightSection";
import ComboSection from "./components/ComboSection";
import CrazyDouble from "./components/CrazyDouble";
import FamilySection from "./components/FamilySection";
import StarterSection from "./components/StarterSection";
import FlavourSection from "./components/FlavourSection";
import RoyalFlavourSection from "./components/RoyalFlavourSection";
import PastaSection from "./components/PastaSection";
import DessertsSection from "./components/DessertsSection";
import ExtraSection from "./components/ExtraSection";
import AppGoogleCard from "./components/AppGoogleCard";
import FooterSection from "./components/FooterSection";

function App() {
  return (
    <>
      <Navbar />
      <main className="ml-0 lg:ml-20 pt-20 lg:pt-24 w-full lg:w-[calc(100%-80px)] pb-4 lg:pb-0">
        <div className="w-full px-3 sm:px-4 lg:px-6">
          <Slide />
          <HeroImage />
          <TrendingSection />
          <MidNightSection />
          <ComboSection />
          <CrazyDouble />
          <FamilySection />
          <StarterSection />
          <FlavourSection />
          <RoyalFlavourSection />
          <PastaSection />
          <DessertsSection />
          <ExtraSection />
          <AppGoogleCard />
          <FooterSection />
        </div>
      </main>
    </>
  );
}

export default App;
