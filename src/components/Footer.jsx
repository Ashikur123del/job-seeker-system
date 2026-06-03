import Link from "next/link";
import { FiBriefcase, FiFacebook, FiLinkedin } from "react-icons/fi";
import { FaPinterestP } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950 pt-16 pb-8 text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 md:grid-cols-2 lg:grid-cols-5">

        {/* LOGO + DESCRIPTION */}
        <div className="lg:col-span-2">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex items-center gap-2 group">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-500/20 transition-transform group-hover:rotate-6">
                <FiBriefcase size={20} />
              </div>

              <span className="text-xl font-bold tracking-tight text-white">
                Hire<span className="text-indigo-400">Loop</span>
              </span>
            </div>
          </Link>

          <p className="mt-4 max-w-xs text-sm text-slate-400">
            The AI-native career platform. Built for people who take their work seriously.
          </p>
        </div>

        {/* PRODUCT */}
        <div>
          <h3 className="mb-6 text-sm font-bold text-indigo-400">
            Product
          </h3>

          <ul className="space-y-4 text-sm text-slate-400">
            <li><Link href="/jobs" className="hover:text-white transition">Job discovery</Link></li>
            <li><Link href="/worker-ai" className="hover:text-white transition">Worker AI</Link></li>
            <li><Link href="/companies" className="hover:text-white transition">Companies</Link></li>
            <li><Link href="/salary" className="hover:text-white transition">Salary data</Link></li>
          </ul>
        </div>

        {/* NAVIGATION */}
        <div>
          <h3 className="mb-6 text-sm font-bold text-indigo-400">
            Navigation
          </h3>

          <ul className="space-y-4 text-sm text-slate-400">
            <li><Link href="/help" className="hover:text-white transition">Help center</Link></li>
            <li><Link href="/library" className="hover:text-white transition">Career library</Link></li>
            <li><Link href="/contact" className="hover:text-white transition">Contact</Link></li>
          </ul>
        </div>

        {/* RESOURCES */}
        <div>
          <h3 className="mb-6 text-sm font-bold text-indigo-400">
            Resources
          </h3>

          <ul className="space-y-4 text-sm text-slate-400">
            <li><Link href="/guideline" className="hover:text-white transition">Brand Guideline</Link></li>
            <li><Link href="/newsroom" className="hover:text-white transition">Newsroom</Link></li>
          </ul>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="mx-auto mt-16 flex max-w-7xl flex-col items-center justify-between gap-6 border-t border-white/10 px-6 pt-8 md:flex-row">

        {/* SOCIAL */}
        <div className="flex gap-4">
          <Link href="#" className="rounded-lg bg-slate-900 p-2 hover:bg-slate-800 transition">
            <FiFacebook size={20} />
          </Link>

          <Link href="#" className="rounded-lg bg-blue-600 p-2 hover:bg-blue-700 transition">
            <FaPinterestP size={20} />
          </Link>

          <Link href="#" className="rounded-lg bg-slate-900 p-2 hover:bg-slate-800 transition">
            <FiLinkedin size={20} />
          </Link>
        </div>

        {/* COPYRIGHT */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-500">
          <span>© {new Date().getFullYear()} HireLoop</span>

          <div className="flex gap-4">
            <Link href="/terms" className="hover:text-white transition">
              Terms & Policy
            </Link>

            <Link href="/privacy" className="hover:text-white transition">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}