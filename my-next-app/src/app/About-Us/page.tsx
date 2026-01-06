import Header from "@/components/layout/Header";
import AboutValuesPage from "@/components/AboutUs/AboutValues";
import WhoWeAreBannerPage from "@/components/AboutUs/BannerHead/WhoWeAreBanner";
import FindJobsPage from "@/components/AboutUs/FindJobs";
import HeroSectionPage from "@/components/AboutUs/HeroSection";
import JourneyCardPage from "@/components/AboutUs/JourneyCard";
import PageWrapper from "@/components/AboutUs/PageWrapper";
export default function AboutUsPage() {
  return (
    <>
      <PageWrapper>
        <header className="mx-5 bg-black mt-9">
          <Header />
        </header>
        <HeroSectionPage />
        <WhoWeAreBannerPage />
        <AboutValuesPage />
        <JourneyCardPage />
        <FindJobsPage />
      </PageWrapper>
    </>
  );
}
