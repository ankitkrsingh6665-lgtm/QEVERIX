import React from "react";
import { CreditCard, CheckCircle } from "lucide-react";

export default function Billing() {
  return (
    <div className="text-white space-y-8">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-yellow-400">
          Billing & Payments
        </h1>
        <p className="text-gray-400 text-sm">
          Manage your hiring plans and payment details
        </p>
      </div>

      {/* Current Plan */}
      <div className="bg-[#0c0c0c] border border-yellow-500/20 rounded-2xl p-6 max-w-2xl">
        <p className="text-gray-400 mb-3">Current Plan</p>

        <div className="flex items-center justify-between bg-black border border-gray-700 rounded-xl p-5">
          <div>
            <h3 className="text-lg font-semibold text-yellow-400">
              Starter Hiring Plan
            </h3>
            <ul className="text-sm text-gray-400 mt-2 space-y-1">
              <li className="flex items-center gap-2">
                <CheckCircle size={14} className="text-green-400" />
                Post up to 3 jobs
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle size={14} className="text-green-400" />
                Access verified interns
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle size={14} className="text-green-400" />
                Email support
              </li>
            </ul>
          </div>

          <span className="text-xs bg-green-600/20 text-green-400 px-3 py-1 rounded-full">
            ACTIVE
          </span>
        </div>
      </div>

      {/* Upgrade Plans */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-yellow-400">
          Upgrade Your Plan
        </h2>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl">

          {/* Pro Plan */}
          <PlanCard
            title="Pro Hiring"
            price="₹4,999 / month"
            features={[
              "Unlimited job posts",
              "Priority intern access",
              "Performance analytics",
              "Priority support",
            ]}
          />

          {/* Enterprise Plan */}
          <PlanCard
            title="Enterprise"
            price="Custom Pricing"
            features={[
              "Dedicated account manager",
              "Bulk hiring",
              "Custom reports",
              "API access",
            ]}
            highlight
          />
        </div>
      </div>

      {/* Billing History (placeholder) */}
      <div className="bg-[#0c0c0c] border border-yellow-500/20 rounded-2xl p-6 max-w-2xl">
        <h3 className="font-semibold text-yellow-400 mb-3">
          Payment History
        </h3>
        <p className="text-sm text-gray-400">
          No payments yet.
        </p>
      </div>

    </div>
  );
}

/* ---------------- Reusable Plan Card ---------------- */

function PlanCard({ title, price, features, highlight }) {
  return (
    <div
      className={`border rounded-2xl p-6 transition
        ${
          highlight
            ? "border-yellow-400 bg-yellow-500/5"
            : "border-gray-700 bg-[#0c0c0c]"
        }`}
    >
      <h3 className="text-lg font-semibold mb-1">{title}</h3>
      <p className="text-yellow-400 font-bold mb-4">{price}</p>

      <ul className="text-sm text-gray-400 space-y-2 mb-5">
        {features.map((f) => (
          <li key={f} className="flex items-center gap-2">
            <CheckCircle size={14} className="text-green-400" />
            {f}
          </li>
        ))}
      </ul>

      <button
        className={`w-full flex items-center justify-center gap-2 py-3 rounded-lg font-semibold transition
          ${
            highlight
              ? "bg-yellow-500 text-black hover:bg-yellow-400"
              : "bg-gray-800 text-white hover:bg-gray-700"
          }`}
      >
        <CreditCard size={16} />
        Choose Plan
      </button>
    </div>
  );
}
