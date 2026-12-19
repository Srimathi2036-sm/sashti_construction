import { createCanonicalMetadata } from "@/lib/site";

export const metadata = createCanonicalMetadata("/services/");

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
