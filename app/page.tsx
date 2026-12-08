import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/hero";
import { Services } from "@/components/sections/Services";
import { About } from "@/components/sections/About";
import { Resources } from "@/components/sections/Resources";
import { LatestInsights } from "@/components/sections/LatestInsights";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";
import { getSiteContent } from "@/sanity/lib/content";

export const revalidate = 60;

export default async function Home() {
  const content = await getSiteContent();

  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />
      <Hero content={content.hero} />
      <Services content={content.services} />
      <About content={content.about} />
      <Resources />
      <LatestInsights />
      <Contact content={content.contact} />
      <Footer />
    </main>
  );
}
