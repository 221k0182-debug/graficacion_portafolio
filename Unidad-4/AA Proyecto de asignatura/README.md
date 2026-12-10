# CENTRO DE DATOS Y CIBERSEGURIDAD
 
Asignatura: Graficación 
Tema: Entornos Virtuales Interactivos 3D
Evidencia de Aprendizaje: AA Proyecto de asignatura
Profesor:MTI. Paloma Gongora Sabido
Alumno (s): Kelvin Baltazar Pino Ake 
Carrera: Ingeniería en Sistemas Computacionales
Instituto: Tecnológico Nacional de México Instituto Tecnológico Superior de Felipe Carrillo Puerto 
(ISC-3A)

---

## Introducción

Este proyecto tiene como propósito desarrollar un entorno virtual interactivo en 3D mediante una página web. El tema elegido es un centro de datos y ciberseguridad, relacionado con la materia de Graficación.

Por medio de un recorrido virtual, los usuarios pueden explorar diferentes espacios, observar elementos tecnológicos como servidores y equipos de red, y visitar tres estaciones principales: infraestructura de red, computación en la nube y ciberseguridad.

Cada estación presenta información y elementos visuales que ayudan a comprender de manera más sencilla cómo funcionan algunas de las tecnologías que utilizamos actualmente.

Además, el entorno permite desplazarse por el escenario e interactuar con sus elementos, ofreciendo una experiencia dinámica. Este proyecto se realizó para poner en práctica los conocimientos y habilidades adquiridos durante la materia de Graficación.

---

## 1. Descripción del proyecto

El proyecto **Centro de Datos y Ciberseguridad** consiste en el desarrollo de un entorno virtual interactivo en tercera dimensión (3D), que representa las instalaciones de un centro de datos y permite conocer diferentes elementos relacionados con la infraestructura de red, la computación en la nube y la ciberseguridad.

El objetivo principal es ofrecer al usuario una experiencia de recorrido virtual, en la que pueda desplazarse por las instalaciones, observar los servidores y conocer información sobre los diferentes elementos tecnológicos que conforman el entorno.

Este proyecto fue desarrollado como parte de la asignatura de Graficación, correspondiente al tercer semestre de la carrera de Ingeniería en Sistemas Computacionales.

---

## 2. Funcionalidades principales

El proyecto cuenta con las siguientes funcionalidades:

- **Entorno 3D interactivo:** representación visual de un centro de datos con servidores, iluminación y elementos tecnológicos.
- **Recorrido guiado:** permite realizar un recorrido por tres estaciones principales del entorno.
- **Infraestructura de red:** presenta información sobre servidores, routers y switches.
- **Computación en la nube:** muestra información sobre el almacenamiento y procesamiento de datos mediante servicios en la nube.
- **Ciberseguridad:** presenta información sobre herramientas de protección de datos, como los firewalls.
- **Movimiento del usuario:** permite desplazarse por el entorno utilizando las teclas W, A, S y D.
- **Control de cámara:** permite observar el entorno mediante el movimiento del mouse.
- **Interacción:** permite interactuar con los elementos del escenario utilizando la tecla E.
- **Paneles informativos:** muestran información relacionada con las estaciones y los elementos del recorrido.

### Controles del recorrido

| Tecla o acción | Función |
|---|---|
| W | Avanzar |
| A | Moverse a la izquierda |
| S | Retroceder |
| D | Moverse a la derecha |
| Mouse | Cambiar la dirección de la vista |
| E | Interactuar con los elementos |
| ESC | Liberar el cursor y cerrar el panel informativo |

---

## 3. Tecnologías utilizadas

Para el desarrollo del proyecto se utilizaron las siguientes tecnologías:

- **HTML5:** utilizado para crear la estructura principal de la aplicación web.
- **CSS3:** utilizado para diseñar la interfaz, los colores, los paneles informativos y los elementos visuales.
- **JavaScript:** utilizado para programar la lógica, los movimientos, las interacciones y las animaciones del entorno.
- **Three.js (versión 0.187.0):** biblioteca de JavaScript utilizada para crear y visualizar los gráficos tridimensionales.
- **Vite (versión 8.4.0):** herramienta de desarrollo utilizada para ejecutar y construir el proyecto.
- **WebGL:** tecnología gráfica utilizada mediante Three.js para representar el entorno 3D en el navegador.
- **GitHub:** plataforma utilizada para almacenar y organizar el código fuente del proyecto.
- **GitHub Pages:** servicio utilizado para publicar el proyecto y permitir que los usuarios puedan acceder a él mediante un navegador web.

---

## 4. Organización del proyecto en el repositorio

La estructura principal del proyecto está organizada de la siguiente manera:

| Carpeta o archivo | Función |
|---|---|
| `public/` | Guarda archivos públicos que se utilizan en la página web, como imágenes y otros recursos. |
| `src/` | Contiene los archivos principales del código fuente del proyecto. |
| `assets/` | Almacena recursos como imágenes, modelos 3D y otros elementos gráficos. |
| `main.js` | Contiene el código JavaScript que crea y controla el entorno virtual 3D, los objetos, las luces, la cámara y los movimientos. |
| `style.css` | Define el diseño visual de la página, como colores, tamaños, posiciones y estilos de los elementos. |
| `.gitignore` | Indica qué archivos o carpetas deben ignorarse al utilizar Git. |
| `index.html` | Es el archivo principal de la página web y permite cargar el contenido y conectar los archivos de JavaScript y CSS. |
| `package.json` | Contiene información del proyecto, sus dependencias y los comandos necesarios para ejecutarlo. |
| `package-lock.json` | Guarda las versiones exactas de las dependencias instaladas para mantener la misma configuración. |
| `vite.config.js` | Contiene la configuración de Vite, herramienta utilizada para ejecutar y desarrollar el proyecto web. |

---

## 5. Estaciones del recorrido

El proyecto cuenta con tres estaciones principales, cada una relacionada con un tema importante dentro de un centro de datos.

### Estación 1. Infraestructura de red

Esta estación está identificada como **Infraestructura de red** y muestra equipos de servidores dentro del centro de datos. Permite conocer algunos de los elementos que forman parte de la infraestructura tecnológica.
![Infraestructura de red](./imagenes/estacion-1.png)

### Estación 2. Computación en la nube

Esta estación está identificada como **Computación en la nube** y forma parte del recorrido virtual. Está relacionada con el almacenamiento y procesamiento de información mediante servicios en la nube.
![Computación en la nube](./imagenes/estacion-2.png)

### Estación 3. Ciberseguridad

Esta estación está identificada como **Ciberseguridad** y presenta otro espacio del centro de datos. Su temática está relacionada con la protección de la información y los elementos tecnológicos utilizados para mantener la seguridad de los datos.
![Ciberseguridad](./imagenes/estacion-3.png)

---

## 6. Conclusiones

El desarrollo del proyecto Centro de Datos y Ciberseguridad permitió aplicar los conocimientos adquiridos durante la asignatura de Graficación, especialmente en la creación de entornos tridimensionales y experiencias interactivas.

Mediante el uso de JavaScript y la biblioteca Three.js fue posible construir un escenario virtual en el que se representan diferentes elementos de un centro de datos, incorporando iluminación, animaciones, movimiento de cámara e interacción con el usuario.

Asimismo, la implementación del recorrido guiado permitió organizar la información en tres áreas importantes: infraestructura de red, computación en la nube y ciberseguridad.

En conclusión, este proyecto permitió fortalecer los conocimientos sobre programación, diseño de entornos 3D y desarrollo web, demostrando cómo las herramientas de graficación pueden utilizarse para crear experiencias educativas e interactivas relacionadas con la tecnología.

---

## 7. Enlaces del proyecto

**Repositorio de GitHub:**

https://github.com/221k0182-debug/graficacion_portafolio/tree/main/Unidad-4/AA%20Proyecto%20de%20asignatura

**Proyecto publicado en GitHub Pages:**

https://221k0182-debug.github.io/graficacion_portafolio/Unidad-4/AA%20Proyecto%20de%20asignatura/

**Portafolio web:**

https://221k0182-debug.github.io/graficacion_portafolio/
