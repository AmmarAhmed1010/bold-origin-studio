import type { Metadata } from "next";
import { StudioSection, ProcessSection, ContactBanner } from "@/components/sections";
export const metadata: Metadata = { title: "The Studio" };
export default function StudioPage() {
  return <><StudioSection standalone /><ProcessSection /><ContactBanner /></>;
}
