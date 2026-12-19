import { createCanonicalMetadata } from "@/lib/site";

export const metadata = createCanonicalMetadata("/services/3d-planning/");

export default function ThreeDPlanningLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
