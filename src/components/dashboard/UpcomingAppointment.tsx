import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Calendar,
  Clock,
  Video,
  Bell,
  CreditCard,
  XCircle,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { checkoutAppointment, cancelAppointment } from "../../api/patientAppointments";
import { showSuccess, showError } from "../../utils/toastUtils";

interface Props {
  appointment: any;
  onRefresh?: () => void;
}

const UpcomingAppointment = ({ appointment, onRefresh }: Props) => {
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);

  if (!appointment) {
    return (
      <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-sm border border-gray-100 text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-500 flex items-center justify-center mx-auto mb-2">
          <Calendar className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold text-gray-900">No Upcoming Appointments</h3>
        <p className="text-sm text-gray-500 max-w-sm mx-auto">
          You don't have any upcoming consultations scheduled. Search verified doctors to book your next session.
        </p>
        <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3">
          <button
            onClick={() => navigate("/doctors")}
            className="px-6 py-3 bg-mediconnect-green text-white font-bold text-sm rounded-xl shadow-md hover:opacity-95 transition-all flex items-center justify-center gap-2"
          >
            <span>Find Doctors</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => navigate("/doctors")}
            className="px-6 py-3 border border-gray-200 text-gray-700 font-bold text-sm rounded-xl hover:bg-gray-50 transition-all"
          >
            Book Appointment
          </button>
        </div>
      </div>
    );
  }

  const isPaymentPending =
    appointment.paymentStatus === "PENDING" || appointment.status === "PAYMENT_PENDING";

  const apptDate = new Date(appointment.date);
  const today = new Date();
  const isToday =
    apptDate.getFullYear() === today.getFullYear() &&
    apptDate.getMonth() === today.getMonth() &&
    apptDate.getDate() === today.getDate();

  const handleCheckout = async () => {
    try {
      setIsProcessing(true);
      const res = await checkoutAppointment(appointment.id || appointment._id);
      if (res?.url) {
        window.location.href = res.url;
      } else {
        showError("Unable to initiate checkout session");
      }
    } catch (err: any) {
      showError(err.response?.data?.message || "Failed to process checkout");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCancel = async () => {
    if (!window.confirm("Are you sure you want to cancel this appointment?")) return;
    try {
      setIsProcessing(true);
      await cancelAppointment(appointment.id || appointment._id);
      showSuccess("Appointment cancelled successfully");
      if (onRefresh) onRefresh();
    } catch (err: any) {
      showError(err.response?.data?.message || "Failed to cancel appointment");
    } finally {
      setIsProcessing(false);
    }
  };

  const formattedDate = apptDate.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100">
      <div className="flex items-start justify-between mb-6">
        <div>
          <span
            className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
              isPaymentPending
                ? "bg-amber-100 text-amber-700 border border-amber-200"
                : "bg-blue-100 text-blue-700 border border-blue-200"
            }`}
          >
            {isPaymentPending ? "Payment Required" : "Next Appointment"}
          </span>

          <h2 className="text-2xl sm:text-3xl font-extrabold mt-3 text-gray-900 tracking-tight">
            {isPaymentPending ? "Payment Pending" : "TeleHealth Consultation"}
          </h2>
        </div>

        <div
          className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${
            isPaymentPending
              ? "bg-amber-50 text-amber-700 border border-amber-200"
              : "bg-emerald-50 text-emerald-700 border border-emerald-200"
          }`}
        >
          {isPaymentPending ? (
            <>
              <CreditCard className="w-3.5 h-3.5" />
              <span>Payment Pending</span>
            </>
          ) : (
            <>
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Confirmed</span>
            </>
          )}
        </div>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="flex gap-4 sm:gap-5 items-center">
          <img
            src={
              appointment.doctor?.profilePhoto ||
              appointment.doctor?.photo ||
              "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop"
            }
            alt={appointment.doctor?.name || "Doctor"}
            className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border border-gray-200 shadow-sm"
          />

          <div className="space-y-1.5">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
              Dr. {appointment.doctor?.name || "Specialist"}
            </h3>

            <p className="text-xs sm:text-sm text-gray-500 font-medium">
              {appointment.doctor?.specialty || "General Medicine"}
              {appointment.doctor?.experience ? ` • ${appointment.doctor.experience} yrs exp` : ""}
            </p>

            <div className="flex flex-wrap gap-4 pt-1 text-gray-600 text-xs sm:text-sm font-semibold">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-mediconnect-green" />
                <span>{formattedDate}</span>
              </div>

              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-mediconnect-green" />
                <span>{appointment.startTime || "Scheduled Time"}</span>
              </div>
            </div>

            <div
              className={`mt-3 flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold w-fit ${
                isPaymentPending
                  ? "bg-amber-50 text-amber-800 border border-amber-200/60"
                  : isToday
                  ? "bg-emerald-50 text-emerald-800 border border-emerald-200/60"
                  : "bg-blue-50 text-blue-800 border border-blue-200/60"
              }`}
            >
              <Bell className="w-3.5 h-3.5 flex-shrink-0" />
              <span>
                {isPaymentPending
                  ? "Complete your payment to confirm your appointment."
                  : isToday
                  ? "Your consultation is ready to join."
                  : `Your consultation is scheduled for ${formattedDate}.`}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 min-w-[200px] pt-2 lg:pt-0">
          {isPaymentPending ? (
            <>
              <button
                disabled={isProcessing}
                onClick={handleCheckout}
                className="w-full bg-mediconnect-green hover:opacity-95 text-white px-5 py-3 rounded-xl font-bold text-xs sm:text-sm shadow-md shadow-mediconnect-green/20 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
              >
                <CreditCard className="w-4 h-4" />
                <span>Complete Payment</span>
              </button>

              <button
                disabled={isProcessing}
                onClick={handleCancel}
                className="w-full border border-red-200 text-red-600 hover:bg-red-50 text-xs sm:text-sm px-5 py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-1.5"
              >
                <XCircle className="w-4 h-4" />
                <span>Cancel Appointment</span>
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => navigate(`/call/${appointment.id || appointment._id}`)}
                className="w-full bg-mediconnect-green hover:opacity-95 text-white px-5 py-3 rounded-xl font-bold text-xs sm:text-sm shadow-md shadow-mediconnect-green/20 transition-all flex items-center justify-center gap-2"
              >
                <Video className="w-4 h-4" />
                <span>Join Consultation</span>
              </button>

              <button
                onClick={() => navigate(`/patient/appointments`)}
                className="w-full border border-gray-200 text-gray-700 hover:bg-gray-50 text-xs sm:text-sm px-5 py-3 rounded-xl font-bold transition-all"
              >
                View All Appointments
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default UpcomingAppointment;