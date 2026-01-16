import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Usuarios () {
    const [usuarios, setUsuarios] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [input, setBusqueda] = useState("")

    useEffect (() => {
        fetch("https://rickandmortyapi.com/api/character/")
            .then((respuesta) => respuesta.json())
            .then((datos) => {
                setUsuarios(datos.results)
                setCargando(false)
            })
            .catch((error) => {
                console.error("Error al obtener los usuarios" , error)
                setCargando(false)
            })

            
    }, []) 


    if (cargando) {
        return <div>Cargando...</div>;
    }


    const personajesFiltrados = usuarios.filter(usuario =>
        usuario.name.toLowerCase().includes(input.toLowerCase())
    );
   

    return (
       
        <div className="contenedor1">
            <h1 className="h1">Lista de personajes</h1>
            <input className="input"
                type="text"
                placeholder="Escribe un nombre..."
                value={input}
                onChange={e => setBusqueda(e.target.value)}
            />
            <div className="contenedor">
                {personajesFiltrados.map((usuario) => (

                    <div key={usuario.id} className="contenido">
                        <h2> {usuario.name} </h2>
                        <img className="img1" src={usuario.image}  alt={usuario.name} />
                        <p>{usuario.species}</p> 
                        <p>{usuario.gender}</p> 
                        
                        <Link to={`/detalle/${usuario.id}`}>
                            <button className="bnt">Ver Detalle</button> 
                        </Link>
                        
                    </div>
                ))}  
            </div>
            
        </div> 
      
    )
}

export default Usuarios;