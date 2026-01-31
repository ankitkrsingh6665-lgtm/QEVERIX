import React, { useEffect, useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Edit3,
  Save,
  User,
  GraduationCap,
  Briefcase,
  FileText,
} from "lucide-react";

export default function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  /* =======================
     GET INTERN PROFILE
     ======================= */
  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("authToken");
      if (!token) throw new Error("Token missing");

      const res = await fetch(
        "http://localhost:8082/api/intern/profile",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (!res.ok) throw new Error("Failed to load profile");

      const data = await res.json();
      setProfile(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  /* =======================
     INPUT CHANGE
     ======================= */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  /* =======================
     UPDATE PROFILE
     ======================= */
  const handleSave = async () => {
    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const token = localStorage.getItem("authToken");

      const res = await fetch(
        "http://localhost:8082/api/intern/profile",
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(profile),
        }
      );

      if (!res.ok) throw new Error("Update failed");

      const updated = await res.json();
      setProfile(updated);
      setIsEditing(false);
      setSuccess("Profile updated successfully");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  /* =======================
     RESUME UPLOAD
     ======================= */
  const handleResumeUpload = async (file) => {
    if (!file) return;

    try {
      setError("");
      setSuccess("");

      const token = localStorage.getItem("authToken");
      const formData = new FormData();
      formData.append("file", file); // backend expects "file"

      const res = await fetch(
        "http://localhost:8082/api/intern/profile/resume",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        }
      );

      if (!res.ok) throw new Error("Resume upload failed");

      const resumePath = await res.text();

      setProfile((prev) => ({
        ...prev,
        resumeUrl: resumePath,
      }));

      setSuccess("Resume uploaded successfully");
    } catch (err) {
      setError(err.message);
    }
  };

  /* =======================
     UI STATES
     ======================= */
  if (loading) {
    return (
      <div className="bg-black min-h-screen flex items-center justify-center text-gray-400">
        Loading profile...
      </div>
    );
  }

  if (!profile) return null;

  /* =======================
     MAIN UI
     ======================= */
  return (
    <div className="bg-black min-h-screen p-6">
      <div className="max-w-5xl mx-auto bg-[#0c0c0c] border border-yellow-500/20 rounded-2xl shadow p-8 text-gray-200">

        {success && (
          <p className="mb-4 text-green-400 font-semibold">{success}</p>
        )}
        {error && (
          <p className="mb-4 text-red-400 font-semibold">{error}</p>
        )}

        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center border-b border-yellow-500/20 pb-6 mb-8">
          <div className="flex items-center gap-5">
            <img
              src={profile.profilePic}
              alt="profile"
              className="w-24 h-24 rounded-full border-2 border-yellow-400"
            />
            <div>
              <h1 className="text-2xl font-bold flex items-center gap-2">
                <User size={18} className="text-yellow-400" />
                {profile.name}
              </h1>
              <p className="text-gray-400 flex items-center gap-2">
                <Briefcase size={14} /> {profile.role}
              </p>
            </div>
          </div>

          <button
            disabled={saving}
            onClick={isEditing ? handleSave : () => setIsEditing(true)}
            className={`mt-4 md:mt-0 px-5 py-2 rounded-lg font-semibold text-sm transition
              ${
                isEditing
                  ? "bg-green-600 hover:bg-green-700"
                  : "bg-yellow-500 hover:bg-yellow-600 text-black"
              }`}
          >
            {saving ? "Saving..." : isEditing ? "Save Changes" : "Edit Profile"}
          </button>
        </div>

        {/* BASIC INFO */}
        <Section title="Basic Information">
          <Field label="Email" icon={<Mail size={14} />}>
            <InputField name="email" value={profile.email} onChange={handleChange} editing={isEditing} />
          </Field>

          <Field label="Phone" icon={<Phone size={14} />}>
            <InputField name="phone" value={profile.phone} onChange={handleChange} editing={isEditing} />
          </Field>

          <Field label="Location" icon={<MapPin size={14} />}>
            <InputField name="location" value={profile.location} onChange={handleChange} editing={isEditing} />
          </Field>
        </Section>

        {/* ABOUT */}
        <Section title="About">
          {isEditing ? (
            <textarea
              name="about"
              value={profile.about || ""}
              onChange={handleChange}
              rows={4}
              className="w-full bg-[#111] border border-yellow-500/20 p-3 rounded-lg text-gray-200"
            />
          ) : (
            <p className="text-gray-300">{profile.about}</p>
          )}
        </Section>

        {/* SKILLS */}
        <Section title="Skills">
          {isEditing ? (
            <input
              name="skills"
              value={profile.skills || ""}
              onChange={handleChange}
              className="w-full bg-[#111] border border-yellow-500/20 p-3 rounded-lg text-gray-200"
            />
          ) : (
            <div className="flex flex-wrap gap-2">
              {profile.skills?.split(",").map((s, i) => (
                <span
                  key={i}
                  className="bg-yellow-500/10 text-yellow-400 px-3 py-1 rounded-full text-sm"
                >
                  {s.trim()}
                </span>
              ))}
            </div>
          )}
        </Section>

        {/* RESUME */}
        <Section title="Resume">
          <label className="text-sm font-semibold text-gray-300 mb-2 block">
            Upload Resume (PDF)
          </label>

          <input
            type="file"
            accept=".pdf"
            onChange={(e) => handleResumeUpload(e.target.files[0])}
            className="text-sm text-gray-300"
          />

          {profile.resumeUrl && (
            <p className="text-green-400 mt-2">✅ Resume uploaded</p>
          )}
        </Section>
      </div>
    </div>
  );
}

/* =======================
   HELPERS
   ======================= */

function Section({ title, children }) {
  return (
    <div className="mb-8">
      <h3 className="text-lg font-semibold text-yellow-400 mb-4 flex items-center gap-2">
        <FileText size={16} /> {title}
      </h3>
      <div className="grid gap-4">{children}</div>
    </div>
  );
}

function Field({ label, icon, children }) {
  return (
    <div>
      <label className="text-sm text-gray-400 flex items-center gap-2 mb-1">
        {icon} {label}
      </label>
      {children}
    </div>
  );
}

function InputField({ name, value, onChange, editing }) {
  return editing ? (
    <input
      name={name}
      value={value || ""}
      onChange={onChange}
      className="w-full bg-[#111] border border-yellow-500/20 p-2 rounded text-gray-200"
    />
  ) : (
    <p className="text-gray-300">{value}</p>
  );
}
