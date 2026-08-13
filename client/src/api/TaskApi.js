import React from 'react'
import axios from 'axios'


const  taskapi = axios.create({
  baseURL: 'http://localhost:8000/tasks/api/v1/tasks/'
  // headers: {
  //   'Content-Type': 'application/json',
  // },
});


 export const GetAllTask = () =>   axios.get('http://localhost:8000/tasks/api/v1/tasks/')

 export const gettask = (id) => taskapi.get(`/${id}/`)

export const CreateTask = (task) => taskapi.post('', task)

export  const DeleteTask = (id) => taskapi.delete(`/${id}/`)

export const UpdateTask = (id, task) => taskapi.put(`/${id}/`, task)


