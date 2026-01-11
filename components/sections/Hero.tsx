import Container from "@/autocialDigital/components/layout/Container";


export default function Hero() {
  return (
    <section className="mt-15 max-sm:mt-10 max-sm:mb-5">
      <Container>
        <div className="">
          {/* Headline */}
          <h1 className="flex flex-col text-center w-full max-sm:text-6xl max-md:text-7xl md:text-7xl font-medium">
            <span>Transforming Businesses </span>
            <span>Through Smart </span>
            <span className="text-indigo-900">Automation</span>
          </h1>

          {/* Supporting text */}
          <p className="mt-6  m-auto w-3/5 max-sm:w-10/12 text-center text-base sm:text-lg text-neutral-600">
            Streamline your operations, reduce manual work, and boost efficiency with our intelligent business automation and digital marketing solutions. Let’s Automate Your Success.
          </p>

          {/* CTA */}
          <div className="mt-8 w-full flex">
            <a
              href="#contact-us"
              className="relative top-8 m-auto rounded-full bg-indigo-900 px-6 py-3 text-md font-semibold text-white hover:bg-indigo-700 transition"
            >
              Book a Free Strategy Call
            </a>
          </div>
        </div>

      </Container>
    </section>
  );
}
