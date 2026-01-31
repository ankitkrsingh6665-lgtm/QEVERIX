import React from "react";
import { Lightbulb, Wrench, Rocket } from "lucide-react";

export default function Pillars() {
  const pillars = [
    {
      icon: <Lightbulb className="w-10 h-10 text-yellow-400" />,
      title: "Learn",
      desc: "Sharpen your Java and full-stack skills through guided mentorship and hands-on tasks that prepare you for real project environments.",
    },
    {
      icon: <Wrench className="w-10 h-10 text-yellow-400" />,
      title: "Build",
      desc: "Work on real production-grade projects — from architecture to deployment — mastering teamwork, code quality, and scalable design.",
    },
    {
      icon: <Rocket className="w-10 h-10 text-yellow-400" />,
      title: "Earn",
      desc: "Turn your work into rewards — through paid client projects, recognition, and career-launching experience under the SoftAura brand.",
    },
  ];

  return (
    <section
      id="pillars"
      className="relative bg-black text-white py-20 px-6 overflow-hidden"
    >
      {/* soft golden glow background */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-yellow-500/10 rounded-full blur-3xl opacity-50 -z-10"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-yellow-500/10 rounded-full blur-3xl opacity-50 -z-10"></div>

      <div className="max-w-6xl mx-auto text-center">
        {/* Header */}
        <h2 className="text-4xl font-extrabold mb-4">
          The Three Pillars of{" "}
          <span className="text-yellow-500">SoftAura</span>
        </h2>
        <p className="text-gray-400 mb-12 max-w-2xl mx-auto">
          We believe every developer’s journey should balance{" "}
          <b>Learning</b>, <b>Building</b>, and <b>Earning</b> — the core
          foundation of SoftAura’s mission.
        </p>

        {/* Pillars Grid */}
        <div className="grid gap-10 md:grid-cols-3">
          {pillars.map((pillar, i) => (
            <div
              key={i}
              className="bg-[#0b0b0b] p-8 rounded-2xl border border-yellow-500/10 shadow-lg hover:shadow-yellow-500/20 hover:-translate-y-2 transform transition-all duration-300"
            >
              <div className="flex justify-center mb-4">{pillar.icon}</div>
              <h3 className="text-2xl font-semibold text-yellow-400 mb-3">
                {pillar.title}
              </h3>
              <p className="text-gray-300 leading-relaxed">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
