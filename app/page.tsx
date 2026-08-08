import { HomeHeader } from "@/components/home/Header";
import { HomeHero } from "@/components/home/Hero";
import {
  Collections,
  About,
  Philosophy,
  WhyUs,
  Gallery,
  Reviews,
  CTA,
  Location,
} from "@/components/home/Sections";

const TITLE = "Mueble Mart | Mueblería en Cedral, S.L.P.";
const DESC =
  "Mueblería Mueble Mart: salas, comedores y recámaras de calidad con asesoría personalizada. Visítanos en Blvd. Manuel José Othón 526, Centro, Cedral, San Luis Potosí.";

export const metadata = {
  title: TITLE,
  description: DESC,
  openGraph: {
    title: TITLE,
    description: DESC,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function Home() {
  return (
    <div className="bg-background">
      <HomeHeader />
      <main>
        <HomeHero />
        <Collections />
        <About />
        <div className="relative">
          <Philosophy />
          <WhyUs />
        </div>
        <Gallery />
        <Reviews />
        <CTA />
        <Location />
      </main>
    </div>
  );
}
