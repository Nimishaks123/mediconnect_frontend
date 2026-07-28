import { api } from "./api";
import { API_ENDPOINTS } from "../constants/apiEndpoints";

export const getDashboardOverview = async () => {
  const res = await api.get(
    API_ENDPOINTS.DASHBOARD.OVERVIEW
  );

  return res.data.data;
};

export const getRevenueTrend = async (period?: string) => {
  const res = await api.get(
    API_ENDPOINTS.DASHBOARD.REVENUE_TREND,
    { params: period ? { period } : {} }
  );

  return res.data.data;
};

export const getAppointmentStatusAnalytics = async () => {
  const res = await api.get(
    API_ENDPOINTS.DASHBOARD.APPOINTMENT_STATUS
  );

  return res.data.data;
};

export const getAnalyticsReport = async (params?: {
  startDate?: string;
  endDate?: string;
  period?: string;
}) => {
  const res = await api.get(API_ENDPOINTS.REPORTS.ANALYTICS, { params });
  return res.data.data;
};

export const downloadAnalyticsReportPdf = async (params?: {
  startDate?: string;
  endDate?: string;
  period?: string;
}) => {
  const res = await api.get(API_ENDPOINTS.REPORTS.PDF, {
    params,
    responseType: "blob",
  });
  return res.data;
};

export const downloadAnalyticsReportExcel = async (params?: {
  startDate?: string;
  endDate?: string;
  period?: string;
}) => {
  const res = await api.get(API_ENDPOINTS.REPORTS.EXCEL, {
    params,
    responseType: "blob",
  });
  return res.data;
};