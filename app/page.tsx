import { BusinessProvider } from "@/components/business";
import { Cases } from "@/components/cases";
import { Contact } from "@/components/contact";
import { Faq } from "@/components/faq";
import { Hero } from "@/components/hero";
import { Method } from "@/components/method";
import { MobileCta } from "@/components/mobile-cta";
import { Search } from "@/components/search";

export default function Page() {
  return (
    <BusinessProvider>
      <Hero />
      <main>
        <Method />
        <Cases />
        <Search />
        <Faq />
      </main>
      <Contact />
      <MobileCta />
    </BusinessProvider>
  );
}
