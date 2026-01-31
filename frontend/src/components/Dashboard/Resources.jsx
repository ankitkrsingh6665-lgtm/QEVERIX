import React from "react";
import { BookOpen, Video, FileText, ExternalLink } from "lucide-react";

const dummyResources = [
  {
    id: 1,
    title: "Spring Boot REST API Guide",
    type: "Document",
    author: "QEVRIX Mentor",
    url: "#",
    icon: FileText,
  },
  {
    id: 2,
    title: "React Hooks Deep Dive",
    type: "Video",
    author: "QEVRIX Mentor",
    url: "#",
    icon: Video,
  },
  {
    id: 3,
    title: "Microservices Architecture Basics",
    type: "Article",
    author: "QEVRIX Team",
    url: "#",
    icon: BookOpen,
  },
  {
    id: 4,
    title: "JWT Authentication Explained",
    type: "Video",
    author: "QEVRIX Mentor",
    url: "#",
    icon: Video,
  },
];

export default function Resources() {
  return (
    <div className="space-y-8">

      {/* Header */}
      <div>
        <h1 className="text-xl font-semibold text-qx-text">
          Learning Resources
        </h1>
        <p className="text-sm text-qx-textSecondary">
          Curated materials shared by mentors to support your internship
        </p>
      </div>

      {/* Resources Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {dummyResources.map((res) => (
          <ResourceCard key={res.id} resource={res} />
        ))}
      </div>

      {/* Footer Note */}
      <p className="text-xs text-qx-textMuted text-center">
        New resources are added regularly by mentors
      </p>
    </div>
  );
}

/* ---------- Resource Card ---------- */

function ResourceCard({ resource }) {
  const Icon = resource.icon;

  return (
    <div className="bg-qx-card border border-qx-border rounded-xl p-6
      flex flex-col justify-between transition
      hover:border-qx-primary">

      <div>
        <div className="flex items-center gap-2 mb-3">
          <Icon className="w-4 h-4 text-qx-primary" />
          <span className="text-xs uppercase tracking-wide text-qx-textMuted">
            {resource.type}
          </span>
        </div>

        <h3 className="font-medium text-qx-text mb-1">
          {resource.title}
        </h3>

        <p className="text-xs text-qx-textSecondary">
          By {resource.author}
        </p>
      </div>

      <a
        href={resource.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 flex items-center justify-center gap-2
          px-4 py-2 rounded-lg text-sm font-medium
          bg-qx-primary text-white
          hover:bg-qx-primaryDark transition"
      >
        <ExternalLink size={14} />
        Open Resource
      </a>
    </div>
  );
}
