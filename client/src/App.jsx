import "./App.css";
import {
  createRoute,
  createRootRoute,
  RouterProvider,
  createRouter,
  Outlet,
} from "@tanstack/react-router";
import { TaskFormPage } from "./pages/TaskFormPage";
import { TaskPage } from "./pages/TaskPage";
import { Component } from "react";
import { Toaster } from "sonner";
import { Navigate } from "@tanstack/react-router";

export const rootRoute = createRootRoute({
  component: () => (
    <div className="min-h-screen bg-gradient-to-b from-via-sky-800 via-blue-950 to-black-600 text-white">
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        <Outlet />
      </div>
    </div>
  ),
});

export const IndexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => <Navigate to="/taskpage" replace />,
});

export const taskFormPage = createRoute({
  getParentRoute: () => rootRoute,
  path: "/taskform",
  component: TaskFormPage,
});

export const taskPage = createRoute({
  getParentRoute: () => rootRoute,
  path: "/taskpage",
  component: TaskPage,
});

export const Idtask = createRoute({
  getParentRoute: () => rootRoute,
  path: "/TaskForm/$id",
  component: TaskFormPage,
});

const routeTree = rootRoute.addChildren([
  IndexRoute,
  taskFormPage,
  taskPage,
  Idtask,
]);
const router = createRouter({ routeTree });

export const App = () => {
  return (
    <>
      <Toaster position="top-right" richColors closeButton />
      <RouterProvider router={router} />
    </>
  );
};
