# Documentación del Proyecto: EasyWork

Este documento contiene los requisitos funcionales, no funcionales y las historias de usuario de la plataforma de freelancing EasyWork.

---

### **Índice General**

A continuación, se presenta un índice de los puntos clave documentados sobre el funcionamiento de la plataforma.

**1.0 Página de Inicio (Landing Page)**

**2.0 Flujo del Cliente**
*   2.1. Revisión y Aprobación de Entregas
*   2.2. Gestión de Contratos en Disputa
*   2.3. Finalización Exitosa de un Contrato

**3.0 Flujo del Freelancer**
*   3.1. Panel de Mis Proyectos
*   3.2. Notificar Retraso en un Proyecto
*   3.3. Cancelación de un Proyecto
*   3.4. Proyecto Pendiente de Aprobación
*   3.5. Panel de Facturación
*   3.6. Detalle de Factura
*   3.7. Reportes de Ingresos
*   3.8. Edición del Perfil de Freelancer
*   3.9. Visualización de la Hoja de Vida (Currículum)

**4.0 Requisitos y Casos de Uso**
*   4.1. Requisitos Funcionales (RF)
*   4.2. Requisitos No Funcionales (RNF)
*   4.3. Historias de Usuario (HU)

**5.0 Glosario de Términos**

---

### **Requisitos Funcionales (RF)**

A continuación, se detallan los requisitos funcionales que describen las capacidades y acciones que los usuarios pueden realizar dentro de la plataforma EasyWork.

| Módulo | NR | Descripción del Requisito | Categoría | Responsable | Prioridad |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Gestión de Usuarios** | RF-01 | **Registro de nuevos usuarios:** El sistema debe permitir que una persona se registre como "Cliente" o "Freelancer", capturando información básica como nombre, email, contraseña y país. | Creación de Cuentas | Desarrollador | Alta |
| | RF-02 | **Inicio de sesión seguro:** Los usuarios registrados deben poder iniciar sesión utilizando su correo electrónico y contraseña. El sistema debe redirigirlos al panel correspondiente a su rol. | Autenticación | Desarrollador | Alta |
| **Gestión de Proyectos (Cliente)** | RF-03 | **Publicación de nuevos proyectos:** Los clientes deben poder crear y publicar proyectos, especificando título, descripción, categoría, habilidades requeridas, tipo de presupuesto y monto. | Creación de Proyectos | Desarrollador | Alta |
| | RF-04 | **Visualización y Aceptación de Propuestas:** Los clientes deben poder ver todas las propuestas enviadas por los freelancers para un proyecto específico y aceptar una de ellas, lo que inicia automáticamente el contrato. | Flujo de Contratación | Desarrollador | Alta |
| **Gestión de Proyectos (Freelancer)** | RF-05 | **Búsqueda y Filtro de Proyectos:** Los freelancers deben poder buscar proyectos disponibles en el mercado y filtrarlos por categoría o habilidades para encontrar oportunidades relevantes. | Búsqueda de Oportunidades | Desarrollador | Alta |
| | RF-06 | **Envío de Propuestas Detalladas:** Los freelancers deben poder enviar propuestas a los proyectos de su interés, incluyendo una carta de presentación, una oferta económica y un tiempo estimado de entrega. | Aplicación a Proyectos | Desarrollador | Alta |
| **Gestión de Contratos y Pagos** | RF-07 | **Generación Automática de Contratos:** Al aceptar una propuesta, el sistema debe crear un contrato vinculando al cliente y al freelancer, con los términos acordados. | Ciclo de Vida del Contrato | Desarrollador | Alta |
| | RF-08 | **Gestión del Ciclo de Vida del Contrato:** Los usuarios deben poder gestionar sus contratos, marcándolos como "Completados", "En disputa" si hay problemas, o "Cancelados", lo cual debe reflejarse en todo el sistema. | Administración de Contratos | Desarrollador | Alta |
| | RF-09 | **Generación y Pago de Facturas:** El sistema debe generar una factura automáticamente al crear un contrato. Al liberar un pago, la factura debe actualizarse a "Pagada". | Flujo de Pagos | Desarrollador | Alta |
| **Comunicación** | RF-10 | **Notificaciones del Sistema:** El sistema debe enviar notificaciones automáticas a los usuarios sobre eventos clave, como nuevas propuestas, aceptación de contratos o pagos liberados. | Sistema de Alertas | Desarrollador | Alta |

---

### **Requisitos No Funcionales (RNF)**

Estos requisitos definen las características de calidad, rendimiento y operación que garantizan una experiencia de usuario robusta y confiable.

| Módulo | NR | Descripción del Requisito | Categoría | Responsable | Prioridad |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Usabilidad y UX** | RNF-01 | **Interfaz intuitiva:** La interfaz de usuario debe ser clara, consistente y fácil de navegar tanto para clientes como para freelancers, minimizando la curva de aprendizaje. | Experiencia de Usuario | Desarrollador | Alta |
| | RNF-02 | **Diseño Responsivo:** La aplicación web debe ser completamente funcional y visualmente atractiva en diferentes tamaños de pantalla, incluyendo computadoras de escritorio, tabletas y móviles. | Adaptabilidad | Desarrollador | Alta |
| **Rendimiento**| RNF-03 | **Tiempos de carga rápidos:** Las páginas, especialmente los listados de proyectos y perfiles, deben cargar en menos de 3 segundos bajo una conexión de internet estándar para no frustrar al usuario. | Velocidad | Desarrollador | Alta |
| | RNF-04 | **Escalabilidad de la base de datos:** La arquitectura de Firebase Firestore debe ser capaz de soportar un crecimiento en el número de usuarios, proyectos y transacciones sin una degradación significativa del rendimiento. | Infraestructura | Desarrollador | Alta |
| **Seguridad**| RNF-05 | **Autenticación segura:** El proceso de autenticación debe ser seguro, y los datos sensibles como las contraseñas deben ser encriptados y manejados siguiendo las mejores prácticas de la industria. | Protección de Cuentas | Desarrollador | Alta |
| | RNF-06 | **Protección de datos:** Los datos personales y de los proyectos deben estar protegidos contra accesos no autorizados, garantizando la privacidad de los usuarios. | Privacidad | Desarrollador | Alta |
| **Fiabilidad**| RNF-07 | **Disponibilidad del sistema:** El sistema debe tener una alta disponibilidad (ej. 99.9%), minimizando el tiempo de inactividad no planificado para no afectar las operaciones de los usuarios. | Operación Continua | Desarrollador | Alta |
| | RNF-08 | **Consistencia de datos (Atomicidad):** Las operaciones críticas que involucran múltiples pasos (como aceptar una propuesta, que crea un contrato y una factura) deben ser atómicas para garantizar la integridad de los datos. | Integridad de Datos | Desarrollador | Alta |
| **Mantenibilidad**| RNF-09 | **Código limpio y estructurado:** El código fuente debe estar bien organizado, ser legible y seguir las convenciones de React y Next.js para facilitar futuras actualizaciones y la corrección de errores. | Calidad del Código | Desarrollador | Media |
| **Compatibilidad**| RNF-10 | **Compatibilidad con navegadores:** La aplicación web debe ser compatible y funcionar correctamente en las últimas versiones de los navegadores web más populares (Chrome, Firefox, Safari, Edge). | Soporte Multi-navegador | Desarrollador | Media |

---

### **Historias de Usuario (HU)**

#### **Historias de Usuario - Requisitos Funcionales**

| Título: **Registro de Nuevos Usuarios** | |
| :--- | :--- |
| **Nro Spring:** HU-01 | **Responsable:** Desarrollador |
| **Quiero:** | Registrarme en la plataforma y poder elegir si soy "Cliente" o "Freelancer". |
| **Como:** | Rellenando un formulario de registro que solicita mi nombre, email, contraseña y país, y me permite seleccionar mi rol. |
| **Cuando:** | Al hacer clic en la opción "Regístrate" desde la página de inicio o desde la página de login. |
| **Prioridad:** | Alta |
| **Criterios de Aceptación:** | - El sistema debe mostrar un formulario de registro claro. <br> - El usuario debe poder elegir entre el rol "Cliente" o "Freelancer". <br> - El sistema debe validar que los campos requeridos (nombre, email, contraseña, país, rol) no estén vacíos. <br> - El email debe tener un formato válido. <br> - La contraseña debe tener al menos 8 caracteres. |

| Título: **Inicio de Sesión Seguro** | |
| :--- | :--- |
| **Nro Spring:** HU-02 | **Responsable:** Desarrollador |
| **Quiero:** | Iniciar sesión de forma segura para acceder a mi panel personalizado. |
| **Como:** | Proporcionando mi correo electrónico y contraseña en la página de login. |
| **Cuando:** | Al acceder a la página de "Ingresa" desde cualquier parte del sitio. |
| **Prioridad:** | Alta |
| **Criterios de Aceptación:** | - El sistema debe autenticar las credenciales del usuario contra la base de datos. <br> - En caso de éxito, el sistema debe redirigir al usuario al dashboard correspondiente a su rol (cliente o freelancer). <br> - En caso de fallo, el sistema debe mostrar un mensaje de error claro ("Credenciales incorrectas"). <br> - La sesión del usuario debe mantenerse activa hasta que se cierre explícitamente. |

| Título: **Publicación de Nuevos Proyectos** | |
| :--- | :--- |
| **Nro Spring:** HU-03 | **Responsable:** Desarrollador |
| **Quiero:** | Como cliente, poder publicar una oferta de trabajo detallada. |
| **Como:** | Completando un formulario que me permita especificar el título, la descripción, la categoría del proyecto, las habilidades necesarias y el tipo y monto del presupuesto. |
| **Cuando:** | Desde mi panel de cliente, al hacer clic en la opción "Publicar un proyecto". |
| **Prioridad:** | Alta |
| **Criterios de Aceptación:** | - El formulario debe contener todos los campos necesarios para detallar el proyecto. <br> - El cliente debe poder agregar múltiples habilidades requeridas. <br> - El sistema debe validar que los campos principales (título, descripción, presupuesto) estén completos antes de permitir la publicación. <br> - Una vez publicado, el proyecto debe aparecer en el listado de oportunidades para los freelancers. |

| Título: **Visualización y Aceptación de Propuestas** | |
| :--- | :--- |
| **Nro Spring:** HU-04 | **Responsable:** Desarrollador |
| **Quiero:** | Como cliente, poder revisar y comparar todas las propuestas que los freelancers han enviado a mi proyecto. |
| **Como:** | Accediendo a la vista de "Ver Propuestas" de un proyecto específico, donde se listan todos los candidatos con su oferta y carta de presentación. |
| **Cuando:** | Desde mi panel de proyectos, al hacer clic en un proyecto que tenga propuestas recibidas. |
| **Prioridad:** | Alta |
| **Criterios de Aceptación:** | - Se debe mostrar una tarjeta por cada propuesta con la información del freelancer, su monto propuesto y un extracto de su carta. <br> - Debo tener un botón para "Aceptar" y otro para "Rechazar" en cada propuesta. <br> - Al aceptar una propuesta, el estado del proyecto debe cambiar a "in-progress" y las demás propuestas deben quedar inactivas. <br> - Al rechazar, solo se actualiza el estado de esa propuesta específica. |

| Título: **Búsqueda y Filtro de Proyectos** | |
| :--- | :--- |
| **Nro Spring:** HU-05 | **Responsable:** Desarrollador |
| **Quiero:** | Como freelancer, encontrar oportunidades de trabajo que se ajusten a mis habilidades. |
| **Como:** | Usando una barra de búsqueda y filtros por categoría profesional en el panel de oportunidades laborales. |
| **Cuando:** | Al navegar por la sección "Oportunidades" de mi panel de freelancer. |
| **Prioridad:** | Alta |
| **Criterios de Aceptación:** | - El panel debe mostrar por defecto todos los proyectos con estado "abierto". <br> - Debo poder escribir palabras clave en la búsqueda para filtrar por título o descripción. <br> - Debo poder seleccionar una categoría para ver únicamente los proyectos de ese sector. <br> - Los resultados deben actualizarse automáticamente al aplicar un filtro. |

| Título: **Envío de Propuestas Detalladas** | |
| :--- | :--- |
| **Nro Spring:** HU-06 | **Responsable:** Desarrollador |
| **Quiero:** | Como freelancer, poder aplicar a un proyecto que me interese. |
| **Como:** | Rellenando un formulario de propuesta donde pueda escribir una carta de presentación, especificar mi oferta económica y el tiempo de entrega estimado. |
| **Cuando:** | Al hacer clic en el botón "Aplicar ahora" en la vista de un proyecto. |
| **Prioridad:** | Alta |
| **Criterios de Aceptación:** | - El formulario debe mostrar los detalles clave del proyecto al que estoy aplicando. <br> - El sistema debe validar que la carta de presentación y el monto propuesto estén completos. <br> - Al enviar, la propuesta debe ser visible para el cliente y aparecer en mi historial de propuestas enviadas. <br> - El sistema debe enviarme una notificación confirmando que mi propuesta fue enviada. |

| Título: **Generación Automática de Contratos** | |
| :--- | :--- |
| **Nro Spring:** HU-07 | **Responsable:** Desarrollador |
| **Quiero:** | Que se formalice el acuerdo de trabajo automáticamente cuando acepto una propuesta. |
| **Como:** | Aceptando la propuesta de un freelancer. |
| **Cuando:** | Como cliente, al presionar el botón "Aceptar" en una propuesta. |
| **Prioridad:** | Alta |
| **Criterios de Aceptación:** | - Al aceptar una propuesta, el sistema debe crear un nuevo documento de "contrato" en la base de datos. <br> - El contrato debe heredar los datos del proyecto y la propuesta (título, monto acordado, IDs de cliente y freelancer). <br> - El estado inicial del contrato debe ser "activo". <br> - Tanto el cliente como el freelancer deben poder ver este nuevo contrato en sus respectivos paneles. |

| Título: **Gestión del Ciclo de Vida del Contrato** | |
| :--- | :--- |
| **Nro Spring:** HU-08 | **Responsable:** Desarrollador |
| **Quiero:** | Poder actualizar el estado de un contrato según el progreso del trabajo. |
| **Como:** | Usando los botones de acción disponibles en la vista de contratos de mi panel. |
| **Cuando:** | Durante la vigencia de un contrato. |
| **Prioridad:** | Alta |
| **Criterios de Aceptación:** | - El freelancer debe poder marcar un contrato como "Completado". <br> - El cliente debe poder "Reportar un problema", cambiando el estado a "En disputa". <br> - El freelancer debe poder "Cancelar" un contrato activo, notificando al cliente. <br> - El cliente debe poder "Aprobar" un trabajo completado o en disputa. <br> - El cliente debe poder "Liberar" un proyecto cuyo contrato fue cancelado. |

| Título: **Generación y Pago de Facturas** | |
| :--- | :--- |
| **Nro Spring:** HU-09 | **Responsable:** Desarrollador |
| **Quiero:** | Que el sistema gestione la facturación de forma automática y transparente. |
| **Como:** | El sistema debe crear una factura al iniciar un contrato y actualizarla cuando el cliente libera el pago. |
| **Cuando:** | Durante el ciclo de vida del contrato. |
| **Prioridad:** | Alta |
| **Criterios de Aceptación:** | - Al crearse un contrato, se debe generar una factura con estado "pendiente". <br> - Cuando el cliente aprueba un trabajo y libera el pago, la factura asociada debe cambiar su estado a "pagada". <br> - Cuando un freelancer cancela un contrato, la factura pendiente debe cambiar a "cancelada". <br> - Los usuarios deben poder ver el detalle de cada factura. |

| Título: **Notificaciones del Sistema** | |
| :--- | :--- |
| **Nro Spring:** HU-10 | **Responsable:** Desarrollador |
| **Quiero:** | Estar informado en tiempo real sobre los eventos importantes relacionados con mis proyectos y contratos. |
| **Como:** | Recibiendo alertas automáticas en el panel de notificaciones. |
| **Cuando:** | Ocurren eventos clave como recibir una propuesta, la aceptación de un contrato, la liberación de un pago o la cancelación de un proyecto. |
| **Prioridad:** | Alta |
| **Criterios de Aceptación:** | - Las notificaciones deben generarse para el usuario correcto (cliente o freelancer) según el evento. <br> - Deben contener un título claro y una descripción del evento. <br> - El sistema debe indicar si una notificación ha sido leída o no. <br> - Debe haber un panel donde se listen todas las notificaciones del usuario. |

#### **Historias de Usuario - Requisitos No Funcionales**

| Título: **Interfaz Intuitiva y Fácil de Navegar** | |
| :--- | :--- |
| **Nro Spring:** HU-11 | **Responsable:** Desarrollador |
| **Quiero:** | Entender cómo usar la plataforma rápidamente sin necesidad de un manual. |
| **Como:** | A través de una interfaz de usuario con un diseño claro, menús de navegación lógicos y botones de acción bien identificados. |
| **Cuando:** | En todo momento mientras uso la aplicación. |
| **Prioridad:** | Alta |
| **Criterios de Aceptación:** | - Un nuevo usuario debe poder registrarse y publicar o aplicar a un proyecto en menos de 5 minutos. <br> - Los elementos de navegación principales (paneles, perfiles, etc.) deben ser accesibles desde cualquier página del dashboard. <br> - Los iconos y textos deben ser consistentes y representativos de la acción que realizan. |

| Título: **Diseño Responsivo y Adaptable** | |
| :--- | :--- |
| **Nro Spring:** HU-12 | **Responsable:** Desarrollador |
| **Quiero:** | Usar la plataforma cómodamente desde mi computadora, tableta o teléfono móvil. |
| **Como:** | La interfaz se debe ajustar automáticamente al tamaño de mi pantalla, reorganizando los elementos para garantizar la legibilidad y funcionalidad. |
| **Cuando:** | Al acceder a la aplicación desde cualquier dispositivo. |
| **Prioridad:** | Alta |
| **Criterios de Aceptación:** | - Todos los botones y campos de formulario deben ser fácilmente utilizables en pantallas táctiles. <br> - El texto debe ser legible sin necesidad de hacer zoom. <br> - Las tablas de datos deben ser navegables horizontalmente en pantallas pequeñas si es necesario. <br> - Las imágenes no deben desbordar sus contenedores. |

| Título: **Tiempos de Carga Rápidos** | |
| :--- | :--- |
| **Nro Spring:** HU-13 | **Responsable:** Desarrollador |
| **Quiero:** | Que la aplicación se sienta rápida y no tener que esperar mucho para que carguen las páginas. |
| **Como:** | Optimizando las consultas a la base de datos y el tamaño de los recursos (imágenes, scripts) para que la carga sea eficiente. |
| **Cuando:** | Al navegar entre las diferentes secciones de la aplicación, como el listado de proyectos o el panel de contratos. |
| **Prioridad:** | Alta |
| **Criterios de Aceptación:** | - El tiempo de carga inicial de las páginas principales (First Contentful Paint) debe ser inferior a 2.5 segundos. <br> - Las consultas a Firestore deben utilizar índices para ser eficientes. <br> - Las imágenes deben ser servidas en formatos modernos y con el tamaño adecuado. |

| Título: **Consistencia de Datos en Operaciones Críticas** | |
| :--- | :--- |
| **Nro Spring:** HU-14 | **Responsable:** Desarrollador |
| **Quiero:** | Estar seguro de que cuando realizo una acción importante, como aceptar una propuesta, todos los cambios se apliquen correctamente o ninguno. |
| **Como:** | El sistema debe usar transacciones o lotes de escritura (write batches) para agrupar operaciones relacionadas. |
| **Cuando:** | Al realizar acciones críticas como aceptar una propuesta, cancelar un contrato o liberar un pago. |
| **Prioridad:** | Alta |
| **Criterios de Aceptación:** | - Si la aceptación de una propuesta falla al crear el contrato, tampoco debe crearse la factura ni actualizarse el estado del proyecto. <br> - Todas las operaciones dentro de un lote (ej. actualizar contrato, proyecto y factura) deben completarse con éxito. Si una falla, todas deben revertirse. |

| Título: **Autenticación Segura** | |
| :--- | :--- |
| **Nro Spring:** HU-15 | **Responsable:** Desarrollador |
| **Quiero:** | Que mi cuenta y mis datos estén protegidos contra accesos no autorizados. |
| **Como:** | El sistema debe usar un servicio de autenticación robusto (Firebase Authentication) y seguir las mejores prácticas de seguridad. |
| **Cuando:** | Durante el proceso de inicio de sesión y al realizar acciones sensibles como cambiar la contraseña. |
| **Prioridad:** | Alta |
| **Criterios de Aceptación:** | - Las contraseñas no deben almacenarse en texto plano. <br> - El sistema debe proteger contra ataques de fuerza bruta (limitando intentos de login). <br> - Para cambiar la contraseña, el sistema debe requerir que el usuario ingrese su contraseña actual para re-autenticarse. |

---

### **Glosario**

A continuación se indican los términos clave utilizados en el proyecto EasyWork.

| Término | Descripción |
| :--- | :--- |
| **Freelancer** | Profesional independiente que ofrece sus servicios a clientes por proyecto o por tiempo determinado, utilizando la plataforma para encontrar oportunidades de trabajo. |
| **Cliente** | Persona o empresa que publica un proyecto en la plataforma con el objetivo de contratar a un freelancer para que realice un trabajo específico. |
| **Proyecto** | Tarea o trabajo específico que un cliente publica en la plataforma. Incluye detalles como título, descripción, habilidades requeridas y presupuesto. |
| **Propuesta** | Oferta que un freelancer envía a un cliente para un proyecto publicado. Incluye una carta de presentación, el monto que cobrará y el tiempo de entrega estimado. |
| **Contrato** | Acuerdo formal y automático que se crea en la plataforma cuando un cliente acepta la propuesta de un freelancer. Contiene los términos acordados del trabajo. |
| **Factura** | Documento financiero generado automáticamente al crearse un contrato. Sirve como registro del pago pendiente y se actualiza a "pagada" una vez que el cliente libera los fondos. |
| **Dashboard / Panel** | Interfaz principal y personalizada para cada usuario (cliente o freelancer) donde pueden gestionar sus proyectos, contratos, mensajes y notificaciones. |
| **Estado del Contrato** | Indicador que muestra la situación actual de un trabajo: Activo, Pendiente de Aprobación, Completado, En Disputa o Cancelado. |
| **Notificación** | Alerta automática que el sistema envía a los usuarios para informarles sobre eventos importantes, como nuevas propuestas, aceptación de contratos o pagos. |
| **Disputa** | Estado que se activa cuando un cliente reporta un problema con el trabajo entregado. Requiere comunicación entre las partes para resolver el inconveniente. |

---

### **Índice Específico**

*   6.13. Edición del Perfil de Freelancer
*   6.12. Reportes de Ingresos
*   6.11. Detalle de Factura
