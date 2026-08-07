import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Approach } from "@/components/Approach";
import { SelectedWork } from "@/components/SelectedWork";
import { SystemsGallery } from "@/components/SystemsGallery";
import { FeaturedWriting } from "@/components/FeaturedWriting";
import { Testimonials } from "@/components/Testimonials";
import { ContactFooter } from "@/components/ContactFooter";

export default function Home() {
  return (
    <div className="font-sans bg-[#FFFEF8] text-black overflow-x-hidden">
      <Nav />
      <Hero />
      <Approach />
      <SelectedWork />
      <SystemsGallery />
      <FeaturedWriting />
      <Testimonials />
      <ContactFooter />
    </div>
  );
}
