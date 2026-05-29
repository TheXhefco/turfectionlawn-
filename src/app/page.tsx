import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import TrustBar from "@/components/home/TrustBar";
import ServicesOverview from "@/components/home/ServicesOverview";
import AboutPreview from "@/components/home/AboutPreview";
import FeaturedReviews from "@/components/home/FeaturedReviews";
import ServiceArea from "@/components/home/ServiceArea";
import CTABanner from "@/components/ui/CTABanner";
import SectionDivider from "@/components/ui/SectionDivider";

export const metadata: Metadata = {
  title: "TURFection Lawn Care | Polk County's Most Trusted Since 1996",
  description:
    "Family-owned lawn care and landscaping company serving Fort Meade and all of Polk County, Florida since 1996. Licensed, insured, and trusted by families for nearly 30 years.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBar />
      <ServicesOverview />
      <SectionDivider fromColor="#f9f6ef" toColor="#ffffff" direction="down" />
      <AboutPreview />
      <SectionDivider fromColor="#ffffff" toColor="#1a4a0f" direction="down" />
      <FeaturedReviews />
      <SectionDivider fromColor="#1a4a0f" toColor="#f9f6ef" direction="down" />
      <ServiceArea />
      <CTABanner />
    </>
  );
}
