import { createCanonicalMetadata } from "@/lib/site";

export const metadata = createCanonicalMetadata("/services/architectural-planning-salem/");

export default function ArchitecturalPlanningLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
