import type { ReactNode } from "react";
import TrustList from "./TrustList";

interface AuthLayoutProps {
  children: ReactNode;
  brandTitle?: string;
  brandSubtitle?: string;
}

export default function AuthLayout({
  children,
  brandTitle = "World-Class Healthcare Platform",
  brandSubtitle = "Connect with top-rated medical specialists, manage digital prescriptions, and access secure video consultations.",
}: AuthLayoutProps) {
  return (
    <div className="py-10 md:py-14 bg-gray-50/60 min-h-[calc(100vh-140px)] flex items-center justify-center">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6 hidden lg:block pr-4">
            <div className="space-y-3">
              <span className="inline-block px-3.5 py-1 text-xs font-bold text-mediconnect-green bg-mediconnect-green/10 rounded-full uppercase tracking-wider">
                MediConnect Healthcare System
              </span>
              <h1 className="text-3xl lg:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">
                {brandTitle}
              </h1>
              <p className="text-sm text-gray-600 leading-relaxed font-normal">
                {brandSubtitle}
              </p>
            </div>

            <div className="relative rounded-2xl overflow-hidden shadow-lg border border-gray-100">
              <img
                src="https://images.unsplash.com/photo-1550831107-1553da8c8464?w=800&q=80&auto=format&fit=crop"
                alt="Healthcare Consultation"
                className="w-full h-56 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="text-xs font-semibold uppercase tracking-wider text-teal-300">
                  Trusted & Verified Platform
                </p>
                <p className="text-sm font-bold">100% Certified Healthcare Professionals</p>
              </div>
            </div>

            <TrustList />
          </div>

          <div className="lg:col-span-6 w-full max-w-md mx-auto">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
