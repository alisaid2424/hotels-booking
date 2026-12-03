"use client";

import { Pages, Routes } from "@/constants/enums";
import { MenuIcon, Search, XIcon } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "../ui/button";
import HotelReg from "../HotelReg";

interface NavigationProps {
  isSignedIn: boolean;
  isOwner: boolean;
}

const NAV_LINKS = [
  { name: "Home", path: Routes.ROOT },
  { name: "Hotels", path: Pages.ROOMS },
  { name: "Contact", path: Pages.CONTACT },
  { name: "About", path: Pages.ABOUT },
];

const AuthControls = dynamic(() => import("./AuthControls"), {
  ssr: false,
  loading: () => (
    <span
      aria-hidden="true"
      className="inline-block size-8 rounded-full bg-gray-400/50 animate-pulse shrink-0"
    />
  ),
});

const Navigation = ({ isSignedIn, isOwner }: NavigationProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [showHotelReg, setShowHotelReg] = useState(false);

  const closeMenu = () => setIsOpen(false);

  const handleHotelAction = () => {
    closeMenu();
    if (isOwner) {
      router.push(`${Routes.OWNER}?pageNumber=1`);
    } else {
      setShowHotelReg(true);
    }
  };

  useEffect(() => {
    if (pathname !== Routes.ROOT) {
      setIsScrolled(true);
      return;
    }

    const handleScroll = () => setIsScrolled(window.scrollY > 10);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full h-16 flex items-center justify-between padding-x transition-all duration-500 z-50 ${
          isScrolled
            ? "bg-white/80 shadow-sm text-gray-700 backdrop-blur-lg py-3 md:py-4"
            : "py-4 md:py-6"
        }`}
      >
        {/* Logo */}
        <Link href={Routes.ROOT} className="max-md:flex-1">
          <Image
            src="/logo.svg"
            alt="logo"
            width={150}
            height={150}
            className={`h-9 ${isScrolled ? "invert opacity-80" : ""}`}
            priority
          />
        </Link>

        {/* Responsive Navigation (Desktop + Mobile Drawer) */}
        <nav
          aria-label="Main navigation"
          className={`max-md:fixed max-md:top-0 max-md:left-0 max-md:w-full max-md:h-screen max-md:bg-white max-md:text-gray-800 max-md:text-base max-md:font-medium z-50 flex flex-col md:flex-row items-center justify-center gap-6 md:gap-4 lg:gap-8 ${
            isOpen
              ? "max-md:translate-x-0 transition-transform duration-500"
              : "max-md:-translate-x-full"
          }`}
        >
          <Button
            variant="outline"
            size="icon"
            aria-label="Close menu"
            onClick={closeMenu}
            className="md:hidden absolute top-4 right-4"
          >
            <XIcon className="h-6 w-6" />
          </Button>

          {NAV_LINKS.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              onClick={closeMenu}
              className={`group flex flex-col gap-0.5 ${
                isScrolled ? "md:text-gray-700" : "md:text-white"
              }`}
            >
              {link.name}
              <span
                className={`${
                  isScrolled ? "md:bg-gray-700" : "md:bg-white"
                } bg-gray-800 h-0.5 w-0 group-hover:w-full transition-all duration-300`}
              />
            </Link>
          ))}

          {isSignedIn && (
            <Button
              variant="outline"
              onClick={handleHotelAction}
              className="text-sm font-light rounded-full"
            >
              {isOwner ? "Dashboard" : "List Your Hotel"}
            </Button>
          )}
        </nav>

        {/* Right Actions (Shared between Desktop & Mobile) */}
        <div className="flex items-center gap-4 md:gap-8">
          <Search
            aria-hidden="true"
            className={`max-md:hidden h-6 w-6 cursor-pointer transition-colors duration-300 ${
              isScrolled ? "text-black" : "text-white"
            }`}
          />

          <AuthControls />

          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={isOpen}
            onClick={() => setIsOpen(true)}
            className={`md:hidden cursor-pointer ${
              isScrolled ? "text-black" : "text-white"
            }`}
          >
            <MenuIcon className="size-8" />
          </button>
        </div>
      </header>

      {showHotelReg && <HotelReg setShowHotelReg={setShowHotelReg} />}
    </>
  );
};

export default Navigation;
