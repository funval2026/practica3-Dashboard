import { useContext } from "react";
import { UserContext } from "../context/UserContext";

const Preferences = () => {
  const { theme, toggleTheme } = useContext(UserContext);

  return (
    <button
      onClick={toggleTheme}
      className="px-4 py-2 bg-blue-800 text-white rounded-lg"
    >
      Cambiar a {theme === "light" ? "Dark 🌙" : "Light ☀️"}
    </button>
  );
};

export default Preferences;
