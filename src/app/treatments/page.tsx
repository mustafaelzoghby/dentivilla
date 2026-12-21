import type { Metadata } from "next";
import { TreatmentsView } from "@/components/views/treatments-view";

export const metadata: Metadata = {
  title: "Dental Treatments in Nasr City",
  description:
    "Explore porcelain veneers, digital smile design, dental implants, clear aligners, microscope root canal therapy, laser whitening, and restorative dentistry at Dentivilla Cairo.",
};

export default function TreatmentsPage() {
  return <TreatmentsView />;
}
