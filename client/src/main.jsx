import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {App} from './App.jsx'
import { TaskPage } from './pages/TaskPage.jsx'

 const root = createRoot(document.getElementById('root')).render(
  <>
     <App></App>
  </>
 

)
