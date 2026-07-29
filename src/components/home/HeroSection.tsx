import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, ShieldCheck, UserCheck } from "lucide-react";

interface HeroSectionProps {
  specialtiesList: string[];
  onSearch: (searchQuery: string, specialty: string) => void;
}

export default function HeroSection({
  specialtiesList,
  onSearch,
}: HeroSectionProps) {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [searchError, setSearchError] = useState("");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed && trimmed.length < 2) {
      setSearchError("Search query must be at least 2 characters.");
      return;
    }
    setSearchError("");
    onSearch(trimmed, specialty);
  };

  return (
    <section className="relative pt-12 pb-20 md:pt-20 md:pb-28 bg-gradient-to-b from-gray-50/80 via-white to-white overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-mediconnect-green/10 text-mediconnect-green border border-mediconnect-green/20 text-xs font-bold uppercase tracking-wider">
              <ShieldCheck size={16} />
              <span>Verified Medical Network</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight leading-[1.15]">
              World-Class Healthcare, <br />
              <span className="text-mediconnect-green">One Click Away.</span>
            </h1>

            <p className="text-base sm:text-lg text-gray-600 font-normal leading-relaxed max-w-2xl">
              Connect with top-rated medical specialists via secure HD video consultations. Experience seamless digital prescriptions, integrated wallet payments, and verified care.
            </p>

            <form
              onSubmit={handleSearchSubmit}
              className="bg-white rounded-2xl p-3 shadow-xl border border-gray-100 space-y-3 sm:space-y-0 sm:flex sm:items-center sm:gap-3"
            >
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (searchError) setSearchError("");
                  }}
                  placeholder="Search by doctor name..."
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-semibold text-gray-800 placeholder-gray-400 outline-none focus:border-mediconnect-green focus:bg-white transition-all"
                />
                <Search size={18} className="absolute left-3.5 top-3.5 text-gray-400" />
              </div>

              <div className="sm:w-56">
                <select
                  value={specialty}
                  onChange={(e) => setSpecialty(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-semibold text-gray-800 outline-none focus:border-mediconnect-green focus:bg-white transition-all"
                >
                  <option value="">All Specialties</option>
                  {specialtiesList.map((spec, idx) => (
                    <option key={idx} value={spec}>
                      {spec}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto bg-mediconnect-green text-white font-bold text-sm px-7 py-3.5 rounded-xl shadow-lg shadow-mediconnect-green/20 hover:opacity-95 transition-all flex items-center justify-center gap-2"
              >
                <Search size={18} />
                <span>Search</span>
              </button>
            </form>

            {searchError && (
              <p className="text-xs font-semibold text-red-500 pl-2">
                {searchError}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => navigate("/doctors")}
                className="px-6 py-3.5 bg-gray-900 text-white rounded-xl font-bold text-sm hover:bg-gray-800 transition-all shadow-md"
              >
                Find a Specialist
              </button>
              <button
                type="button"
                onClick={() => navigate("/doctor/onboarding")}
                className="px-6 py-3.5 border-2 border-mediconnect-green text-mediconnect-green rounded-xl font-bold text-sm hover:bg-mediconnect-green/10 transition-all flex items-center gap-2"
              >
                <UserCheck size={18} />
                <span>Join as a Doctor</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <img
                src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&h=700&fit=crop"
                alt="Doctor Consultation"
                className="rounded-3xl shadow-2xl object-cover border-4 border-white w-full h-[460px] lg:h-[520px]"
              />
              <div className="absolute inset-0 rounded-3xl ring-1 ring-black/5"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
