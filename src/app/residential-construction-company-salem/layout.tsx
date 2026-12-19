import { createCanonicalMetadata } from "@/lib/site";

export const metadata = createCanonicalMetadata("/residential-construction-company-salem/");

export default function ResidentialConstructionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
