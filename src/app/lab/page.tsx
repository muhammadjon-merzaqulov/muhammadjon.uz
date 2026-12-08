import type { Metadata } from "next";
import { MlLabPlayground } from "@/components/MlLabPlayground";

export const metadata: Metadata = {
  title: "Interactive AI/ML & Econometrics Laboratory (demo.muhammadjon.uz)",
  description:
    "Live interactive ML sandbox powered by real coefficients and distributions from Muhammadjon Merzaqulov's executed Python notebooks: Bank Loan Logit, AI Job Salary OLS, Rain Forecast, and IMDb→Tweet Domain-Shift NLP.",
  alternates: {
    canonical: "/lab",
  },
};

export default function LabPage() {
  return <MlLabPlayground />;
}
