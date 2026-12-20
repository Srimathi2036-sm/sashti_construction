import { createCanonicalMetadata } from "@/lib/site";

export const metadata = createCanonicalMetadata("/services/3d-planning-salem/");

export default function ThreeDPlanningLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
