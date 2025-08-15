# Documentación del Proyecto: EasyWork

Este documento contiene los requisitos funcionales, no funcionales y las historias de usuario de la plataforma de freelancing EasyWork.

---

### **Requisitos Funcionales (RF)**

A continuación, se detallan los requisitos funcionales que describen las capacidades y acciones que los usuarios pueden realizar dentro de la plataforma EasyWork.

| Módulo | NR | Descripción del Requisito | Responsable | Prioridad |
| :--- | :--- | :--- | :--- | :--- |
| **Gestión de Usuarios** | RF-01 | **Registro de nuevos usuarios:** El sistema debe permitir que una persona se registre como "Cliente" o "Freelancer", capturando información básica como nombre, email, contraseña y país. | Desarrollador | Alta |
| | RF-02 | **Inicio de sesión seguro:** Los usuarios registrados deben poder iniciar sesión utilizando su correo electrónico y contraseña. El sistema debe redirigirlos al panel correspondiente a su rol. | Desarrollador | Alta |
| | RF-03 | **Gestión de perfiles de usuario:** Tanto clientes como freelancers deben poder ver y actualizar la información de su perfil, incluyendo datos de contacto, habilidades y experiencia profesional. | Desarrollador | Alta |
| | RF-04 | **Cierre de sesión:** Los usuarios deben tener la opción de cerrar su sesión de forma segura desde cualquier parte del panel de control para proteger su cuenta. | Desarrollador | Media |
| **Gestión de Proyectos (Cliente)** | RF-05 | **Publicación de nuevos proyectos:** Los clientes deben poder crear y publicar proyectos, especificando título, descripción, categoría, habilidades requeridas, tipo de presupuesto y monto. | Desarrollador | Alta |
| | RF-06 | **Visualización y gestión de proyectos:** Los clientes deben poder ver una lista de sus proyectos publicados, con su estado actual (Abierto, En Progreso, Completado, Cancelado). | Desarrollador | Alta |
| | RF-07 | **Visualización de propuestas:** Los clientes deben poder ver todas las propuestas enviadas por los freelancers para un proyecto específico, incluyendo la carta de presentación y el monto. | Desarrollador | Alta |
| | RF-08 | **Aceptación y rechazo de propuestas:** Un cliente debe poder aceptar una propuesta, lo que automáticamente genera un contrato, o rechazarla, notificando al freelancer. | Desarrollador | Alta |
| **Gestión de Proyectos (Freelancer)** | RF-09 | **Búsqueda y filtro de proyectos:** Los freelancers deben poder buscar proyectos disponibles en el mercado y filtrarlos por categoría, habilidades o ubicación para encontrar oportunidades relevantes. | Desarrollador | Alta |
| | RF-10 | **Envío de propuestas detalladas:** Los freelancers deben poder enviar propuestas a los proyectos de su interés, incluyendo una carta de presentación, una oferta económica y un tiempo estimado de entrega. | Desarrollador | Alta |
| | RF-11 | **Gestión de propuestas enviadas:** Los freelancers deben poder ver un historial de las propuestas que han enviado y el estado de cada una (Enviada, Aceptada, Declinada, Retirada). | Desarrollador | Media |
| **Gestión de Contratos y Pagos** | RF-12 | **Generación automática de contratos:** Al aceptar una propuesta, el sistema debe crear un contrato vinculando al cliente y al freelancer, con los términos acordados. | Desarrollador | Alta |
| | RF-13 | **Gestión del ciclo de vida del contrato:** Los usuarios deben poder gestionar sus contratos, marcándolos como "Completados", "En disputa" si hay problemas, o "Cancelados". | Desarrollador | Alta |
| | RF-14 | **Generación de facturas:** El sistema debe generar una factura automáticamente al crear un contrato. Las facturas tendrán estados como "Pendiente", "Pagada" o "Cancelada". | Desarrollador | Alta |
| | RF-15 | **Notificaciones del sistema:** El sistema debe enviar notificaciones automáticas a los usuarios sobre eventos clave, como nuevas propuestas, aceptación de contratos, pagos liberados o mensajes recibidos. | Desarrollador | Alta |
| **Comunicación** | RF-16 | **Mensajería interna directa:** La plataforma debe incluir un sistema de chat para que clientes y freelancers puedan comunicarse de manera privada y segura para discutir detalles de los proyectos. | Desarrollador | Alta |

---

### **Requisitos No Funcionales (RNF)**

Estos requisitos definen las características de calidad, rendimiento y operación que garantizan una experiencia de usuario robusta y confiable.

| Módulo | NR | Descripción del Requisito | Responsable | Prioridad |
| :--- | :--- | :--- | :--- | :--- |
| **Usabilidad y UX** | RNF-01 | **Interfaz intuitiva:** La interfaz de usuario debe ser clara, consistente y fácil de navegar tanto para clientes como para freelancers, minimizando la curva de aprendizaje. | Desarrollador | Alta |
| | RNF-02 | **Diseño Responsivo:** La aplicación web debe ser completamente funcional y visualmente atractiva en diferentes tamaños de pantalla, incluyendo computadoras de escritorio, tabletas y móviles. | Desarrollador | Alta |
| | RNF-03 | **Accesibilidad:** La plataforma debe cumplir con las pautas básicas de accesibilidad web (WCAG) para ser utilizable por personas con discapacidades visuales o motoras. | Desarrollador | Media |
| **Rendimiento**| RNF-04 | **Tiempos de carga rápidos:** Las páginas, especialmente los listados de proyectos y perfiles, deben cargar en menos de 3 segundos bajo una conexión de internet estándar para no frustrar al usuario. | Desarrollador | Alta |
| | RNF-05 | **Escalabilidad de la base de datos:** La arquitectura de Firebase Firestore debe ser capaz de soportar un crecimiento en el número de usuarios, proyectos y transacciones sin una degradación significativa del rendimiento. | Desarrollador | Alta |
| **Seguridad**| RNF-06 | **Autenticación segura:** El proceso de autenticación debe ser seguro, y los datos sensibles como las contraseñas deben ser encriptados y manejados siguiendo las mejores prácticas de la industria. | Desarrollador | Alta |
| | RNF-07 | **Protección de datos:** Los datos personales y de los proyectos deben estar protegidos contra accesos no autorizados, garantizando la privacidad de los usuarios. | Desarrollador | Alta |
| **Mantenibilidad**| RNF-08 | **Código limpio y estructurado:** El código fuente debe estar bien organizado, ser legible y seguir las convenciones de React y Next.js para facilitar futuras actualizaciones y la corrección de errores. | Desarrollador | Media |
| **Fiabilidad**| RNF-09 | **Disponibilidad del sistema:** El sistema debe tener una alta disponibilidad (ej. 99.9%), minimizando el tiempo de inactividad no planificado para no afectar las operaciones de los usuarios. | Desarrollador | Alta |
| | RNF-10 | **Consistencia de datos (Atomicidad):** Las operaciones críticas que involucran múltiples pasos (como aceptar una propuesta, que crea un contrato y una factura) deben ser atómicas para garantizar la integridad de los datos. | Desarrollador | Alta |
| **Compatibilidad**| RNF-11 | **Compatibilidad con navegadores:** La aplicación web debe ser compatible y funcionar correctamente en las últimas versiones de los navegadores web más populares (Chrome, Firefox, Safari, Edge). | Desarrollador | Media |

---

### **Historias de Usuario (HU)**

Desde la perspectiva de los roles principales:

| ID   | Como... [Rol]         | Quiero... [Acción]                                               | Para... [Beneficio]                                                      |
| :--- | :-------------------- | :--------------------------------------------------------------- | :----------------------------------------------------------------------- |
| HU01 | Cliente               | registrarme y publicar un proyecto detallando mis necesidades    | poder recibir propuestas de freelancers calificados.                     |
| HU02 | Freelancer            | registrarme y completar mi perfil con mis habilidades y experiencia | que los clientes puedan encontrarme y evaluar mi idoneidad para un trabajo. |
| HU03 | Freelancer            | buscar proyectos filtrando por categorías o habilidades          | encontrar oportunidades de trabajo que se ajusten a mi perfil.           |
| HU04 | Cliente               | ver y comparar las propuestas de diferentes freelancers          | poder elegir al candidato más adecuado para mi proyecto.                 |
| HU05 | Cliente               | aceptar una propuesta y que se genere un contrato automáticamente | formalizar el acuerdo y empezar a trabajar con el freelancer.            |
| HU06 | Freelancer            | marcar un proyecto como completado                               | notificar al cliente que el trabajo está listo para su revisión y aprobación. |
| HU07 | Cliente               | aprobar un trabajo completado y liberar el pago al freelancer    | finalizar el proyecto y asegurar que el freelancer reciba su pago.      |
| HU08 | Cliente               | reportar un problema si no estoy satisfecho con el trabajo       | iniciar una disputa y pausar el contrato hasta que se resuelva.          |
| HU09 | Freelancer            | ver un historial de mis ingresos y facturas pagadas              | llevar un control de mis finanzas y mi rendimiento en la plataforma.     |
| HU10 | Cliente o Freelancer | comunicarme a través de un chat directo                           | aclarar dudas y discutir detalles del proyecto de forma rápida y segura. |

---
