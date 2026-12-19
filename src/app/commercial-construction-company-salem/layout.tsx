import { createCanonicalMetadata } from "@/lib/site";

export const metadata = createCanonicalMetadata("/commercial-construction-company-salem/");

export default function CommercialConstructionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
