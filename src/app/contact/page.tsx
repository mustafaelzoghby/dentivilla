import type { Metadata } from "next";
import { ContactView } from "@/components/views/contact-view";

export const metadata: Metadata = {
  title: "Book a Dentist in Nasr City",
  description:
    "Visit Dentivilla at Medical Center 3, 3 Abu Dawood El-Zahery St., off Mostafa El-Nahhas St., Nasr City, Cairo. Open Saturday to Thursday, 2 PM – 10 PM.",
};

export default function ContactPage() {
  return <ContactView />;
}
