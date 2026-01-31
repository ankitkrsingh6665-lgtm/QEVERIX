import React from "react";
import { ShieldCheck, Users, Code, GraduationCap } from "lucide-react";

export default function USP() {
  const usps = [
    {
      icon: <ShieldCheck className="w-10 h-10 text-yellow-400" />,
      title: "Enterprise-Grade Development",
      desc: "Every project follows industry standards — clean code, version control, and CI/CD deployment. We build like production teams do.",
    },
    {
      icon: <Users className="w-10 h-10 text-yellow-400" />,
      title: "Mentor-Led Internships",
      desc: "Get hands-on with real Java and full-stack projects guided by experienced engineers — not just classroom tutorials.",
    },
    {
      icon: <Code className="w-10 h-10 text-yellow-400" />,
      title: "Real SaaS Projects",
      desc: "We don’t build demos. Our interns contribute to deployable SaaS solutions that impact real clients and communities.",
    },
    {
      icon: <GraduationCap className="w-10 h-10 text-yellow-400" />,
      title: "Career-Ready Portfolio",
      desc: "Each intern graduates with a GitHub portfolio, live project links, and certifications that truly matter to employers.",
    },
  ];

  return (
    <section
      id="usp"
      className="relative bg-black text-white py-20 px-6 overflow-hidden"
    >
      {/* Soft golden gradients for depth */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-yellow-500/10 rounded-full blur-3xl opacity-40 -z-10"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-yellow-500/10 rounded-full blur-3xl opacity-40 -z-10"></div>

      <div className="max-w-6xl mx-auto text-center">
        {/* Header */}
        <h2 className="text-4xl font-extrabold mb-4">
          Why <span className="text-yellow-500">SoftAura</span>?
        </h2>
       <p className="text-gray-400 mb-14 max-w-2xl mx-auto">
  At SoftAura, we engineer <b>scalable, reliable, and elegant software products</b> — combining enterprise-grade quality with an ecosystem of continuous learning and innovation.
</p>


        {/* USP Grid */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {usps.map((usp, i) => (
            <div
              key={i}
              className="bg-[#0b0b0b] p-8 rounded-2xl border border-yellow-500/10 shadow-lg hover:shadow-yellow-500/20 hover:-translate-y-2 transform transition-all duration-300"
            >
              <div className="flex justify-center mb-4">{usp.icon}</div>
              <h3 className="text-xl font-semibold text-yellow-400 mb-3">
                {usp.title}
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed">{usp.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
