// Detalle.jsx

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom"; // <-- 1. Importa useParams para leer la URL
import { Link } from "react-router-dom";
import "../App.css"

function Detalle () {
    // 2. Usa useParams para obtener los parámetros de la URL. Lo llamamos 'id' porque en App.jsx lo definimos como :id
    const { id } = useParams(); 
    
    const [personaje, setPersonaje] = useState(null);
    const [cargando, setCargando] = useState(true);

    // 3. Hacemos una llamada a la API para traer solo el personaje con ese ID
    useEffect(() => {
        fetch(`https://rickandmortyapi.com/api/character/${id}`)
            .then(res => res.json())
            .then(data => {
                setPersonaje(data);
                setCargando(false);
            })
            .catch(error => {
                console.error("Error al obtener el detalle del personaje", error);
                setCargando(false);
            });
    }, [id]); // El efecto se ejecuta de nuevo si el ID cambia

    if (cargando) {
        return <div>Cargando detalle...</div>
    }

    if (!personaje) {
        return <div>No se encontró el personaje.</div>
    }

    // 4. Muestra la información del personaje obtenido
    return(
      <>
        <div className="detalle">
            <h1 className="h1">Detalle de: {personaje.name}</h1>
            <img className="img" src={personaje.image} alt={personaje.name} />
            <p><strong>Especie:</strong> {personaje.species}</p>
            <p><strong>Género:</strong> {personaje.gender}</p>
            <p><strong>Estado:</strong> {personaje.status}</p>
            <p><strong>Origen:</strong> {personaje.origin.name}</p>
            <Link to="/">
             <button className="bnt1">Volver</button>
          </Link>
        </div>
        
      </>
    )
}

export default Detalle;