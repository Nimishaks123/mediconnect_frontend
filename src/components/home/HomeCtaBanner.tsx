import { useNavigate } from "react-router-dom";
import { UserCheck, Calendar } from "lucide-react";

export default function HomeCtaBanner() {
  const navigate = useNavigate();

  return (
    <section className="py-8 md:py-12 bg-white">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="bg-gradient-to-r from-mediconnect-green via-teal-700 to-mediconnect-green rounded-3xl p-8 sm:p-10 md:p-12 text-white shadow-xl border border-teal-500/20 max-w-5xl mx-auto text-center space-y-5 relative overflow-hidden">
          <div className="relative z-10 space-y-4">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight">
              Your Health Deserves Expert Care.
            </h2>

            <p className="text-xs sm:text-sm md:text-base text-teal-50 max-w-xl mx-auto font-normal leading-relaxed">
              Book a video consultation with verified specialists or join MediConnect as a doctor today.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row justify-center items-center gap-3">
              <button
                type="button"
                onClick={() => navigate("/doctors")}
                className="w-full sm:w-auto px-7 py-3.5 bg-white text-mediconnect-green rounded-xl font-bold text-xs sm:text-sm hover:bg-gray-50 transition-all shadow-lg flex items-center justify-center gap-2"
              >
                <Calendar size={16} />
                <span>Book Appointment</span>
              </button>

              <button
                type="button"
                onClick={() => navigate("/doctor/onboarding")}
                className="w-full sm:w-auto px-7 py-3.5 border-2 border-white text-white rounded-xl font-bold text-xs sm:text-sm hover:bg-teal-800/50 transition-all flex items-center justify-center gap-2"
              >
                <UserCheck size={16} />
                <span>Join as a Doctor</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
