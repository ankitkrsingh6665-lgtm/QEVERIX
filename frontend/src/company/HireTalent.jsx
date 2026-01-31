import React from "react";
import { useNavigate } from "react-router-dom";
import {
  CheckCircle,
  ShieldCheck,
  Users,
  BarChart3,
  Briefcase,
  Star,
} from "lucide-react";

export default function HireTalent() {
  const navigate = useNavigate();

  return (
    <div className="bg-black text-white">

      {/* ================= HERO ================= */}
      <section className="px-6 py-28 bg-gradient-to-br from-black via-[#0c0c0c] to-yellow-900/20">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
            Hire <span className="text-yellow-400">Performance-Verified Talent</span>
            <br className="hidden md:block" />
            Not Just Resumes
          </h1>

          <p className="text-gray-400 max-w-3xl mx-auto text-lg md:text-xl mb-10">
            SoftAura helps startups and growing companies hire interns and
            junior developers who are evaluated through real work,
            weekly tasks, mentor reviews, and discipline metrics —
            not self-claimed resumes.
          </p>

          <div className="flex flex-col items-center gap-4">
            <button
              onClick={() => navigate("/signup?role=client")}
              className="px-10 py-4 bg-yellow-500 text-black font-semibold rounded-xl hover:bg-yellow-400 transition"
            >
              Start Hiring Talent
            </button>

            <p className="text-sm text-gray-400">
              ✔ No placement guarantees &nbsp;•&nbsp; ✔ Performance-based only &nbsp;•&nbsp; ✔ Risk-reduced hiring
            </p>
          </div>
        </div>
      </section>

      {/* ================= TRUST STRIP ================= */}
      <section className="px-6 py-12 border-t border-b border-yellow-500/10 bg-black">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 text-center">
          <TrustItem
            icon={<Users />}
            title="Interns Evaluated on Real Work"
            desc="Every candidate is tracked over weeks, not judged in one interview."
          />
          <TrustItem
            icon={<BarChart3 />}
            title="Performance & Discipline Scores"
            desc="Attendance, task quality, consistency, and mentor feedback included."
          />
          <TrustItem
            icon={<Briefcase />}
            title="Built for Startups & SMBs"
            desc="Hire faster without expensive recruitment agencies."
          />
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section className="px-6 py-24 bg-[#0c0c0c]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            How <span className="text-yellow-400">SoftAura</span> Works
          </h2>

          <div className="grid md:grid-cols-3 gap-10">
            <Step
              title="Share Your Requirement"
              desc="Tell us the role, skills, and experience level you are looking for."
            />
            <Step
              title="Get Verified Candidates"
              desc="We shortlist candidates based on real tasks, scores, and project quality."
            />
            <Step
              title="Hire with Confidence"
              desc="Interview only relevant profiles and reduce hiring risk."
            />
          </div>
        </div>
      </section>

      {/* ================= WHY SOFTAURA ================= */}
      <section className="px-6 py-24 bg-black">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            Why Companies Choose <span className="text-yellow-400">SoftAura</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-10">
            <Feature
              icon={<ShieldCheck />}
              title="Risk-Reduced Hiring"
              desc="Candidates prove their skills over time through real work."
            />
            <Feature
              icon={<Users />}
              title="Startup-Friendly Model"
              desc="Designed for early-stage and growing teams with limited hiring bandwidth."
            />
            <Feature
              icon={<BarChart3 />}
              title="Data-Driven Decisions"
              desc="Access performance metrics instead of guessing from resumes."
            />
            <Feature
              icon={<CheckCircle />}
              title="Ethical & Transparent"
              desc="No fake placement promises. Only merit-based hiring."
            />
          </div>
        </div>
      </section>

      {/* ================= SOCIAL PROOF ================= */}
      <section className="px-6 py-20 bg-[#0c0c0c] border-t border-yellow-500/20">
        <div className="max-w-5xl mx-auto text-center">
          <Star className="mx-auto text-yellow-400 mb-4" size={36} />
          <h3 className="text-2xl font-bold mb-4">
            Built for Long-Term Hiring Partnerships
          </h3>
          <p className="text-gray-400 max-w-2xl mx-auto">
            SoftAura is designed as a long-term talent pipeline —
            not a one-time placement portal.  
            Ideal for companies that want consistent, trainable talent.
          </p>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="px-6 py-24 bg-black">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Hire <span className="text-yellow-400">Better Talent</span>?
          </h2>
          <p className="text-gray-400 mb-10 max-w-2xl mx-auto">
            Create a company account and start accessing
            performance-verified interns and junior developers.
          </p>

          <button
            onClick={() => navigate("/signup?role=client")}
            className="px-10 py-4 bg-yellow-500 text-black font-semibold rounded-xl hover:bg-yellow-400 transition"
          >
            Create Company Account
          </button>
        </div>
      </section>

    </div>
  );
}

/* ---------------- COMPONENTS ---------------- */

function Step({ title, desc }) {
  return (
    <div className="bg-black border border-yellow-500/20 rounded-2xl p-8 text-center">
      <h3 className="text-lg font-semibold mb-3 text-yellow-400">{title}</h3>
      <p className="text-gray-400 text-sm">{desc}</p>
    </div>
  );
}

function Feature({ icon, title, desc }) {
  return (
    <div className="flex gap-4 items-start bg-[#0c0c0c] border border-yellow-500/20 rounded-2xl p-6">
      <div className="text-yellow-400">{icon}</div>
      <div>
        <h4 className="font-semibold mb-1">{title}</h4>
        <p className="text-gray-400 text-sm">{desc}</p>
      </div>
    </div>
  );
}

function TrustItem({ icon, title, desc }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="text-yellow-400">{icon}</div>
      <h4 className="font-semibold">{title}</h4>
      <p className="text-gray-400 text-sm">{desc}</p>
    </div>
  );
}
  