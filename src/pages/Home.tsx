import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import HeroSection from "../components/home/HeroSection";
import MedicalSpecialties from "../components/home/MedicalSpecialties";
import FeaturedDoctorsList from "../components/home/FeaturedDoctorsList";
import WhyChooseUs from "../components/home/WhyChooseUs";
import HowItWorksWorkflow from "../components/home/HowItWorksWorkflow";
import HealthcareServices from "../components/home/HealthcareServices";
import TrustAndSecurity from "../components/home/TrustAndSecurity";
import FaqAccordion from "../components/home/FaqAccordion";
import HomeCtaBanner from "../components/home/HomeCtaBanner";

import { getPlatformStats } from "../api/homeApi";
import { getVerifiedDoctors, getDoctorSpecialties } from "../api/doctors";
import type { PlatformStats } from "../types/home";

export default function HomePage() {
  const navigate = useNavigate();

  const [specialtiesList, setSpecialtiesList] = useState<string[]>([]);
  const [stats, setStats] = useState<PlatformStats | null>(null);
  const [featuredDoctors, setFeaturedDoctors] = useState<any[]>([]);

  useEffect(() => {
    document.title = "MediConnect - Expert Healthcare";

    const fetchHomeData = async () => {
      try {
        const statsData = await getPlatformStats();
        setStats(statsData);

        const doctorsRes = await getVerifiedDoctors({ limit: 4 });
        if (doctorsRes.data && doctorsRes.data.data && Array.isArray(doctorsRes.data.data.doctors)) {
          setFeaturedDoctors(doctorsRes.data.data.doctors);
        } else if (doctorsRes.data && Array.isArray(doctorsRes.data.doctors)) {
          setFeaturedDoctors(doctorsRes.data.doctors);
        } else if (doctorsRes.data && Array.isArray(doctorsRes.data)) {
          setFeaturedDoctors(doctorsRes.data);
        }

        const specialtiesRes = await getDoctorSpecialties();
        if (specialtiesRes.data && Array.isArray(specialtiesRes.data)) {
          setSpecialtiesList(specialtiesRes.data);
        }
      } catch (error) {
        console.error("Failed to load home page data", error);
      }
    };

    fetchHomeData();
  }, []);

  const handleSearch = (searchQuery: string, specialty: string) => {
    const params = new URLSearchParams();
    if (searchQuery) params.append("searchQuery", searchQuery);
    if (specialty) params.append("specialty", specialty);

    navigate(`/doctors?${params.toString()}`);
  };

  return (
    <div className="min-h-screen bg-white font-sans antialiased text-gray-900">
      <Header />

      <main>
        <HeroSection
          specialtiesList={specialtiesList}
          onSearch={handleSearch}
        />

        <MedicalSpecialties
          specialtiesList={specialtiesList}
        />

        <FeaturedDoctorsList
          doctors={featuredDoctors}
        />

        <WhyChooseUs />

        <HowItWorksWorkflow />

        <HealthcareServices />

        <TrustAndSecurity
          stats={stats}
        />

        <FaqAccordion />

        <HomeCtaBanner />
      </main>

      <Footer />
    </div>
  );
}