import { createCanonicalMetadata } from "@/lib/site";

export const metadata = createCanonicalMetadata("/services/vastu-planning-salem/");

export default function VastuPlanningLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
