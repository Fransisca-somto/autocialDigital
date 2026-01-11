'use client';
import { useState } from "react";
import Container from "./Container";
import Logo from "@/public/logo.png";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoCloseSharp } from "react-icons/io5";

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    return (
        <header className="w-full md:w-2/3 m-auto py-6 px-4">
            <Container>

                <div className="flex max-md:flex-col items-center justify-between backdrop-blur-3xl h-[72] rounded-t-xl bg-indigo-100 md:p-2">
                    {/* Logo */}
                    <div className="flex w-full md:w-fit justify-between px-6 p-4 md:p-0 items-center">
                        <div className="ml-4 text-lg font-semibold">
                            <img src={Logo.src} alt="Logo" className="w-18 md:w-23" />
                        </div>

                        <div
                            className="md:hidden rounded-full px-4 text-white text-sm transition-all cursor-pointer"
                        >
                            {isMenuOpen ? (
                                <IoCloseSharp size={30} className="text-zinc-700" onClick={() => setIsMenuOpen(false)} />
                            ) : (
                                <GiHamburgerMenu size={30} className="text-zinc-700" onClick={() => setIsMenuOpen(true)} />
                            )}
                        </div>

                    </div>
                    {/* Desktop Nav */}
                    {((window.innerWidth >= 768) || isMenuOpen) && (
                        <div className=" z-10 relative max-[768px]:absolute max-[768px]:backdrop-blur-3xl max-[768px]:bg-indigo-100 max-[768px]:w-full max-[768px]:top-18 max-[768px]:rounded-b-xl">
                            <nav className="md:flex max-md:flex max-md:flex-col items-center text-sm lg:text-sm md:text-[12px] md:w-fit lg:text-nowrap max-md:w-full h-full hover:text-neutral-900 transition md:mt-0 ">
                                <a href="#" className="max-md:hover:bg-indigo-300/20 md:hover:text-indigo-950/70 w-full h-full p-4 md:p-1 lg:p-4 text-center transition">
                                    Home
                                </a>
                                <a href="#about-autocial" className="max-md:hover:bg-indigo-300/20 md:hover:text-indigo-950/70 w-full h-full p-4 md:p-1 lg:p-4 text-center transition">
                                    About
                                </a>
                                <a href="#services" className="max-md:hover:bg-indigo-300/20 md:hover:text-indigo-950/70 w-full h-full p-4 md:p-1 lg:p-4 text-center transition">
                                    What we do
                                </a>
                                <a href="#get-started" className="max-md:hover:bg-indigo-300/20 md:hover:text-indigo-950/70 w-full h-full p-4 md:p-1 lg:p-4 text-center transition">
                                    Contact us
                                </a>

                                <a
                                    href="#contact-us"
                                    className="rounded-full hover:bg-indigo-600 p-1.5 lg:p-3 max-sm:p-3 max-sm:px-10 text-center lg:px-10 px-10 max-md:px-30 text-white text-sm bg-indigo-900 transition m-auto max-md:mb-6"
                                >
                                    Get Started
                                </a>
                            </nav>
                        </div>
                    )}

                    {/* Mobile CTA */}
                </div>
            </Container>
        </header>
    );
}
