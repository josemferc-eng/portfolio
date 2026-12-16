import type { Metadata } from "next";
import "./globals.css";
import { ProjectSelection } from "./ProjectsCarousel";

export const metadata: Metadata = {
  metadataBase: new URL("https://josemfer.dev"),
  description:
    "Full-stack software developer building web, mobile and AI-powered products from interface to cloud infrastructure.",
  keywords: ["full-stack developer", "React", "AWS", "TypeScript", "AI", "Node.js"],
  openGraph: {
    title: "Jose Manuel Fernández — Full-stack software developer",
    description:
      "Web, mobile and AI-powered products from interface to cloud infrastructure.",
    type: "website",
    url: "https://josemfer.dev",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {/* React hoists this to <head>; kept out of the metadata boundary so route changes don't blank it */}
        <title>Jose Manuel Fernández — Full-stack software developer</title>
        <ProjectSelection>{children}</ProjectSelection>
      </body>
    </html>
  );
}
