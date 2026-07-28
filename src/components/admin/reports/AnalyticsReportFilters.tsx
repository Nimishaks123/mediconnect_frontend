import { Calendar, Filter } from "lucide-react";
import type { ReportPresetType, ReportPeriodType } from "../../../types/analyticsReport";

interface AnalyticsReportFiltersProps {
  preset: ReportPresetType;
  startDate: string;
  endDate: string;
  period: ReportPeriodType;
  onPresetChange: (preset: ReportPresetType) => void;
  onStartDateChange: (date: string) => void;
  onEndDateChange: (date: string) => void;
  onPeriodChange: (period: ReportPeriodType) => void;
  onGenerate: () => void;
  loading: boolean;
}

const PRESETS: Array<{ id: ReportPresetType; label: string }> = [
  { id: "today", label: "Today" },
  { id: "last7days", label: "Last 7 Days" },
  { id: "thisMonth", label: "This Month" },
  { id: "thisYear", label: "This Year" },
  { id: "custom", label: "Custom Range" },
];

export default function AnalyticsReportFilters({
  preset,
  startDate,
  endDate,
  period,
  onPresetChange,
  onStartDateChange,
  onEndDateChange,
  onPeriodChange,
  onGenerate,
  loading,
}: AnalyticsReportFiltersProps) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-gray-800 font-bold">
          <Filter size={18} className="text-mediconnect-green" />
          <span>Report Configuration & Filters</span>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
            Timeframe Preset
          </label>
          <div className="flex flex-wrap gap-2">
            {PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => onPresetChange(p.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  preset === p.id
                    ? "bg-mediconnect-green text-white shadow-md shadow-mediconnect-green/20"
                    : "bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-200"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3 items-end">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
              Start Date
            </label>
            <div className="relative">
              <input
                type="date"
                value={startDate}
                disabled={preset !== "custom"}
                onChange={(e) => onStartDateChange(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm font-semibold text-gray-800 outline-none focus:border-mediconnect-green disabled:opacity-50 disabled:cursor-not-allowed"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
              End Date
            </label>
            <div className="relative">
              <input
                type="date"
                value={endDate}
                disabled={preset !== "custom"}
                onChange={(e) => onEndDateChange(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm font-semibold text-gray-800 outline-none focus:border-mediconnect-green disabled:opacity-50 disabled:cursor-not-allowed"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
              Grouping Period
            </label>
            <select
              value={period}
              onChange={(e) => onPeriodChange(e.target.value as ReportPeriodType)}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm font-semibold text-gray-800 outline-none focus:border-mediconnect-green"
            >
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
              <option value="yearly">Yearly</option>
            </select>
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={onGenerate}
            disabled={loading}
            className="flex items-center gap-2 bg-mediconnect-green text-white font-bold px-6 py-3 rounded-xl shadow-lg shadow-mediconnect-green/20 hover:bg-mediconnect-green-dark transition-all disabled:opacity-50"
          >
            <Calendar size={18} />
            {loading ? "Generating Report..." : "Generate Report"}
          </button>
        </div>
      </div>
    </div>
  );
}
