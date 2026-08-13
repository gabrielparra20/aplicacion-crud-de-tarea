import React from "react";
import { Link } from "@tanstack/react-router";

export const Navegacion = () => {
  return (
    <div className="flex justify-between items-center py-4 px-6">
      <h2 className="font-extrabold text-3xl leading-tight mb-4">Task App</h2>

      <button className="px-4 py-2 bg-sky-500/50 rounded hover:border border-bg-transparent hover:bg-transparent hover:text-sky-500 transition-colors duration-300">
        <Link to="/taskform">
          <h1 className="text-lg font-semibold">Crear Tarea</h1>
        </Link>
      </button>
    </div>
  );
};


