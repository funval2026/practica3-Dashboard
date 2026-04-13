import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import { LayoutDashboard, LogOut } from "lucide-react";

const Navbar = () => {
  const { user, setUser, theme, toggleTheme } = useContext(UserContext);

  // si no hay usuario no muestra navbar
  if (!user) return null;

  return (
    <header className="flex justify-between items-center bg-white dark:bg-gray-800 px-6 py-4 border-b dark:border-gray-700">

      {/* LEFT */}
      <div className="flex items-center gap-2">
        <div className="bg-purple-600 text-white p-2 rounded-lg">
          <LayoutDashboard size={20} />
        </div>

        <h1 className="font-semibold text-lg text-gray-900 dark:text-white">
          SaaS Dash
        </h1>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-4">

        {/* DARK MODE TOGGLE */}
        <button
          onClick={toggleTheme}
          className="text-sm px-3 py-1 border rounded dark:text-white"
        >
          {theme === "light" ? "Dark Mode" : "Light Mode"}
        </button>

        {/* USER INFO */}
        <div className="text-right hidden sm:block">
          <p className="text-sm font-semibold text-gray-900 dark:text-white">
            {user.name}
          </p>
          <p className="text-xs text-gray-500">
            {user.role}
          </p>
        </div>

        {/* AVATAR */}
        <img
          src={user.avatar}
          alt="avatar"
          className="w-9 h-9 rounded-full border"
        />

        {/* LOGOUT */}
        <button
          onClick={() => setUser(null)}
          className="flex items-center gap-1 text-sm text-gray-600 hover:text-red-500"
        >
          <LogOut size={16} />
          <span className="hidden sm:inline">Log Out</span>
        </button>

      </div>
    </header>
  );
};

export default Navbar;