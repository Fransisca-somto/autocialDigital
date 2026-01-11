import Container from "@/autocialDigital/components/layout/Container";
import { GiNetworkBars } from "react-icons/gi";
import { PiShareNetworkDuotone } from "react-icons/pi";
import { PiRocketLaunchDuotone } from "react-icons/pi";
import { RiCustomerService2Line } from "react-icons/ri";

const steps = [
  {
    icon: PiShareNetworkDuotone,
    step: "1",
    title: "Workflow Assessment",
    description:
      "We begin by examining your existing workflows to identify where AI can deliver the greatest impact.",
  },
  {
    icon: PiRocketLaunchDuotone,
    step: "2",
    title: "Deploy with Confidence",
    description:
      "Our team develops custom AI systems built around your goals, ensuring safe and reliable deployment.",
  },
  {
    icon: RiCustomerService2Line,
    step: "3",
    title: "Ongoing Support",
    description:
      "After deployment, we provide support and refine your AI systems to keep them performing at their best.",
  },
];

export default function Process() {
  return (
    <section className="py-15 px-5 bg-neutral-50 relative">
      <Container>
        {/* Section Header */}
        <div className="w-fit m-auto z-10 relative backdrop-blur-xl text-center px-20 py-4 max-sm:px-2 max-sm:py-1 mx-auto">
          <div className="flex justify-center items-center shadow-sm rounded-full w-fit text-xs px-3 m-auto my-2 mb-6 py-1">
            <GiNetworkBars className="inline mr-2 text-neutral-500" />
            PROCESS
          </div>
          <h2 className="text-4xl sm:text-4xl lg:text-5xl">
            Process Is Performance
          </h2>
          <p className="mt-4 text-neutral-600 text-base sm:text-lg max-w-xl">
            Strategic, AI-driven steps built to grow your business faster, smarter, and stronger with measurable results
          </p>
        </div>
        <hr className="mb-16 h-1 bg-neutral-300  border-neutral-300 relative -top-25 z-0 " />
        {/* Steps */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.step} className="p-8 shadow-sm bg-white rounded-lg border border-neutral-100 relative">
                <Icon className="text-5xl text-indigo-900 border-2 border-neutral-200 rounded-md p-2" />
                <span className="text-lg text-neutral-800 relative -right-11/12 -top-12 font-semibold border-2 border-neutral-100 rounded-full py-1 px-2 shadow-sm">
                  {step.step}
                </span>
                <h3 className="text-2xl font-semibold">
                  {step.title}
                </h3>
                <p className="mt-3 text-md text-neutral-600 leading-relaxed">
                  {step.description}
                </p>
                <p className="shadow-sm w-fit text-md px-2 py-1 mt-5 rounded-full font-semibold border-neutral-100">Step {step.step}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
