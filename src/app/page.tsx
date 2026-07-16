import { Hero } from "@/components/sections/Hero";
import { Overview } from "@/components/sections/Overview";
import { DualDomain } from "@/components/sections/DualDomain";
import { Technologies } from "@/components/sections/Technologies";
import { Industries } from "@/components/sections/Industries";
import { Research } from "@/components/sections/Research";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <Hero />
      <Overview />
      <DualDomain />
      <Technologies />
      <Industries />
      <Research />
      <Footer />
    </main>
  );
}
