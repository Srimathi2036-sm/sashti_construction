import { createCanonicalMetadata } from "@/lib/site";

export const metadata = createCanonicalMetadata("/about-us/");

export default function AboutUsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
