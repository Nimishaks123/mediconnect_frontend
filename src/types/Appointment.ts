export type Appointment = {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  status: "CONFIRMED" | "PAYMENT_PENDING" | "CANCELLED" | "RESCHEDULED" | "COMPLETED" | "IN_PROGRESS" | "NO_SESSION";
  createdAt: string;

doctor: {
  id: string;
  name: string;
  specialization?: string;
  profile: string | null;
} | null;
};