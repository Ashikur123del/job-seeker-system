"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@heroui/react";
import { FiMenu, FiX, FiBriefcase } from "react-icons/fi";

const navItems = [
  { name: "Browse Jobs", href: "/jobs" },
  { name: "Companies", href: "/companies" },
  { name: "Pricing", href: "/pricing" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-white/5 bg-slate-950/70 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
            <FiBriefcase size={18} />
          </div>
          <span className="text-xl font-bold text-white">
            Hire<span className="text-indigo-400">Loop</span>
          </span>
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-8 md:flex">

          {/* Nav */}
          <div className="flex gap-6 text-sm text-slate-400">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="hover:text-white transition"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm text-white hover:text-indigo-400">
              Sign In
            </Link>

            <Button
              as={Link}
              href="/register"
              className="rounded-full bg-white px-5 font-semibold text-black hover:bg-gray-200"
            >
              Get Started
            </Button>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setOpen(!open)} className="md:hidden text-white">
          {open ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* Mobile */}
      {open && (
        <div className="md:hidden border-t border-white/10 bg-slate-950 px-5 py-4 space-y-4">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block text-slate-300 hover:text-white"
            >
              {item.name}
            </Link>
          ))}

          <div className="h-[1px] bg-white/10 my-3" />

          <Link href="/login" className="block text-white">
            Sign In
          </Link>

          <Button
            as={Link}
            href="/register"
            onClick={() => setOpen(false)}
            className="w-full rounded-full bg-white font-semibold text-black"
          >
            Get Started
          </Button>
        </div>
      )}
    </nav>
  );
}