"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Avatar, Button } from "@heroui/react";
import {
  FiMenu,
  FiX,
  FiBriefcase,
  FiLogOut,
  FiUser,
  FiSettings,
} from "react-icons/fi";

import { authClient } from "@/lib/auth-client";
import Image from "next/image";

const navItems = [
  { name: "Browse Jobs", href: "/jobs" },
  { name: "Companies", href: "/companies" },
  { name: "Pricing", href: "/pricing" },
];

export default function Navbar() {
  const router = useRouter();
  const [open, setOpen] = useState(false); // মোবাইল ন্যাভ মেনু স্টেট
  const [showMenu, setShowMenu] = useState(false); // ডেস্কটপ প্রোফাইল ড্রপডাউন স্টেট
  const menuRef = useRef(null);

  // Better-Auth সেশন ট্র্যাকিং হুক
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  // প্রোফাইল মেনুর বাইরে ক্লিক করলে যাতে মেনুটি নিজে থেকেই বন্ধ হয়ে যায়
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    await authClient.signOut();
    router.push("/singin");
    setOpen(false);
    setShowMenu(false);
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-white/5 bg-slate-950/70 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-600/30">
            <FiBriefcase size={18} />
          </div>
          <span className="text-xl font-bold text-white tracking-wide">
            Hire<span className="text-indigo-400">Loop</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <div className="flex gap-6 text-sm font-medium text-slate-400">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="hover:text-white transition-colors duration-200"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {!isPending && (
            <div className="flex items-center gap-4">
              {user ? (
                /* কাস্টম প্রোফাইল মেনু (কোনো HeroUI Dropdown ঝামেলা নেই) */
                <div className="relative" ref={menuRef}>
                  <div
                    onClick={() => setShowMenu(!showMenu)}
                    className="flex items-center gap-3 cursor-pointer group select-none"
                  >
                    <div className="flex flex-col items-end">
                      <span className="text-sm font-semibold text-white group-hover:text-indigo-400 transition-colors duration-200">
                        {user.name}
                      </span>
                      <span className="text-[11px] text-slate-400 max-w-[150px] truncate">
                        {user.email}
                      </span>
                    </div>

                    {/* bg-indigo-600 text-white এবং name={user.name} দেওয়ার কারণে 
                      যদি ডাটাবেজে ইমেজ (src) ফাকা বা null থাকে, তবে কালো গোল্লা না দেখিয়ে 
                      নামের প্রথম অক্ষর (যেমন Ashik এর জন্য 'A') সুন্দরভাবে ফুটে উঠবে।
                    */}
                   <Image
                      src={user?.image || undefined} 
                      alt={user.name} 
                      width={32} 
                      height={32} 
                      className="rounded-full bg-indigo-600 text-white font-bold flex-shrink-0"
                    />
                  </div>

                  {/* কাস্টম পপআপ মেনু */}
                  {showMenu && (
                    <div className="absolute right-0 mt-3 w-52 rounded-xl border border-white/10 bg-slate-900 p-1.5 shadow-2xl text-slate-200 z-50">
                      <Link
                        href="/profile"
                        onClick={() => setShowMenu(false)}
                        className="flex items-center gap-2.5 px-3 py-2 text-sm rounded-lg hover:bg-white/10 hover:text-white transition-all"
                      >
                        <FiUser className="text-indigo-400 text-base flex-shrink-0" />
                        <span>My Profile</span>
                      </Link>

                      <Link
                        href="/settings"
                        onClick={() => setShowMenu(false)}
                        className="flex items-center gap-2.5 px-3 py-2 text-sm rounded-lg hover:bg-white/10 hover:text-white transition-all"
                      >
                        <FiSettings className="text-slate-400 text-base flex-shrink-0" />
                        <span>Settings</span>
                      </Link>

                      <div className="h-[1px] bg-white/5 my-1" />

                      <button
                        onClick={handleLogout}
                        className="flex w-full items-center gap-2.5 px-3 py-2 text-sm rounded-lg text-danger hover:bg-danger/10 transition-all text-left font-medium"
                      >
                        <FiLogOut className="text-base flex-shrink-0" />
                        <span>Log Out</span>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                /* লগইন না থাকলে সাইন-ইন / গেট স্টার্টেড বাটন */
                <div className="flex items-center gap-4">
                  <Link
                    href="/singin"
                    className="text-sm font-semibold text-white hover:text-indigo-400 transition-colors duration-200"
                  >
                    Sign In
                  </Link>

                  <Button
                    as={Link}
                    href="/singup"
                    className="rounded-full bg-white px-5 font-semibold text-black hover:bg-slate-200 transition-all duration-200 shadow-md"
                  >
                    Get Started
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Mobile Toggle Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white focus:outline-none p-1 rounded-lg hover:bg-white/5 transition-colors"
        >
          {open ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      {open && (
        <div className="md:hidden border-t border-white/5 bg-slate-950/95 px-5 py-5 space-y-4 shadow-xl backdrop-blur-lg">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block text-base font-medium text-slate-300 hover:text-white transition-colors"
            >
              {item.name}
            </Link>
          ))}

          <div className="h-[1px] bg-white/5 my-4" />

          {!isPending && (
            <div>
              {user ? (
                /* মোবাইল রেসপনসিভ ভিউতে ইউজারের ইনফো */
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-3 bg-white/5 border border-white/5 rounded-xl">
                    <Avatar
                      size="sm"
                      src={user.image || undefined}
                      name={user.name}
                      className="bg-indigo-600 text-white font-bold"
                      isBordered
                    />
                    <div className="truncate">
                      <p className="text-sm font-semibold text-white">
                        {user.name}
                      </p>
                      <p className="text-xs text-slate-400 truncate">
                        {user.email}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center justify-center gap-2 text-danger font-semibold p-3 bg-danger-500/10 hover:bg-danger-500/20 rounded-xl transition-all duration-200 text-sm"
                  >
                    <FiLogOut /> Log Out
                  </button>
                </div>
              ) : (
                <div className="space-y-3 pt-2">
                  <Link
                    href="/singin"
                    onClick={() => setOpen(false)}
                    className="block text-center font-medium text-white hover:text-indigo-400 transition-colors py-2"
                  >
                    Sign In
                  </Link>

                  <Button
                    as={Link}
                    href="/singup"
                    onClick={() => setOpen(false)}
                    className="w-full rounded-xl bg-white font-semibold text-black py-6"
                  >
                    Get Started
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
