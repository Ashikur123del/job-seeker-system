"use client";

import { Card } from "@heroui/react";
import { FiBriefcase, FiSearch, FiStar } from "react-icons/fi";
import { LuBuilding2 } from "react-icons/lu";

const stats = [
  { label: "Active Jobs", value: "50K", icon: <FiBriefcase /> },
  { label: "Companies", value: "12K", icon: <LuBuilding2 /> },
  { label: "Job Seekers", value: "2M", icon: <FiSearch /> },
  { label: "Satisfaction Rate", value: "97%", icon: <FiStar /> },
];

export default function HeroStats() {
  return (
    <section className="relative w-full py-24 px-6 bg-slate-950 overflow-hidden">
      {/* Background Map Image */}
      <div 
        className="absolute inset-0 z-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072')] bg-cover bg-center opacity-[0.15]" 
      />
      
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-blue-600/20 blur-[150px] rounded-full z-0" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
            Assisting over <span className="text-blue-500">15,000</span> job seekers
            <br /> find their dream positions.
          </h2>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card 
              key={index} 
              className="group relative bg-slate-900/30 border border-white/5 backdrop-blur-md shadow-2xl hover:bg-slate-900/50 hover:border-blue-500/30 transition-all duration-300"
            >
              <div className="p-8">
                {/* Icon with Subtitle Style */}
                <div className="text-blue-400 text-xl mb-6 opacity-80">
                  {stat.icon}
                </div>
                
                {/* Stats Value & Label */}
                <h3 className="text-4xl font-bold text-white mb-1 tracking-tight">{stat.value}</h3>
                <p className="text-slate-400 text-sm font-medium">{stat.label}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}