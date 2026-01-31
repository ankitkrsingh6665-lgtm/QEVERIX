import React from "react";
import { Bell, Info, AlertTriangle, CheckCircle } from "lucide-react";

const dummyNotifications = [
  {
    id: 1,
    type: "info",
    title: "Welcome to SoftAura Internship",
    message:
      "Your internship has officially started. Complete weekly tasks on time to unlock certificate.",
    time: "Today • 10:30 AM",
  },
  {
    id: 2,
    type: "warning",
    title: "Task Deadline Reminder",
    message:
      "Week 2 task deadline is approaching. Please submit before 18 Aug 2026.",
    time: "Yesterday • 6:00 PM",
  },
  {
    id: 3,
    type: "success",
    title: "Task Reviewed",
    message:
      "Your Week 1 task has been reviewed. Score: 8/10. Good job!",
    time: "2 days ago",
  },
];

export default function Notifications() {
  return (
    <div className="space-y-8 text-white">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-yellow-400 flex items-center gap-2">
          <Bell className="w-6 h-6" />
          Notifications
        </h1>
        <p className="text-gray-400">
          Important updates, announcements, and task alerts.
        </p>
      </div>

      {/* Notification List */}
      <div className="space-y-4">
        {dummyNotifications.map((n) => (
          <NotificationCard key={n.id} notification={n} />
        ))}
      </div>

      {/* Footer Note */}
      <p className="text-sm text-gray-500 text-center">
        ⚠️ Notifications are system-generated. Please check regularly.
      </p>
    </div>
  );
}

/* ---------- Notification Card ---------- */

function NotificationCard({ notification }) {
  const typeConfig = {
    info: {
      icon: <Info className="text-blue-400" />,
      border: "border-blue-500/30",
    },
    warning: {
      icon: <AlertTriangle className="text-yellow-400" />,
      border: "border-yellow-500/30",
    },
    success: {
      icon: <CheckCircle className="text-green-400" />,
      border: "border-green-500/30",
    },
  };

  const { icon, border } = typeConfig[notification.type];

  return (
    <div
      className={`bg-[#0c0c0c] border ${border} rounded-2xl p-5 flex gap-4`}
    >
      <div className="mt-1">{icon}</div>

      <div className="flex-1">
        <h3 className="font-semibold">{notification.title}</h3>
        <p className="text-sm text-gray-400 mt-1">
          {notification.message}
        </p>
        <p className="text-xs text-gray-500 mt-2">
          {notification.time}
        </p>
      </div>
    </div>
  );
}
