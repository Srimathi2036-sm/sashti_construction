import { createCanonicalMetadata } from "@/lib/site";

export const metadata = createCanonicalMetadata("/contact-us/");

export default function ContactUsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
