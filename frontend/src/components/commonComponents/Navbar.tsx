import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <nav className="flex items-center justify-between px-6 py-4 shadow-md bg-white">

      {/* LOGO SECTION */}
      <div className="flex items-center gap-3">

        {/* SVG LOGO */}
        <svg
          width="40"
          height="40"
          viewBox="0 0 300 220"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="diagonalLines"
              width="8"
              height="8"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(135)"
            >
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="8"
                stroke="#d9b16b"
                strokeWidth="3"
              />
            </pattern>
          </defs>

          {/* Left Pillar */}
          <path
            d="M40 180 L40 80 L95 35 L110 50 L80 80 L80 180 Z"
            fill="#d9a64a"
          />

          {/* House Outline */}
          <path
            d="M105 180
               L105 75
               L170 20
               L260 95
               L260 180
               L220 180
               L220 95
               L170 55
               L145 75
               L145 180 Z"
            fill="#d9a64a"
          />

          {/* Inner striped area */}
          <path
            d="M145 95
               L170 70
               L220 110
               L220 180
               L145 180 Z"
            fill="url(#diagonalLines)"
          />

          {/* H shape */}
          <rect x="155" y="95" width="18" height="85" fill="#d9a64a" />
          <rect x="155" y="120" width="45" height="18" fill="#d9a64a" />
          <rect x="182" y="95" width="18" height="85" fill="#d9a64a" />
        </svg>

        {/* BRAND NAME */}
        <h1 className="text-2xl font-bold text-blue-600">
          EstateHub
        </h1>
      </div>

      {/* NAV LINKS */}
      <div className="flex items-center gap-6">

        <Link to="/" className="hover:text-blue-600">
          Home
        </Link>

        <Link to="/properties" className="hover:text-blue-600">
          Properties
        </Link>

        <Link to="/agent" className="hover:text-blue-600">
          Agents
        </Link>

        {/* LOGIN */}
        <button
          onClick={() => navigate("/login")}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg cursor-pointer"
        >
          Login
        </button>

        {/* REGISTER */}
        <button
          onClick={() => navigate("/register")}
          className="bg-green-600 text-white px-4 py-2 rounded-lg cursor-pointer"
        >
          Register
        </button>

      </div>
    </nav>
  );
};

export default Navbar;