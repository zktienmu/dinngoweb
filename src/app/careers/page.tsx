import type { Metadata } from "next";
import CareersContent from "./CareersContent";

export const metadata: Metadata = {
  title: "Careers — Dinngo Labs",
  description:
    "Join Dinngo Labs and build the future of DeFi infrastructure. Open positions across engineering and research.",
};

export default function CareersPage() {
  return <CareersContent />;
}
