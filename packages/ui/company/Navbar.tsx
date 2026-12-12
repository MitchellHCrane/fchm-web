"use client";
import { telHref } from "@config/site";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import {
  Dialog,
  DialogPanel,
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
} from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { ChevronDownIcon, PhoneIcon, EnvelopeIcon, MapPinIcon } from "@heroicons/react/20/solid";
import { companyContent, formatPhone } from "@content/company";

/**
 * Ported from 1stclassnextjs/src/app/components/Navbar.js. `phone` is now a
 * prop (was NEXT_PUBLIC_PHONE_NUMBER, which can't vary per-domain in one
 * deploy — see @content/company).
 *
 * Links use the PUBLIC path (e.g. "/testimonials"), not the internal
 * "/company/<domain>/testimonials" route — Netlify's host-based rewrite
 * (public/_redirects) makes "/testimonials" on either apex domain
 * transparently serve the matching internal page, so the browser URL bar
 * never shows "/company/...". Direct access to "/company/<domain>/..." (e.g.
 * in local dev or the bare Netlify URL) is for build verification only.
 */
/**
 * Desktop dropdown that opens on mouse hover (with a short close delay so the
 * pointer can travel to the panel). Click/tap and Enter/Space still toggle it,
 * so touch screens and keyboards work; Escape or tabbing away closes it.
 */
function HoverMenu({ label, panelClassName, children }: { label: string; panelClassName: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);
  const show = () => {
    window.clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const hide = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(false), 150);
  };

  return (
    <div
      className="relative"
      onPointerEnter={(e) => e.pointerType === "mouse" && show()}
      onPointerLeave={(e) => e.pointerType === "mouse" && hide()}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center text-white gap-x-1 cursor-pointer"
      >
        {label}
        <ChevronDownIcon aria-hidden="true" className={`size-5 flex-none text-white transition-transform duration-300 ease-in-out ${open ? "rotate-180" : ""}`} />
      </button>
      {/* pt-3 (not mt-3) so there's no hover gap between button and panel */}
      <div
        className={`absolute right-0 top-full z-10 pt-3 transition duration-150 ease-out ${
          open ? "visible opacity-100 translate-y-0" : "invisible opacity-0 translate-y-1"
        }`}
      >
        <div className={panelClassName}>{children}</div>
      </div>
    </div>
  );
}

export function Navbar({ phone }: { phone: string }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const formattedPhone = formatPhone(phone);

  const callsToAction = [
    { name: "Call", href: telHref(phone), icon: PhoneIcon },
    { name: "Email", href: `mailto:${companyContent.email}`, icon: EnvelopeIcon },
    { name: "Offices", href: "/contact", icon: MapPinIcon },
  ];
  const resources = [
    { name: "Mortgage Programs", href: "/mortgage-programs", target: "_self" },
    { name: "About Us", href: "/about", target: "_self" },
    { name: "FAQ", href: "/faq", target: "_self" },
    { name: "Get Pre-Approved", href: companyContent.applicationUrl, target: "_blank" },
    { name: "Mortgage Calculator", href: "/mortgage-calculator", target: "_self" },
    { name: "Loan Application", href: companyContent.applicationUrl, target: "_blank" },
    { name: "Down Payment Assistance", href: companyContent.dpaUrl, target: "_blank" },
    { name: "Careers", href: "/careers", target: "_self" },
  ];

  return (
    <header className="bg-[#004e82] sticky top-0 shadow-sm z-50">
      <nav aria-label="Global" className="mx-auto flex max-w-7xl items-center justify-between lg:px-8">
        <div className="flex lg:flex-1">
          <Link href="/">
            <span className="sr-only">First Class Home Mortgage</span>
            <Image src="/company/images/fcLogo.png" alt="First Class Home Mortgage Logo" width={200} height={80} />
          </Link>
        </div>
        <div className="flex lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="inline-flex items-center justify-center rounded-md p-2.5 text-white"
          >
            <span className="sr-only">Open main menu</span>
            <Bars3Icon aria-hidden="true" className="size-6" />
          </button>
        </div>
        <div className="hidden items-center lg:flex lg:gap-x-8">
          <HoverMenu label="Resources" panelClassName="w-56 rounded-xl bg-white p-2 shadow-lg ring-1 ring-gray-900/5">
              {resources.map((item) => (
                <a key={item.name} href={item.href} className="block rounded-lg px-3 py-2 hover:bg-gray-50" target={item.target}>
                  {item.name}
                </a>
              ))}
          </HoverMenu>
          <HoverMenu
            label="Contact"
            panelClassName="w-screen max-w-md overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-gray-900/5"
          >
              <div className="grid grid-cols-3 divide-x divide-gray-900/5 bg-gray-50">
                {callsToAction.map((item) => (
                  <a key={item.name} href={item.href} className="flex items-center justify-center gap-x-2.5 p-3 hover:bg-gray-100">
                    <item.icon aria-hidden="true" className="size-5 flex-none text-[#004e82]" />
                    {item.name}
                  </a>
                ))}
              </div>
          </HoverMenu>
          <a href="/testimonials" className="flex text-white items-center gap-x-1 cursor-pointer">
            Testimonials
          </a>
          <a
            href={telHref(phone)}
            className="rounded-md bg-[#f5bb54] hover:bg-[#f5bb54]/85 px-2 py-1 font-semibold text-white shadow-sm focus-visible:outline-offset-2 focus-visible:outline-[#f5bb54]"
          >
            Call {formattedPhone}
          </a>
        </div>
      </nav>
      <Dialog open={mobileMenuOpen} onClose={setMobileMenuOpen} className="lg:hidden">
        <div className="fixed inset-0 z-40 pointer-events-none" />
        <DialogPanel className="fixed inset-y-0 right-0 z-40 w-full overflow-y-scroll bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
          <div className="flex items-center justify-between">
            <Link href="/" className="-m-1.5 p-1.5">
              <span className="sr-only">First Class Home Mortgage</span>
              <Image alt="first class home mortgage" src="/company/images/fchmLogoColor.png" width={32} height={32} />
            </Link>
            <button type="button" onClick={() => setMobileMenuOpen(false)} className="-m-2.5 rounded-md p-2.5 text-gray-700">
              <span className="sr-only">Close menu</span>
              <XMarkIcon aria-hidden="true" className="size-6" />
            </button>
          </div>
          <div className="mt-6">
            <div className="-my-6 divide-y divide-gray-500/10">
              <div className="space-y-2 py-6">
                <Disclosure as="div" className="-mx-3">
                  <DisclosureButton className="group flex w-full items-center justify-between rounded-lg py-2 pl-3 pr-3.5 hover:bg-gray-50">
                    Resources
                    <ChevronDownIcon aria-hidden="true" className="size-5 flex-none group-data-[open]:rotate-180" />
                  </DisclosureButton>
                  <DisclosurePanel className="mt-2 space-y-2">
                    {resources.map((item) => (
                      <DisclosureButton key={item.name} as="a" href={item.href} className="block rounded-lg py-2 pl-6 pr-3 hover:bg-gray-50" target={item.target}>
                        {item.name}
                      </DisclosureButton>
                    ))}
                  </DisclosurePanel>
                </Disclosure>
                <Link href="/contact" className="-mx-3 block rounded-lg px-3 py-2 hover:bg-gray-50">
                  Contact &amp; Offices
                </Link>
                <Link href="/testimonials" className="-mx-3 block rounded-lg px-3 py-2 hover:bg-gray-50">
                  Testimonials
                </Link>
                <Link href="/sms-consent" className="-mx-3 block rounded-lg px-3 py-2 hover:bg-gray-50">
                  Text Updates Sign Up
                </Link>
                <Link href="/privacy-policy" className="-mx-3 block rounded-lg px-3 py-2 hover:bg-gray-50">
                  Privacy Policy
                </Link>
                <Link href="/terms" className="-mx-3 block rounded-lg px-3 py-2 hover:bg-gray-50">
                  Terms &amp; Conditions
                </Link>
                <a
                  href={telHref(phone)}
                  className="rounded-md bg-[#f5bb54] hover:bg-[#f5bb54]/85 px-2 py-1 font-semibold text-white shadow-sm focus-visible:outline-offset-2 focus-visible:outline-[#f5bb54]"
                >
                  Call {formattedPhone}
                </a>
              </div>
            </div>
          </div>
        </DialogPanel>
      </Dialog>
    </header>
  );
}
