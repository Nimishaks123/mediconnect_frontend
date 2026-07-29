import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ROUTES } from "../../constants/routes";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import {
  loginUser,
  selectAuthStatus,
  selectAuthError,
  clearError,
} from "../../store/auth/authSlice";
import { loginSchema } from "../../validation/loginSchema";
import { showSuccess, showError } from "../../utils/toastUtils";

import AuthLayout from "./shared/AuthLayout";
import AuthCard from "./shared/AuthCard";
import AuthHeader from "./shared/AuthHeader";
import AuthInput from "./shared/AuthInput";
import AuthButton from "./shared/AuthButton";
import SocialLoginButton from "./shared/SocialLoginButton";
import FormDivider from "./shared/FormDivider";

export default function LoginForm() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const status = useAppSelector(selectAuthStatus);
  const serverError = useAppSelector(selectAuthError);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const [localError, setLocalError] = useState<string | null>(null);

  const isSubmitting = status === "loading";
  const error = localError || serverError;
  const currentUser = useAppSelector((state) => state.auth.user);

  useEffect(() => {
    if (!currentUser) return;

    if (currentUser.role === "PATIENT") {
      navigate(ROUTES.USER_DASHBOARD, { replace: true });
    } else if (currentUser.role === "DOCTOR") {
      if (currentUser.onboardingStatus === "APPROVED") {
        navigate(ROUTES.DOCTOR_DASHBOARD, { replace: true });
      } else {
        navigate(ROUTES.DOCTOR_ONBOARDING, { replace: true });
      }
    } else if (currentUser.role === "ADMIN") {
      navigate(ROUTES.ADMIN_DASHBOARD, { replace: true });
    } else {
      navigate(ROUTES.HOME, { replace: true });
    }
  }, [currentUser, navigate]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLocalError(null);
    const parsed = loginSchema.safeParse(formData);
    if (!parsed.success) {
      setLocalError(parsed.error.issues[0].message);
      return;
    }

    const result = await dispatch(
      loginUser({
        email: parsed.data.email,
        password: parsed.data.password,
        remember: parsed.data.remember,
      })
    );

    if (loginUser.fulfilled.match(result)) {
      const { user } = result.payload;
      showSuccess("Welcome back, " + user.name + "!");

      if (user.role === "PATIENT") {
        navigate(ROUTES.USER_DASHBOARD, { replace: true });
      } else if (user.role === "DOCTOR") {
        if (user.onboardingStatus === "APPROVED") {
          navigate(ROUTES.DOCTOR_DASHBOARD, { replace: true });
        } else {
          navigate(ROUTES.DOCTOR_ONBOARDING, { replace: true });
        }
      } else if (user.role === "ADMIN") {
        navigate(ROUTES.ADMIN_DASHBOARD, { replace: true });
      } else {
        navigate(ROUTES.HOME, { replace: true });
      }
    } else if (loginUser.rejected.match(result)) {
      showError((result.payload as string) || "Login failed");
      dispatch(clearError());
    }
  };

  const handleGoogleLogin = () => {
    navigate("/auth/google-start?role=patient");
  };

  return (
    <AuthLayout
      brandTitle="Secure Healthcare Access"
      brandSubtitle="Sign in to consult with verified doctors, manage digital prescriptions, and view medical records."
    >
      <AuthCard>
        <AuthHeader
          title="Welcome Back"
          subtitle="Enter your credentials to access your MediConnect account."
        />

        <form onSubmit={handleSubmit} className="space-y-4" autoComplete="off" noValidate>
          <input
            type="text"
            name="fake-username"
            autoComplete="username"
            style={{ display: "none" }}
          />
          <input
            type="password"
            name="fake-password"
            autoComplete="new-password"
            style={{ display: "none" }}
          />

          <AuthInput
            name="email"
            type="email"
            label="Email Address"
            value={formData.email}
            onChange={handleChange}
            placeholder="you@example.com"
            autoComplete="off"
          />

          <AuthInput
            name="password"
            type="password"
            label="Password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
            autoComplete="new-password"
          />

          <div className="flex items-center justify-between text-xs pt-1">
            <label className="flex items-center gap-2 text-gray-600 font-medium cursor-pointer">
              <input
                type="checkbox"
                name="remember"
                checked={formData.remember}
                onChange={handleChange}
                className="w-4 h-4 text-mediconnect-green border-gray-300 rounded focus:ring-mediconnect-green"
              />
              <span>Remember me</span>
            </label>
            <button
              type="button"
              onClick={() => navigate(ROUTES.FORGOT_PASSWORD)}
              className="text-mediconnect-green font-bold hover:underline"
            >
              Forgot password?
            </button>
          </div>

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs font-semibold text-red-600">
              {error}
            </div>
          )}

          <AuthButton type="submit" isLoading={isSubmitting}>
            Sign In
          </AuthButton>

          <FormDivider label="or" />

          <SocialLoginButton
            onClick={handleGoogleLogin}
            label="Continue with Google"
          />
        </form>

        <div className="mt-6 pt-4 border-t border-gray-100 text-center text-xs text-gray-600 font-medium">
          Don’t have an account?{" "}
          <Link
            to={ROUTES.SIGNUP}
            className="text-mediconnect-green font-bold hover:underline"
          >
            Create an account
          </Link>
        </div>
      </AuthCard>
    </AuthLayout>
  );
}
