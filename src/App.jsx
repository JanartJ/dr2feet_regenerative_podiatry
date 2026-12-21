import React, { useState } from "react";
import Header from "./components/HomeComponents/Header";
import HeroSection from "./components/HomeComponents/HeroSection";
import TaglineSection from "./components/HomeComponents/TaglineSection";
import DoctorTeamSection from "./components/HomeComponents/DoctorTeamSection";
import PressSection from "./components/HomeComponents/PressSection";
import MinimallyInvasiveSection from "./components/HomeComponents/MinimallyInvasiveSection";
import RegenerativeTreatments from "./components/HomeComponents/RegenerativeTreatments";
import CosmeticSection from "./components/HomeComponents/CosmeticSection";
import PatientExperience from "./components/HomeComponents/PatientExperience";
import ReviewsSection from "./components/HomeComponents/ReviewsSection";
import BlogSection from "./components/HomeComponents/BlogSection";
import LocationsSection from "./components/HomeComponents/LocationsSection";
import FAQSection from "./components/HomeComponents/FAQSection";
import Footer from "./components/HomeComponents/Footer";
import AppointmentModal from "./components/AppointmentModal";
import QuickContactFAB from "./components/HomeComponents/QuickContactFAB";

import { Routes, Route } from "react-router-dom";
import ViewAllService from "./components/services/allServices/allservice";
import BunionSurgeryPage from "./components/services/allServices/SurgicalTreatments/BunionSurgery/BunionSurgeryPage";
import "./App.css";
import CornRemovalSurgeryPage from "./components/services/allServices/SurgicalTreatments/CornRemovalSurgery/CornRemovalSurgeryPage";
import CosmeticFootTreatmentsPage from "./components/services/allServices/SurgicalTreatments/CosmeticFootTreatments/CosmeticFootTreatmentsPage";
import CryosurgeryPage from "./components/services/allServices/SurgicalTreatments/Cryosurgery/CryosurgeryPage";
import FlatFootSurgeryPage from "./components/services/allServices/SurgicalTreatments/FlatFootSurgery/FlatFootSurgeryPage";
import HammertoeSurgeryPage from "./components/services/allServices/SurgicalTreatments/HammertoeSurgery/HammertoeSurgeryPage";
import LapiplastyPage from "./components/services/allServices/SurgicalTreatments/Lapiplasty/LapiplastyPage";
import MinimallyInvasiveBunionSurgeryPage from "./components/services/allServices/SurgicalTreatments/MinimallyInvasiveBunionSurgery/MinimallyInvasiveBunionSurgeryPage";
import MinimallyInvasiveFootSurgeryPage from "./components/services/allServices/SurgicalTreatments/MinimallyInvasiveFootSurgery/MinimallyInvasiveFootSurgeryPage";
import MortonsNeuromaTreatmentPage from "./components/services/allServices/SurgicalTreatments/MortonsNeuromaTreatment/MortonsNeuromaTreatmentPage";
import ReconstructiveFootSurgeryPage from "./components/services/allServices/SurgicalTreatments/ReconstructiveFootSurgery/ReconstructiveFootSurgeryPage";
import TailorsBunionSurgeryPage from "./components/services/allServices/SurgicalTreatments/TailorsBunionSurgery/TailorsBunionSurgeryPage";
import ToeShorteningSurgeryPage from "./components/services/allServices/SurgicalTreatments/ToeShorteningSurgery/ToeShorteningSurgeryPage";
import WebbedToeSeparationSurgeryPage from "./components/services/allServices/SurgicalTreatments/WebbedToeSeparationSurgery/WebbedToeSeparationSurgeryPage";
import UnderConstruction from "./components/UnderConstruction";
import AchillesTendonitisTreatmentPage from "./components/services/allServices/HealTreatments/AchillesTendonitisTreatment/AchillesTendonitisTreatmentPage";
import HeelSpurTreatmentPage from "./components/services/allServices/HealTreatments/HeelSpurTreatment/HeelSpurTreatmentPage";
import MinimallyInvasiveTendonRepairPage from "./components/services/allServices/HealTreatments/MinimallyInvasiveTendonRepair/MinimallyInvasiveTendonRepairPage";
import PhysicalTherapyPage from "./components/services/allServices/HealTreatments/PhysicalTherapy/PhysicalTherapyPage";
import PlantarFasciitisTreatmentPage from "./components/services/allServices/HealTreatments/PlantarFasciitisTreatment/PlantarFasciitisTreatmentPage";
import ShockwaveTherapyPage from "./components/services/allServices/HealTreatments/ShockwaveTherapy/ShockwaveTherapyPage";
import AthletesFootTreatmentPage from "./components/services/allServices/NailFungalTreatments/AthletesFootTreatment/AthletesFootTreatmentPage";
import IngrownToenailRemovalPage from "./components/services/allServices/NailFungalTreatments/IngrownToenailRemoval/IngrownToenailRemovalPage";
import MedicalGradePedicurePage from "./components/services/allServices/NailFungalTreatments/MedicalGradePedicure/MedicalGradePedicurePage";
import NailFungusTreatmentsPage from "./components/services/allServices/NailFungalTreatments/NailFungusTreatments/NailFungusTreatmentsPage";
import NailRestorationPage from "./components/services/allServices/NailFungalTreatments/NailRestoration/NailRestorationPage";
import FlatFeetTreatmentPage from "./components/services/allServices/PediatricFootCare/FlatFeetTreatment/FlatFeetTreatmentPage";
import PediatricInToeingOutToeingPage from "./components/services/allServices/PediatricFootCare/PediatricInToeingOutToeing/PediatricInToeingOutToeingPage";
import SprainedAnkleTreatmentPage from "./components/services/allServices/NonSurgicalTreatments/SprainedAnkleTreatment/SprainedAnkleTreatmentPage";
import CortisoneSteroidInjectionsPage from "./components/services/allServices/NonSurgicalTreatments/CortisoneSteroidInjections/CortisoneSteroidInjectionsPage";
import GaitAnalysisPage from "./components/services/allServices/NonSurgicalTreatments/GaitAnalysis/GaitAnalysisPage";
import CustomOrthoticsPage from "./components/services/allServices/NonSurgicalTreatments/CustomOrthotics/CustomOrthoticsPage";
import DiabeticFootCarePage from "./components/services/allServices/NonSurgicalTreatments/DiabeticFootCare/DiabeticFootCarePage";
import GrastonTechniquePage from "./components/services/allServices/NonSurgicalTreatments/GrastonTechnique/GrastonTechniquePage";
import KinesiologyTapingPage from "./components/services/allServices/NonSurgicalTreatments/KinesiologyTaping/KinesiologyTapingPage";
import LiposanaFatPadInjectionsPage from "./components/services/allServices/NonSurgicalTreatments/LiposanaFatPadInjections/LiposanaFatPadInjectionsPage";
import RegenerativeMedicinePage from "./components/services/allServices/NonSurgicalTreatments/RegenerativeMedicine/RegenerativeMedicinePage";
import TurfToeTreatmentPage from "./components/services/allServices/NonSurgicalTreatments/SportsMedicine/TurfToeTreatmentPage";
import RunnersInjuriesPage from "./components/services/allServices/NonSurgicalTreatments/SportsMedicine/RunnersInjuriesPage";
import SportsPodiatristPage from "./components/services/allServices/NonSurgicalTreatments/SportsMedicine/SportsPodiatristPage";
import DanceInjuryTreatmentsPage from "./components/services/allServices/NonSurgicalTreatments/SportsMedicine/DanceInjuryTreatmentsPage";
import StressFracturePage from "./components/services/allServices/NonSurgicalTreatments/StressFracture/StressFracturePage";
import SwiftWartTherapyPage from "./components/services/allServices/NonSurgicalTreatments/SwiftWartTherapy/SwiftWartTherapyPage";
import UltrasoundPage from "./components/services/allServices/NonSurgicalTreatments/Ultrasound/UltrasoundPage";

const Home = () => {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);

  const handleOpenBooking = () => setBookingModalOpen(true);
  const handleCloseBooking = () => setBookingModalOpen(false);

  return (
    <div className="dr2feet-app">
      
      {/* Main Page Sections */}
      <main>
        <HeroSection onOpenBooking={handleOpenBooking} />
        <TaglineSection />
        <DoctorTeamSection onOpenBooking={handleOpenBooking} />
        <PressSection />
        <MinimallyInvasiveSection onOpenBooking={handleOpenBooking} />
        <RegenerativeTreatments onOpenBooking={handleOpenBooking} />
        <CosmeticSection onOpenBooking={handleOpenBooking} />
        <PatientExperience />
        <ReviewsSection />
        <BlogSection />
        <LocationsSection onOpenBooking={handleOpenBooking} />
        <FAQSection />
        {/* Interactive Appointment Booking Modal */}
        <AppointmentModal
          isOpen={bookingModalOpen}
          onClose={handleCloseBooking}
        />
      </main>
    </div>
  );
};
export default function App() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);

  const handleOpenBooking = () => setBookingModalOpen(true);
  const handleCloseBooking = () => setBookingModalOpen(false);

  return (
    <div>
      {/* Header Navigation */}
      <Header onOpenBooking={handleOpenBooking} />
      <Routes>
        <Route path="/" exact element={<Home />} />
        <Route path="/services" exact element={<ViewAllService />} />
        {/* Surgical */}
        <Route path="/services/surgical/bunion-surgery" exact element={<BunionSurgeryPage />} />
        <Route path="/services/surgical/corn-removal-surgery" exact element={<CornRemovalSurgeryPage />} />
        <Route path="/services/surgical/cosmetic-treatments" exact element={<CosmeticFootTreatmentsPage />} />
        <Route path="/services/surgical/cryosurgery" exact element={<CryosurgeryPage />} />
        <Route path="/services/surgical/flat-foot-surgery" exact element={<FlatFootSurgeryPage />} />
        <Route path="/services/surgical/hammer-toe-surgery" exact element={<HammertoeSurgeryPage />} />
        <Route path="/services/surgical/lapiplasty" exact element={<LapiplastyPage />} />
        <Route path="/services/surgical/minimally-invasive-bunion-surgery" exact element={<MinimallyInvasiveBunionSurgeryPage />} />
        <Route path="/services/surgical/minimally-invasive-foot-surgery" exact element={<MinimallyInvasiveFootSurgeryPage />} />
        <Route path="/services/surgical/mortons-neuroma" exact element={<MortonsNeuromaTreatmentPage />} />
        <Route path="/services/surgical/reconstructive-surgery" exact element={<ReconstructiveFootSurgeryPage />} />
        <Route path="/services/surgical/tailors-bunion-surgery" exact element={<TailorsBunionSurgeryPage />} />
        <Route path="/services/surgical/toe-shortening-surgery" exact element={<ToeShorteningSurgeryPage />} />
        <Route path="/services/surgical/webbed-toe-surgery" exact element={<WebbedToeSeparationSurgeryPage />} />
        {/* Heal Treatments */}
        <Route path="/services/heel-treatments/achilles-tendonitis" exact element={<AchillesTendonitisTreatmentPage />} />
        <Route path="/services/heel-treatments/heel-spur" exact element={<HeelSpurTreatmentPage />} />
        <Route path="/services/heel-treatments/minimally-invasive-tendon-repair" exact element={<MinimallyInvasiveTendonRepairPage />} />
        <Route path="/services/heel-treatments/physical-therapy" exact element={<PhysicalTherapyPage />} />
        <Route path="/services/heel-treatments/plantar-fasciitis" exact element={<PlantarFasciitisTreatmentPage />} />
        <Route path="/services/heel-treatments/shockwave-therapy" exact element={<ShockwaveTherapyPage />} />
        {/* Nail And Fungal Treatments */}
        <Route path="/services/nail-fungal-treatments/athletes-foot" exact element={<AthletesFootTreatmentPage />} />
        <Route path="/services/nail-fungal-treatments/ingrown-toenails" exact element={<IngrownToenailRemovalPage />} />
        <Route path="/services/nail-fungal-treatments/medical-grade-pedicure" exact element={<MedicalGradePedicurePage />} />
        <Route path="/services/nail-fungal-treatments/nail-fungus" exact element={<NailFungusTreatmentsPage />} />
        <Route path="/services/nail-fungal-treatments/nail-restoration" exact element={<NailRestorationPage />} />
        {/* Pediatric Footcare */}
        <Route path="/services/pediatric-foot-care/flat-feet" exact element={<FlatFeetTreatmentPage />} />
        <Route path="/services/pediatric-foot-care/in-toeing-out-toeing" exact element={<PediatricInToeingOutToeingPage />} />
        {/* Non Surgical */}
        <Route path="/services/non-surgical/ankle-sprain" exact element={<SprainedAnkleTreatmentPage />} />
        <Route path="/services/non-surgical/cortisone-steroid-injections" exact element={<CortisoneSteroidInjectionsPage />} />
        <Route path="/services/non-surgical/gait-analysis" exact element={<GaitAnalysisPage />} />
        <Route path="/services/non-surgical/custom-orthotics" exact element={<CustomOrthoticsPage />} />
        <Route path="/services/non-surgical/diabetic-foot-care" exact element={<DiabeticFootCarePage />} />
        <Route path="/services/non-surgical/graston-technique" exact element={<GrastonTechniquePage />} />
        <Route path="/services/non-surgical/kinesiology-taping" exact element={<KinesiologyTapingPage />} />
        <Route path="/services/non-surgical/liposana-fat-pad-injections" exact element={<LiposanaFatPadInjectionsPage />} />
        <Route path="/services/non-surgical/regenerative-medicine" exact element={<RegenerativeMedicinePage />} />
        <Route path="/services/non-surgical/runner-injuries" exact element={<RunnersInjuriesPage />} />
        <Route path="/services/non-surgical/dance-injuries" exact element={<DanceInjuryTreatmentsPage />} />
        <Route path="/services/non-surgical/sports-podiatry" exact element={<SportsPodiatristPage />} />
        <Route path="/services/non-surgical/stress-fractures" exact element={<StressFracturePage />} />
        <Route path="/services/non-surgical/swift-wart-therapy" exact element={<SwiftWartTherapyPage />} />
        <Route path="/services/non-surgical/turf-toe" exact element={<TurfToeTreatmentPage />} />
        <Route path="/services/non-surgical/ultrasound" exact element={<UltrasoundPage />} />
        {/* <Route
        path="/services/surgical"
        element={<Surgical />}
      /> */}
      <Route
        path="/conditions/*"
        exact
        element={<UnderConstruction />}
      />
      <Route
        path="/our-practice/*"
        exact
        element={<UnderConstruction />}
      />
      <Route
        path="/resources/*"
        exact
        element={<UnderConstruction />}
      />
      </Routes>
      {/* Footer */}
      <Footer onOpenBooking={handleOpenBooking} />

      {/* Interactive Appointment Booking Modal */}
      <AppointmentModal
        isOpen={bookingModalOpen}
        onClose={handleCloseBooking}
      />

      {/* Floating Action Button */}
      <QuickContactFAB onOpenBooking={handleOpenBooking} />
    </div>
  );
}
