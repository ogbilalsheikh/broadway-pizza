import React from 'react'
import HeroImage from "../components/HeroImage";
import TrendingSection from "../components/TrendingSection";
import MidNightSection from "../components/MidNightSection";
import ComboSection from "../components/ComboSection";
import CrazyDouble from "../components/CrazyDouble";
import FamilySection from "../components/FamilySection";
import StarterSection from "../components/StarterSection";
import FlavourSection from "../components/FlavourSection";
import RoyalFlavourSection from "../components/RoyalFlavourSection";
import PastaSection from "../components/PastaSection";
import DessertsSection from "../components/DessertsSection";
import ExtraSection from "../components/ExtraSection";
import AppGoogleCard from "../components/AppGoogleCard";
import FooterSection from "../components/FooterSection";
import SearchSection from '../components/searchSection';

function Home() {
  return (
    <>
      <HeroImage />
      <SearchSection />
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
    </>
  );
}

export default Home;