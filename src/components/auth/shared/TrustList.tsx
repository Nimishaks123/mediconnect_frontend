import { ShieldCheck, Video, Lock, FileText } from "lucide-react";

export default function TrustList() {
  const trustItems = [
    { title: "Verified Doctors", icon: <ShieldCheck size={18} /> },
    { title: "Secure Video Consultations", icon: <Video size={18} /> },
    { title: "Protected Patient Data", icon: <Lock size={18} /> },
    { title: "Digital Prescriptions", icon: <FileText size={18} /> },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 pt-2">
      {trustItems.map((item, index) => (
        <div
          key={index}
          className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-gray-100/90 shadow-sm"
        >
          <div className="w-8 h-8 rounded-lg bg-mediconnect-green/10 text-mediconnect-green flex items-center justify-center flex-shrink-0">
            {item.icon}
          </div>
          <span className="text-xs font-bold text-gray-800 tracking-tight">
            {item.title}
          </span>
        </div>
      ))}
    </div>
  );
}
