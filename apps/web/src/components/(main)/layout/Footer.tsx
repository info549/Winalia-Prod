'use client';

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const SOCIAL_LINKS = [
  { name: "Discord", href: "https://discord.gg/2UN3kgZdBH", label: "Discord" },
  { name: "X", href: "https://x.com/winaliagg", label: "X (Twitter)" },
  { name: "TikTok", href: "https://www.tiktok.com/@winalia.gg", label: "TikTok" },
  { name: "YouTube", href: "https://www.youtube.com/@winalia.gg", label: "YouTube" },
  { name: "Instagram", href: "https://www.instagram.com/winalia.gg/", label: "Instagram" },
];

const LINK_SECTIONS = [
  {
    title: "Platform",
    links: [
      { label: "WinaMatch", href: "/winamatch-info" },
      { label: "Ranked", href: "/ranked-info" },
      { label: "Leaderboard", href: "/leaderboard" },
      { label: "Battle Pass", href: "/battle-pass" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "How to Play", href: "/how-to-play" },
      { label: "Rules", href: "/rules" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Referral", href: "/referral" },
      { label: "Affiliate", href: "/affiliate" },
      { label: "VIP", href: "/vip" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "Cookies", href: "/cookies" },
      { label: "Licenses", href: "/licenses" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative mt-32 bg-white">
      <span aria-hidden className="pointer-events-none absolute top-0 left-1/2 h-px w-screen -translate-x-1/2 bg-purple-100" />
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mx-auto max-w-7xl px-6 py-16"
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-4">
            <Image
              src="/Logo/PNG/Logo/Logo couleur.png"
              alt="Winalia"
              width={120}
              height={36}
              className="h-8 w-auto"
            />

            <div className="space-y-3 text-sm text-gray-600">
              <p className="max-w-xs leading-relaxed">
                Online platform for competitive gaming, esports tournaments, and player match-making.
              </p>
              <p className="text-xs uppercase tracking-wide text-gray-500">
                60 RUE FRANÇOIS 1ER, 75008 PARIS
              </p>
              <p className="max-w-sm leading-relaxed">
                Our mission is to make esports accessible to everyone. On Winalia, every player can turn their matches into real rewards through Ranked, Tournaments, and WinaMatch.
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-semibold text-gray-900">Winalia</p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-600">
                {SOCIAL_LINKS.map(({ name, href, label }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="transition-colors hover:text-purple-600"
                  >
                    {name}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 lg:col-span-8 lg:grid-cols-4">
            {LINK_SECTIONS.map((section) => (
              <div key={section.title} className="space-y-4">
                <h3 className="text-sm font-bold text-gray-900">
                  {section.title}
                </h3>
                <ul className="space-y-3 text-sm text-gray-600">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="group relative inline-flex items-center gap-2 text-gray-600 transition-all hover:text-purple-600"
                      >
                        <span>{link.label}</span>
                        <span className="inline-block h-1 w-1 rounded-full bg-purple-200 opacity-0 transition-opacity group-hover:opacity-100" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-purple-100 pt-8 text-center text-sm text-gray-500 lg:flex-row lg:text-left">
          <p>{new Date().getFullYear()} Winalia. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-gray-500">
            <Link href="/privacy" className="hover:text-purple-600 transition-colors">Privacy Policy</Link>
            <span className="h-1 w-1 rounded-full bg-gray-300" />
            <Link href="/terms" className="hover:text-purple-600 transition-colors">Terms of Service</Link>
            <span className="h-1 w-1 rounded-full bg-gray-300" />
            <Link href="/cookies" className="hover:text-purple-600 transition-colors">Cookie Settings</Link>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
