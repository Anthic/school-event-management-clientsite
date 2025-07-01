import { Link, NavLink } from "react-router";
import logo from "../assets/logo.jpeg";
import useAuth from "../context/useAuth";

const NavBar = () => {
  const { user, logout } = useAuth();
  const links = (
    <>
      <li>
        <NavLink to={"/"}>Home</NavLink>
      </li>
      <li>
        <NavLink to={"/events"}>Events</NavLink>
      </li>
      <li>
        <NavLink to={"/addevent"}>Add Event</NavLink>
      </li>
      <li>
        <NavLink to={"/myevent"}>My Event</NavLink>
      </li>
    </>
  );
  const handleLogout = () => {
    logout();
  };
  return (
    <div className="navbar  w-11/12 mx-auto py-4">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {links}
          </ul>
        </div>
        <div className="flex gap-3 justify-center items-center">
          <img src={logo} alt="" className="w-16 h-16 object-cover" />
          <h1 className="text-xl font-bold text-white">School Event Management</h1>
        </div>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 text-lg font-semibold text-white ">{links}</ul>
      </div>
      <div className="navbar-end gap-3">
        {user ? (
          <>
            <div className="flex items-center gap-2">
              {user.photoURL && (
                <img
                  src={user.photoURL}
                  alt={user.name}
                  className="w-8 h-8 rounded-full object-cover border"
                />
              )}
              <span className="font-semibold">{user.name}</span>
            </div>
            <button
              onClick={handleLogout}
              className="btn bg-gradient-to-tr from-purple-600 to-blue-600 text-white rounded-lg px-4 py-2"
            >
              LogOut
            </button>
          </>
        ) : (
          <Link
            to={"/login"}
            className="btn bg-gradient-to-tr from-purple-600 to-blue-600  text-white rounded-lg px-4 py-2"
          >
            Sign in
          </Link>
        )}
      </div>
    </div>
  );
};

export default NavBar;
