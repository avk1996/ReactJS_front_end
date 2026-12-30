import { NavLink } from "react-router";

const NavBar = () => {
  return (
    <nav>
      <ul className="mt-1 mr-1 ml-1 flex flex-row justify-evenly bg-green-100 text-white duration-300 ease-in-out">
        <li className="p-1.5 m-2 duration-300 ease-in-out bg-blue-500 rounded-xl hover:-translate-y-0.5 hover:bg-red-600">
          <NavLink to="/">Home</NavLink>
        </li>
        <li className="p-1.5 m-2 duration-300 ease-in-out bg-blue-500 rounded-xl hover:-translate-y-0.5 hover:bg-red-600">
          <NavLink to="/add_student">Add Student</NavLink>
        </li>
        <li className="p-1.5 m-2 duration-300 ease-in-out bg-blue-500 rounded-xl hover:-translate-y-0.5 hover:bg-red-600">
          <NavLink to="/about">about</NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default NavBar;
