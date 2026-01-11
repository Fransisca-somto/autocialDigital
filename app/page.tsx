// app/page.tsx
import Hero from "@/autocialDigital/components/sections/Hero";
import About from "@/autocialDigital/components/sections/About";
import Services from "@/autocialDigital/components/sections/Services";
import Process from "@/autocialDigital/components/sections/Process";
import WhyUs from "@/autocialDigital/components/sections/WhyUs";
import WhatYouWaitingFor from "@/autocialDigital/components/sections/WhatYouWaitingFor";
// import CTA from "@/components/sections/CTA";

export default function Home() {
  return (
    <>  
      <Hero />
      <About />
      <Services />
      <Process />
      <WhyUs />
      <WhatYouWaitingFor />
      {/* <CTA /> */}
    </>
  );
}
