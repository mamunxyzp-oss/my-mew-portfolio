import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Md Mamun Khan — Portfolio",
  description: "Personal portfolio of Md Mamun Khan, Computer Science student and aspiring software professional.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}