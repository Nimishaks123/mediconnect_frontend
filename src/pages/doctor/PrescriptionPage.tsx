import { useEffect } from "react";
import { useParams, useLocation } from "react-router-dom";
import jsPDF from "jspdf";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { fetchPrescription } from "../../store/prescription/prescriptionThunks";

export default function PrescriptionPage() {
  const { appointmentId } = useParams();
  const location = useLocation();

  const isDoctorView = location.pathname.startsWith("/doctor/prescription");

  const dispatch = useAppDispatch();

  const { prescription, loading, error } = useAppSelector(
    (state) => state.prescription
  );

  const handleDownload = () => {
    if (!prescription) return;

    const doc = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    });

    const primaryColor = [15, 76, 129]; // #0F4C81 Deep Navy
    const slateDark = [30, 41, 59];     // #1E293B
    const slateGray = [100, 116, 139];  // #64748B
    const lightBorder = [226, 232, 240];// #E2E8F0
    const lightBg = [248, 250, 252];    // #F8FAFC

    const startX = 15;
    const endX = 195;
    const contentWidth = endX - startX; // 180mm

    let y = 18;

    // 1. HEADER
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.text("MediConnect", startX, y);

    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
    doc.text("DIGITAL PRESCRIPTION", endX, y, { align: "right" });

    y += 5;
    doc.setFontSize(8);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(slateGray[0], slateGray[1], slateGray[2]);
    doc.text("Secure Healthcare Platform • Certified TeleHealth Record", startX, y);

    y += 5;
    doc.setDrawColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setLineWidth(0.8);
    doc.line(startX, y, endX, y);

    y += 8;

    // 2. METADATA: PATIENT, APPOINTMENT & DOCTOR INFO BOX
    const boxTop = y;
    const boxHeight = 44;
    doc.setDrawColor(lightBorder[0], lightBorder[1], lightBorder[2]);
    doc.setLineWidth(0.4);
    doc.setFillColor(lightBg[0], lightBg[1], lightBg[2]);
    doc.rect(startX, boxTop, contentWidth, boxHeight, "FD");

    const midX = startX + contentWidth / 2;
    doc.line(midX, boxTop, midX, boxTop + boxHeight);

    // Left Column: Patient & Appointment Details
    let leftY = boxTop + 6;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.text("PATIENT & APPOINTMENT DETAILS", startX + 5, leftY);

    if (prescription.patientName) {
      leftY += 6;
      doc.setFontSize(8.5);
      doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
      doc.text(`Patient Name:`, startX + 5, leftY);
      doc.setFont("helvetica", "normal");
      doc.text(prescription.patientName, startX + 34, leftY);
    }

    if (prescription.patientId) {
      leftY += 5;
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.5);
      doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
      doc.text(`Patient ID:`, startX + 5, leftY);
      doc.setFont("helvetica", "normal");
      doc.text(prescription.patientId, startX + 34, leftY);
    }

    if (prescription.patientAge || prescription.patientGender) {
      leftY += 5;
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.5);
      doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
      doc.text(`Age / Gender:`, startX + 5, leftY);
      doc.setFont("helvetica", "normal");
      const ageText = prescription.patientAge ? `${prescription.patientAge} Yrs` : "";
      const genderText = prescription.patientGender ? prescription.patientGender : "";
      const fullText = [ageText, genderText].filter(Boolean).join(" / ");
      doc.text(fullText, startX + 34, leftY);
    }

    if (prescription.consultationDate) {
      leftY += 5;
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.5);
      doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
      doc.text(`Consult Date:`, startX + 5, leftY);
      doc.setFont("helvetica", "normal");
      doc.text(prescription.consultationDate, startX + 34, leftY);
    }

    if (prescription.consultationTime) {
      leftY += 5;
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.5);
      doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
      doc.text(`Consult Time:`, startX + 5, leftY);
      doc.setFont("helvetica", "normal");
      doc.text(prescription.consultationTime, startX + 34, leftY);
    }

    leftY += 5;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
    doc.text(`Mode:`, startX + 5, leftY);
    doc.setFont("helvetica", "normal");
    doc.text(prescription.consultationMode || "Video Consultation", startX + 34, leftY);

    // Right Column: Doctor Details & Record Identifiers
    let rightY = boxTop + 6;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.text("DOCTOR & RECORD DETAILS", midX + 5, rightY);

    rightY += 6;
    doc.setFontSize(8.5);
    doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
    doc.text(`Doctor:`, midX + 5, rightY);
    doc.setFont("helvetica", "normal");
    doc.text(`Dr. ${prescription.doctor?.name || "Specialist"}`, midX + 28, rightY);

    rightY += 5;
    doc.setFont("helvetica", "bold");
    doc.text(`Specialty:`, midX + 5, rightY);
    doc.setFont("helvetica", "normal");
    doc.text(`${prescription.doctor?.specialty || "General Medicine"}`, midX + 28, rightY);

    rightY += 5;
    doc.setFont("helvetica", "bold");
    doc.text(`Reg. No:`, midX + 5, rightY);
    doc.setFont("helvetica", "normal");
    doc.text(`KLMC-${prescription.doctor?.registrationNumber || "N/A"}`, midX + 28, rightY);

    if (prescription.bookingId) {
      rightY += 5;
      doc.setFont("helvetica", "bold");
      doc.text(`Booking ID:`, midX + 5, rightY);
      doc.setFont("helvetica", "normal");
      doc.text(prescription.bookingId, midX + 28, rightY);
    }

    rightY += 5;
    doc.setFont("helvetica", "bold");
    doc.text(`Rx ID:`, midX + 5, rightY);
    doc.setFont("helvetica", "normal");
    doc.text(`${prescription.prescriptionId}`, midX + 28, rightY);

    y = boxTop + boxHeight + 8;

    // 3. DIAGNOSIS
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.text("DIAGNOSIS & CLINICAL FINDINGS", startX, y);

    y += 3;
    const diagLines = doc.splitTextToSize(prescription.diagnosis || "No specific diagnosis provided.", contentWidth - 8);
    const diagBoxHeight = Math.max(12, diagLines.length * 4.5 + 5);

    doc.setDrawColor(lightBorder[0], lightBorder[1], lightBorder[2]);
    doc.setFillColor(255, 255, 255);
    doc.rect(startX, y, contentWidth, diagBoxHeight, "FD");

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
    doc.text(diagLines, startX + 4, y + 5.5);

    y += diagBoxHeight + 8;

    // 4. MEDICINES TABLE
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.text("PRESCRIBED MEDICATIONS (Rx)", startX, y);

    y += 4;

    const colWidths = [45, 28, 32, 28, 47]; // Total 180mm
    const headers = ["Medicine", "Dosage", "Frequency", "Duration", "Instructions"];

    doc.setFillColor(lightBg[0], lightBg[1], lightBg[2]);
    doc.setDrawColor(lightBorder[0], lightBorder[1], lightBorder[2]);
    doc.rect(startX, y, contentWidth, 7, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);

    let colX = startX + 3;
    headers.forEach((h, i) => {
      doc.text(h, colX, y + 5);
      colX += colWidths[i];
    });

    y += 7;

    const medicines = prescription.medicines || [];
    medicines.forEach((med: any, index: number) => {
      if (y > 250) {
        doc.addPage();
        y = 20;
      }

      const medNameLines = doc.splitTextToSize(`${index + 1}. ${med.medicineName}`, colWidths[0] - 4);
      const instructionsLines = doc.splitTextToSize(med.instructions || "-", colWidths[4] - 4);
      const rowHeight = Math.max(7, Math.max(medNameLines.length, instructionsLines.length) * 4 + 4);

      doc.setDrawColor(lightBorder[0], lightBorder[1], lightBorder[2]);
      doc.line(startX, y + rowHeight, endX, y + rowHeight);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.5);
      doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);

      let currColX = startX + 3;
      doc.setFont("helvetica", "bold");
      doc.text(medNameLines, currColX, y + 4.5);
      currColX += colWidths[0];

      doc.setFont("helvetica", "normal");
      doc.text(med.dosage || "-", currColX, y + 4.5);
      currColX += colWidths[1];

      doc.text(med.frequency || "-", currColX, y + 4.5);
      currColX += colWidths[2];

      doc.text(med.duration || "-", currColX, y + 4.5);
      currColX += colWidths[3];

      doc.text(instructionsLines, currColX, y + 4.5);

      y += rowHeight;
    });

    y += 8;

    if (y > 230) {
      doc.addPage();
      y = 20;
    }

    // 5. NOTES
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.text("DOCTOR NOTES & ADVICE", startX, y);

    y += 3;
    const noteLines = doc.splitTextToSize(
      prescription.notes || "Follow prescribed dosage instructions. Contact doctor if symptoms persist.",
      contentWidth - 8
    );
    const noteBoxHeight = Math.max(10, noteLines.length * 4.5 + 5);

    doc.setDrawColor(lightBorder[0], lightBorder[1], lightBorder[2]);
    doc.setFillColor(255, 255, 255);
    doc.rect(startX, y, contentWidth, noteBoxHeight, "FD");

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
    doc.text(noteLines, startX + 4, y + 5);

    y += noteBoxHeight + 14;

    if (y > 250) {
      doc.addPage();
      y = 20;
    }

    // 6. SIGNATURE AREA
    const sigWidth = 70;
    const sigX = endX - sigWidth;

    doc.setDrawColor(slateGray[0], slateGray[1], slateGray[2]);
    doc.setLineWidth(0.4);
    doc.line(sigX, y, endX, y);

    y += 4;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
    doc.text(`Dr. ${prescription.doctor?.name || "Doctor"}`, sigX, y);

    y += 4;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(slateGray[0], slateGray[1], slateGray[2]);
    doc.text(`${prescription.doctor?.specialty || "Medical Specialist"}`, sigX, y);

    y += 4;
    doc.text(`Reg. No: KLMC-${prescription.doctor?.registrationNumber || "N/A"}`, sigX, y);

    y += 4;
    doc.setFont("helvetica", "bold");
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.text("Digitally Signed via MediConnect", sigX, y);

    // 7. FOOTER
    const footerY = 285;
    doc.setDrawColor(lightBorder[0], lightBorder[1], lightBorder[2]);
    doc.setLineWidth(0.4);
    doc.line(startX, footerY - 4, endX, footerY - 4);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(slateGray[0], slateGray[1], slateGray[2]);
    doc.text(
      "Generated by MediConnect • This is a digitally generated legal prescription record • No physical signature required.",
      startX + contentWidth / 2,
      footerY,
      { align: "center" }
    );

    doc.save(`Prescription-${prescription.bookingId || prescription.prescriptionId || "Record"}.pdf`);
  };

  useEffect(() => {
    if (appointmentId) {
      dispatch(fetchPrescription(appointmentId));
    }
  }, [appointmentId, dispatch]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[300px]">
        <p className="text-lg font-semibold text-gray-600">Loading prescription...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-3xl mx-auto p-6">
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <p className="text-red-600 font-semibold">{error}</p>
        </div>
      </div>
    );
  }

  if (!prescription) {
    return (
      <div className="max-w-3xl mx-auto p-6">
        <p className="text-gray-600 font-medium">No prescription found.</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="bg-white shadow rounded-2xl p-6">
        <div className="border-b pb-4 mb-6">
          <div className="text-center border-b pb-6 mb-6">
            <h1 className="text-3xl font-bold text-sky-700">MediConnect</h1>
            <p className="text-gray-500 font-medium">Digital Prescription</p>
          </div>
          {!isDoctorView && (
            <div className="flex justify-end mb-4">
              <button
                onClick={handleDownload}
                className="bg-sky-600 hover:bg-sky-700 text-white px-5 py-2.5 rounded-xl font-bold shadow-md transition-all flex items-center gap-2"
              >
                <span>Download PDF</span>
              </button>
            </div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div className="bg-slate-50 p-4 rounded-xl">
              <p className="text-sm text-gray-500">Prescription ID</p>
              <p className="font-semibold">{prescription.prescriptionId}</p>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl">
              <p className="text-sm text-gray-500">Booking ID</p>
              <p className="font-semibold">{prescription.bookingId}</p>
            </div>
          </div>
        </div>

        {/* Patient & Appointment Details Component View */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="bg-slate-50 rounded-2xl p-5 shadow-sm">
            <h2 className="font-semibold text-lg mb-3 text-sky-800">Patient Details</h2>
            {prescription.patientName && <p><strong>Patient:</strong> {prescription.patientName}</p>}
            {prescription.patientId && <p><strong>Patient ID:</strong> {prescription.patientId}</p>}
            {prescription.consultationDate && <p><strong>Consult Date:</strong> {prescription.consultationDate}</p>}
            {prescription.consultationTime && <p><strong>Consult Time:</strong> {prescription.consultationTime}</p>}
            <p><strong>Mode:</strong> {prescription.consultationMode || "Video Consultation"}</p>
          </div>

          <div className="bg-slate-50 rounded-2xl p-5 shadow-sm">
            <h2 className="font-semibold text-lg mb-3 text-sky-800">Doctor Details</h2>
            <p><strong>Doctor:</strong> Dr. {prescription.doctor?.name}</p>
            <p><strong>Specialty:</strong> {prescription.doctor?.specialty}</p>
            <p><strong>Registration No:</strong> KLMC-{prescription.doctor?.registrationNumber}</p>
          </div>
        </div>

        {/* Diagnosis */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-2">Diagnosis</h2>
          <div className="bg-gray-50 p-4 rounded-xl">{prescription.diagnosis}</div>
        </div>

        {/* Medicines */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-4">Medicines</h2>
          <div className="space-y-4">
            {prescription.medicines?.map((medicine: any, index: number) => (
              <div
                key={index}
                className="border-l-4 border-sky-500 bg-sky-50 p-4 rounded-r-xl"
              >
                <h3 className="font-bold text-lg">{medicine.medicineName}</h3>
                <div className="mt-2 space-y-1 text-gray-700">
                  <p><strong>Dosage:</strong> {medicine.dosage}</p>
                  <p><strong>Frequency:</strong> {medicine.frequency}</p>
                  <p><strong>Duration:</strong> {medicine.duration}</p>
                  {medicine.instructions && (
                    <p><strong>Instructions:</strong> {medicine.instructions}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Notes */}
        <div className="bg-amber-50 border rounded-xl p-4">
          <h2 className="font-semibold mb-2">Notes</h2>
          <p>{prescription.notes || "No notes provided"}</p>
        </div>

        <div className="mt-8 pt-6 border-t text-center">
          <p className="text-gray-500 text-sm">Generated via MediConnect</p>
          <p className="text-gray-400 text-xs mt-2">
            {prescription.createdAt && new Date(prescription.createdAt).toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
}