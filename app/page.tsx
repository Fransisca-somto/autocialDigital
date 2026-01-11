// app/page.tsx
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import WhyUs from "@/components/sections/WhyUs";
import WhatYouWaitingFor from "@/components/sections/WhatYouWaitingFor";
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
