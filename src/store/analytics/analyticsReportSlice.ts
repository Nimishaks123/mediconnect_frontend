import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit";
import type {
  AnalyticsReportDTO,
  AnalyticsReportFilterParams,
} from "../../types/analyticsReport";
import {
  getAnalyticsReport,
  downloadAnalyticsReportPdf,
  downloadAnalyticsReportExcel,
} from "../../api/adminDashboardApi";

interface AnalyticsReportState {
  reportData: AnalyticsReportDTO | null;
  filter: AnalyticsReportFilterParams;
  loading: boolean;
  error: string | null;
  isPdfDownloading: boolean;
  isExcelDownloading: boolean;
}

const initialState: AnalyticsReportState = {
  reportData: null,
  filter: {
    preset: "thisMonth",
    period: "monthly",
  },
  loading: false,
  error: null,
  isPdfDownloading: false,
  isExcelDownloading: false,
};

export const fetchAnalyticsReportThunk = createAsyncThunk(
  "analyticsReport/fetchAnalyticsReport",
  async (params: { startDate?: string; endDate?: string; period?: string }, { rejectWithValue }) => {
    try {
      const data = await getAnalyticsReport(params);
      return data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || "Failed to load analytics report.");
    }
  }
);

export const downloadPdfThunk = createAsyncThunk(
  "analyticsReport/downloadPdf",
  async (params: { startDate?: string; endDate?: string; period?: string }, { rejectWithValue }) => {
    try {
      const blob = await downloadAnalyticsReportPdf(params);
      const url = window.URL.createObjectURL(new Blob([blob], { type: "application/pdf" }));
      const link = document.createElement("a");
      link.href = url;
      const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
      link.setAttribute("download", `MediConnect_Analytics_Report_${timestamp}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      return true;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || "Failed to download PDF report.");
    }
  }
);

export const downloadExcelThunk = createAsyncThunk(
  "analyticsReport/downloadExcel",
  async (params: { startDate?: string; endDate?: string; period?: string }, { rejectWithValue }) => {
    try {
      const blob = await downloadAnalyticsReportExcel(params);
      const url = window.URL.createObjectURL(
        new Blob([blob], {
          type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        })
      );
      const link = document.createElement("a");
      link.href = url;
      const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
      link.setAttribute("download", `MediConnect_Analytics_Report_${timestamp}.xlsx`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      return true;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || "Failed to download Excel report.");
    }
  }
);

const analyticsReportSlice = createSlice({
  name: "analyticsReport",
  initialState,
  reducers: {
    setFilter(state, action: PayloadAction<Partial<AnalyticsReportFilterParams>>) {
      state.filter = { ...state.filter, ...action.payload };
    },
    resetReportData(state) {
      state.reportData = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAnalyticsReportThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAnalyticsReportThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.reportData = action.payload;
      })
      .addCase(fetchAnalyticsReportThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(downloadPdfThunk.pending, (state) => {
        state.isPdfDownloading = true;
      })
      .addCase(downloadPdfThunk.fulfilled, (state) => {
        state.isPdfDownloading = false;
      })
      .addCase(downloadPdfThunk.rejected, (state) => {
        state.isPdfDownloading = false;
      })
      .addCase(downloadExcelThunk.pending, (state) => {
        state.isExcelDownloading = true;
      })
      .addCase(downloadExcelThunk.fulfilled, (state) => {
        state.isExcelDownloading = false;
      })
      .addCase(downloadExcelThunk.rejected, (state) => {
        state.isExcelDownloading = false;
      });
  },
});

export const { setFilter, resetReportData } = analyticsReportSlice.actions;
export default analyticsReportSlice.reducer;
