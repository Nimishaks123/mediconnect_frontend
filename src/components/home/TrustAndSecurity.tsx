import { ShieldCheck, Lock, Award, CreditCard } from "lucide-react";
import SectionContainer from "./shared/SectionContainer";
import SectionHeading from "./shared/SectionHeading";
import type { PlatformStats } from "../../types/home";

interface TrustAndSecurityProps {
  stats: PlatformStats | null;
}

export default function TrustAndSecurity({ stats }: TrustAndSecurityProps) {
  const guarantees = [
    {
      title: "Verified Practitioners",
      description: "100% credential and license verification for every onboarded specialist.",
      icon: <Award size={20} />,
    },
    {
      title: "Protected Patient Data",
      description: "Encrypted health records and strict privacy compliance.",
      icon: <Lock size={20} />,
    },
    {
      title: "Secure Authentication",
      description: "Multi-layer role authorization ensuring safe user access.",
      icon: <ShieldCheck size={20} />,
    },
    {
      title: "Safe Wallet Payments",
      description: "Encrypted transactions with instant refund processing.",
      icon: <CreditCard size={20} />,
    },
  ];

  return (
    <SectionContainer bg="white">
      <SectionHeading
        badgeText="Security & Scale"
        title="Trust, Safety & Performance"
        subtitle="Designed with clean architecture and strict security controls to protect your health journey."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {guarantees.map((item, index) => (
          <div
            key={index}
            className="bg-gray-50/70 rounded-2xl p-6 border border-gray-100/80 flex items-start gap-4"
          >
            <div className="w-10 h-10 rounded-xl bg-mediconnect-green/10 text-mediconnect-green flex items-center justify-center flex-shrink-0">
              {item.icon}
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900 mb-1">{item.title}</h3>
              <p className="text-xs text-gray-600 leading-relaxed font-medium">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 rounded-3xl p-8 md:p-12 text-white shadow-xl">
        <div className="text-center mb-8">
          <h3 className="text-xl md:text-2xl font-bold">Platform Metrics at a Glance</h3>
          <p className="text-xs md:text-sm text-gray-400 mt-1 font-medium">
            Live numbers powered directly by our backend verification engine.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="space-y-1">
            <div className="text-3xl sm:text-4xl md:text-5xl font-black text-mediconnect-green">
              {stats ? stats.verifiedDoctors.toLocaleString() : "-"}
            </div>
            <div className="text-xs sm:text-sm text-gray-300 font-semibold uppercase tracking-wider">
              Verified Doctors
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-3xl sm:text-4xl md:text-5xl font-black text-mediconnect-green">
              {stats ? stats.registeredPatients.toLocaleString() : "-"}
            </div>
            <div className="text-xs sm:text-sm text-gray-300 font-semibold uppercase tracking-wider">
              Registered Patients
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-3xl sm:text-4xl md:text-5xl font-black text-mediconnect-green">
              {stats ? stats.completedAppointments.toLocaleString() : "-"}
            </div>
            <div className="text-xs sm:text-sm text-gray-300 font-semibold uppercase tracking-wider">
              Completed Consultations
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-3xl sm:text-4xl md:text-5xl font-black text-mediconnect-green">
              {stats ? stats.medicalSpecialties.toLocaleString() : "-"}
            </div>
            <div className="text-xs sm:text-sm text-gray-300 font-semibold uppercase tracking-wider">
              Medical Specialties
            </div>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
