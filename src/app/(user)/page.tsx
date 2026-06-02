import Benefits from "@/components/homepage/Benefits";
import HeroSection from "@/components/homepage/HeroSection";
import Skills from "@/components/homepage/Skills";
import SocialProof from "@/components/homepage/SocialProof";
import TimeCurrency from "@/components/homepage/TimeCurrency";


const Home = () => {
  return (
    <>
      {/* Hero Section */}
      <HeroSection/>

      {/* Social Proof */}
      <SocialProof/>

      {/* Time is currency */}
      <TimeCurrency/>

      {/* Skills */}
      <Skills/>

      {/* Benefits */}
      <Benefits/>
    </>
  );
};

export default Home;
