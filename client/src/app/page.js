import Hero from "@/components/Home/Hero";
import Showcase from "@/components/Home/Showcase/Showcase";
import LeadershipCards from "@/components/Home/LeadershipCards";
import AboutCard from "@/components/About/AboutCard";
import ImportantLinks from "@/components/Home/ImportantLinks/ImportantLinks";
import Gallery from "@/components/Home/Gallery/Gallery";
import ReachUsForm from "@/components/ReachUs/ReachUsForm";
import AdmissionCodeAlert from "@/components/admission-code-alert";

export default function HomePage() {
  return (
    <>
      <AdmissionCodeAlert />
      <Hero />
      <Showcase />
      <LeadershipCards />
      <div className="section bg-[var(--wash)]"><AboutCard /></div>
      <ImportantLinks />
      <Gallery />
      <ReachUsForm />
    </>
  );
}
