import type { Metadata } from "next";
import { PageIntro } from "@/components/ui";
import { ProjectGrid } from "@/components/projects";
import { ContactBanner } from "@/components/sections";

export const metadata: Metadata = { title: "Selected Work", description: "Explore the Bold Origin portfolio of identity, packaging, art direction and digital concept projects." };

export default function WorkPage() {
  return <>
    <div className="frame work-page">
      <PageIntro label="01 / Selected Work" title="Ideas made visible.">
        <p>Explore identity systems, packaging and digital experiences. The projects below are studio concepts.</p>
      </PageIntro>
      <ProjectGrid filterable />
    </div>
    <ContactBanner />
  </>;
}
