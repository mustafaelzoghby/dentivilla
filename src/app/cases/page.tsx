import type { Metadata } from "next";
import { CasesView } from "@/components/views/cases-view";

export const metadata: Metadata = {
  title: "Before & After Cases",
  description:
    "Interactive before and after smile comparisons for digital smile design, laser whitening, and conservative porcelain veneers at Dentivilla Nasr City.",
};

export default function CasesPage() {
  return <CasesView />;
}
