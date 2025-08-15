# Documentación del Proyecto: EasyWork

Este documento contiene los requisitos funcionales, no funcionales y las historias de usuario de la plataforma de freelancing EasyWork.

---

### **Requisitos Funcionales (RF)**

Basados en las acciones que los usuarios pueden realizar en la plataforma:

| ID   | Nombre del Requisito        | Descripción                                                                                                                                |
| :--- | :-------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------- |
| RF01 | Registro de Usuarios        | El sistema debe permitir el registro de nuevos usuarios, diferenciando entre roles de "Cliente" y "Freelancer".                             |
| RF02 | Autenticación de Usuarios   | El sistema debe permitir a los usuarios iniciar sesión con su correo y contraseña, y redirigirlos al panel correspondiente a su rol.         |
| RF03 | Publicación de Proyectos    | Los clientes deben poder crear y publicar nuevos proyectos, especificando título, descripción, categoría, habilidades y presupuesto.         |
| RF04 | Búsqueda de Proyectos       | Los freelancers deben poder buscar y filtrar proyectos disponibles en el mercado según su categoría o habilidades.                         |
| RF05 | Envío de Propuestas         | Los freelancers deben poder enviar propuestas a los proyectos publicados, incluyendo una carta de presentación y una oferta económica.       |
| RF06 | Gestión de Propuestas       | Los clientes deben poder aceptar o rechazar las propuestas recibidas para sus proyectos, lo que actualiza el estado del proyecto.          |
| RF07 | Creación de Contratos       | El sistema debe generar un contrato automáticamente cuando un cliente acepta la propuesta de un freelancer.                                |
| RF08 | Gestión de Contratos        | Los usuarios deben poder ver y gestionar sus contratos, actualizando su estado (ej. "Completado", "En disputa", "Cancelado").                |
| RF09 | Sistema de Facturación      | El sistema debe generar una factura automáticamente al crear un contrato, y permitir a los clientes ver su estado (Pendiente, Pagada).      |
| RF10 | Sistema de Notificaciones   | El sistema debe enviar notificaciones a los usuarios sobre eventos importantes (ej. nueva propuesta, pago liberado, proyecto cancelado).      |
| RF11 | Mensajería Interna          | El sistema debe proveer una funcionalidad de chat para que clientes y freelancers puedan comunicarse directamente.                         |
| RF12 | Perfiles de Usuario         | Los usuarios deben poder ver y editar la información de su perfil, incluyendo datos personales, habilidades y experiencia.                 |

---

### **Requisitos No Funcionales (RNF)**

Basados en las características de calidad y operación de la plataforma:

| ID   | Nombre del Requisito | Descripción                                                                                                                                  |
| :--- | :------------------- | :------------------------------------------------------------------------------------------------------------------------------------------- |
| RNF01| Usabilidad           | La interfaz de usuario debe ser intuitiva, clara y fácil de usar tanto para clientes como para freelancers, con flujos de trabajo lógicos.      |
| RNF02| Rendimiento          | Las páginas y consultas a la base de datos deben cargar en menos de 3 segundos en una conexión de internet estándar.                          |
| RNF03| Seguridad            | La autenticación de usuarios debe ser segura, y los datos sensibles (como contraseñas) deben ser manejados siguiendo las mejores prácticas.   |
| RNF04| Escalabilidad        | La arquitectura (Firebase Firestore) debe ser capaz de soportar un aumento en el número de usuarios y transacciones sin degradar el rendimiento. |
| RNF05| Disponibilidad       | El sistema debe tener una disponibilidad del 99.9%, minimizando el tiempo de inactividad no planificado.                                      |
| RNF06| Compatibilidad       | La aplicación web debe ser compatible y funcionar correctamente en las últimas versiones de los navegadores Chrome, Firefox y Safari.         |
| RNF07| Mantenibilidad       | El código debe estar bien estructurado, ser legible y seguir las convenciones de React y Next.js para facilitar futuras modificaciones.        |
| RNF08| Consistencia de Datos| Las operaciones que involucran múltiples pasos (ej. aceptar propuesta) deben ser atómicas para garantizar la integridad de los datos.          |
| RNF09| Accesibilidad        | La plataforma debe cumplir con las pautas básicas de accesibilidad web (WCAG) para ser utilizable por personas con discapacidades.             |
| RNF10| Portabilidad         | Al estar basada en Next.js y Firebase, la aplicación debe ser portable a diferentes entornos de alojamiento que soporten estas tecnologías.      |
| RNF11| Internacionalización | La plataforma está diseñada en español, pero el uso de `date-fns/locale` permite una futura adaptación a otros idiomas y formatos regionales. |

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
