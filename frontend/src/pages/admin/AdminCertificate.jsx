import React, { useState } from "react";

const AdminCertificate = () => {
  const [form, setForm] = useState({
    internId: "",
    courseName: "",
    certificateUrl: "",
    issuedBy: "SoftAura"
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const submitCertificate = async (e) => {
    e.preventDefault();
    setMessage("Saving...");

    try {
      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:8086/api/v1/certificates", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token && { Authorization: `Bearer ${token}` })
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("🎉 Certificate Successfully Added!");
        setForm({
          internId: "",
          courseName: "",
          certificateUrl: "",
          issuedBy: "SoftAura"
        });
      } else {
        setMessage("❌ Failed to Add Certificate");
      }

    } catch (error) {
      console.error(error);
      setMessage("⚠️ Server Error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-lg bg-white shadow-2xl rounded-2xl p-8 border">

        <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
          Admin — Add Certificate
        </h2>

        {message && (
          <p className="text-center font-semibold mb-4 text-blue-600">
            {message}
          </p>
        )}

        <form onSubmit={submitCertificate} className="space-y-4">

          <div>
            <label className="text-gray-700 font-medium">Intern ID</label>
            <input
              type="number"
              name="internId"
              placeholder="Enter Intern ID"
              value={form.internId}
              onChange={handleChange}
              required
              className="w-full border border-gray-400 rounded-lg px-3 py-2 text-gray-800 bg-gray-50 outline-none focus:border-blue-600"
            />
          </div>

          <div>
            <label className="text-gray-700 font-medium">Course / Internship</label>
            <input
              type="text"
              name="courseName"
              placeholder="Course / Internship Name"
              value={form.courseName}
              onChange={handleChange}
              required
              className="w-full border border-gray-400 rounded-lg px-3 py-2 text-gray-800 bg-gray-50 outline-none focus:border-blue-600"
            />
          </div>

          <div>
            <label className="text-gray-700 font-medium">Certificate URL</label>
            <input
              type="text"
              name="certificateUrl"
              placeholder="Certificate URL / Title"
              value={form.certificateUrl}
              onChange={handleChange}
              required
              className="w-full border border-gray-400 rounded-lg px-3 py-2 text-gray-800 bg-gray-50 outline-none focus:border-blue-600"
            />
          </div>

          <div>
            <label className="text-gray-700 font-medium">Issued By</label>
            <input
              type="text"
              name="issuedBy"
              value={form.issuedBy}
              onChange={handleChange}
              className="w-full border border-gray-400 rounded-lg px-3 py-2 text-gray-800 bg-gray-50 outline-none focus:border-blue-600"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Add Certificate
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminCertificate;
