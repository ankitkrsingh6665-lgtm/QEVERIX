import React, { useState } from "react";
import { Building2, Mail, Phone, Save, Upload } from "lucide-react";

export default function CompanySettings() {
  const [form, setForm] = useState({
    companyName: "SoftAura Technologies",
    website: "https://softaura.in",
    email: "hr@softaura.in",
    phone: "+91 9XXXX XXXXX",
    address: "Noida, India",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSave = (e) => {
    e.preventDefault();
    console.log("Company Settings Saved:", form);
    alert("Settings saved (UI only)");
  };

  return (
    <div className="text-white space-y-8 max-w-3xl">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-yellow-400">
          Company Settings
        </h1>
        <p className="text-gray-400 text-sm">
          Manage your company profile and preferences
        </p>
      </div>

      <form
        onSubmit={handleSave}
        className="bg-[#0c0c0c] border border-yellow-500/20 rounded-2xl p-6 space-y-6"
      >
        {/* Logo Upload */}
        <div>
          <label className="text-sm text-gray-400 mb-2 block">
            Company Logo
          </label>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-black border border-gray-700 rounded-lg flex items-center justify-center text-gray-500 text-xs">
              LOGO
            </div>
            <button
              type="button"
              className="flex items-center gap-2 px-4 py-2 bg-gray-800 rounded-lg hover:bg-gray-700 text-sm"
            >
              <Upload size={14} />
              Upload Logo
            </button>
          </div>
        </div>

        {/* Company Name */}
        <div>
          <label className="text-sm text-gray-400 mb-1 block">
            Company Name
          </label>
          <div className="flex items-center gap-2">
            <Building2 size={16} className="text-gray-400" />
            <input
              name="companyName"
              value={form.companyName}
              onChange={handleChange}
              className="w-full bg-black border border-gray-700 p-3 rounded-lg"
            />
          </div>
        </div>

        {/* Website */}
        <div>
          <label className="text-sm text-gray-400 mb-1 block">
            Website
          </label>
          <input
            name="website"
            value={form.website}
            onChange={handleChange}
            className="w-full bg-black border border-gray-700 p-3 rounded-lg"
          />
        </div>

        {/* Email */}
        <div>
          <label className="text-sm text-gray-400 mb-1 block">
            Contact Email
          </label>
          <div className="flex items-center gap-2">
            <Mail size={16} className="text-gray-400" />
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full bg-black border border-gray-700 p-3 rounded-lg"
            />
          </div>
        </div>

        {/* Phone */}
        <div>
          <label className="text-sm text-gray-400 mb-1 block">
            Contact Phone
          </label>
          <div className="flex items-center gap-2">
            <Phone size={16} className="text-gray-400" />
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              className="w-full bg-black border border-gray-700 p-3 rounded-lg"
            />
          </div>
        </div>

        {/* Address */}
        <div>
          <label className="text-sm text-gray-400 mb-1 block">
            Office Address
          </label>
          <textarea
            name="address"
            value={form.address}
            onChange={handleChange}
            rows="3"
            className="w-full bg-black border border-gray-700 p-3 rounded-lg"
          />
        </div>

        {/* Save */}
        <button
          type="submit"
          className="flex items-center gap-2 bg-yellow-500 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition"
        >
          <Save size={16} />
          Save Changes
        </button>
      </form>
    </div>
  );
}
