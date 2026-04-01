"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Menu, X, BookOpen, Trophy, Crown, HeadphonesIcon, FileText, Newspaper } from "lucide-react";
import AnimatedGradientButton from "@/components/shared/AnimatedGradientButton";

const NAV_ITEMS = [
  { label: "WinaMatch", href: "/winamatch-info" },
  { label: "Ranked", href: "/ranked-info" },
  { label: "Leaderboard", href: "/leaderboard" },
  { label: "Referral", href: "/referral" },
];

const RESOURCE_CATEGORIES: {
  title: string;
  items: { label: string; href: string; icon: React.ComponentType<{ className?: string }>; description?: string }[];
}[] = [
  {
    title: "Resource center",
    items: [
      { label: "About us", href: "/about", icon: FileText, description: "Learn about our mission" },
      { label: "Blog", href: "/blog", icon: Newspaper, description: "Latest news and updates" },
      { label: "How to play", href: "/how-to-play", icon: BookOpen, description: "Get started guide" },
      { label: "Rules", href: "/rules", icon: FileText, description: "Platform guidelines" },
    ],
  },
  {
    title: "Ecosystem",
    items: [
      { label: "Battle Pass", href: "/battle-pass", icon: Trophy, description: "Unlock exclusive rewards" },
      { label: "Affiliate program", href: "/affiliate", icon: Crown, description: "Earn by referring" },
      { label: "VIP", href: "/vip", icon: Crown, description: "Premium membership" },
    ],
  },
  {
    title: "Support",
    items: [
      { label: "Contact us", href: "/contact", icon: HeadphonesIcon, description: "Get help from our team" },
    ],
  },
];

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isResourcesOpen, setIsResourcesOpen] = useState(false);
  const resourcesMenuRef = useRef<HTMLDivElement | null>(null);
  const resourcesHoverTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  const openResources = () => {
    if (resourcesHoverTimeout.current) {
      clearTimeout(resourcesHoverTimeout.current);
      resourcesHoverTimeout.current = null;
    }
    setIsResourcesOpen(true);
  };

  const scheduleResourcesClose = () => {
    if (resourcesHoverTimeout.current) {
      clearTimeout(resourcesHoverTimeout.current);
    }
    resourcesHoverTimeout.current = setTimeout(() => {
      setIsResourcesOpen(false);
      resourcesHoverTimeout.current = null;
    }, 120);
  };

  useEffect(() => {
    return () => {
      if (resourcesHoverTimeout.current) {
        clearTimeout(resourcesHoverTimeout.current);
      }
    };
  }, []);

  return (
    <>
      <header className="fixed top-0 left-1/2 z-40 w-screen -translate-x-1/2 border-b border-gray-200 bg-white">
        <div
          className="relative mx-auto flex h-20 max-w-7xl items-center px-6"
          onMouseLeave={() => setIsResourcesOpen(false)}
        >
          <Link href="/" className="header-logo-link flex items-center gap-2">
            <Image
              src="/Logo/PNG/Logo/Logo couleur.png"
              alt="Winalia Logo"
              width={96}
              height={32}
              className="h-7 w-auto"
              priority
              unoptimized
            />
          </Link>

          <nav className="hidden flex-1 items-center justify-center gap-2 lg:flex">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="header-nav-link rounded-full px-4 py-2 text-sm font-semibold text-gray-600"
              >
                {item.label}
              </a>
            ))}

            <div
              className="relative"
              onMouseEnter={openResources}
              onMouseLeave={scheduleResourcesClose}
            >
              <button
                type="button"
                className={`header-nav-link header-resource-trigger inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-gray-600 ${
                  isResourcesOpen ? "header-resource-trigger--active" : ""
                }`}
                aria-expanded={isResourcesOpen}
                onFocus={openResources}
                onClick={() => (isResourcesOpen ? setIsResourcesOpen(false) : openResources())}
              >
                Resources
                <ChevronDown className="h-4 w-4 text-gray-500 transition-transform duration-200" data-state={isResourcesOpen ? "open" : "closed"} />
              </button>
            </div>
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Link
              href="/login"
              className="header-auth-link rounded-full px-4 py-2 text-sm font-semibold text-gray-600"
            >
              Login
            </Link>
            <AnimatedGradientButton href="/signup" size="sm">
              Get started
            </AnimatedGradientButton>
          </div>

          <button
            type="button"
            className="ml-auto inline-flex items-center rounded-full border border-gray-200 p-2 text-gray-700 transition-colors hover:bg-gray-100 lg:hidden"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          {isResourcesOpen && (
            <div
              ref={resourcesMenuRef}
              className="absolute left-0 right-0 top-full hidden px-6 pt-6 lg:block"
              onMouseEnter={openResources}
              onMouseLeave={scheduleResourcesClose}
              onBlur={(event) => {
                const nextFocus = event.relatedTarget as Node | null;
                if (!event.currentTarget.contains(nextFocus)) {
                  setIsResourcesOpen(false);
                }
              }}
              tabIndex={-1}
            >
              <div className="rounded-3xl border border-gray-200 bg-white/95 px-8 py-8 shadow-[0_24px_58px_rgba(15,23,42,0.12)] backdrop-blur-sm">
                <div className="grid grid-cols-3 gap-8">
                  {RESOURCE_CATEGORIES.map((category) => (
                    <div key={category.title}>
                      <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-gray-500">{category.title}</h3>
                      <div className="space-y-1">
                        {category.items.map((item) => {
                          const Icon = item.icon;
                          return (
                            <Link
                              key={item.label}
                              href={item.href}
                              className="group flex items-start gap-3 rounded-lg border border-transparent p-3 transition-all hover:border-gray-200 hover:bg-gray-50"
                              onClick={() => setIsResourcesOpen(false)}
                              onFocus={() => setIsResourcesOpen(true)}
                            >
                              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-600 transition-colors group-hover:bg-winalia-violet group-hover:text-white">
                                <Icon className="h-4 w-4" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="text-sm font-semibold text-gray-900 group-hover:text-winalia-violet">{item.label}</div>
                                {item.description && (
                                  <div className="mt-0.5 text-xs text-gray-500">{item.description}</div>
                                )}
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      <div className="h-20" aria-hidden="true" />

      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white/95 backdrop-blur-md lg:hidden">
          <div className="mx-auto mt-24 flex max-w-sm flex-col gap-6 px-6">
            <nav className="space-y-2">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="block rounded-xl bg-gray-50 px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-100"
                  onClick={closeMobileMenu}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-gray-500">Resources</h3>
              <div className="mt-3 space-y-2">
                {RESOURCE_CATEGORIES.flatMap((category) => category.items).map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="flex items-center gap-3 rounded-lg bg-gray-50 px-3 py-2.5 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={closeMobileMenu}
                    >
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white text-gray-600">
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="font-medium">{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Link
                href="/login"
                className="rounded-full border border-gray-200 px-5 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100"
                onClick={closeMobileMenu}
              >
                Login
              </Link>
              <AnimatedGradientButton 
                href="/signup"
                size="sm"
                onClick={closeMobileMenu}
              >
                Get started
              </AnimatedGradientButton>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
