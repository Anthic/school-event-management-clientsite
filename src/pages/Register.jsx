import { useState } from "react";
import lottieAnimation from "../assets/lottie/Animation - 1751226082266.json";
import Lottie from "lottie-react";
import { useNavigate } from "react-router";
import { Bounce, toast, ToastContainer } from "react-toastify";
const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    photoURL: "",
  });
  const navigate = useNavigate();
const apiUrl = import.meta.env.VITE_API_URL;
  const handleSubmitData = async (e) => {
    e.preventDefault();
    console.log(formData);
    const res = await fetch(`${apiUrl}/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const resData = await res.json();
    if (resData.ok) {
      toast.success("😎 Registration successful", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
        transition: Bounce,
        onClose : () => navigate("/login")
      });
     
      setFormData({ name: "", email: "", password: "", photoURL: "" });
    } else {
      toast.error("😥 Registration failed  ", {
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
    <div className="min-h-screen flex items-center justify-center ">
      <div className="grid grid-cols-1 md:grid-cols-2 w-full max-w-5xl bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div className="p-8 flex flex-col justify-center">
          <h2 className="text-3xl font-bold mb-6 text-center">Register</h2>
          <form className="space-y-4" onSubmit={handleSubmitData}>
            <input
              type="text"
              value={formData.name}
              required
              placeholder="Name"
              className="w-full border border-gray-300 rounded-xl p-3"
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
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
            <input
              type="text"
              value={formData.photoURL}
              required
              placeholder="Photo URL"
              className="w-full border border-gray-300 rounded-xl p-3"
              onChange={(e) =>
                setFormData({ ...formData, photoURL: e.target.value })
              }
            />
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white font-semibold py-3 rounded-xl hover:from-pink-600 hover:to-indigo-600 transition"
            >
              Register
            </button>
          </form>
        </div>
        <div className="hidden md:flex items-center justify-center bg-gradient-to-tr from-purple-600 to-blue-600">
          <Lottie animationData={lottieAnimation} className="w-full max-w-md" />
        </div>
      </div>
        
    </div>
  );
};

export default Register;
