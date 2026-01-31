import React, { useEffect, useState } from "react";
import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client";

export default function AdminNotifications() {
  const [form, setForm] = useState({ title: "", message: "" });
  const [notifications, setNotifications] = useState([]);
  const [status, setStatus] = useState("");
  const [client, setClient] = useState(null); // stomp client instance

  // ===========================
  //  FETCH OLD NOTIFICATIONS
  // ===========================
  const loadNotifications = async () => {
    try {
      const res = await fetch("http://localhost:8087/api/v1/notifications/all");
      const data = await res.json();
      if (Array.isArray(data)) setNotifications(data);
    } catch (e) {
      console.log("Fetch error:", e);
    }
  };

  // ===========================
  //  CONNECT WEBSOCKET
  // ===========================
  const connectWebSocket = () => {
    const socket = new SockJS("http://localhost:8087/ws");

    const stompClient = new Client({
      webSocketFactory: () => socket,
      debug: (str) => console.log("[STOMP]", str),
      reconnectDelay: 5000, // auto reconnect
      onConnect: () => {
        console.log("WebSocket Connected");

        // Subscribe to notifications
        stompClient.subscribe("/topic/notifications", (message) => {
          const body = JSON.parse(message.body);
          setNotifications((prev) => [body, ...prev]);
        });
      },
      onStompError: (frame) => {
        console.error("Broker error:", frame.headers["message"], frame.body);
      },
      onWebSocketError: (evt) => console.error("WebSocket error:", evt),
      onWebSocketClose: (evt) => console.log("WebSocket closed:", evt),
    });

    stompClient.activate(); // Activate the client
    setClient(stompClient); // save client instance to state
  };

  // ===========================
  //  FORM CHANGE
  // ===========================
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ===========================
  //  POST NOTIFICATION
  // ===========================
  const submitNotification = async (e) => {
    e.preventDefault();
    setStatus("Posting...");

    try {
      const res = await fetch("http://localhost:8087/api/v1/notifications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus("✅ Notification Posted Successfully!");
        setForm({ title: "", message: "" });
      } else {
        setStatus("❌ " + JSON.stringify(data));
      }
    } catch (err) {
      console.log("Post error:", err);
      setStatus("⚠ Server not responding");
    }

    setTimeout(() => setStatus(""), 3000);
  };

  // ===========================
  //  INITIAL LOAD
  // ===========================
  useEffect(() => {
    loadNotifications();
    connectWebSocket();

    // Cleanup on unmount
    return () => {
      if (client) client.deactivate();
    };
  }, []); // only once on mount

  return (
    <div className="w-full min-h-screen bg-gray-900 text-white p-8">
      <h1 className="text-3xl font-bold mb-6">Admin Notifications</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* ================= FORM ================= */}
        <div className="w-full p-6 bg-gray-800 rounded-xl shadow-lg border border-gray-700">
          <h2 className="text-xl font-semibold mb-4">Post New Notification</h2>

          {status && <p className="mb-3 text-yellow-400 font-semibold">{status}</p>}

          <form className="space-y-4" onSubmit={submitNotification}>
            <input
              type="text"
              name="title"
              placeholder="Notification Title"
              value={form.title}
              onChange={handleChange}
              className="w-full p-3 rounded bg-gray-700 border border-gray-600 outline-none"
              required
            />

            <textarea
              name="message"
              placeholder="Notification Message"
              rows={4}
              value={form.message}
              onChange={handleChange}
              className="w-full p-3 rounded bg-gray-700 border border-gray-600 outline-none"
              required
            ></textarea>

            <button
              type="submit"
              className="w-full bg-yellow-500 hover:bg-yellow-600 transition p-3 rounded font-bold text-black"
            >
              Publish Notification
            </button>
          </form>
        </div>

        {/* ================= LIST ================= */}
        <div className="w-full p-6 bg-gray-800 rounded-xl shadow-lg border border-gray-700">
          <h2 className="text-xl font-semibold mb-4">Live Notifications (Real-Time)</h2>

          <div className="space-y-4 max-h-[500px] overflow-y-auto">
            {notifications.length === 0 && <p className="text-gray-400">No notifications yet...</p>}

            {notifications.map((n) => (
              <div key={n.id} className="p-4 bg-gray-700 rounded-lg border border-gray-600">
                <h3 className="text-lg font-bold text-yellow-400">{n.title}</h3>
                <p className="text-gray-300">{n.message}</p>
                <p className="text-gray-400 text-sm mt-1">{new Date(n.createdAt).toLocaleString()}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
