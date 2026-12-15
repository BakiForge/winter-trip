import type { Metadata } from "next";


export const metadata: Metadata = {
  title: "Winter Trip | Trips",
  description: "Page about list of available trips",
};

export default function TripsPageLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
    >
    <body>{children}</body>
    </html>
  );
}