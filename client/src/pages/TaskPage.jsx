import React from 'react'
import { TaskList } from '../components/TaskList.jsx'
import {Link} from "@tanstack/react-router"
import { Navegacion } from '../components/Navegacion.jsx'
 export const TaskPage = () => {
  return (
    <>

    <Navegacion />
    <TaskList />  
    </>
  )
}


