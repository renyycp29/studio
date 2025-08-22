# Manual Técnico de la Aplicación: EasyWork

## 1. Objetivos

El propósito de este documento es proporcionar información técnica detallada sobre la arquitectura, configuración, instalación y mantenimiento de la aplicación "EasyWork". Está diseñado para servir como una guía de referencia para el personal técnico encargado del desarrollo, despliegue y soporte de la plataforma.

### 1.1. Objetivos Específicos.
*   **Objetivo 1:** Describir la arquitectura de software, las tecnologías y las herramientas utilizadas en el desarrollo de la aplicación.
*   **Objetivo 2:** Proveer una guía clara para la instalación del entorno de desarrollo y el despliegue de la aplicación en un entorno de producción.
*   **Objetivo 3:** Documentar los roles de usuario, los privilegios de acceso y las consideraciones de seguridad relevantes para la administración del sistema.

---

## 2. Alcance

Este apartado detalla los límites del documento, los usuarios a quienes está dirigido y los conocimientos básicos para comprender los apartados descritos.

*   **Éste documento está dirigido a:** Desarrolladores de software, administradores de sistemas y personal de soporte técnico.
*   **Conocimientos básicos en:** Next.js, React, TypeScript, Firebase (Firestore, Authentication), Node.js y manejo de la terminal.

---

## 3. Requerimientos Técnicos

A continuación se enlistan los requerimientos de hardware y software necesarios para el entorno de desarrollo de la aplicación.

### 3.1. Requerimientos Mínimos de Hardware.
*   **Procesador:** Intel Core i5 (o equivalente AMD) de 4 núcleos.
*   **Memoria RAM (Mínimo):** 8 GB.
*   **Disco Duro:** 20 GB de espacio libre.

### 3.2. Requerimientos Mínimos de Software.
*   **Privilegios de Administrador:** Sí (para la instalación de paquetes y herramientas).
*   **Sistema Operativo:** Windows 10+, macOS 11+ o una distribución de Linux moderna (ej. Ubuntu 20.04+).
*   **Otros:**
    *   Node.js (versión 18 o superior).
    *   npm (versión 9 o superior) o yarn.
    *   Git.

---

## 4. Herramientas Utilizadas para el Desarrollo.

*   **Herramienta 1: Next.js**
    *   **Descripción:** Framework de React para producción que permite renderizado del lado del servidor (SSR), generación de sitios estáticos (SSG) y una excelente experiencia de desarrollo.
    *   **Motivo por el cual fue utilizado:** Se eligió por su rendimiento optimizado, el sistema de enrutamiento basado en archivos (App Router), la optimización de imágenes y su capacidad para crear aplicaciones web rápidas y escalables.

*   **Herramienta 2: Firebase**
    *   **Descripción:** Plataforma de desarrollo de aplicaciones de Google que proporciona una base de datos NoSQL (Firestore), autenticación, hosting y otras funcionalidades de backend.
    *   **Motivo por el cual fue utilizado:** Se utilizó para simplificar el desarrollo del backend, ofreciendo una base de datos en tiempo real, un sistema de autenticación seguro y fácil de integrar, y un hosting gestionado para un despliegue rápido.

*   **Herramienta 3: TypeScript**
    *   **Descripción:** Superset de JavaScript que añade tipado estático opcional.
    *   **Motivo por el cual fue utilizado:** Para mejorar la calidad del código, facilitar la detección de errores en tiempo de desarrollo y mejorar la mantenibilidad y escalabilidad del proyecto.

*   **Herramienta 4: Tailwind CSS & ShadCN/UI**
    *   **Descripción:** Tailwind es un framework de CSS "utility-first". ShadCN/UI es una colección de componentes de UI reutilizables construidos con Radix UI y Tailwind CSS.
    *   **Motivo por el cual fue utilizado:** Para agilizar el desarrollo de la interfaz de usuario, manteniendo un diseño consistente y moderno sin salir del código HTML/JSX.

*   **Herramienta 5: Genkit**
    *   **Descripción:** Un framework de código abierto para crear aplicaciones de IA con flows, prompts y modelos de lenguaje.
    *   **Motivo por el cual fue utilizado:** Para integrar funcionalidades de inteligencia artificial generativa, como la asistencia en la creación de perfiles y ofertas de trabajo.

---

## 5. Instalación

1.  **Clonar el repositorio:**
    ```bash
    git clone <URL_DEL_REPOSITORIO>
    cd easywork-app
    ```
2.  **Instalar dependencias:**
    ```bash
    npm install
    ```
3.  **Configurar variables de entorno:**
    *   Crear un archivo `.env` en la raíz del proyecto.
    *   Copiar el contenido del archivo `src/lib/firebase.tsx` (el objeto `firebaseConfig`) en el archivo `.env`. Asegúrate de formatearlo correctamente como variables de entorno (ej. `NEXT_PUBLIC_FIREBASE_API_KEY=...`).
4.  **Ejecutar el servidor de desarrollo:**
    ```bash
    npm run dev
    ```
5.  La aplicación estará disponible en `http://localhost:3000`.

---

## 6. Configuración

*   **Configuración de Firebase:** La configuración principal de la conexión con Firebase se encuentra en `src/lib/firebase.tsx`. Todos los servicios de Firebase (Auth, Firestore) se inicializan en este archivo.
*   **Rutas de la aplicación:** La estructura de carpetas dentro de `src/app/` define las rutas de la aplicación, siguiendo el paradigma del App Router de Next.js.
*   **Estilos y Tema:** Los estilos globales y las variables de color del tema se definen en `src/app/globals.css`. Los componentes de UI de ShadCN se pueden personalizar modificando este archivo y `tailwind.config.ts`.
*   **Comandos de Genkit (IA):**
    *   `npm run genkit:dev`: Inicia el servidor de desarrollo de Genkit para probar los flujos de IA.
    *   Los flujos de IA se definen en la carpeta `src/ai/flows/`.

---

## 7. Diseño de la Arquitectura Física.

La aplicación está diseñada para ser desplegada en **Firebase Hosting** y **Firebase App Hosting**, una plataforma sin servidor (serverless).

*   **Nombre de los equipos:** No aplica (infraestructura gestionada por Google Cloud).
*   **Ubicación física:** Se despliega en la región `us-central1` de Google Cloud, según se especifica en `firebase.json`.
*   **Direcciones IP asignadas:** Dinámicas, gestionadas por Firebase Hosting.
*   **Puertos TCP/UDP necesarios:**
    *   **Entrante:** 443 (HTTPS) para el tráfico web.
    *   **Saliente:** La aplicación se comunica con las APIs de Firebase (Firestore, Auth) a través de HTTPS en el puerto 443.
*   **Dependencias con otros sistemas:**
    *   **Firebase Authentication:** Para la gestión de usuarios.
    *   **Firebase Firestore:** Como base de datos principal.
    *   **Google AI Platform:** Para las funcionalidades de Genkit.

---

## 8. Usuarios

### 8.1. Usuarios de base de datos

La aplicación utiliza **Firebase Firestore** con reglas de seguridad para controlar el acceso a los datos. No hay usuarios de base de datos tradicionales. El acceso se basa en el UID del usuario autenticado a través de Firebase Authentication.

*   **Nombre del usuario:** UID del usuario de Firebase.
*   **Descripción/Propósito:** Cada usuario (cliente o freelancer) tiene un documento en la colección `users` y otros documentos relacionados (proyectos, contratos) en otras colecciones, vinculados por su UID.
*   **Privilegios:** Las reglas de seguridad en `firestore.rules` definen qué colecciones y documentos puede leer o escribir un usuario autenticado. Generalmente, un usuario solo puede modificar sus propios datos.

### 8.2. Usuarios de sistema operativo
No aplica. La arquitectura es serverless y el sistema operativo es gestionado por Google Cloud.

### 8.3. Usuarios de aplicaciones
Existen dos roles principales dentro de la aplicación:

*   **Nombre del rol:** `client`
    *   **Descripción/Propósito:** Usuarios que publican proyectos y contratan freelancers.
    *   **Privilegios dentro de la aplicación:**
        *   Crear, editar y eliminar proyectos.
        *   Ver y aceptar/rechazar propuestas.
        *   Gestionar contratos (aprobar, disputar).
        *   Ver historial de facturas y pagos.

*   **Nombre del rol:** `freelancer`
    *   **Descripción/Propósito:** Usuarios que ofrecen sus servicios y aplican a proyectos.
    *   **Privilegios dentro de la aplicación:**
        *   Buscar proyectos y enviar propuestas.
        *   Gestionar su perfil y habilidades.
        *   Gestionar contratos activos (marcar como completado, cancelar).
        *   Ver historial de facturas e ingresos.

---

## 9. Contingencias y soluciones.

*   **Contingencia:** Errores de permisos de Firestore al realizar operaciones.
    *   **Solución:** Revisar y depurar las reglas de seguridad en `firestore.rules`. Utilizar el simulador de reglas en la Consola de Firebase para probar las operaciones que fallan.

*   **Contingencia:** La aplicación no inicia o muestra errores de compilación de TypeScript.
    *   **Solución:** Asegurarse de que todas las dependencias estén correctamente instaladas ejecutando `npm install`. Ejecutar `npm run typecheck` para obtener un informe detallado de los errores de tipo.

*   **Contingencia:** Las funcionalidades de IA (Genkit) no responden.
    *   **Solución:** Verificar que el archivo `.env` contenga la `GEMINI_API_KEY` correcta. Ejecutar `npm run genkit:dev` y revisar la consola para depurar los flujos de IA de forma aislada.

*   **Contingencia:** El usuario no puede iniciar sesión.
    *   **Solución:** Verificar que el proveedor de inicio de sesión (Email/Contraseña, Google) esté habilitado en la sección de Firebase Authentication de la Consola de Firebase. Verificar las credenciales y el código de manejo de errores en `src/app/login/page.tsx`.
