import { createCanonicalMetadata } from "@/lib/site";

export const metadata = createCanonicalMetadata("/interior-design-construction-company-salem/");

export default function InteriorDesignLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
