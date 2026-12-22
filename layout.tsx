import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Math Battle",
  description: "A quick multiplayer maths challenge."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
