import { createCanonicalMetadata } from "@/lib/site";

export const metadata = createCanonicalMetadata("/building-construction-company-salem/");

export default function BuildingConstructionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
