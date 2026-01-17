import React from "react";
import { Link, NavLink } from "react-router";

const Hearder = () => {
  return (
    <div className="flex items-center justify-center py-8">
      <ul className="flex items-center space-x-6 nav-link text-base">
        <li>
          <Link to="/">
            <a href="">Home</a>
          </Link>
        </li>
        <li>
          <Link to="/about">
            <a href="">About Us</a>
          </Link>
        </li>
        <li>
          {/* <Link to="/services">
              <a href="">Services</a>
            </Link> */}

          <NavLink
            to="/services"
            className={({ isActive }) => (isActive ? "text-red-500" : "")}
          >
            Services
          </NavLink>
        </li>
        <li>
          {/* <Link to="/gallery">
              <a href="">Gallery</a>
            </Link> */}

          <NavLink
            to="/gallery"
            className={({ isActive }) => (isActive ? "text-red-500" : "")}
          >
            Gallery
          </NavLink>

         
        </li>
        <li>
           <NavLink
            to="/form"
            className={({ isActive }) => (isActive ? "text-red-500" : "")}
          >
            Form Work
          </NavLink>
        </li>
        <li>
          <Link to="/contact">
            <a href="">Contact Us</a>
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default Hearder;
