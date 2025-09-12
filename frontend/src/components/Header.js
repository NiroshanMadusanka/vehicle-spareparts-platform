import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  // TODO: Add auth state check
  const isLoggedIn = false; // Placeholder

  return (
    <header className="bg-gray-800 text-white py-3 px-5">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        <div className="text-2xl font-bold">
          <Link to="/" className="text-white no-underline">
            SpareZone
          </Link>
          <br />
          <small className="text-xs">Sri Lanka’s Online Hub for Genuine</small>
        </div>
        <nav>
          <ul className="flex gap-4 list-none m-0 p-0">
            <li>
              <Link
                to="/"
                className="text-white no-underline px-4 py-2 rounded-full bg-gray-700 hover:bg-gray-600 transition duration-300"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/products"
                className="text-white no-underline px-4 py-2 rounded-full bg-gray-700 hover:bg-gray-600 transition duration-300"
              >
                Products
              </Link>
            </li>
            <li>
              <Link
                to="/cart"
                className="text-white no-underline px-4 py-2 rounded-full bg-gray-700 hover:bg-gray-600 transition duration-300"
              >
                Cart
              </Link>
            </li>
            {isLoggedIn ? (
              <li>
                <Link
                  to="/profile"
                  className="text-white no-underline px-4 py-2 rounded-full bg-gray-700 hover:bg-gray-600 transition duration-300"
                >
                  Profile
                </Link>
              </li>
            ) : (
              <>
                <li>
                  <Link
                    to="/login"
                    className="text-white no-underline px-4 py-2 rounded-full bg-gray-700 hover:bg-gray-600 transition duration-300"
                  >
                    Login
                  </Link>
                </li>
                {/* <li>
                  <Link
                    to="/register"
                    className="text-white no-underline px-4 py-2 rounded-full bg-gray-700 hover:bg-gray-600 transition duration-300"
                  >
                    Register
                  </Link>
                </li> */}
              </>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
