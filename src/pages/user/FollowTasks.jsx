// src/pages/user/FollowTasks.jsx - updated
import { useState } from "react";

export default function FollowTasks({ plan }) {
  const tasks = [
    { id: 1, name: "Tech World", link: "https://instagram.com" },
    { id: 2, name: "Startup Hub", link: "https://youtube.com" },
    { id: 3, name: "Dev Talks", link: "https://x.com" },
    { id: 4, name: "AI Insider", link: "https://linkedin.com" },
    { id: 5, name: "Growth Labs", link: "https://facebook.com" },
  ];

  const [completed, setCompleted] = useState({});
  const [files, setFiles] = useState({});

  const completedCount = Object.keys(completed).length;

  const handleSubmit = (id) => {
    if (!files[id]) return alert("Upload screenshot first");
    setCompleted((p) => ({ ...p, [id]: true }));
  };

  return (
    <div>
      <div className="text-center font-bold mb-4 dark:text-white">
        Complete tasks for {plan.name} ({completedCount}/5)
      </div>

      <div className="space-y-3">
        {tasks.map((t) => (
          <div
            key={t.id}
            className="flex justify-between items-center border dark:border-gray-700 p-3 rounded dark:bg-gray-900"
          >
            <div className="dark:text-gray-300">{t.name}</div>

            <div className="flex gap-2 items-center">
              <button
                onClick={() => window.open(t.link, "_blank")}
                className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600 transition-colors"
              >
                Follow
              </button>

              {!completed[t.id] && (
                <>
                  <input
                    type="file"
                    onChange={(e) =>
                      setFiles((p) => ({
                        ...p,
                        [t.id]: e.target.files[0],
                      }))
                    }
                    className="dark:text-gray-300 text-sm"
                  />
                  <button
                    onClick={() => handleSubmit(t.id)}
                    className="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600 transition-colors"
                  >
                    Submit
                  </button>
                </>
              )}

              {completed[t.id] && (
                <span className="text-green-600 dark:text-green-400 font-bold">Done ✅</span>
              )}
            </div>
          </div>
        ))}
      </div>

      {completedCount === 5 && (
        <div className="mt-4 text-center text-green-600 dark:text-green-400 font-bold">
          🎉 Plan Activated!
        </div>
      )}
    </div>
  );
}