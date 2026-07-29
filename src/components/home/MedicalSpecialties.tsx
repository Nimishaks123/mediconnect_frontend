import { useNavigate } from "react-router-dom";
import { Stethoscope, ArrowRight } from "lucide-react";
import SectionContainer from "./shared/SectionContainer";
import SectionHeading from "./shared/SectionHeading";

interface MedicalSpecialtiesProps {
  specialtiesList: string[];
}

export default function MedicalSpecialties({
  specialtiesList,
}: MedicalSpecialtiesProps) {
  const navigate = useNavigate();

  const handleSpecialtyClick = (spec: string) => {
    navigate(`/doctors?specialty=${encodeURIComponent(spec)}`);
  };

  return (
    <SectionContainer bg="gray">
      <SectionHeading
        badgeText="Specialized Care"
        title="Explore Medical Specialties"
        subtitle="Select a clinical discipline to view available verified specialists and book an appointment."
      />

      {specialtiesList.length === 0 ? (
        <div className="text-center text-gray-400 py-8 text-sm font-semibold">
          Loading specialties...
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {specialtiesList.map((spec, index) => (
            <button
              key={index}
              type="button"
              onClick={() => handleSpecialtyClick(spec)}
              className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md hover:border-mediconnect-green/40 transition-all text-center flex flex-col items-center justify-center gap-3 group cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl bg-mediconnect-green/10 text-mediconnect-green group-hover:bg-mediconnect-green group-hover:text-white transition-colors flex items-center justify-center">
                <Stethoscope size={20} />
              </div>
              <span className="text-xs sm:text-sm font-bold text-gray-800 group-hover:text-mediconnect-green transition-colors line-clamp-1">
                {spec}
              </span>
            </button>
          ))}
        </div>
      )}

      <div className="mt-10 text-center">
        <button
          type="button"
          onClick={() => navigate("/doctors")}
          className="inline-flex items-center gap-2 text-sm font-bold text-mediconnect-green hover:underline"
        >
          <span>View All Doctors & Specialties</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </SectionContainer>
  );
}
