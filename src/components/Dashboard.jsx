import { useContext, useState, useEffect } from "react";
import { UserContext } from "../context/UserContext";
import Navbar from "./Navbar";
import Preferences from "./Preferences";

export default function Dashboard() {
  const { user, theme, setTheme, setUser } = useContext(UserContext);

  const [name, setName] = useState("");

  useEffect(() => {
    if (user) setName(user.name);
  }, [user]);

  function saveChanges() {
    setUser({ ...user, name });
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white">

      <Navbar />

      <div className="px-6 py-8 max-w-6xl mx-auto">

        {/* HEADER */}
        <h1 className="text-3xl font-bold">
          Welcome back, {user.name}
        </h1>

        <p className="text-gray-500 dark:text-gray-400 mt-1 mb-8">
          Here's what's happening with your workspace today.
        </p>

        {/* GRID */}
        <div className="grid md:grid-cols-2 gap-6">

          {/* PROFILE */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm">

            <h2 className="font-semibold text-lg mb-5">
              Profile Settings
            </h2>

            <label className="text-sm text-gray-500 dark:text-gray-400">
              Display Name
            </label>

            <input
              className="w-full border border-gray-300 dark:border-gray-600 rounded-lg p-2 mt-1 mb-4 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <label className="text-sm text-gray-500 dark:text-gray-400">
              Email
            </label>

            <input
              className="w-full border border-gray-300 dark:border-gray-600 rounded-lg p-2 mt-1 mb-6 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white"
              value={user.email}
              disabled
            />

            <div className="flex justify-between items-center">

              <button
                onClick={saveChanges}
                className="bg-blue-600 hover:bg-blue-700 transition text-white px-4 py-2 rounded-lg"
              >
                Save Changes
              </button>

              <Preferences />
            </div>
          </div>

          {/* PREFERENCES */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm">

            <h2 className="font-semibold text-lg mb-5">
              App Preferences
            </h2>

            <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
              Theme Mode
            </p>

            {/* SWITCH */}
            <div className="flex bg-gray-200 dark:bg-gray-700 rounded-lg p-1 w-fit mb-6">

              <button
                onClick={() => setTheme("light")}
                className={`px-4 py-1 rounded-md text-sm transition ${
                  theme === "light"
                    ? "bg-white dark:bg-gray-900 text-black dark:text-white shadow"
                    : "text-gray-600 dark:text-gray-300"
                }`}
              >
                Light
              </button>

              <button
                onClick={() => setTheme("dark")}
                className={`px-4 py-1 rounded-md text-sm transition ${
                  theme === "dark"
                    ? "bg-gray-900 text-white shadow"
                    : "text-gray-600 dark:text-gray-300"
                }`}
              >
                Dark
              </button>
            </div>

            <button className="w-full bg-gray-100 dark:bg-gray-700 py-2 rounded-lg text-sm hover:opacity-80 transition">
              Reset to Default
            </button>

          </div>
        </div>

        {/* STATS */}
        <div className="grid md:grid-cols-3 gap-4 mt-6">

          <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Current Plan
            </p>
            <h3 className="font-semibold text-lg mt-1">
              Pro Monthly
            </h3>
          </div>

          <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Storage Used
            </p>
            <h3 className="font-semibold text-lg mt-1">
              8.4 GB / 20 GB
            </h3>
          </div>

          <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Security
            </p>
            <h3 className="font-semibold text-lg mt-1">
              Excellent
            </h3>
          </div>

        </div>

      </div>
    </div>
  );
}