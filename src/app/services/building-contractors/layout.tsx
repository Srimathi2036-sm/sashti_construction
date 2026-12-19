import { createCanonicalMetadata } from "@/lib/site";

export const metadata = createCanonicalMetadata("/services/building-contractors/");

export default function BuildingContractorsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
