import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { phoneDisplay, site } from "@/site.config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: { canonical: "/privacy" },
};

// Describes what this website itself does with information. CONFIRM: to be reviewed by the camp
// before launch (the old site's policy was the generic ChabadOne one).
export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Policies" title="Privacy policy" />
      <section className="container-page prose-camp mt-12 max-w-3xl">
        <p>This website gives information about {site.longName}. Your privacy is important to us.</p>
        <h2 className="mt-8 text-2xl font-extrabold">Information you send us</h2>
        <p>When you use the Contact Us or Schedule a Tour form, what you type (your name, email, phone number and message) is emailed to the camp office so we can answer you. It is not stored on this website, and we do not sell, rent, or share it.</p>
        <h2 className="mt-8 text-2xl font-extrabold">Registration and payments</h2>
        <p>Registration, camper forms and payments happen in the Gan Izzy parent portal, a separate website with its own sign-in. Card payments are processed by Square; card numbers are not stored by the camp.</p>
        <h2 className="mt-8 text-2xl font-extrabold">Cookies</h2>
        <p>This website does not use cookies for tracking or advertising.</p>
        <h2 className="mt-8 text-2xl font-extrabold">Questions</h2>
        <p>Contact the camp office at {phoneDisplay} or {site.email}.</p>
      </section>
    </>
  );
}
