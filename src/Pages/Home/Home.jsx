import React from "react";
import { Link } from "react-router";

const Home = () => {
  return (
    <div className="p-40 flex items-center gap-8">
      <div className="p-4 border rounded">
        <h2 className="text-lg capitalize">box one</h2>
        <p className="text-sm py-1">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis,
          possimus.
        </p>
        <Link to={`/productdetails/${1}`}>
          <p className="bg-gray-300 text-red-600 rounded px-4 py-2 cursor-pointer inline-flex">
            Read More
          </p>
        </Link>
      </div>

      <div className="p-4 border rounded">
        <h2 className="text-lg capitalize">box one</h2>
        <p className="text-sm py-1">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis,
          possimus.
        </p>
        <Link to={`/productdetails/${2}`}>
        <p className="bg-gray-300 text-red-600 rounded px-4 py-2 cursor-pointer inline-flex">
          Read More
        </p>
        </Link>
      </div>

      <div className="p-4 border rounded">
        <h2 className="text-lg capitalize">box one</h2>
        <p className="text-sm py-1">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis,
          possimus.
        </p>
        <Link to={`/productdetails/${3}`}>
        <p className="bg-gray-300 text-red-600 rounded px-4 py-2 cursor-pointer inline-flex">
          Read More
        </p>
        </Link>
      </div>
    </div>
  );
};

export default Home;
