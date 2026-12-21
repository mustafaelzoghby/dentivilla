import type { Metadata } from "next";
import { PrivacyView } from "@/components/views/privacy-view";

// FIXED: Template in layout.tsx appends " | Dentivilla" once (prevents "| Dentivilla | Dentivilla")
export const metadata: Metadata = {
  title: "Privacy & Data Protection Policy",
  description:
    "How Dentivilla Dental Clinic safeguards patient records, photography consent, and personal data in alignment with Egyptian Law No. 151 of 2020.",
};

export default function PrivacyPage() {
  return <PrivacyView />;
}
