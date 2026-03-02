import "./Navbar.css";
import { Link, useNavigate } from "react-router-dom";
import auth from "../../config/firebase";
import React, { useEffect, useState } from "react";

function Navbar() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      setUser(currentUser); // ✅ update state properly
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await auth.signOut();
    navigate("/login");
  };

  return (
    <div className="py-5 flex justify-between items-center">
      <h2 className="text-2xl font-bold">Personal</h2>

      <div className="flex items-center">
        <Link className="px-5" to="/home">Home</Link>
        <Link className="px-5" to="/blogs">Blogs</Link>
        <Link className="px-5" to="/about">About</Link>

        {user ? (
          <button
            className="button-style hidden md:block"
            onClick={handleLogout}
          >
            Logout
          </button>
        ) : (
          <button
            className="button-style hidden md:block"
            onClick={() => navigate("/login")}
          >
            Login
          </button>
        )}
      </div>
    </div>
  );
}

export default Navbar;