import React, { useEffect, useState } from "react";
import axios from "axios";
import { Award, Download, Lock } from "lucide-react";

export default function Certificates() {
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);

  /* ================= FETCH CERTIFICATES ================= */
  useEffect(() => {
    axios
      .get("http://localhost:8082/api/intern/certificates", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
        },
      })
      .then((res) => setCertificates(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  /* ================= DOWNLOAD CERTIFICATE ================= */
  const downloadCertificate = async (certificateId) => {
    try {
      const response = await axios.get(
        `http://localhost:8082/api/intern/certificates/${certificateId}/download`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("authToken")}`,
          },
          responseType: "blob", // 🔴 IMPORTANT
        }
      );

      const blob = new Blob([response.data], {
        type: "application/pdf",
      });

      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = "certificate.pdf";
      document.body.appendChild(link);
      link.click();

      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      alert("Certificate not available for download yet.");
    }
  };

  return (
    <div className="space-y-8 text-white">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-yellow-400">
          My Certificates
        </h1>
        <p className="text-gray-400">
          Download certificates after successful internship completion.
        </p>
      </div>

      {/* Loading */}
      {loading && (
        <p className="text-gray-400 text-sm">Loading certificates...</p>
      )}

      {/* Empty State */}
      {!loading && certificates.length === 0 && (
        <p className="text-gray-500 text-sm">
          No certificates available yet.
        </p>
      )}

      {/* Certificates Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {certificates.map((cert) => (
          <CertificateCard
            key={cert.id}
            cert={cert}
            onDownload={() => downloadCertificate(cert.id)}
          />
        ))}
      </div>

      {/* Note */}
      <p className="text-sm text-gray-500 text-center">
        ⚠️ Certificates are issued only after meeting progress,
        attendance, and performance criteria.
      </p>
    </div>
  );
}

/* ================= CERTIFICATE CARD ================= */

function CertificateCard({ cert, onDownload }) {
  return (
    <div className="bg-[#0c0c0c] border border-yellow-500/20 rounded-2xl p-6 flex items-center justify-between">
      <div className="flex items-start gap-4">
        <Award className="text-yellow-400 w-8 h-8" />
        <div>
          <h3 className="font-semibold text-lg">
            {cert.title}
          </h3>
          <p className="text-sm text-gray-400">
            Issued by {cert.issuedBy}
          </p>

          {cert.issuedDate && (
            <p className="text-xs text-gray-500">
              Issued on{" "}
              {new Date(cert.issuedDate).toLocaleDateString()}
            </p>
          )}
        </div>
      </div>

      {/* Action */}
      {cert.issued ? (
        <button
          onClick={onDownload}
          className="flex items-center gap-2 bg-yellow-500 text-black px-4 py-2 rounded-lg font-semibold hover:bg-yellow-400 transition"
        >
          <Download size={16} />
          Download
        </button>
      ) : (
        <div className="flex items-center gap-2 text-gray-500 text-sm">
          <Lock size={16} />
          Locked
        </div>
      )}
    </div>
  );
}
