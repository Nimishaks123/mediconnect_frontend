import { FileText, FileSpreadsheet, Download } from "lucide-react";

interface ReportExportActionsProps {
  onDownloadPdf: () => void;
  onDownloadExcel: () => void;
  disabled: boolean;
  isPdfDownloading: boolean;
  isExcelDownloading: boolean;
}

export default function ReportExportActions({
  onDownloadPdf,
  onDownloadExcel,
  disabled,
  isPdfDownloading,
  isExcelDownloading,
}: ReportExportActionsProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
      <div className="flex items-center gap-2 text-xs font-bold text-gray-500 uppercase tracking-wider">
        <Download size={16} className="text-gray-400" />
        <span>Export Report Files</span>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onDownloadPdf}
          disabled={disabled || isPdfDownloading}
          className="flex items-center gap-2 bg-red-50 text-red-600 border border-red-200 px-4 py-2.5 rounded-xl font-bold text-xs hover:bg-red-100 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <FileText size={16} />
          {isPdfDownloading ? "Generating PDF..." : "Download PDF"}
        </button>

        <button
          type="button"
          onClick={onDownloadExcel}
          disabled={disabled || isExcelDownloading}
          className="flex items-center gap-2 bg-emerald-50 text-emerald-600 border border-emerald-200 px-4 py-2.5 rounded-xl font-bold text-xs hover:bg-emerald-100 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <FileSpreadsheet size={16} />
          {isExcelDownloading ? "Generating Excel..." : "Download Excel"}
        </button>
      </div>
    </div>
  );
}
