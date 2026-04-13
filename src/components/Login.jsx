import { useState, useContext } from "react";
import { UserContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import { FaRocket } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

const Login = () => {
  const { login } = useContext(UserContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    login({
      name: "Alex Johnson",
      email,
      role: "Admin Account",
      avatar: "https://i.pravatar.cc/100",
    });

    navigate("/dashboard");
  };

  return (
    <div className="   min-h-screen flex items-center justify-center bg-gray-300">
      <div className="mt-5 w-full max-w-md">
        {/* CARD */}
        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-xl shadow-lg"
        >
          {/* HEADER */}

          {/* icono-cohete */}

          <div className="flex justify-center mb-4">
            <div className="bg-purple-100 p-3 rounded-xl">
              <FaRocket className="text-blue-600 text-xl" />
            </div>
          </div>

          <h2 className=" text-center text-4xl font-semibold text-gray-800">
            Welcome back
          </h2>

          <p className="text-center text-gray-500 text-sm mt-1 mb-6">
            Please enter your details to sign in
          </p>

          {/* EMAIL */}
          <div className="mb-4">
            <label className="text-sm text-black-600 block mb-1">Email</label>
            <input
              type="email"
              placeholder="name@company.com"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* PASSWORD */}
          <div className="mb-6">
           
            <div className="flex justify-between">
              <label className="text-sm text-gray-600 block mb-1">
                Password
              </label>
              <label className="text-sm font-bold text-blue-800 block mb-1 ">
                Forgot Password?
              </label>
            </div>

            <input
              type="password"
              placeholder="********"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className="w-full bg-blue-800 text-white py-3 rounded-lg font-medium hover:bg-blue-900 transition"
          >
            Sign In →
          </button>

          <div className="w-full text-center mt-7 ">
            <p className="text-gray-500 font-light text-sm mt-1 mb-6 ">
              OR CONTINUE WITH
            </p>

            <button
              type="button"
              className="w-full flex items-center justify-center gap-3 border border-gray-300 rounded-lg py-3 hover:bg-gray-50 transition"
            >
              <FcGoogle className="text-xl" />
              <span className="text-gray-700 font-medium">
                Sign in with Google
              </span>
            </button>

            <p className="text-center text-sm text-gray-500 mt-6">
              Don’t have an account?{" "}
              <span className="text-blue-600 font-medium cursor-pointer">
                Start free trial
              </span>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
