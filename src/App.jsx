import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css'
import Usuarios from './componentes/Usuarios'
import Detalle from './componentes/Detalle';

function App() {
  

  return (
    <>
      <BrowserRouter>
        <Routes>
          
            /* La ruta raíz '/' mostrará la lista de usuarios */
            <Route path="/" element={<Usuarios />} />
            
            /* La ruta '/detalle/:id' mostrará el detalle de un usuario específico */
            /* El :id es un parámetro que cambiará según el personaje al que le des clic */
            <Route path="/detalle/:id" element={<Detalle />} />
          
          
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App


