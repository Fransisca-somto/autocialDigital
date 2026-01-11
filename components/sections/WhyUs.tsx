import Container from "@/autocialDigital/components/layout/Container";
import { FaArrowRightArrowLeft } from "react-icons/fa6";
import { RiStackLine } from "react-icons/ri";
import { FaCheck } from "react-icons/fa6";
import { RxCross2 } from "react-icons/rx";
import Logo from "@/public/logo.png"


export default function WhyUs() {
  return (
    <section className="py-15 px-5 bg-neutral-50 relative">
      <Container>
        {/* Section Header */}
        <div className="w-fit m-auto z-10 relative backdrop-blur-xl text-center px-20 py-4 max-sm:px-2 max-sm:py-1 mx-auto">
          <div className="flex justify-center items-center shadow-sm rounded-full w-fit text-xs px-3 m-auto my-2 mb-6 py-1">
            <FaArrowRightArrowLeft className="inline mr-2 text-neutral-500" />
            COMPARISION
          </div>
          <h2 className="text-4xl sm:text-4xl lg:text-5xl">
            Why Choose Us
          </h2>
          <p className="mt-4 text-neutral-600 text-base sm:text-lg max-w-xl">
            We help businesses harness the power of AI to work smarter, scale faster, and innovate boldly using custom automation & solutions.
          </p>
        </div>
        <hr className="mb-16 h-1 bg-neutral-300  border-neutral-300 relative -top-25 z-0 " />
        {/* Features Grid */}
        <div className="grid grid-cols-2 w-11/12 m-auto max-sm:grid-cols-1 justify-center items-baseline gap-16 max-md:gap-6 z-10 relative">
          {/* US */}
          <div className="flex flex-col justify-center items-center w-full self-center">
            <div>
              <img src={Logo.src} alt="Our Logo" className="w-25" />

            </div>
            <ul className="flex flex-col gap-5 max-md:gap-2 list-none shadow-sm text-lg max-md:text-sm max-sm:text-base p-10 max-md:p-5  border-2 border-indigo-100 rounded-xl list-inside mt-4 text-neutral-600 space-y-2">
              <li><FaCheck className="inline mr-2 text-green-500" /> Fast setup with ready AI workflows</li>
              <li><FaCheck className="inline mr-2 text-green-500" /> Built to grow and adapt with you</li>
              <li><FaCheck className="inline mr-2 text-green-500" /> Real-time, AI-powered analytics</li>
              <li><FaCheck className="inline mr-2 text-green-500" /> Automates tasks, reducing overhead</li>
              <li><FaCheck className="inline mr-2 text-green-500" /> Expert support + AI guidance</li>
            </ul>
          </div>

          {/* THEM */}
          <div className="flex flex-col justify-center items-center w-full self-center">
            <div className="my-1 flex justify-center items-center">
              <RiStackLine className="inline mr-2 text-neutral-500 text-3xl" />
              <span className="text-2xl font-semibold">Others</span>

            </div>
            <ul className="flex flex-col gap-5 max-md:gap-2 list-none text-lg max-md:text-sm max-sm:text-base p-10 max-md:p-5 shadow-sm border-2 border-indigo-100 rounded-xl list-inside mt-4 text-neutral-600 space-y-2">
              <li><RxCross2 className="inline mr-2 text-red-500" /> Slower execution and manual setup</li>
              <li><RxCross2 className="inline mr-2 text-red-500" /> Requires manual updates as you scale</li>
              <li><RxCross2 className="inline mr-2 text-red-500" /> Limited or delayed reporting</li>
              <li><RxCross2 className="inline mr-2 text-red-500" /> Higher labor costs, less automation</li>
              <li><RxCross2 className="inline mr-2 text-red-500" /> Generic support or none at all</li>
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
