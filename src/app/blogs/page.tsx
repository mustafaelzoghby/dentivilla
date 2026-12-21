import type { Metadata } from "next";
import { BlogsView } from "@/components/views/blogs-view";

export const metadata: Metadata = {
  title: "Blogs & Dental Guides",
  description:
    "Practical dental guides from Dr. Mohamed Yasser El-Gebaly covering implants, veneers, whitening, clear aligners, root canal care, and gum health.",
};

export default function BlogsPage() {
  return <BlogsView />;
}
