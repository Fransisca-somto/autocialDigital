'use client';
import Container from "@/autocialDigital/components/layout/Container";
import { TbSpeakerphone } from "react-icons/tb";
import { BsPeople } from "react-icons/bs";
import { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";

export default function WhatYouWaitingFor() {
  useEffect(() => {
    (async function () {
      const cal = await getCalApi({ "namespace": "30min" });
      cal("ui", { "hideEventTypeDetails": false, "layout": "month_view" });
    })();
  }, [])
  return (
    <section id="contact-us" className="py-15 px-5 bg-indigo-50 relative m-10 shadow-sm border-2 border-neutral-900/10 rounded-3xl">
      <Container>
        <div className="max-w-max m-auto z-10 relative backdrop-blur-xl text-center px-20 py-4 max-sm:px-2 max-sm:py-1 mx-auto">
          <h2 className="text-4xl sm:text-4xl lg:text-5xl">
            What you still waiting for??
          </h2>
          <p className="mt-4 text-neutral-600 text-sm sm:text-base max-w-xl">
            Ready to unlock the full potential of AI for your business? Let’s help you simplify your business and unlock your full potential. For more Enquiries:
          </p>
          <div className="m-6 mb-10 flex flex-col gap-4 sm:flex-row sm:justify-center sm:gap-6 items-center">
            <a href="#" className="flex justify-center items-center bg-white text-indigo-600 rounded-lg shadow-sm border-2 border-neutral-50/10 px-4 py-1">
              <TbSpeakerphone className="inline-block mr-2 scale-x-[-1] text-xl text-indigo-600" />
              <span className="text-sm">@Enquiry@autocial.com</span>
            </a>
            <a href="#" className="flex justify-center items-center bg-white text-indigo-600 rounded-lg shadow-sm border-2 border-neutral-50/10 px-4 py-1">
              <BsPeople className="inline-block mr-2 text-xl text-indigo-600" />
              <span className="text-sm">@Sales@autocial.com</span>
            </a>
          </div>
          <button data-cal-namespace="30min"
            data-cal-link="autocial-digital-btkvmj/30min"
            className="bg-indigo-600 px-6 py-3 rounded-md text-white animate-notice hover:bg-indigo-700 transition"
            data-cal-config='{"layout":"month_view"}'
          >Add to Calender</button>;
        </div>
      </Container>
    </section>
  );
}