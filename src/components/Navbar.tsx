"use client";
import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Mission & About", href: "/about" },
  { name: "Mission Camps", href: "/camps" },
  { name: "Health & Medical", href: "/health" },
  { name: "Media & Sermons", href: "/media" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-turquoise-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-turquoise-600 flex items-center justify-center text-white font-bold border-2 border-gold-500">
            NF
          </div>
          <div>
            <span className="font-bold text-lg text-turquoise-900 block leading-none">
              New Fields Ministries
            </span>
            <span className="text-xs text-gold-600 font-semibold tracking-wider uppercase">
              Eastern Cape • SDA Youth Outreach
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-slate-700 hover:text-turquoise-600 transition"
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/donate"
            className="px-5 py-2.5 rounded-full bg-gold-500 hover:bg-gold-600 text-white text-sm font-semibold shadow-sm transition"
          >
            Partner & Donate
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 text-turquoise-900"
          aria-label="Toggle Menu"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="md:hidden bg-white border-b border-turquoise-100 px-4 pt-2 pb-6 space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-2 text-base font-medium text-slate-700 hover:text-turquoise-600"
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/donate"
            onClick={() => setOpen(false)}
            className="block text-center py-2.5 rounded-full bg-gold-500 text-white font-semibold"
          >
            Partner & Donate
          </Link>
        </div>
      )}
    </header>
  );
}
