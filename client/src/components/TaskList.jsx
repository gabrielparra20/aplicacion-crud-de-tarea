import React from "react";
import { useEffect, useState } from "react";
import { GetAllTask } from "../api/TaskApi.js";
import { TaskCard } from "./TaskCard.jsx";
import { Link } from "@tanstack/react-router";

export const TaskList = () => {
  const [tasks, setTasks] = React.useState([]);
  useEffect(() => {
    async function LoadTask() {
      const res = await GetAllTask();
      setTasks(res.data);
    }
    LoadTask();
  }, []);
  return (
    <div className="task-list grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 my-6">
     {tasks.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}

    </div>
  );
};
