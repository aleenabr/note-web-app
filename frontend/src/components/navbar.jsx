import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = ({ user, setUser }) => {
  const [search, setSearch] = useState("");
  const Navigate = useNavigate();

  useEffect(() => {
    if (!user) return;
    const delay = setTimeout(() => {
      Navigate(search.trim() ? `/?search=${encodeURIComponent(search)}` : "/");
    }, 500);
    return () => clearTimeout(delay);
  }, [search, Navigate, user]);

  const HandleLogout = () => {
    localStorage.removeItem("token");
    setUser(null);
    Navigate("/login");
  };

  return (
    <nav className="bg-gray-900 p-4 text-white shadow-lg">
      <div className="container gap-2 mx-auto flex justify-between items-center">
        <Link className="whitespace-nowrap" to="/">
          Notes App
        </Link>
        {user && (
          <>
            <div>
              <input
                type="text"
                placeholder="Search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full py-2 px-4 bg-gray-700 text-white border border-gray-600  rounded-md outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-300  font-medium">
                {user.username}
              </span>
              <button
                onClick={HandleLogout}
                className="bg-red-600 rounded-md px-3 py-1 text-white hover:bg-red-700"
              >
                Logout
              </button>
            </div>
          </>
        )}
      </div>
    </nav>
  );
};
export default Navbar;
