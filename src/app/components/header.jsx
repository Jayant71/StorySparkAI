import { Link } from "react-router";
import Avatar from "./avatar";

export default function Header() {
  return (
    <header className="flex flex-row bg-white shadow p-4 items-center">
      <div flex className="flex flex-row items-center flex-grow">
        {/* Conical hat SVG */}
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="mr-4"
        >
          <ellipse cx="20" cy="34" rx="14" ry="4" fill="#ff6c48" />
          <polygon
            points="20,4 36,34 4,34"
            fill="#f04c00"
            stroke="#f04c00"
            strokeWidth="2"
          />
        </svg>
        <h2 className="text-3xl text-orange-600 mr-4 luckiest-guy-regular">
          STORYSPARKAI
        </h2>
      </div>
      <div className="mr-6">
        <nav className="flex flex-row gap-6">
          <Link
            to="/dashboard"
            className="text-gray-700 hover:text-orange-600 font-medium"
          >
            Dashboard
          </Link>
          <Link
            to="#"
            className="text-gray-700 hover:text-orange-600 font-medium"
          >
            About
          </Link>
        </nav>
      </div>
      <div className="flex flex-row items-center">
        <Avatar size={40} />
      </div>
    </header>
  );
}
