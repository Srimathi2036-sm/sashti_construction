import { createCanonicalMetadata } from "@/lib/site";

export const metadata = createCanonicalMetadata("/services/2d-planning/");

export default function TwoDPlanningLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
