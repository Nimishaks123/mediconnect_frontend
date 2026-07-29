import { useNavigate } from "react-router-dom";
import { ArrowRight, Award, IndianRupee } from "lucide-react";
import SectionContainer from "./shared/SectionContainer";
import SectionHeading from "./shared/SectionHeading";
import { ROUTES } from "../../constants/routes";
import defaultDoctor from "../../assets/default-doctor.jpeg";

interface FeaturedDoctorsProps {
  doctors: any[];
}

export default function FeaturedDoctorsList({ doctors }: FeaturedDoctorsProps) {
  const navigate = useNavigate();
  const displayDoctors = doctors.slice(0, 4);

  return (
    <SectionContainer bg="white">
      <SectionHeading
        badgeText="Top Practitioners"
        title="Meet Our Verified Doctors"
        subtitle="Consult with experienced healthcare professionals committed to high-quality clinical care."
      />

      {displayDoctors.length === 0 ? (
        <div className="text-center text-gray-400 py-10 bg-gray-50 rounded-2xl border border-gray-100">
          <p className="text-sm font-semibold">No featured doctors available at the moment.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayDoctors.map((doc, index) => (
            <div
              key={index}
              onClick={() => navigate(ROUTES.DOCTOR_DETAILS(doc.doctorId))}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between cursor-pointer group"
            >
              <div>
                <div className="relative mb-5 text-center">
                  <img
                    src={doc.photo || defaultDoctor}
                    alt={doc.name || "Doctor"}
                    className="w-28 h-28 rounded-full object-cover mx-auto border-4 border-mediconnect-green/20 group-hover:border-mediconnect-green transition-colors"
                  />
                </div>

                <div className="text-center space-y-1">
                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-mediconnect-green transition-colors">
                    {doc.name}
                  </h3>
                  <p className="text-xs font-bold uppercase tracking-wider text-mediconnect-green">
                    {doc.specialty}
                  </p>

                  <div className="pt-3 space-y-1 text-xs text-gray-500 font-medium">
                    {doc.experience > 0 && (
                      <div className="flex items-center justify-center gap-1">
                        <Award size={14} className="text-gray-400" />
                        <span>{doc.experience} Year{doc.experience > 1 ? "s" : ""} Experience</span>
                      </div>
                    )}

                    {doc.consultationFee > 0 && (
                      <div className="flex items-center justify-center gap-1 font-bold text-gray-700">
                        <IndianRupee size={14} className="text-gray-500" />
                        <span>₹{doc.consultationFee} Fee</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-50">
                <button
                  type="button"
                  className="w-full py-2.5 px-4 rounded-xl border border-mediconnect-green text-mediconnect-green font-bold text-xs group-hover:bg-mediconnect-green group-hover:text-white transition-all text-center"
                >
                  View Profile & Book
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-12 text-center">
        <button
          type="button"
          onClick={() => navigate("/doctors")}
          className="inline-flex items-center gap-2 bg-gray-900 text-white px-8 py-3.5 rounded-xl font-bold text-sm hover:bg-gray-800 transition-all shadow-md"
        >
          <span>View All Doctors</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </SectionContainer>
  );
}
