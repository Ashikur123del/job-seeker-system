"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@heroui/react";
import ctaBg from "../assets/cta-bg.png";

export default function CTASection() {
  return (
    <section className="relative flex w-full items-center justify-center overflow-hidden bg-black px-6 py-32 text-white">

      {/* Background Image */}
      <Image
        src={ctaBg}
        alt="CTA Background"
        fill
        priority
        className="object-cover opacity-30"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Grid Overlay */}
      <div className="absolute inset-0 opacity-20">
        <div className="h-full w-full bg-[linear-gradient(to_right,#333_1px,transparent_1px),linear-gradient(to_bottom,#333_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl text-center">

        <h2 className="text-4xl font-bold tracking-tight md:text-6xl">
          Your next role is <br /> already looking for you
        </h2>

        <p className="mt-6 text-lg text-slate-400 md:text-xl">
          Build a profile in three minutes. The matches start arriving tomorrow morning.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">

          <Button
            as={Link}
            href="/register"
            className="h-14 rounded-xl bg-white px-8 font-semibold text-black transition hover:bg-slate-200"
          >
            Create a free account
          </Button>

          <Button
            as={Link}
            href="/pricing"
            variant="bordered"
            className="h-14 rounded-xl border-white/20 px-8 text-white transition hover:bg-white/10"
          >
            View pricing
          </Button>

        </div>
      </div>
    </section>
  );
}