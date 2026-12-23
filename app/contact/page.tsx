import type { Metadata } from "next";
import { ContactBanner } from "@/components/sections";
import { InquiryForm } from "@/components/inquiry-form";
export const metadata: Metadata = { title: "Contact" };
export default function ContactPage() {
  return <><ContactBanner onContact /><section className="frame inquiry-section" id="inquiry"><div className="section-heading"><p className="eyebrow"><span />Project inquiry</p><h2>Tell us about it.</h2><p>Share a few details about your project and how we can help.</p></div><InquiryForm /></section></>;
}
