import React, { useState, useEffect } from 'react';
import { useForm } from "react-hook-form";
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';
<<<<<<< HEAD
const API_URLS = import.meta.env.REACT_APP_API_URL;
=======
const backendUrl = import.meta.env.VITE_BACKEND_URL;
>>>>>>> 2ee1042820c7205786467d9dc5e933cb23e61890

const getCookie = (name) => {
  const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
  return match ? match[2] : null;
};

const Register = () => {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors }, setError } = useForm();
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const registerHandler = async (user) => {
    try {
<<<<<<< HEAD
      setIsSubmitting(true);
      const API_URL = API_URLS || 'http://localhost:3000';
      
      await axios.post(`${API_URL}/api/register`, user, {
=======
      await axios.post(`${backendUrl}/api/register`, user, {
>>>>>>> 2ee1042820c7205786467d9dc5e933cb23e61890
        withCredentials: true
      });

      toast.success("Registered Successfully", { autoClose: 800 });
      navigate('/login');
    } catch (error) {
      if (error.response) {
        const { status, data } = error.response;
        if (status === 409 && data?.field && data?.message) {
          setError(data.field, { type: "manual", message: data.message });
        } else {
          toast.error(data?.message || "Registration failed");
        }
      } else {
        toast.error("Network error. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const token = getCookie('token');
    if (token) navigate('/');
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#D3D9D4] p-4">
      <form
        onSubmit={handleSubmit(registerHandler)}
        className="w-full max-w-md bg-[#2E3944] rounded-xl shadow-md px-8 py-10 flex flex-col gap-6"
      >
        <h2 className="text-3xl font-bold text-center text-[#124E66]">Register</h2>

        <div className="flex gap-2">
          <div className="w-1/2">
            <input
              {...register("fname", { required: "First name is required" })}
              className="w-full border border-[#748D92] bg-[#D3D9D4] text-[#212A31] rounded px-3 py-2 outline-none focus:ring-2 focus:ring-[#124E66]"
              placeholder="First Name"
            />
            {errors.fname && <small className="text-red-400">{errors.fname.message}</small>}
          </div>
          <div className="w-1/2">
            <input
              {...register("lname", { required: "Last name is required" })}
              className="w-full border border-[#748D92] bg-[#D3D9D4] text-[#212A31] rounded px-3 py-2 outline-none focus:ring-2 focus:ring-[#124E66]"
              placeholder="Last Name"
            />
            {errors.lname && <small className="text-red-400">{errors.lname.message}</small>}
          </div>
        </div>

        <div>
          <input
            {...register("username", { required: "Username is required" })}
            className="w-full border border-[#748D92] bg-[#D3D9D4] text-[#212A31] rounded px-3 py-2 outline-none focus:ring-2 focus:ring-[#124E66]"
            placeholder="Username"
          />
          {errors.username && <small className="text-red-400">{errors.username.message}</small>}
        </div>

        <div>
          <input
            {...register("email_id", { 
              required: "Email is required",
              pattern: { value: /^\S+@\S+$/i, message: "Invalid email address" }
            })}
            type="email"
            className="w-full border border-[#748D92] bg-[#D3D9D4] text-[#212A31] rounded px-3 py-2 outline-none focus:ring-2 focus:ring-[#124E66]"
            placeholder="Email ID"
          />
          {errors.email_id && <small className="text-red-400">{errors.email_id.message}</small>}
        </div>

        <div className="relative">
          <input
            {...register("password", { 
              required: "Password is required",
              minLength: { value: 6, message: "Password must be at least 6 characters" }
            })}
            type={showPassword ? "text" : "password"}
            className="w-full border border-[#748D92] bg-[#D3D9D4] text-[#212A31] rounded px-3 py-2 pr-10 outline-none focus:ring-2 focus:ring-[#124E66]"
            placeholder="Password"
          />
          <button
            type="button"
            onClick={() => setShowPassword(prev => !prev)}
            className="absolute right-3 top-2.5 text-lg focus:outline-none"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? "👁️" : "🙈"}
          </button>
          {errors.password && <small className="text-red-400">{errors.password.message}</small>}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className={`bg-[#124E66] text-white py-2 rounded font-semibold transition ${
            isSubmitting ? "opacity-50 cursor-not-allowed" : "hover:bg-[#2E3944]"
          }`}
        >
          {isSubmitting ? "Registering..." : "Register"}
        </button>

        <p className="text-sm text-center text-[#D3D9D4]">
          Already have an account?{" "}
          <Link to="/login" className="text-[#748D92] font-medium hover:underline">Login</Link>
        </p>
      </form>
    </div>
  );
};

export default Register;
