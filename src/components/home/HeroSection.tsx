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
    <section className="relative pt-10 pb-14 md:pt-14 md:pb-18 bg-gradient-to-b from-gray-50/70 via-white to-white overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-mediconnect-green/10 text-mediconnect-green border border-mediconnect-green/20 text-xs font-bold uppercase tracking-wider">
              <ShieldCheck size={15} />
              <span>Verified Medical Network</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 tracking-tight leading-[1.15]">
              World-Class Healthcare, <br />
              <span className="text-mediconnect-green">One Click Away.</span>
            </h1>

            <p className="text-sm sm:text-base text-gray-600 font-normal leading-relaxed max-w-xl">
              Connect with top-rated medical specialists via secure HD video consultations. Experience seamless digital prescriptions, integrated wallet payments, and verified care.
            </p>

            <form
              onSubmit={handleSearchSubmit}
              className="bg-white rounded-2xl p-2.5 shadow-xl border border-gray-100/90 space-y-2.5 sm:space-y-0 sm:flex sm:items-center sm:gap-2.5"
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
                  className="w-full pl-9 pr-4 py-3 bg-gray-50/80 border border-gray-200/80 rounded-xl text-xs sm:text-sm font-semibold text-gray-800 placeholder-gray-400 outline-none focus:border-mediconnect-green focus:bg-white transition-all"
                />
                <Search size={16} className="absolute left-3 top-3.5 text-gray-400" />
              </div>

              <div className="sm:w-52">
                <select
                  value={specialty}
                  onChange={(e) => setSpecialty(e.target.value)}
                  className="w-full px-3.5 py-3 bg-gray-50/80 border border-gray-200/80 rounded-xl text-xs sm:text-sm font-semibold text-gray-800 outline-none focus:border-mediconnect-green focus:bg-white transition-all"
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
                className="w-full sm:w-auto bg-mediconnect-green text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-xl shadow-md shadow-mediconnect-green/20 hover:opacity-95 transition-all flex items-center justify-center gap-2"
              >
                <Search size={16} />
                <span>Search</span>
              </button>
            </form>

            {searchError && (
              <p className="text-xs font-semibold text-red-500 pl-2">
                {searchError}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={() => navigate("/doctors")}
                className="px-5 py-3 bg-gray-900 text-white rounded-xl font-bold text-xs sm:text-sm hover:bg-gray-800 transition-all shadow-sm"
              >
                Find a Specialist
              </button>
              <button
                type="button"
                onClick={() => navigate("/doctor/onboarding")}
                className="px-5 py-3 border border-mediconnect-green/40 text-mediconnect-green rounded-xl font-bold text-xs sm:text-sm hover:bg-mediconnect-green/10 transition-all flex items-center gap-2"
              >
                <UserCheck size={16} />
                <span>Join as a Doctor</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <img
                src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&h=700&fit=crop"
                alt="Doctor Consultation"
                className="rounded-3xl shadow-xl object-cover border-4 border-white w-full h-[400px] lg:h-[460px]"
              />
              <div className="absolute inset-0 rounded-3xl ring-1 ring-black/5"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
