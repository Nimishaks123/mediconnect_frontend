import { Search, CalendarCheck2, Video, FileCheck } from "lucide-react";
import SectionContainer from "./shared/SectionContainer";
import SectionHeading from "./shared/SectionHeading";

export default function HowItWorksWorkflow() {
  const steps = [
    {
      number: "01",
      title: "Search Doctor",
      description: "Filter specialists by medical specialty, experience, and available slots.",
      icon: <Search size={22} />,
    },
    {
      number: "02",
      title: "Book Appointment",
      description: "Select a convenient time slot and confirm booking with secure wallet checkout.",
      icon: <CalendarCheck2 size={22} />,
    },
    {
      number: "03",
      title: "Join Video Consultation",
      description: "Connect with your specialist through a secure, high-definition video consultation.",
      icon: <Video size={22} />,
    },
    {
      number: "04",
      title: "Receive E-Prescription",
      description: "Access digital prescriptions and health records securely in your portal.",
      icon: <FileCheck size={22} />,
    },
  ];

  return (
    <SectionContainer bg="white">
      <SectionHeading
        badgeText="Simple 4-Step Process"
        title="How MediConnect Works"
        subtitle="Designed for speed and ease so you can focus on receiving quality medical care."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((step, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm relative group hover:border-mediconnect-green/40 transition-all"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-mediconnect-green/10 text-mediconnect-green flex items-center justify-center font-bold">
                {step.icon}
              </div>
              <span className="text-2xl font-black text-gray-200 group-hover:text-mediconnect-green/30 transition-colors">
                {step.number}
              </span>
            </div>

            <h3 className="text-base font-bold text-gray-900 mb-2">
              {step.title}
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed font-medium">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </SectionContainer>
  );
}
