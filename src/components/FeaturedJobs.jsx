"use client";

import { Card, Button } from "@heroui/react";
import { FiMapPin, FiBriefcase, FiDollarSign, FiArrowRight } from "react-icons/fi";

const jobs = [
  { title: "Frontend Developer", location: "New York, USA", type: "Hybrid", salary: "€25-€40/hour" },
  { title: "Frontend Developer", location: "New York, USA", type: "Hybrid", salary: "€25-€40/hour" },
  { title: "Frontend Developer", location: "New York, USA", type: "Hybrid", salary: "€25-€40/hour" },
  { title: "Frontend Developer", location: "New York, USA", type: "Hybrid", salary: "€25-€40/hour" },
  { title: "Frontend Developer", location: "New York, USA", type: "Hybrid", salary: "€25-€40/hour" },
  { title: "Frontend Developer", location: "New York, USA", type: "Hybrid", salary: "€25-€40/hour" },
];

export default function FeaturedJobs() {
  return (
    <section className="w-full py-20 bg-black text-white px-6">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-blue-500 font-mono text-sm mb-4 tracking-widest uppercase">■ Smart Job Discovery ■</p>
          <h2 className="text-4xl md:text-5xl font-bold">The roles you d never<br /> find by searching</h2>
        </div>

        {/* Job Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {jobs.map((job, index) => (
            <Card key={index} className="bg-slate-900/60 border border-white/10 p-6 hover:border-white/20 transition-all">
              <h3 className="text-2xl font-semibold mb-3">{job.title}</h3>
              <p className="text-slate-400 text-sm mb-6">
                Showcase your commitment to diversity and inclusion by highlighting initiatives.
              </p>
              
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="flex items-center gap-1.5 bg-white/5 px-3 py-1 rounded-full text-xs text-slate-300">
                  <FiMapPin size={14} /> {job.location}
                </span>
                <span className="flex items-center gap-1.5 bg-white/5 px-3 py-1 rounded-full text-xs text-slate-300">
                  <FiBriefcase size={14} /> {job.type}
                </span>
                <span className="flex items-center gap-1.5 bg-white/5 px-3 py-1 rounded-full text-xs text-slate-300">
                  <FiDollarSign size={14} /> {job.salary}
                </span>
              </div>

              <a href="#" className="flex items-center gap-2 text-white font-medium hover:text-blue-400 transition">
                Apply Now <FiArrowRight size={16} />
              </a>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Button className="bg-white text-black font-semibold px-8 py-6 rounded-lg hover:bg-slate-200">
            View all job open
          </Button>
        </div>
      </div>
    </section>
  );
}