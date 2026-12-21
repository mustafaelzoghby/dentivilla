import type { Metadata } from "next";
import { AboutView } from "@/components/views/about-view";
import { CLINIC } from "@/lib/site-config";

export const metadata: Metadata = {
  title: CLINIC.doctorName,
  description:
    "Meet Dr. Mohamed Yasser El-Gebaly, founder of Dentivilla Dental Clinic in Nasr City, Cairo — conservative aesthetic & restorative dentistry.",
};

export default function AboutPage() {
  return <AboutView />;
}
