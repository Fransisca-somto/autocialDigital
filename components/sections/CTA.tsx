'use client';
import Container from "@/autocialDigital/components/layout/Container";
import { TbBrandWechat } from "react-icons/tb";
import { AiTwotonePhone } from "react-icons/ai";
import { PiAsterisk } from "react-icons/pi";
import { getCalApi } from "@calcom/embed-react";
import { useEffect} from "react";

export default function CTA() {
   
  return (
    <section id="get-started" className="py-10 bg-indigo-50 shadow-sm border-2 border-neutral-900/10 mx-20 my-10 px-15 max-lg:p-10 max-lg:m-10 rounded-lg">
      <Container>
        <div className="flex flex-col md:flex-row gap-5 items-baseline">
          <div className="w-full">
            <h2 className="text-4xl font-medium mb-8">
              Get in touch with Us
            </h2>
            <p className="">
              <PiAsterisk size={16} className="inline mr-2" /><span className="font-semibold">Effortless Assistance:</span> Connect with our team anytime
            </p>
            <p className="mt-2 mb-3">
              <PiAsterisk size={16} className="inline mr-2" /><span className="font-semibold">Book a Demo Today:</span> Experience our platform in action
            </p>
            <div className="flex gap-4 max-lg:flex-col">
              <div className="mt-4 bg-white/40 p-4 rounded-lg shadow-md border-2 border-neutral-200/20">
                <TbBrandWechat size={38} className="text-indigo-700 border-2 rounded-md p-1 border-indigo-300/80 shadow-sm mb-4" />
                <h3  className="font-medium text-2xl">Reach Out to Us</h3>
                <p className="text-md my-4 text-neutral-800/80">Need assistance? Drop us a message anytime.</p>
                <a href="#" className="text-md underline text-neutral-800/80">enquiry@autocial.com</a>
              </div>
              <div className="mt-4 bg-white/40 p-4 rounded-lg shadow-md border-2 border-neutral-200/20">
                <AiTwotonePhone size={38} className="text-indigo-700 border-2 rounded-md p-1 border-indigo-300/80 shadow-sm mb-4" />
                <h3  className="font-medium text-2xl">Call Us</h3>
                <p className="text-md my-4 text-neutral-800/80">Need help? Give us a call—we're here for you.</p>
                <a href="#" className="text-md underline text-neutral-800/80">+2348143804959</a>
              </div>
            </div>
          </div>
          <div className="w-full">
            <form action="#" className="bg-white/40 p-4 rounded-lg shadow-md border-2 border-neutral-200/20 h-full flex flex-col gap-4">
              <label htmlFor="name" className="flex flex-col ">
                <p className="text-neutral-800/80">Name</p>
                <input className="border-2 border-indigo-600/20 p-2 focus:border-indigo-600/70 transition outline-0 rounded-md" type="text" id="name" name="name" required />
              </label>
              <label htmlFor="email" className="flex flex-col ">
                <p className="text-neutral-800/80">Email</p>
                <input className="border-2 border-indigo-600/20 p-2 focus:border-indigo-600/70 transition outline-0 rounded-md" type="email" id="email" name="email" required />
              </label>
              <label htmlFor="subjectOfInterest" className="flex flex-col ">
                <p className="text-neutral-800/80">Subject of Interest</p>
                <input className="border-2 border-indigo-600/20 p-2 focus:border-indigo-600/70 transition outline-0 rounded-md" type="text" id="subjectOfInterest" name="subjectOfInterest" required />
              </label>
              <label htmlFor="message" className="flex flex-col ">
                <p className="text-neutral-800/80">Message</p>
                <textarea id="message" name="message" className="border-2 border-indigo-600/20 p-2 focus:border-indigo-600/70 transition outline-0 rounded-md" rows={5} required></textarea>
              </label>
              <button type="submit" className="bg-indigo-600 p-2 rounded-lg text-white hover:bg-indigo-700">Submit</button>
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
}
