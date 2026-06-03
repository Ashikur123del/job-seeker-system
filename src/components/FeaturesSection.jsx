import { FiSearch, FiTrendingUp, FiBriefcase, FiBookmark, FiMousePointer, FiFileText, FiHexagon, FiTrendingUp as FiGrowth } from "react-icons/fi";

const features = [
  { icon: <FiSearch />, title: "Smart Search", desc: "Find your ideal job with advanced filters." },
  { icon: <FiTrendingUp />, title: "Salary Insights", desc: "Get real salary data to negotiate confidently." },
  { icon: <FiBriefcase />, title: "Top Companies", desc: "Apply to vetted companies that are hiring." },
  { icon: <FiBookmark />, title: "Saved Jobs", desc: "Manage apps & favorites on your dashboard." },
  { icon: <FiMousePointer />, title: "One-Click Apply", desc: "Simplify your job applications for an easier process!" },
  { icon: <FiFileText />, title: "Resume Builder", desc: "Create professional resumes with modern templates." },
  { icon: <FiHexagon />, title: "Skill-Based Matching", desc: "Discover jobs that match your skills and experience." },
  { icon: <FiGrowth />, title: "Career Growth Resources", desc: "Boost your career with quick interview tips." },
];

export default function FeaturesSection() {
  return (
    <section className="w-full py-20 bg-black text-white px-6">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-blue-500 font-mono text-sm mb-4 tracking-widest uppercase">■ Features Job ■</p>
          <h2 className="text-4xl md:text-5xl font-bold">Everything you need<br /> to succeed</h2>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((item, index) => (
            <div key={index} className="flex items-start gap-4 p-2">
              <div className="p-4 bg-white/5 border border-white/10 rounded-lg text-blue-400 text-xl">
                {item.icon}
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-1">{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}