import type { Metadata } from "next";
import { PageIntro } from "@/components/ui";
import { ServicesAccordion, ContactBanner } from "@/components/sections";
export const metadata: Metadata = { title: "Services" };
export default function ServicesPage() {
  return <><div className="frame interior-page"><PageIntro label="02 / Our Expertise" title="Creative services. Bold results."><p>From the first strategic conversation to the final production files, explore our creative services.</p></PageIntro><ServicesAccordion firstOpen /></div><ContactBanner /></>;
}
