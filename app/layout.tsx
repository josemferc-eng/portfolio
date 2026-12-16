import type { Metadata } from "next";
import "./globals.css";
import { ProjectSelection } from "./ProjectsCarousel";
import DocumentLanguage from "./DocumentLanguage";

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio.josemfer.com.br"),
  title: "Jose Manuel Fernández — Senior Full-Stack Developer",
  keywords: ["full-stack developer", "React", "AWS", "TypeScript", "AI", "Node.js"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <DocumentLanguage>
      <body>
        <ProjectSelection>{children}</ProjectSelection>
      </body>
    </DocumentLanguage>
  );
}
