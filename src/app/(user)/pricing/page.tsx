import Bento from "@/components/pricing/Bento";
import Hero from "@/components/pricing/Hero";
import Subscription from "@/components/pricing/Subscription";
import Token from "@/components/pricing/Token";


const Pricing = () => {
  return (
    <>
      {/* Hero Section */}
      <Hero />

      {/* Bento */}
      <Bento />

      {/* Subscription card */}
      <Subscription />

      {/* Token Activity */}
      <Token />
    </>
  );
};

export default Pricing;
