import { useState } from "react";
import { toast } from "react-hot-toast";
import {
  Users,
  UserCheck,
  CalendarDays,
  IndianRupee,
  Wallet,
  Clock,
  FileBarChart2,
  CheckCircle2,
  XCircle,
  Clock3,
} from "lucide-react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
  fetchAnalyticsReportThunk,
  downloadPdfThunk,
  downloadExcelThunk,
  setFilter,
} from "../store/analytics/analyticsReportSlice";
import AnalyticsReportFilters from "../components/admin/reports/AnalyticsReportFilters";
import ReportExportActions from "../components/admin/reports/ReportExportActions";
import ReportRevenueChart from "../components/admin/reports/ReportRevenueChart";
import ReportStatusChart from "../components/admin/reports/ReportStatusChart";
import DashboardStatCard from "../components/dashboard/DashboardStatCard";
import type { ReportPresetType, ReportPeriodType } from "../types/analyticsReport";

const getFormattedDate = (date: Date) => date.toISOString().split("T")[0];

const resolvePresetDates = (preset: ReportPresetType) => {
  const today = new Date();
  if (preset === "today") {
    const todayStr = getFormattedDate(today);
    return { startDate: todayStr, endDate: todayStr };
  }
  if (preset === "last7days") {
    const start = new Date();
    start.setDate(today.getDate() - 6);
    return { startDate: getFormattedDate(start), endDate: getFormattedDate(today) };
  }
  if (preset === "thisMonth") {
    const start = new Date(today.getFullYear(), today.getMonth(), 1);
    return { startDate: getFormattedDate(start), endDate: getFormattedDate(today) };
  }
  if (preset === "thisYear") {
    const start = new Date(today.getFullYear(), 0, 1);
    return { startDate: getFormattedDate(start), endDate: getFormattedDate(today) };
  }
  return { startDate: "", endDate: "" };
};

export default function AdminAnalyticsReportsPage() {
  const dispatch = useAppDispatch();
  const {
    reportData,
    filter,
    loading,
    error,
    isPdfDownloading,
    isExcelDownloading,
  } = useAppSelector((state) => state.analyticsReport);

  const [customStart, setCustomStart] = useState(filter.startDate || "");
  const [customEnd, setCustomEnd] = useState(filter.endDate || "");

  const handlePresetChange = (newPreset: ReportPresetType) => {
    const dates = resolvePresetDates(newPreset);
    dispatch(setFilter({ preset: newPreset, ...dates }));
    if (newPreset !== "custom") {
      setCustomStart(dates.startDate);
      setCustomEnd(dates.endDate);
    }
  };

  const handlePeriodChange = (newPeriod: ReportPeriodType) => {
    dispatch(setFilter({ period: newPeriod }));
  };

  const handleGenerateReport = async () => {
    let finalStart = filter.startDate;
    let finalEnd = filter.endDate;

    if (filter.preset === "custom") {
      finalStart = customStart;
      finalEnd = customEnd;
      dispatch(setFilter({ startDate: customStart, endDate: customEnd }));
    } else if (!finalStart || !finalEnd) {
      const dates = resolvePresetDates(filter.preset);
      finalStart = dates.startDate;
      finalEnd = dates.endDate;
    }

    try {
      await dispatch(
        fetchAnalyticsReportThunk({
          startDate: finalStart || undefined,
          endDate: finalEnd || undefined,
          period: filter.period,
        })
      ).unwrap();
      toast.success("Analytics report generated successfully.");
    } catch (err: any) {
      toast.error(typeof err === "string" ? err : "Failed to generate analytics report.");
    }
  };

  const getQueryPayload = () => {
    let finalStart = filter.startDate;
    let finalEnd = filter.endDate;
    if (filter.preset === "custom") {
      finalStart = customStart;
      finalEnd = customEnd;
    }
    return {
      startDate: finalStart || undefined,
      endDate: finalEnd || undefined,
      period: filter.period,
    };
  };

  const handleDownloadPdf = async () => {
    try {
      await dispatch(downloadPdfThunk(getQueryPayload())).unwrap();
      toast.success("PDF report downloaded.");
    } catch (err: any) {
      toast.error(typeof err === "string" ? err : "Failed to download PDF.");
    }
  };

  const handleDownloadExcel = async () => {
    try {
      await dispatch(downloadExcelThunk(getQueryPayload())).unwrap();
      toast.success("Excel report downloaded.");
    } catch (err: any) {
      toast.error(typeof err === "string" ? err : "Failed to download Excel.");
    }
  };

  return (
    <div className="space-y-8 p-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Analytics & Reporting
        </h1>
        <p className="text-gray-500 mt-2">
          Generate, preview, and download custom executive performance and financial reports.
        </p>
      </div>

      <AnalyticsReportFilters
        preset={filter.preset}
        startDate={filter.preset === "custom" ? customStart : filter.startDate || ""}
        endDate={filter.preset === "custom" ? customEnd : filter.endDate || ""}
        period={filter.period}
        onPresetChange={handlePresetChange}
        onStartDateChange={setCustomStart}
        onEndDateChange={setCustomEnd}
        onPeriodChange={handlePeriodChange}
        onGenerate={handleGenerateReport}
        loading={loading}
      />

      <ReportExportActions
        onDownloadPdf={handleDownloadPdf}
        onDownloadExcel={handleDownloadExcel}
        disabled={!reportData}
        isPdfDownloading={isPdfDownloading}
        isExcelDownloading={isExcelDownloading}
      />

      {loading ? (
        <div className="flex flex-col justify-center items-center h-64 bg-white rounded-2xl border border-gray-100 shadow-sm p-8 space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-mediconnect-green"></div>
          <p className="text-sm font-semibold text-gray-600">
            Fetching report metrics and aggregating analytics...
          </p>
        </div>
      ) : error ? (
        <div className="bg-red-50 border border-red-100 rounded-2xl p-8 text-center space-y-3">
          <h2 className="font-bold text-red-600">{error}</h2>
          <button
            onClick={handleGenerateReport}
            className="bg-red-600 text-white font-bold text-xs px-4 py-2 rounded-xl hover:bg-red-700 transition-all"
          >
            Retry Report Request
          </button>
        </div>
      ) : !reportData ? (
        <div className="bg-white rounded-2xl border border-dashed border-gray-200 p-12 text-center flex flex-col items-center justify-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-400">
            <FileBarChart2 size={32} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-800">No Active Report Generated</h3>
            <p className="text-sm text-gray-500 mt-1 max-w-md">
              Select your desired date filter presets or custom date range above and click <strong>Generate Report</strong> to view executive analytics.
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-8 animate-in fade-in duration-300">
          <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <DashboardStatCard
              title="Total Revenue"
              value={`₹${reportData.summary.totalRevenue.toLocaleString()}`}
              icon={<IndianRupee size={22} />}
              iconBg="bg-green-100 text-green-600"
            />
            <DashboardStatCard
              title="Platform Revenue"
              value={`₹${reportData.summary.platformRevenue.toLocaleString()}`}
              icon={<Wallet size={22} />}
              iconBg="bg-sky-100 text-sky-600"
            />
            <DashboardStatCard
              title="Doctor Payouts"
              value={`₹${reportData.summary.doctorPayouts.toLocaleString()}`}
              icon={<Wallet size={22} />}
              iconBg="bg-emerald-100 text-emerald-600"
            />
            <DashboardStatCard
              title="Total Appointments"
              value={reportData.summary.totalAppointments}
              icon={<CalendarDays size={22} />}
              iconBg="bg-indigo-100 text-indigo-600"
            />
            <DashboardStatCard
              title="Completed Appointments"
              value={reportData.summary.completedAppointments}
              icon={<CheckCircle2 size={22} />}
              iconBg="bg-teal-100 text-teal-600"
            />
            <DashboardStatCard
              title="Cancelled Appointments"
              value={reportData.summary.cancelledAppointments}
              icon={<XCircle size={22} />}
              iconBg="bg-red-100 text-red-600"
            />
            <DashboardStatCard
              title="Confirmed Appointments"
              value={reportData.summary.confirmedAppointments}
              icon={<Clock size={22} />}
              iconBg="bg-blue-100 text-blue-600"
            />
            <DashboardStatCard
              title="Rescheduled Appointments"
              value={reportData.summary.rescheduledAppointments}
              icon={<Clock3 size={22} />}
              iconBg="bg-purple-100 text-purple-600"
            />
            <DashboardStatCard
              title="Patients"
              value={reportData.summary.totalPatients}
              icon={<Users size={22} />}
              iconBg="bg-orange-100 text-orange-600"
            />
            <DashboardStatCard
              title="Doctors"
              value={reportData.summary.totalDoctors}
              icon={<UserCheck size={22} />}
              iconBg="bg-purple-100 text-purple-600"
            />
            <DashboardStatCard
              title="Pending Doctors"
              value={reportData.summary.pendingDoctors}
              icon={<Clock size={22} />}
              iconBg="bg-amber-100 text-amber-600"
            />
          </section>

          <div className="grid gap-6 lg:grid-cols-2">
            <ReportRevenueChart data={reportData.revenueTrend} />
            <ReportStatusChart data={reportData.statusBreakdown} />
          </div>
        </div>
      )}
    </div>
  );
}
