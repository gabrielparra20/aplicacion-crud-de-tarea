import React from "react";
import { Link } from "@tanstack/react-router";

export const TaskCard = ({ task }) => {
  return (
    <Link
      to="/TaskForm/$taskId" //  la ruta que  configurada en App.jsx (archivo dende se configura las rutas )
      params={{ taskId: task.id }}
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <div className='bg-zinc-800 p-4 rounded-lg hover:bg-zinc-700 transition-colors cursor-pointer border border-zinc-700 shadow-md' >
        <h1 className="text-xl font-bold text-white mb-2">{task.titulo}</h1>
        <p className="text-lime-300">{task.descripcion}</p>
      </div>
    </Link>
  );
};
