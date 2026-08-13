import React from "react";
import { Link, Outlet } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { CreateTask, DeleteTask, UpdateTask, gettask } from "../api/TaskApi.js";
import { useNavigate, useParams } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Idtask, IndexRoute } from "../App.jsx";
import { toast } from "sonner";

export const TaskFormPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm();

  // params para extraer los datos y poder hacer la edicion de la tarea (eliminar)

  const params = useParams({ strict: false });

  const navigate = useNavigate();

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "¿Estás seguro de que deseas eliminar esta tarea?",
    );
    if (confirmDelete) {
      try {
        await DeleteTask(params.id);
        toast.success("Tarea eliminada correctamente 🗑️");
        navigate({ to: "/taskpage" });
      } catch (error) {
        toast.error("Hubo un error al eliminar la tarea ❌");
      }
    }
  };

  // fin de la funcion de eliminar la tarea y parems para extraer los datos y poder hacer la edicion de la tarea (eliminar)

  // Manejar el submit (Crear o Editar)
  const onSubmit = async (data) => {
    if (params.id) {
      await UpdateTask(params.id, data); // Si hay ID, actualizamos
      toast.success("Tarea actualizada con éxito ✨");
      navigate({ to: "/taskpage" });
    } else {
      await CreateTask(data); // Si no hay ID, creamos
      toast.success("¡Tarea creada correctamente! 🚀");
      navigate({ to: "/taskpage" });
    }
  };

  // fin de la funcion de submit

  // traer los datos de la tarea para poder editarlos

  useEffect(() => {
    async function fetchTask() {
      if (params.id) {
        const {
          data: { titulo, descripcion },
        } = await gettask(params.id);
        setValue("titulo", titulo);
        setValue("descripcion", descripcion);
      }
    }
    fetchTask();
  }, []);

  // ----- fin de la edicion de la tarea
  return (
    <>
      <buttom className="px-4 py-2 bg-sky-500/50 rounded hover:border border-bg-transparent hover:bg-transparent hover:text-sky-500 transition-colors duration-300">
        <Link to="/">volver atras</Link>
      </buttom>
      <div>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="max-w-md mx-auto p-6 bg-zinc-900 rounded-xl shadow-lg flex flex-col gap-4"
        >
          <input
            type="text"
            placeholder="Título de la tarea"
            {...register("titulo", { required: true })}
            className="w-full px-4 py-2 bg-zinc-800 text-white rounded-lg border border-zinc-700 focus:outline-none focus:border-blue-500"
          />
          {errors.titulo && <span>Este campo de titulo es obligatorio</span>}
          <textarea
            row="3"
            placeholder="Descripción de la tarea"
            {...register("descripcion", { required: true })}
            className="w-full px-4 py-2 bg-zinc-800 text-white rounded-lg border border-zinc-700 focus:outline-none focus:border-blue-500"
          ></textarea>
          {errors.descripcion && (
            <span>Este campo de descripción es obligatorio</span>
          )}
          <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
            Guardar tarea
          </button>
          <button
            type="button"
            onClick={handleDelete}
            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
          >
            Eliminar tarea
          </button>
        </form>
      </div>
    </>
  );
};
