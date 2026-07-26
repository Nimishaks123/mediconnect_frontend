export interface DoctorAppointment {
  appointmentId: string;
  bookingId?: string;
  patientId: string;
  patientName: string;
  date: string;
  startTime: string;
  endTime: string;
  status:
    | "COMPLETED"
    | "CANCELLED"
    | "CONFIRMED"
    | "RESCHEDULED"
    | "PAYMENT_PENDING"
    | "IN_PROGRESS"
    | "NO_SESSION";

  paymentStatus:
    | "SUCCESS"
    | "REFUNDED"
    | "PENDING";

  videoCallAvailable: boolean;
}

export interface DoctorAppointmentsResponse {
  upcoming: DoctorAppointment[];
  past: DoctorAppointment[];
  recent: DoctorAppointment[];
}