Rick & Morty Explorer 
Una aplicación interactiva desarrollada con React y Vite que consume la API de Rick and Morty. Permite visualizar una lista de personajes, filtrarlos en tiempo real mediante un buscador y acceder a una vista detallada de cada uno de ellos.

![Vista Principal](./public/screenshot-demo.jpg)

Características
Listado Dinámico: Renderizado de personajes obtenidos de la API oficial.

Buscador en Tiempo Real: Filtro de personajes por nombre de forma instantánea.

Navegación con React Router: Sistema de rutas dinámicas para visualizar detalles específicos (/detalle/:id).

Diseño Responsivo: Interfaz organizada mediante Flexbox y CSS moderno con degradados y sombras personalizadas.

Gestión de Estados: Uso de hooks como useState y useEffect para el manejo de datos y ciclos de vida.

Tecnologías Utilizadas
React 18 (Librería principal)

Vite (Herramienta de compilación rápida)

React Router Dom (Gestión de rutas)

CSS3 (Estilos personalizados y animaciones de transición)

Rick and Morty API (Fuente de datos externa)

Instalación y Configuración
Sigue estos pasos para ejecutar el proyecto localmente:

Clona el repositorio:

Bash

git clone https://github.com/Ivan-Zapata/Rick-Morty-Explorer---Consumo-de-API-REST-Paginaci-n.git
Entra en la carpeta del proyecto:

Bash

cd nombre-del-proyecto
Instala las dependencias:

Bash

npm install
Inicia el servidor de desarrollo:

Bash

npm run dev
Abre tu navegador en: http://localhost:5173 (o el puerto que indique Vite).

📂 Estructura del Proyecto
App.jsx: Configuración de las rutas principales del sitio.

Usuarios.jsx: Componente principal que maneja el fetch de la lista y el buscador.

Detalle.jsx: Componente dinámico que obtiene el ID de la URL y muestra la ficha técnica del personaje.

App.css: Estilos globales y específicos del diseño (cards, inputs y botones).

Ivan Zapata