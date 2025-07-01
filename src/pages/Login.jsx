import { useState } from "react";
import lottieAnimationlogin from "../assets/lottie/login.json";
import Lottie from "lottie-react";
import { Link, useNavigate } from "react-router-dom";
import { Bounce, toast } from "react-toastify";
import useAuth from "../context/useAuth";
import { useLocation } from "react-router-dom";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const location = useLocation();
  const apiUrl = import.meta.env.VITE_API_URL;
  const handleSubmitDataLogin = async (e) => {
    e.preventDefault();

    const log = await fetch(`${apiUrl}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const logData = await log.json();
    if (logData.ok) {
      login(logData.user, logData.token);
      toast.success("😎 Login successful ", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
        transition: Bounce,
      });

      setFormData({ email: "", password: "" });
      const from = location.state?.from?.pathname || "/";
      navigate(from, { replace: true });
    } else {
      toast.error("😥 Login failed ", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,

        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
        transition: Bounce,
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="grid grid-cols-1 md:grid-cols-2 w-full max-w-5xl bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div className="p-8 flex flex-col justify-center">
          <h2 className="text-3xl font-bold mb-6 text-center">Login</h2>
          <form className="space-y-4" onSubmit={handleSubmitDataLogin}>
            <input
              type="email"
              value={formData.email}
              required
              placeholder="Email"
              className="w-full border border-gray-300 rounded-xl p-3"
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
            <input
              type="password"
              value={formData.password}
              required
              placeholder="Password"
              className="w-full border border-gray-300 rounded-xl p-3"
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
            />

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white font-semibold py-3 rounded-xl hover:from-pink-600 hover:to-indigo-600 transition"
            >
              login
            </button>
          </form>
          <div className="flex justify-center items-center mt-4">
            <p className="text-gray-500">
              Don't have an account?{" "}
              <Link
                to={"/register"}
                className="font-bold text-blue-500 hover:text-blue-700"
              >
                Registration Please
              </Link>
            </p>
          </div>
        </div>
        <div className="hidden md:flex items-center justify-center bg-gradient-to-tr from-purple-600 to-blue-600">
          <Lottie
            animationData={lottieAnimationlogin}
            className="w-full max-w-md"
          />
        </div>
      </div>
    </div>
  );
};

export default Login;
