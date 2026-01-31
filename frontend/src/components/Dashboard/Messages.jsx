import React, { useState } from "react";

export default function Messages() {
  const [messages, setMessages] = useState([
    { from: "mentor", text: "Hey Ankit, how’s your project progress?" },
    { from: "intern", text: "Almost done, sir! Working on the dashboard now." },
  ]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (input.trim()) {
      setMessages([...messages, { from: "intern", text: input }]);
      setInput("");
    }
  };

  return (
    <div className="bg-gray-900 text-white flex h-[80vh] rounded-xl overflow-hidden border border-yellow-500/30 shadow-lg">
      {/* Sidebar */}
      <div className="w-1/4 bg-gray-800 border-r border-gray-700 p-4">
        <h2 className="text-xl font-semibold text-yellow-500 mb-4">Mentors</h2>
        <ul className="space-y-3">
          <li className="p-2 bg-gray-700 rounded-lg cursor-pointer hover:bg-yellow-600">
            <span className="font-medium">Mr. Sharma (Java)</span>
          </li>
          <li className="p-2 bg-gray-700 rounded-lg cursor-pointer hover:bg-yellow-600">
            <span className="font-medium">Ms. Nidhi (Frontend)</span>
          </li>
        </ul>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        <div className="flex-1 p-6 overflow-y-auto space-y-3">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${
                msg.from === "intern" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`px-4 py-2 rounded-lg max-w-xs ${
                  msg.from === "intern"
                    ? "bg-yellow-500 text-gray-900"
                    : "bg-gray-700"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        {/* Input Section */}
        <div className="p-4 bg-gray-800 border-t border-gray-700 flex">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Type your message..."
            className="flex-1 bg-gray-700 rounded-lg p-2 text-white outline-none border border-gray-600"
          />
          <button
            onClick={sendMessage}
            className="ml-3 bg-yellow-500 hover:bg-yellow-400 text-gray-900 px-4 py-2 rounded-lg font-semibold transition"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
