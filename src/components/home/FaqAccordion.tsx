import { useState } from "react";
import { ChevronDown } from "lucide-react";
import SectionContainer from "./shared/SectionContainer";
import SectionHeading from "./shared/SectionHeading";

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "How do I book an appointment with a doctor?",
      answer:
        "Simply search by doctor name or specialty on the homepage or Doctor Listing page, select an available date and time slot, and confirm your booking securely.",
    },
    {
      question: "How do video consultations work on MediConnect?",
      answer:
        "When your scheduled session time arrives, join the encrypted call room directly from your appointment dashboard. High-definition video connects you face-to-face with your specialist.",
    },
    {
      question: "How does the patient wallet and payment system work?",
      answer:
        "You can pay for appointments using your MediConnect wallet or credit/debit options. If an appointment is cancelled within policy windows, refunds credit back to your wallet instantly.",
    },
    {
      question: "How are doctors verified on the platform?",
      answer:
        "Every doctor submits identity documents, medical council registration numbers, and qualification certificates, which undergo strict administrator verification prior to platform approval.",
    },
  ];

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <SectionContainer bg="gray">
      <SectionHeading
        badgeText="Common Inquiries"
        title="Frequently Asked Questions"
        subtitle="Quick answers to help you navigate your healthcare journey on MediConnect."
      />

      <div className="max-w-3xl mx-auto space-y-4">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={index}
              className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm transition-all"
            >
              <button
                type="button"
                onClick={() => toggleFaq(index)}
                className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-bold text-gray-900 text-base focus:outline-none"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  size={20}
                  className={`text-gray-400 flex-shrink-0 transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-mediconnect-green" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-6 pb-5 text-sm text-gray-600 leading-relaxed font-medium border-t border-gray-50 pt-3 animate-in fade-in duration-200">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </SectionContainer>
  );
}
