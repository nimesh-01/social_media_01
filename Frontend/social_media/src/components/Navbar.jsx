import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { PlusCircle, User, LogOut } from "lucide-react";
import axios from "axios";

const Navbar = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const getCookie = (name) => {
    const match = document.cookie.match(
      new RegExp("(^| )" + name + "=([^;]+)")
    );
    return match ? decodeURIComponent(match[2]) : null;
  };

  useEffect(() => {
    const loggedIn = !!getCookie("token");
    console.log("Token exists?", loggedIn);
    setIsLoggedIn(loggedIn);
    console.log("islogedin");
  }, []);

  const handleLogout = async () => {
    try {
      await axios.get(
        `${import.meta.env.VITE_API_URL || "http://localhost:3000"}/api/logout`,
        { withCredentials: true }
      );
      setIsLoggedIn(false);
      navigate("/login");
    } catch (err) {
      console.error("Logout failed:", err.message);
    }
  };

  if (isLoggedIn) {
    return null;
  }

  return (
    <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center h-14 z-50 bg-[#D3D9D4] border-t border-[#748D92] shadow-[0_-2px_4px_rgba(0,0,0,0.1)]">
      <Link to="/" style={{ color: pathname === "/" ? "#124E66" : "#2E3944" }}>
        <User size={24} />
      </Link>

      <Link
        to="/post"
        style={{ color: pathname === "/post" ? "#124E66" : "#2E3944" }}
      >
        <PlusCircle size={24} />
      </Link>

      <button onClick={handleLogout} style={{ color: "#124E66" }}>
        <LogOut size={24} />
      </button>
    </nav>
  );
};

export default Navbar;
