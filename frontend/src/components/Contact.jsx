import React, { useState, useEffect } from "react";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  // 🔑 FIX: Contact page load hote hi top se open ho
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <section id="contact" className="bg-black text-white py-24 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            Request a <span className="text-yellow-500">Free Consultation</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Tell us about your project. Our team will get back to you within 24 hours.
            No commitment, no pressure.
          </p>
        </div>

        {/* Layout */}
        <div className="grid md:grid-cols-2 gap-14">

          {/* Left Side — Contact Info */}
          <div className="space-y-8">
            <div className="flex items-center space-x-4">
              <Mail className="text-yellow-500" size={26} />
              <div>
                <h4 className="text-lg font-semibold">Email</h4>
                <p className="text-gray-400">contact@softaura.in</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Phone className="text-yellow-500" size={26} />
              <div>
                <h4 className="text-lg font-semibold">Phone / WhatsApp</h4>
                <p className="text-gray-400">+91 7903682921</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <MapPin className="text-yellow-500" size={26} />
              <div>
                <h4 className="text-lg font-semibold">Office</h4>
                <p className="text-gray-400">Noida, India</p>
              </div>
            </div>

            <p className="text-gray-500 text-sm pt-4">
              ⚠️ We do not guarantee placements. Internship and hiring decisions
              are strictly performance-based.
            </p>
          </div>

          {/* Right Side — Consultation Form */}
          <div className="bg-[#0b0b0b] border border-yellow-500/20 rounded-2xl p-8 shadow-[0_0_30px_#FFD70010]">

            {!submitted ? (
              <form
                className="space-y-6"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
              >
                <div>
                  <label className="block text-gray-300 mb-2">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Your full name"
                    className="w-full px-4 py-3 rounded-lg bg-black border border-gray-700 text-white focus:border-yellow-500 outline-none transition"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 mb-2">Email</label>
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-lg bg-black border border-gray-700 text-white focus:border-yellow-500 outline-none transition"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 mb-2">Phone / WhatsApp</label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full px-4 py-3 rounded-lg bg-black border border-gray-700 text-white focus:border-yellow-500 outline-none transition"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 mb-2">Service Interested In</label>
                  <select
                    required
                    className="w-full px-4 py-3 rounded-lg bg-black border border-gray-700 text-white focus:border-yellow-500 outline-none transition"
                  >
                    <option value="">Select a service</option>
                    <option>Web Development</option>
                    <option>Mobile App Development</option>
                    <option>Backend / API Development</option>
                    <option>Animation & Creative</option>
                    <option>Digital Marketing</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-300 mb-2">Project Details</label>
                  <textarea
                    rows="4"
                    placeholder="Briefly describe your requirement..."
                    className="w-full px-4 py-3 rounded-lg bg-black border border-gray-700 text-white focus:border-yellow-500 outline-none transition"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-yellow-500 text-black font-semibold rounded-lg hover:bg-yellow-400 transition"
                >
                  Submit Request
                </button>
              </form>
            ) : (
              <div className="text-center py-12">
                <h3 className="text-2xl font-bold text-yellow-500 mb-4">
                  Thank You!
                </h3>
                <p className="text-gray-300">
                  Your request has been received.  
                  Our team will contact you within 24 hours.
                </p>
              </div>
            )}

          </div>
        </div>
      </div>
    </section>
  );
}
