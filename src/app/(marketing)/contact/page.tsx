import type { Metadata } from "next";
import { Intro } from "@/components/studio/Sections";
import { ProjectEnquiry } from "@/components/studio/ProjectEnquiry";
export const metadata: Metadata = { title: "Contact | Lumenspire", description: "Discuss your software development project with Lumenspire.", alternates: { canonical: "/contact" } };
const email = "hello@lumenspirelabs.com";
export default function Contact() {
  return <><Intro label="Contact" title="Tell us what you want to build." description="Share your business challenge, your goals and any requirements you already have."/>
    <section className="st-section st-light"><div className="st-wrap st-split">
      <div className="st-contact"><h2>Start a conversation</h2><ProjectEnquiry/></div>
      <div className="st-contact"><h3>Business contact</h3><p>Prefer to email us directly? Share your requirements and any preferred timeline.</p><a href={`mailto:${email}`}>{email}</a><p>Gujarat, India</p></div>
    </div></section></>;
}
