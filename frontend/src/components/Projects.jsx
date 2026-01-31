import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔗 Change this to your backend API endpoint
  const API_URL = "http://localhost:8080/api/projects"; 

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await axios.get(API_URL);
        setProjects(res.data);
      } catch (err) {
        console.error("Error fetching projects:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  const handleBuy = (projectId) => {
    // redirect to payment or project detail page
    window.location.href = `/payment?projectId=${projectId}`;
  };

  return (
    <section className="bg-black text-white py-16 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-yellow-500 mb-4">
          Ready-Made Projects
        </h2>
        <p className="text-gray-400 mb-12">
          Explore high-quality, ready-to-use software projects crafted for real-world impact.
        </p>

        {loading ? (
          <p className="text-gray-400">Loading projects...</p>
        ) : projects.length === 0 ? (
          <p className="text-gray-400">No projects available right now.</p>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((p) => (
              <div
                key={p.id}
                className="bg-gray-900 border border-yellow-500/40 rounded-2xl p-6 shadow-lg hover:shadow-yellow-500/30 hover:scale-105 transition-all duration-300"
              >
                <img
                  src={p.imageUrl || "/default-project.jpg"}
                  alt={p.title}
                  className="rounded-lg mb-4 w-full h-40 object-cover"
                />
                <h3 className="text-xl font-semibold mb-3 text-yellow-400">
                  {p.title}
                </h3>
                <p className="text-gray-300 text-sm mb-4 line-clamp-3">
                  {p.description}
                </p>
                <div className="flex flex-wrap justify-center gap-2 mb-4">
                  {p.tags?.map((tag, i) => (
                    <span
                      key={i}
                      className="text-xs bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="text-yellow-400 font-semibold mb-4">
                  ₹{p.price || "N/A"}
                </p>
                <button
                  onClick={() => handleBuy(p.id)}
                  className="px-6 py-2 bg-yellow-500 text-black font-semibold rounded-lg shadow-md hover:bg-yellow-400 transition-all duration-300"
                >
                  🛒 Buy Now
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
