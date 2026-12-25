import type { Metadata } from "next";
import { siteConfig } from "@/lib/projects";
import { Navbar } from "@/components/layout/Navbar";
import { CVPrintClient } from "@/components/cv/CVPrintClient";

export const metadata: Metadata = {
  title: "Curriculum Vitae",
  description: `Printable CV and resume for ${siteConfig.name}, Graphic & Brand Identity Designer.`,
};

export default function CVPage() {
  return (
    <>
      <div className="no-print">
        <Navbar />
      </div>
      <CVPrintClient />
    </>
  );
}
