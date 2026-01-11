import Container from "@/autocialDigital/components/layout/Container";
import RobotImage from "@/public/robot.jpg";
import graphImg from "@/public/graphs.webp";


export default function About() {
  return (
    <section id="about-autocial" className="px-28 pb-10 bg-neutral-100 max-md:p-4">
      <Container>
        <div className="bg-linear-to-b from-[#FAFCFF] via-[#ffffff] to-[#ffffff] flex flex-col items-center justify-center w-full p-5 rounded-t-full">
          <div className="mb-16">
            <img src={graphImg.src} alt="Graph" className="max-md:w-130 max-sm:w-130 w-150 rounded-full" />

          </div>

          <div className="grid lg:grid-cols-2 max-lg:grid-cols-1 max-md:gap-2 items-center justify-center gap-3">

            <div className=" flex flex-col gap-3">
              <h2 className="text-4xl">About Autocial Digital</h2>
              <p className="text-neutral-700 text-lg md:text-base lg:text-lg">
                At Autocial Digital, we empower businesses to operate smarter, faster, and more efficiently through innovative automation and digital solutions. We understand that the modern business landscape demands agility and efficiency, that’s why we help companies eliminate repetitive tasks, improve customer engagement, and maximize productivity using cutting-edge technology.
              </p>
              <p className="text-neutral-700 text-lg md:text-base lg:text-lg">
                Our approach combines strategy, creativity, and automation to help you achieve measurable results and long-term growth.
              </p>
              <a
                href="#contact-us"
                className="rounded-full bg-indigo-900 px-18 py-3 text-sm font-medium text-white hover:bg-indigo-700 transition w-fit mt-4"
              >
                Get Started
              </a>
            </div>


            <img src={RobotImage.src} alt="Robot" className=" self-start mt-8 md:mt-0 md:m-auto h-auto w-full rounded-2xl shadow-indigo-950" />
          </div>
        </div>
      </Container>
    </section>
  );
}
