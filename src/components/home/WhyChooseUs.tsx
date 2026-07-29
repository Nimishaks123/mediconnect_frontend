import {
  UserCheck,
  Video,
  Wallet,
  FileText,
  CalendarDays,
  ShieldCheck,
} from "lucide-react";
import SectionContainer from "./shared/SectionContainer";
import SectionHeading from "./shared/SectionHeading";
import FeatureCard from "./shared/FeatureCard";

export default function WhyChooseUs() {
  const capabilities = [
    {
      title: "Verified Doctors",
      description:
        "Every doctor undergoes rigorous identity and medical license verification before joining.",
      icon: <UserCheck size={22} />,
    },
    {
      title: "Video Consultation",
      description:
        "High-definition online consultations allowing secure face-to-face medical care from anywhere.",
      icon: <Video size={22} />,
    },
    {
      title: "Secure Payments",
      description:
        "Seamless transactions supported by an integrated digital wallet and instant refund capabilities.",
      icon: <Wallet size={22} />,
    },
    {
      title: "Digital Prescriptions",
      description:
        "Receive verified e-prescriptions directly in your secure account after every consultation.",
      icon: <FileText size={22} />,
    },
    {
      title: "Appointment Management",
      description:
        "Easily schedule, track, or reschedule appointments with real-time status updates.",
      icon: <CalendarDays size={22} />,
    },
    {
      title: "Privacy & Security",
      description:
        "Encrypted patient data and strict access controls safeguarding your confidential health records.",
      icon: <ShieldCheck size={22} />,
    },
  ];

  return (
    <SectionContainer bg="gray">
      <SectionHeading
        badgeText="Core Platform Pillars"
        title="Why Choose MediConnect?"
        subtitle="Built with clean architecture and modern healthcare standards to deliver safe, transparent care."
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {capabilities.map((item, index) => (
          <FeatureCard
            key={index}
            title={item.title}
            description={item.description}
            icon={item.icon}
          />
        ))}
      </div>
    </SectionContainer>
  );
}
