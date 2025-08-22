# Documentación del Proyecto: EasyWork

### **1. Objeto del documento**

El propósito de este documento es proporcionar una guía completa y detallada sobre el funcionamiento de la plataforma de freelancing "EasyWork". Sirve como un manual de usuario exhaustivo que describe cada una de las funcionalidades clave, los flujos de trabajo para los diferentes roles (Cliente y Freelancer) y los requisitos que definen el sistema.

Este manual está diseñado para ser una referencia tanto para el equipo de desarrollo y mantenimiento como para los usuarios finales, garantizando que todos los participantes tengan una comprensión clara y unificada de la plataforma.

### **2. Participantes**

La plataforma EasyWork está diseñada para dos tipos principales de usuarios:

*   **Clientes:** Personas o empresas que buscan contratar talento para proyectos específicos. Utilizan la plataforma para publicar ofertas de trabajo, revisar propuestas, gestionar contratos y procesar pagos.
*   **Freelancers:** Profesionales independientes que ofrecen sus servicios. Utilizan la plataforma para encontrar oportunidades laborales, enviar propuestas, gestionar sus proyectos, comunicarse con los clientes y recibir pagos por su trabajo.

Adicionalmente, el equipo de desarrollo y soporte de EasyWork actúa como administrador de la plataforma, garantizando su correcto funcionamiento y proporcionando asistencia cuando sea necesario.

### **3. Objetivos**

Los objetivos principales de la plataforma EasyWork son:

1.  **Conectar Talento con Oportunidades:** Crear un mercado digital eficiente y seguro donde los clientes puedan encontrar fácilmente a los profesionales que necesitan y los freelancers puedan acceder a una amplia gama de proyectos.
2.  **Facilitar la Gestión de Proyectos:** Ofrecer herramientas intuitivas para gestionar todo el ciclo de vida de un proyecto, desde la publicación de la oferta hasta la entrega final y el pago.
3.  **Garantizar Transacciones Seguras:** Proporcionar un sistema de pagos protegidos y un mecanismo de disputas para asegurar que tanto clientes como freelancers puedan trabajar con confianza y tranquilidad.
4.  **Promover la Comunicación Transparente:** Fomentar una comunicación clara y directa entre las partes a través de herramientas de mensajería integradas, asegurando que los requisitos y expectativas estén alineados.

### **4. Manual de usuario**

A continuación, se detalla el funcionamiento de cada una de las pantallas y flujos de trabajo dentro de la plataforma EasyWork.

#### **4.1. Página de Inicio (Landing Page)**

La página de inicio es la puerta de entrada a la plataforma EasyWork y está diseñada para comunicar su propuesta de valor de manera clara y directa tanto a clientes como a freelancers.

Como se puede ver en la figura, la página se divide en varias secciones estratégicas:

1.  **Barra de Navegación Superior:** Proporciona acceso rápido a las acciones más importantes:
    *   **Quiero contratar / Quiero trabajar:** Segmenta inmediatamente a los usuarios según sus intenciones.
    *   **Ingresa / Regístrate:** Botones claros para la autenticación de usuarios.

2.  **Sección Principal (Hero Section):** Es la primera impresión y contiene los elementos más importantes para captar la atención.
    *   **Título Principal:** "Impulsa tu negocio con el mejor talento remoto de América Latina". Un mensaje potente que resume el objetivo de la plataforma.
    *   **Propuesta de Valor:** Un párrafo que explica los beneficios clave: rapidez, seguridad y acceso a talento en la misma zona horaria.
    *   **Generadores de Confianza:** Iconos como "Consulta Gratuita", "Garantía de satisfacción" y "Pagos protegidos" que ayudan a mitigar dudas y a construir credibilidad.
    *   **Llamadas a la Acción (CTAs):** Dos botones prominentes ("Quiero contratar" y "¿Quieres trabajar?") que guían al usuario hacia el siguiente paso lógico según su necesidad.

3.  **Sección de Habilidades:**
    *   Bajo el título "DESCUBRE TALENTOS CON LAS HABILIDADES QUE NECESITAS", esta sección muestra las principales categorías de trabajo disponibles (Programación, Diseño y Multimedia, Marketing).
    *   Cada categoría lista ejemplos específicos de habilidades, ayudando a los clientes a entender la variedad de servicios que pueden encontrar y a los freelancers a ver dónde encaja su perfil.

4.  **Notificación de Cierre de Sesión:**
    *   En la esquina inferior derecha, se puede observar una notificación temporal que confirma una acción reciente del usuario: **"¡Sesión cerrada! Has cerrado sesión exitosamente."**. Este tipo de mensajes (toasts) proporciona retroalimentación inmediata sobre las acciones realizadas.

En resumen, la página de inicio funciona como un embudo de bienvenida, orientando a los nuevos visitantes y proporcionando un punto de partida claro y seguro para su viaje dentro de EasyWork.

#### **4.2. Flujo del Cliente**

##### **4.2.1. Revisión y Aprobación de Entregas**

Cuando un freelancer marca un proyecto como "completado", el cliente recibe una notificación y el contrato pasa al estado **"Pendiente de tu aprobación"**. Esta es una fase crítica donde el cliente debe revisar el trabajo entregado.

Como se muestra en la figura (tarjeta superior), la interfaz del cliente en su panel de **"Contratos"** se actualiza para facilitar esta decisión:

1.  **Estado "Pendiente de tu aprobación":** La etiqueta de estado del contrato cambia a un color neutro o de advertencia con el texto correspondiente. Esto indica que se requiere una acción por parte del cliente para continuar.
2.  **Botones de Acción:** Se presentan dos opciones claras y distintas para el cliente:
    *   **Aprobar y Liberar Pago:** Si el cliente está satisfecho con el trabajo, puede hacer clic en este botón. Al hacerlo, el contrato se marcará como "Completado" y, lo más importante, el pago depositado en garantía será liberado al freelancer.
    *   **Reportar Problema:** Si la entrega no cumple con los requisitos acordados, el cliente puede seleccionar esta opción. Esto cambiará el estado del contrato a "En disputa" e iniciará un proceso formal de mediación para resolver el conflicto.

Este paso asegura que el cliente tenga el control final sobre la aceptación del trabajo y la liberación de los fondos, protegiendo su inversión hasta que esté completamente satisfecho.

##### **4.2.2. Gestión de Contratos en Disputa**

No todos los proyectos salen perfectos a la primera. Si un cliente no está satisfecho con el trabajo entregado por un freelancer, tiene la opción de marcar el proyecto como "En disputa" en lugar de aprobarlo. Esta acción inicia un proceso formal de mediación.

Como se muestra en la figura, cuando un cliente hace clic en **"Reportar Problema"**, la interfaz de su panel de **"Contratos"** cambia para reflejar la nueva situación:

1.  **Estado "En Disputa":** La etiqueta de estado del contrato cambia a un llamativo color rojo con el texto **"En Disputa"**. Esto sirve como una alerta visual clara de que el proyecto requiere atención inmediata de ambas partes.
2.  **Confirmación y Siguiente Paso:** Una notificación (toast), como se ve en la tarjeta inferior de la imagen, confirma la acción: **"Problema Reportado. Se ha notificado al freelancer. Por favor, inicia una conversación para resolverlo."** Este mensaje es clave, ya que insta al cliente a utilizar la herramienta de mensajería de la plataforma para discutir los problemas con el freelancer y buscar una solución.
3.  **Nueva Acción: "Resolver y Liberar Pago":** El conjunto de botones de acción cambia. Ahora, la única opción disponible es **"Resolver y Liberar Pago"**. Este botón está diseñado para ser utilizado *después* de que el cliente y el freelancer hayan negociado una solución (por ejemplo, el freelancer ha realizado las correcciones solicitadas). Al hacer clic en este botón, el cliente confirma que la disputa ha sido resuelta satisfactoriamente, el contrato se marcará como "Completado" y el pago se liberará al freelancer.

El estado "En Disputa" es una herramienta de protección para el cliente, que congela el pago hasta que el trabajo cumpla con los requisitos acordados, fomentando la comunicación y la resolución de problemas antes de dar por finalizado el proyecto.

##### **4.2.3. Finalización Exitosa de un Contrato**

Cuando un cliente está satisfecho con el trabajo entregado y hace clic en **"Aprobar y Liberar Pago"**, el ciclo del proyecto llega a su fin de manera exitosa. La interfaz del panel de **"Contratos"** se actualiza para reflejar esta conclusión, como se puede observar en la tarjeta superior de la figura.

Los cambios visuales y funcionales son los siguientes:

1.  **Estado "Completado":** El estado del contrato cambia a **"Completado"**, indicado por una etiqueta (badge) de color verde. Este color universalmente reconocido como éxito le confirma al cliente que el proyecto ha sido cerrado satisfactoriamente.
2.  **Notificación de Éxito:** Una notificación (toast) de color verde aparece en la esquina de la pantalla, mostrando el mensaje **"Proyecto Aprobado. El pago ha sido liberado al freelancer."**. Esta confirmación explícita le da al cliente la tranquilidad de que la transacción se ha procesado correctamente.
3.  **Sin Acciones Adicionales:** Al igual que con los contratos cancelados, una vez que un proyecto está completado, todos los botones de acción desaparecen de la tarjeta. El ciclo ha terminado y no se pueden realizar más modificaciones.

La imagen también muestra otro contrato con el estado **"Cancelado"**. Esto ilustra cómo el panel de "Contratos" sirve como un historial completo, permitiendo al cliente ver no solo sus proyectos activos y pendientes, sino también un registro claro de todos los trabajos pasados, ya sea que se hayan completado con éxito o que se hayan cancelado.

#### **4.3. Flujo del Freelancer**

##### **4.3.1. Panel de Mis Proyectos**

Una vez que un cliente acepta la propuesta de un freelancer, el proyecto se formaliza y aparece en el panel de **"Mis Proyectos"** del freelancer. Esta sección es el centro de operaciones donde el freelancer gestiona todos sus trabajos activos y pasados.

Como se muestra en la figura, la interfaz está diseñada para ofrecer una visión clara del estado de cada proyecto:

1.  **Información del Contrato:** Cada proyecto se presenta en una tarjeta que incluye detalles clave como el título del proyecto, el nombre del cliente, el monto acordado y la fecha de inicio.
2.  **Estado del Contrato:** Una etiqueta de color (badge) indica el estado actual del trabajo. En el ejemplo, el proyecto tiene el estado **"Activo"**, lo que significa que el trabajo está en curso.
3.  **Acciones del Freelancer:** Dependiendo del estado del contrato, el freelancer tiene un conjunto de acciones disponibles:
    *   **Notificar Retraso:** Si el freelancer anticipa que no podrá cumplir con la fecha de entrega, puede usar este botón para enviar una notificación proactiva al cliente.
    *   **Cancelar Proyecto:** Si por alguna razón el freelancer no puede continuar con el trabajo, tiene la opción de cancelar el contrato. Esta acción también notificará al cliente.
    *   **Marcar como Completado:** Una vez que el trabajo está terminado y listo para la revisión del cliente, el freelancer hace clic en este botón. Al hacerlo, el estado del contrato cambiará a **"Pendiente de aprobación"**, y el cliente será notificado para que revise la entrega.

Este panel permite al freelancer tener un control total sobre su carga de trabajo, comunicarse de manera efectiva sobre el progreso y gestionar el ciclo de vida de cada contrato de manera profesional.

##### **4.3.2. Notificar Retraso en un Proyecto**

La comunicación proactiva es fundamental en cualquier proyecto. Si un freelancer se da cuenta de que podría necesitar más tiempo del acordado para completar una tarea, puede notificar al cliente directamente desde su panel de proyectos.

Como se muestra en la figura, al hacer clic en el botón **"Notificar Retraso"**, el sistema no cambia el estado del contrato, pero sí realiza una acción clave:

1.  **Envío de Notificación:** Se envía una notificación automática al cliente, informándole que el proyecto podría experimentar un retraso.
2.  **Mensaje de Confirmación:** El freelancer recibe una confirmación inmediata en su pantalla a través de una notificación (toast) que dice: **"Cliente notificado. Se ha enviado una notificación de retraso al cliente."**

Esta funcionalidad fomenta la transparencia y permite a ambas partes discutir y renegociar los plazos si es necesario, evitando malentendidos y manteniendo una buena relación profesional. El contrato permanece en estado **"Activo"**, ya que la notificación es un aviso, no una modificación formal del acuerdo.

##### **4.3.3. Cancelación de un Proyecto**

Pueden surgir circunstancias imprevistas que obliguen a un freelancer a retirarse de un proyecto. Para estos casos, la plataforma ofrece una opción de cancelación clara.

Cuando un freelancer hace clic en el botón **"Cancelar Proyecto"** en un contrato activo, ocurren dos cosas importantes, como se puede ver en la figura:

1.  **Actualización de Estado:** El estado del contrato cambia inmediatamente a **"Cancelado"**, indicado por una etiqueta de color naranja. Esto detiene formalmente todo el trabajo relacionado con el proyecto. Además, se notifica al cliente sobre la cancelación.
2.  **Retroalimentación al Usuario:** El freelancer recibe una notificación de confirmación (toast) que dice: **"Estado del proyecto actualizado. El cliente ha sido notificado."**

Una vez cancelado, el contrato queda en el historial del freelancer pero sin acciones disponibles, ya que el ciclo del proyecto se ha interrumpido. Esta funcionalidad asegura que el proceso de cancelación quede registrado formalmente en la plataforma.

##### **4.3.4. Proyecto Pendiente de Aprobación**

Cuando un freelancer finaliza su trabajo, el siguiente paso es entregarlo para que el cliente lo revise. Esto se hace haciendo clic en el botón **"Marcar como Completado"**.

Como se ilustra en la figura, esta acción desencadena un cambio de estado crucial en el ciclo de vida del proyecto:

1.  **Cambio de Estado:** El estado del contrato se actualiza a **"Pendiente de aprobación"**, indicado por una etiqueta de color azul o neutro. Esto significa que la pelota está ahora en el tejado del cliente. El sistema notifica automáticamente al cliente que el trabajo está listo para su revisión.
2.  **Desactivación de Acciones:** Una vez que el proyecto está pendiente de aprobación, los botones de acción para el freelancer (como "Cancelar" o "Notificar Retraso") desaparecen. Esto es lógico, ya que el trabajo ya ha sido entregado y ahora se espera la respuesta del cliente.

Este estado sirve como un puente entre la finalización del trabajo por parte del freelancer y la aceptación final por parte del cliente, asegurando un flujo de proceso ordenado y claro para ambas partes.

##### **4.3.5. Panel de Facturación**

Una vez que un freelancer completa un trabajo o un contrato es cancelado, la plataforma genera automáticamente una factura para mantener un registro financiero claro y profesional. El panel de **"Facturación"**, accesible desde el menú desplegable **"Mis finanzas"**, es donde el freelancer puede consultar y gestionar todos estos documentos.

Como se observa en la figura, la página presenta una tabla titulada **"Todas las facturas"**, que resume la información esencial de cada transacción:

*   **Proyecto:** El nombre del proyecto asociado a la factura.
*   **Cliente:** El nombre del cliente para quien se realizó el trabajo.
*   **Fecha:** La fecha en que se generó la factura (generalmente, al inicio del contrato).
*   **Total:** El monto total facturado por el trabajo.
*   **Estado:** Una etiqueta de color que indica el estado actual del pago:
    *   **Pagada (Verde):** El cliente ha aprobado el trabajo y los fondos han sido procesados.
    *   **Cancelada (Naranja):** El contrato fue cancelado por alguna de las partes, y por lo tanto, el pago no se procesará.
    *   **Pendiente (Rojo - no mostrado en la imagen):** La factura se ha generado, pero el pago aún no ha sido liberado por el cliente.
*   **Acciones:** Un botón **"Ver"** que permite al freelancer acceder a una vista detallada de la factura.

Este panel es una herramienta indispensable para que el freelancer lleve un control transparente y organizado de sus ingresos, consulte el estado de sus pagos y acceda a los detalles de cada factura para sus propios registros contables.

##### **4.3.6. Detalle de Factura**

Al hacer clic en el botón "Ver" de cualquier factura en el panel de **"Facturación"**, el usuario es dirigido a una vista detallada del documento, como la que se muestra en la figura. Esta página presenta una factura profesional y completa, lista para ser descargada o enviada.

La estructura de la factura incluye:

1.  **Acciones Principales:** En la parte superior, fuera del cuerpo de la factura, el usuario tiene dos botones clave:
    *   **Descargar PDF:** Permite guardar una copia de la factura en formato PDF, ideal para registros contables o para enviarla por otros medios.
    *   **Enviar por Correo:** Envía una notificación por correo electrónico directamente al cliente (o al freelancer, si es el cliente quien la envía) con un enlace a la factura.

2.  **Encabezado de la Factura:**
    *   Incluye el logo de **EasyWork**, el número de factura único (ej. `# RerlZW3Y`) y, lo más importante, el estado del pago. En la imagen, el estado **"PAGADA"** en color verde indica que la transacción ha sido completada con éxito.

3.  **Información de las Partes:**
    *   **Facturar a:** Muestra los datos del cliente, incluyendo su nombre y correo electrónico.
    *   **De:** Muestra los datos del freelancer.

4.  **Fechas Relevantes:** Se especifican claramente la **Fecha de Emisión** y la **Fecha de Pago**.

5.  **Cuerpo de la Factura:**
    *   Una tabla detalla los servicios prestados bajo el concepto "Servicios de Freelance", con una breve descripción y el total.

6.  **Resumen Financiero:**
    *   En la parte inferior derecha, se desglosa el **Subtotal**, los **Impuestos** (que en este caso son del 0%) y el **Total** final, proporcionando una claridad financiera completa.

Esta vista no solo sirve como un recibo formal, sino que también refuerza la profesionalidad y la transparencia de las transacciones realizadas a través de la plataforma EasyWork.

##### **4.3.7. Reportes de Ingresos**

Para que un freelancer pueda tomar decisiones informadas sobre su carrera y su negocio, es fundamental que entienda sus patrones de ingresos. El panel de **"Reportes de Ingresos"**, accesible desde el menú "Mis finanzas", ofrece una visión gráfica y numérica de su rendimiento financiero.

La página, como se ve en la figura, se compone de tres partes principales:

1.  **Filtros de Datos:** En la esquina superior derecha, el freelancer puede personalizar la información que visualiza mediante dos filtros:
    *   **Filtro por Cliente:** Permite ver los ingresos generados por "Todos los clientes" o seleccionar un cliente específico (como "cliente5" en el ejemplo) para analizar la relación comercial con ese cliente en particular.
    *   **Filtro por Año:** Permite seleccionar el año fiscal que se desea analizar, en este caso, "2025".

2.  **Tarjetas de Indicadores Clave (KPIs):** En la parte superior, tres tarjetas resumen las métricas más importantes:
    *   **Ingresos Totales:** Muestra la suma total de dinero ganado en el año seleccionado, según el filtro de cliente aplicado.
    *   **Total de Clientes:** Indica el número total de clientes únicos con los que el freelancer ha trabajado históricamente.
    *   **Ingreso Promedio / Cliente:** Calcula el valor promedio que ha generado cada cliente a lo largo del tiempo, una métrica útil para entender el valor de cada relación comercial.

3.  **Gráfico de Ingresos Mensuales:**
    *   Este gráfico de barras es el componente visual principal y muestra los ingresos obtenidos mes a mes durante el año seleccionado.
    *   Permite al freelancer identificar fácilmente sus meses de mayor y menor actividad, entender la estacionalidad de su trabajo y visualizar su crecimiento a lo largo del tiempo. En el ejemplo, se puede ver un único ingreso de $1,000 en el mes de agosto.

En conjunto, esta página transforma los datos de facturación en información valiosa, ayudando al freelancer a planificar sus finanzas, identificar a sus clientes más importantes y establecer metas de crecimiento realistas.

##### **4.3.8. Edición del Perfil de Freelancer**

El perfil de un freelancer es su carta de presentación y su principal herramienta de marketing dentro de EasyWork. La plataforma ofrece una página de **"Mi Perfil"** muy completa, como se muestra en la figura, donde los profesionales pueden gestionar toda la información que los clientes verán.

Esta página está diseñada como un formulario modular, dividido en tarjetas (Cards) para organizar la información de manera lógica y fácil de editar:

1.  **Encabezado del Perfil:**
    *   En la parte superior, se muestra una vista previa del perfil con el avatar, el nombre completo y el titular profesional (ej. "traductor profesional"). Estos campos son editables directamente.

2.  **Acerca de tu profesión:**
    *   **Categoría Principal:** Permite seleccionar el área de especialización principal (en el ejemplo, "Redacción y Traducción").
    *   **Experiencia en IT:** Un campo para indicar los años de experiencia en el sector.

3.  **Habilidades:**
    *   Una sección dinámica donde el freelancer puede añadir todas las habilidades relevantes para su profesión. Al escribir una habilidad y presionar "Agregar", esta se convierte en una etiqueta (badge). Las habilidades existentes se pueden eliminar fácilmente haciendo clic en la "x".

4.  **Idiomas:**
    *   Funciona de manera similar a las habilidades, permitiendo al freelancer listar todos los idiomas que domina para que los clientes internacionales puedan encontrarlo.

**Acciones Finales:**

En la parte inferior de la página, dos botones flotantes ofrecen las acciones finales:

*   **Ver Hoja de Vida:** Lleva al freelancer a una vista previa de cómo se verá su currículum o perfil público, maquetado profesionalmente con toda la información que ha ingresado.
*   **Guardar Cambios:** El botón más importante. Al hacer clic, todos los cambios realizados en las diferentes secciones del formulario se guardan en la base de datos, actualizando el perfil del freelancer en toda la plataforma.

Esta página centraliza toda la gestión de la identidad profesional del freelancer, permitiéndole mantener su perfil siempre actualizado y atractivo para atraer a los mejores clientes.

##### **4.3.9. Visualización de la Hoja de Vida (Currículum)**

Después de que un freelancer ha completado y guardado su información en la sección **"Mi Perfil"**, puede visualizar cómo se presenta esta información a los clientes potenciales. Al hacer clic en el botón **"Ver Hoja de Vida"**, se accede a una página maquetada como un currículum profesional, tal como se muestra en la figura.

Esta página está diseñada para ser la carta de presentación definitiva del freelancer y está optimizada para ser compartida o impresa.

**Características Principales:**

1.  **Acciones de la Página:** En la parte superior, se encuentran dos botones funcionales:
    *   **Volver al Panel:** Permite al freelancer regresar a su dashboard para continuar gestionando sus proyectos.
    *   **Descargar PDF:** Una de las funciones más importantes. Al hacer clic, se genera una versión en PDF de esta misma vista, perfecta para que el freelancer la guarde, la envíe por correo electrónico o la adjunte en otras aplicaciones.

2.  **Diseño de Dos Columnas:** La información se organiza de manera clara y legible:
    *   **Columna Izquierda (Datos de Contacto):** Contiene un avatar, la información de contacto esencial (email, teléfono, ubicación, género) y enlaces directos a sus redes profesionales como LinkedIn, GitHub o su página web personal.
    *   **Columna Derecha (Perfil Profesional):** Es el cuerpo principal del currículum. Comienza con el nombre completo y el titular profesional. Luego, se desglosan las secciones clave que un cliente necesita para evaluar al candidato:
        *   **Perfil:** Un resumen de la experiencia y habilidades.
        *   **Experiencia Profesional:** Datos concretos como años de experiencia y rol principal.
        *   **Habilidades:** Un listado de las competencias técnicas o profesionales del freelancer, presentadas como etiquetas (badges).
        *   **Idiomas:** Una lista de todos los idiomas que domina.

Esta página transforma los datos del formulario de perfil en un documento pulcro y profesional, asegurando que el freelancer siempre presente su mejor cara a los potenciales clientes.

### **5. Requisitos y Casos de Uso**

#### **5.1. Requisitos Funcionales (RF)**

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

#### **5.2. Requisitos No Funcionales (RNF)**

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

#### **5.3. Historias de Usuario (HU)**

##### **5.3.1. Historias de Usuario - Requisitos Funcionales**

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

##### **5.3.2. Historias de Usuario - Requisitos No Funcionales**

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

### **6. Glosario**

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

### **Índice General**

A continuación, se presenta un índice de los puntos clave documentados sobre el funcionamiento de la plataforma.

**1. Objeto del documento**

**2. Participantes**

**3. Objetivos**

**4. Manual de usuario**
*   4.1. Página de Inicio (Landing Page)
*   4.2. Flujo del Cliente
    *   4.2.1. Revisión y Aprobación de Entregas
    *   4.2.2. Gestión de Contratos en Disputa
    *   4.2.3. Finalización Exitosa de un Contrato
*   4.3. Flujo del Freelancer
    *   4.3.1. Panel de Mis Proyectos
    *   4.3.2. Notificar Retraso en un Proyecto
    *   4.3.3. Cancelación de un Proyecto
    *   4.3.4. Proyecto Pendiente de Aprobación
    *   4.3.5. Panel de Facturación
    *   4.3.6. Detalle de Factura
    *   4.3.7. Reportes de Ingresos
    *   4.3.8. Edición del Perfil de Freelancer
    *   4.3.9. Visualización de la Hoja de Vida (Currículum)

**5. Requisitos y Casos de Uso**
*   5.1. Requisitos Funcionales (RF)
*   5.2. Requisitos No Funcionales (RNF)
*   5.3. Historias de Usuario (HU)

**6. Glosario de Términos**
