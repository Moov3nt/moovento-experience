import Hero from "../components/Hero";
import CentralSequence from "../components/CentralSequence";
import PostActionSequence from "../components/PostActionSequence";
import LensCallout from "../components/LensCallout";
import OperationalProof from "../components/OperationalProof/OperationalProof";
import CTASection from "../components/CTASection";

export default function Home() {
  return (
    <>
      <Hero />

      <CentralSequence />

      <PostActionSequence />

      <LensCallout />

      <OperationalProof />

      <CTASection />
    </>
  );
}
