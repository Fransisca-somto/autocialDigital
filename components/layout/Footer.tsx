import Container from "./Container";
import Logo from "@/public/logo.png";
import { IoLogoInstagram } from "react-icons/io5";
import { RiTwitterXFill } from "react-icons/ri";
import { CiFacebook } from "react-icons/ci";
import { FaDribbble } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="py-16 px-6 bg-pink-100">
      <Container>
        <div className="max-md:flex max-md:flex-col-reverse">
          <div className="flex justify-between mb-8 text-indigo-800 max-md:flex-col max-md:gap-6">
            <img src={Logo.src} alt="Logo" className="w-40" />
            <div className="flex items-center max-md:gap-4">
              <a href="https://www.instagram.com/autocialdigital/"><IoLogoInstagram size={20} /></a>
              <hr className="w-0.5 h-6 bg-indigo-800/50 rounded-full mx-2 border-0" />
              <a href="https://x.com/Autocialdigital"><RiTwitterXFill size={20} /></a>
              {/* <hr className="w-0.5 h-6 bg-indigo-800/50 rounded-full mx-2 border-0" />
              <a href="#"><CiFacebook size={20} /></a> */}
              {/* <hr className="w-0.5 h-6 bg-indigo-800/50 rounded-full mx-2 border-0" />
              <a href="#"><FaDribbble size={20} /></a> */}
            </div>
          </div>
          <div>
            <ul className="flex flex-col gap-2 text-sm md:text-base mb-4 max-md:gap-4 max-md:mb-12 text-neutral-900">
              <a href="#"><li>Home</li></a>
              <a href="#about-autocial"><li>About</li></a>
              <a href="#what-we-do"><li>What we do</li></a>
              <a href="#contact-us"><li>Contact Us</li></a>
            </ul>
          </div>
        </div>
        <hr className="w-full h-0.5 bg-neutral-800/50 rounded-full border-0" />
        <p className="text-sm text-neutral-600/80">&copy; {new Date().getFullYear()} autocialdigitals. All rights reserved.</p>
      </Container>
    </footer>
  );
}
