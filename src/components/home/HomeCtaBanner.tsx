import { useNavigate } from "react-router-dom";
import { UserCheck, Calendar } from "lucide-react";

export default function HomeCtaBanner() {
  const navigate = useNavigate();

  return (
    <section className="py-16 md:py-20 bg-mediconnect-green text-white">
      <div className="container mx-auto px-6 max-w-5xl text-center space-y-6">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
          Your Health Deserves Expert Care.
        </h2>

        <p className="text-base sm:text-lg text-teal-50 max-w-2xl mx-auto font-normal leading-relaxed">
          Book a video consultation with verified specialists or join MediConnect as a doctor today.
        </p>

        <div className="pt-4 flex flex-col sm:flex-row justify-center items-center gap-4">
          <button
            type="button"
            onClick={() => navigate("/doctors")}
            className="w-full sm:w-auto px-8 py-4 bg-white text-mediconnect-green rounded-xl font-bold text-sm hover:bg-gray-50 transition-all shadow-xl flex items-center justify-center gap-2"
          >
            <Calendar size={18} />
            <span>Book Appointment</span>
          </button>

          <button
            type="button"
            onClick={() => navigate("/doctor/onboarding")}
            className="w-full sm:w-auto px-8 py-4 border-2 border-white text-white rounded-xl font-bold text-sm hover:bg-teal-700 transition-all flex items-center justify-center gap-2"
          >
            <UserCheck size={18} />
            <span>Join as a Doctor</span>
          </button>
        </div>
      </div>
    </section>
  );
}
