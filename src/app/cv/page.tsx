import type { Metadata } from "next";
import { getPublicAssets } from "@/lib/assets";
import { CvDocument } from "@/components/CvDocument";

export const metadata: Metadata = {
  title: "Interactive CV & Printable A4 Resume",
  description:
    "ATS-friendly, trilingual (EN/UZ/RU) 1-page A4 printable CV of Muhammadjon Merzaqulov — Middle Software Engineer, Data Analyst & AI/ML Specialist.",
  alternates: {
    canonical: "/cv",
  },
};

export default function CvPage() {
  const assets = getPublicAssets();
  return (
    <CvDocument hasCvPdf={assets.hasCvPdf} avatarUrl={assets.avatarUrl} />
  );
}
