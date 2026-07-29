import { Link } from "react-router-dom";
import { ROUTES } from "../../constants/routes";

const Footer = () => {
  return (
    <footer className="text-white px-6 py-12 w-full" style={{ backgroundColor: "#0F4C81" }}>
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-10">
        <div className="space-y-3">
          <h2 className="text-xl font-bold tracking-tight text-white">MediConnect</h2>
          <p className="text-xs text-gray-300 leading-relaxed">
            Production-grade digital healthcare platform connecting verified specialists with patients seamlessly.
          </p>
          <p className="text-xs text-gray-400 pt-2">
            © {new Date().getFullYear()} MediConnect. All rights reserved.
          </p>
        </div>

        <div>
          <h3 className="font-bold text-sm uppercase tracking-wider text-white mb-3">Quick Links</h3>
          <ul className="space-y-2 text-xs text-gray-300 font-medium">
            <li>
              <Link to={ROUTES.DOCTORS} className="hover:text-white transition-colors">
                Find Doctors
              </Link>
            </li>
            <li>
              <Link to={ROUTES.DOCTOR_ONBOARDING} className="hover:text-white transition-colors">
                Join as a Doctor
              </Link>
            </li>
            <li>
              <Link to={ROUTES.SIGNUP} className="hover:text-white transition-colors">
                Patient Registration
              </Link>
            </li>
            <li>
              <Link to={ROUTES.LOGIN} className="hover:text-white transition-colors">
                Patient Login
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-sm uppercase tracking-wider text-white mb-3">Access Portals</h3>
          <ul className="space-y-2 text-xs text-gray-300 font-medium">
            <li>
              <Link to={ROUTES.LOGIN} className="hover:text-white transition-colors">
                Patient Portal
              </Link>
            </li>
            <li>
              <Link to={ROUTES.DOCTOR_ONBOARDING} className="hover:text-white transition-colors">
                Doctor Portal
              </Link>
            </li>
            <li>
              <Link to={ROUTES.ADMIN_LOGIN} className="hover:text-white transition-colors">
                Admin Console
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-sm uppercase tracking-wider text-white mb-3">Platform Features</h3>
          <ul className="space-y-2 text-xs text-gray-300 font-medium">
            <li>HD Video Consultations</li>
            <li>Verified Doctor Network</li>
            <li>Digital E-Prescriptions</li>
            <li>Integrated Patient Wallet</li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
