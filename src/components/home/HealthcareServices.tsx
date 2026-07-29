import { Video, FileText, Wallet, CalendarCheck2 } from "lucide-react";
import SectionContainer from "./shared/SectionContainer";
import SectionHeading from "./shared/SectionHeading";

export default function HealthcareServices() {
  const services = [
    {
      title: "Video Consultation",
      description: "Connect face-to-face with verified medical specialists through secure, high-definition online video calls.",
      icon: <Video size={22} />,
    },
    {
      title: "Digital Prescription",
      description: "Receive verified e-prescriptions saved directly to your medical portal immediately after every consultation.",
      icon: <FileText size={22} />,
    },
    {
      title: "Secure Payments & Wallet",
      description: "Enjoy zero-friction checkouts with an integrated digital wallet and instant automated refund handling.",
      icon: <Wallet size={22} />,
    },
    {
      title: "Easy Appointment Booking",
      description: "Select available doctor time slots and schedule online consultations in seconds with real-time status tracking.",
      icon: <CalendarCheck2 size={22} />,
    },
  ];

  return (
    <SectionContainer bg="gray">
      <SectionHeading
        badgeText="Core Offerings"
        title="Healthcare Services"
        subtitle="Comprehensive digital health services designed for convenience, safety, and high-quality care."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((srv, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-mediconnect-green/10 text-mediconnect-green flex items-center justify-center font-bold mb-4">
                {srv.icon}
              </div>
              <h3 className="text-base font-bold text-gray-900 mb-2">
                {srv.title}
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed font-medium">
                {srv.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </SectionContainer>
  );
}
