import React from "react";
import { CalendarCheck } from "lucide-react";

export default function AttendancePanel() {
  // Dummy data (UI phase)
  const attendance = {
    percentage: 96,
    present: 22,
    absent: 1,
    late: 2,
  };

  return (
    <div className="bg-[#0c0c0c] border border-yellow-500/20 rounded-2xl p-6 text-white">

      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <CalendarCheck className="text-yellow-400" />
        <h3 className="font-semibold text-lg">
          Attendance
        </h3>
      </div>

      {/* Percentage */}
      <div className="flex items-end gap-3 mb-4">
        <div className="text-3xl font-bold text-yellow-400">
          {attendance.percentage}%
        </div>
        <div className="text-xs text-gray-400">
          Last 30 days
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-800 rounded-full h-2 mb-4">
        <div
          className="bg-yellow-500 h-2 rounded-full"
          style={{ width: `${attendance.percentage}%` }}
        />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 text-sm">
        <div>
          <p className="text-gray-400">Present</p>
          <p className="font-semibold">{attendance.present}</p>
        </div>
        <div>
          <p className="text-gray-400">Absent</p>
          <p className="font-semibold">{attendance.absent}</p>
        </div>
        <div>
          <p className="text-gray-400">Late</p>
          <p className="font-semibold">{attendance.late}</p>
        </div>
      </div>

    </div>
  );
}
