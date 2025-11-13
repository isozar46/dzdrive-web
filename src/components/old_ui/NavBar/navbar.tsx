"use client";

import React, { useState } from "react";
import Image from "next/image";
import Button from "../Button/button";
import Link from "next/link";
import { useTranslations } from "next-intl";

const Navbar = () => {
  const t = useTranslations("landing.nav");
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <header className="sticky top-2 w-full z-50">
      <nav className="relative bg-second shadow-md rounded-[15px] h-[75px] flex items-center justify-between px-5">
        {/* Logo (left on mobile) */}
        <Link
          href={"#mainSecion"}
          onClick={closeMenu}
          className="flex items-center"
        >
          <Image src="/logo.svg" alt="logo" width={150} height={26} />
        </Link>

        {/* Desktop center links */}
        <div className="hidden md:flex text-bg-card font-semibold items-center space-x-4">
          <Link href={"#section1"} className="px-4 text-sm hover:text-main">
            {t("features")}
          </Link>
          <Link href={"#section3"} className="px-4 text-sm hover:text-main">
            {t("testimonials")}
          </Link>
          <Link href={"#section2"} className="px-4 text-sm hover:text-main">
            {t("pricing")}
          </Link>
          <Link href={"#section4"} className="px-4 text-sm hover:text-main">
            {t("faq")}
          </Link>
        </div>

        {/* Desktop actions (right) */}
        <div className="hidden md:flex items-center space-x-3">
          <Link href="/login">
            <Button
              className="font-semibold px-5 hover:text-main"
              content={t("login")}
              bgColor="bg-second"
            />
          </Link>
          <Link href="/register">
            <Button
              className="px-5 py-2 font-semibold"
              content={t("free_trial")}
              rounded="rounded-md"
            />
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden p-2 rounded-md focus:outline-none"
        >
          {open ? (
            // X icon
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden
            >
              <path
                d="M6 6L18 18"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M6 18L18 6"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            // Hamburger icon
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden
            >
              <path
                d="M3 6h18"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M3 12h18"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M3 18h18"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>

        {/* Mobile dropdown menu */}
        <div
          className={`absolute top-full left-0 w-full md:hidden bg-second shadow-md rounded-t-[15px] rounded-b-[15px] overflow-hidden transform origin-top transition-all mt-1 ${
            open
              ? "scale-y-100 opacity-100"
              : "scale-y-0 opacity-0 pointer-events-none"
          }`}
          aria-hidden={!open}
        >
          <div className="flex flex-col items-center py-4 space-y-3">
            <Link
              href={"#section1"}
              onClick={closeMenu}
              className="w-full text-center py-2 text-bg-card font-semibold hover:text-main"
            >
              {t("features")}
            </Link>
            <Link
              href={"#section3"}
              onClick={closeMenu}
              className="w-full text-center py-2 text-bg-card font-semibold hover:text-main"
            >
              {t("testimonials")}
            </Link>
            <Link
              href={"#section2"}
              onClick={closeMenu}
              className="w-full text-center py-2 text-bg-card font-semibold hover:text-main"
            >
              {t("pricing")}
            </Link>
            <Link
              href={"#section4"}
              onClick={closeMenu}
              className="w-full text-center py-2 text-bg-card font-semibold hover:text-main"
            >
              {t("faq")}
            </Link>

            <div className="w-full flex flex-col items-center gap-2 pt-2 px-4">
              <Link href="/login" onClick={closeMenu} className="w-full">
                <Button
                  className="w-full text-center font-semibold px-5 py-2 border-2 rounded-md"
                  content={t("login")}
                  bgColor="bg-second"
                />
              </Link>
              <Link href="/register" onClick={closeMenu} className="w-full">
                <Button
                  className="w-full px-5 py-2 font-semibold"
                  content={t("free_trial")}
                  rounded="rounded-md"
                />
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
