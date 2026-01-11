import Container from "@/autocialDigital/components/layout/Container";
import aiAutomation from "@/public/ai-automation.webp"
import codeVideo from "@/public/code-video.webp"
import consultancy from "@/public/consultancy.png"
import contentBanner from "@/public/content-banner.webp"
import { TbAutomation } from "react-icons/tb";
import { RiStackLine } from "react-icons/ri";
import { CiCirclePlus } from "react-icons/ci";
import { PiRobot } from "react-icons/pi";
import { CiDollar } from "react-icons/ci";
import { PiRocketLaunch } from "react-icons/pi";
import { BiNetworkChart } from "react-icons/bi";
import { IoPersonCircleOutline } from "react-icons/io5";
import { title } from "process";
import { IconBase } from "react-icons";

const services = [
  {
    title: "Business Automation Solutions",
    url: aiAutomation,
    description:
      "Simplify your workflows, eliminate manual bottlenecks, and integrate intelligent systems that handle repetitive tasks automatically, giving you more time to focus on what matters most.",
  },
  {
    title: "Consultancy",
    url: consultancy,
    description:
      "Our expert consultants analyze your business operations, identify growth gaps, and recommend tailored automation and digital strategies that drive success.",
  },
  {
    title: "System Development",
    url: codeVideo,
    description:
      "We design and develop robust digital systems, from web apps to internal management platforms, customized to improve your business processes and scalability.",
  },
  {
    title: "Social Media Marketing (SMMA)",
    url: contentBanner,
    description:
      "Grow your online presence with data-driven social media strategies. We help you attract, engage, and convert your target audience using smart marketing automation.",
  },
];

const scrollList = [
  {
    title: "Data-Driven Decisions",
    IconBase: BiNetworkChart
  },
  {
    title: "Personalized Experiences",
    IconBase: IoPersonCircleOutline
  },
  {
    title: "Automation",
    IconBase: TbAutomation
  },
  {
    title: "Scalable Solutions",
    IconBase: RiStackLine
  },
  {
    title: "Real-Time Insights",
    IconBase: CiCirclePlus
  },
  {
    title: "Virtual Assistance",
    IconBase: PiRobot
  },
  {
    title: "Cost Effective",
    IconBase: CiDollar
  },
  {
    title: "Faster Innovation",
    IconBase: PiRocketLaunch
  },
  {
    title: "Data-Driven Decisions",
    IconBase: BiNetworkChart
  },
  {
    title: "Personalized Experiences",
    IconBase: IoPersonCircleOutline
  },
  {
    title: "Automation",
    IconBase: TbAutomation
  },
  {
    title: "Scalable Solutions",
    IconBase: RiStackLine
  },
  {
    title: "Real-Time Insights",
    IconBase: CiCirclePlus
  },
  {
    title: "Virtual Assistance",
    IconBase: PiRobot
  },
  {
    title: "Cost Effective",
    IconBase: CiDollar
  },
  {
    title: "Faster Innovation",
    IconBase: PiRocketLaunch
  },
  {
    title: "Data-Driven Decisions",
    IconBase: BiNetworkChart
  },
  {
    title: "Personalized Experiences",
    IconBase: IoPersonCircleOutline
  },
  {
    title: "Automation",
    IconBase: TbAutomation
  },
  {
    title: "Scalable Solutions",
    IconBase: RiStackLine
  },
  {
    title: "Real-Time Insights",
    IconBase: CiCirclePlus
  },
  {
    title: "Virtual Assistance",
    IconBase: PiRobot
  },
  {
    title: "Cost Effective",
    IconBase: CiDollar
  },
  {
    title: "Faster Innovation",
    IconBase: PiRocketLaunch
  },
  {
    title: "Data-Driven Decisions",
    IconBase: BiNetworkChart
  },
  {
    title: "Personalized Experiences",
    IconBase: IoPersonCircleOutline
  },
  {
    title: "Automation",
    IconBase: TbAutomation
  },
  {
    title: "Scalable Solutions",
    IconBase: RiStackLine
  },
  {
    title: "Real-Time Insights",
    IconBase: CiCirclePlus
  },
  {
    title: "Virtual Assistance",
    IconBase: PiRobot
  },
  {
    title: "Cost Effective",
    IconBase: CiDollar
  },
  {
    title: "Faster Innovation",
    IconBase: PiRocketLaunch
  },
];

export default function Services() {
  return (
    <section id="services" className="py-10 px-10 w-screen">
      <Container>
        {/* Section Header */}
        <div className="mb-6 mt-15">
          <h2 className="text-4xl md:text-center sm:text-4xl lg:text-5xl font-medium">
            What we do
          </h2>
        </div>


        {/* Services Grid */}
        <div className="grid gap-8 sm:grid-cols-1 lg:grid-cols-2 md:px-20">
          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-2xl border border-neutral-200 p-8 hover:border-neutral-300 transition"
            >
              <h3 className="text-lg md:text-2xl font-semibold">
                {service.title}
              </h3>
              <p className="mt-3 text-neutral-600 text-md md:text-lg leading-relaxed">
                {service.description}
              </p>
              <img src={service.url.src} alt={service.title} className="rounded-xl mt-4 shadow-xl" />
            </div>
          ))}

        </div>
        <div className="relative w-full overflow-hidden mt-4 rounded-2xl p-2">

          {/* scrolling row */}
          <ul className="flex w-max gap-8 max-sm:animate-chatScroll-small sm:animate-chatScroll">

            {/* FIRST LIST */}
            {scrollList.map((item) => (
              <li
                key={`a-${item.title}`}
                className="shrink-0 flex items-center gap-2 shadow-2xl border-2 border-neutral-200 rounded-full p-2 hover:border-neutral-300 transition text-sm"
              >
                <item.IconBase size={24} className="text-neutral-600" />
                <span className="text-neutral-700 whitespace-nowrap">
                  {item.title}
                </span>
              </li>
            ))}

            {/* DUPLICATE LIST */}
            {scrollList.map((item) => (
              <li
                key={`b-${item.title}`}
                className="shrink-0 flex items-center gap-2 shadow-2xl border-2 border-neutral-200 rounded-full p-2 hover:border-neutral-300 transition text-sm"
              >
                <item.IconBase size={24} className="text-neutral-600" />
                <span className="text-neutral-700 whitespace-nowrap">
                  {item.title}
                </span>
              </li>
            ))}

          </ul>

          {/* fade mask */}
          <div className="pointer-events-none absolute inset-0 z-10">
            <div className="absolute left-0 top-0 h-full w-16 bg-gradient-to-r from-white to-transparent" />
            <div className="absolute right-0 top-0 h-full w-16 bg-gradient-to-l from-white to-transparent" />
          </div>

        </div>

      </Container>
    </section>
  );
}
