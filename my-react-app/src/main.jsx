import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Client from './Client.jsx'
import Register from './Register.jsx'
import RouteAst from './routes/Routeast.jsx'
function Root() {
  const [page, setPage] = useState('home')

  return (
    <>
      <App />
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
   
       <RouteAst />

  </StrictMode>,
)
