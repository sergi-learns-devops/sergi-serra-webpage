# Guía visual · Google Cloud Professional Cloud Architect

PROFESSIONAL CLOUD ARCHITECT

# Guía visual · Google Cloud Professional Cloud Architect

Resumen visual y actualizado del temario, construido a partir de tus apuntes y contrastado con la documentación oficial de Google Cloud. Cada capítulo termina con preguntas de escenario al estilo del examen.

**2 h**duración

**50–60**preguntas test / multi-selección

**2 casos**de estudio (20–30 % del examen)

**200 USD**tasa de registro

00

## El examen y cómo usar la guía

Qué evalúa el PCA hoy, qué casos de estudio hay y cómo se reparte esta guía.

Datos del examen contrastados con la [página oficial de la certificación](https://cloud.google.com/learn/certification/guides/professional-cloud-architect) (duración, formato, tasa, casos de estudio y marco Well-Architected). Los apuntes originales no incluían esta sección.

### Qué evalúa el examen

El Professional Cloud Architect diseña, desarrolla y gestiona soluciones seguras, escalables, eficientes, rentables y de alta disponibilidad que cumplen objetivos de negocio. Se espera conocer estrategia cloud, diseño de soluciones, migración de cargas, despliegue y orquestación, optimización y tecnologías open source, en entornos heredados, multicloud o híbridos.

📐

#### 1\. Diseñar y planificar la arquitectura

Requisitos de negocio y técnicos, red, almacenamiento y cómputo, migración. ~30 % del examen

🧰

#### 2\. Gestionar y aprovisionar la infraestructura

Red, almacenamiento, cómputo, IaC.

🛡️

#### 3\. Diseñar para seguridad y cumplimiento

IAM, protección de datos, perímetros, normativa.

📊

#### 4\. Analizar y optimizar procesos

Procesos técnicos y de negocio, costes, resiliencia.

🚀

#### 5\. Gestionar implementaciones

CI/CD, estrategias de despliegue, consejo a desarrolladores.

🔭

#### 6\. Excelencia operativa y de la solución

Observabilidad, fiabilidad, SRE, respuesta a incidentes.

Solo el peso de la sección 1 (~30 %) está confirmado en la guía de renovación oficial; no se han verificado los pesos de las otras cinco secciones, por eso no se muestran.

### Marco de referencia: Well-Architected Framework

Google exige familiaridad con su **Well-Architected Framework**; sus pilares impregnan las preguntas. Cuando dudes entre dos respuestas, elige la que mejor equilibre estos seis pilares con el requisito del enunciado.

**⚙️ Excelencia operativa**automatizar, observar

**🔒 Seguridad**mínimo privilegio, cifrado

**🧱 Fiabilidad**HA, DR, SLOs

**⚡ Rendimiento**escala, latencia

**💰 Costes**FinOps, uso adecuado

**🌱 Sostenibilidad**eficiencia de recursos

### Casos de estudio

Cada examen incluye **2 casos** (20–30 % de las preguntas), mostrados en pantalla dividida. Se toman de estos cuatro:

#### EHR Healthcare

Sanidad: historia clínica electrónica, cumplimiento y datos sensibles.

#### Altostrat Media

Medios con IA generativa.

#### Cymbal Retail

Comercio online en crecimiento, catálogo masivo, IA generativa.

#### KnightMotives Automotive

Sector automoción con integración de IA.

Lee los casos de estudio oficiales antes del examen y extrae para cada uno: requisitos de negocio, requisitos técnicos, restricciones (regulación, presupuesto, on-prem existente) y qué servicios de esta guía encajan.

### Mapa de la guía

| Capítulos | Tema | Áreas del examen |
| --- | --- | --- |
| 01–02 | Jerarquía de recursos, facturación, IAM, cuentas de servicio, auditoría | 1, 3 |
| 03–04 | Almacenamiento y bases de datos | 1, 2, 4 |
| 05 | Red y conectividad híbrida | 1, 2, 3 |
| 06–08 | Cómputo, GKE, serverless y operaciones | 1, 2, 6 |
| 09–13 | Datos, CI/CD, IA, API, despliegues, SRE | 4, 5, 6 |
| 14 | Chuleta final: árboles de decisión y glosario | todas |

### Cómo leer los avisos

Regla o trampa típica del examen.

Lo que ha cambiado respecto a los apuntes originales (verificado con documentación oficial).

Atajo para recordar o decidir.

Error común o limitación importante.

upd marca contenido ampliado o corregido respecto al documento original. Lo marcado como «ampliación» proviene de conocimiento general del examen y no siempre se ha verificado con el MCP; confírmalo en la documentación oficial.

01

## Fundamentos de GCP, jerarquía de recursos y facturación

Cómo se organiza todo en Google Cloud (Organización → Carpetas → Proyectos → Recursos), cómo se hereda la política y cómo se paga. Base de casi todas las preguntas de IAM y gobierno del examen PCA.

### Sobre Google Cloud Platform (GCP)

Son servicios de computación en la nube que el propio Google utiliza para sus servicios (Gmail, Maps, entre otros).

Todos los servicios de GCP proporcionan herramientas que cumplen la normativa **PCI DSS** sobre la protección de la información de las tarjetas de pago de los clientes.

🌍

#### 34 regiones

Ubicaciones geográficas

🏢

#### 101 zonas

Dentro de las regiones

📡

#### 147 ubicaciones de red perimetral

Edge locations

🗺️

#### +200 países y territorios

Disponibilidad

Fuente de las cifras: 14 de junio de 2022.

Las cifras de regiones, zonas y edge locations son las del documento original (jun-2022) y crecen con el tiempo; no se han re-verificado. Para el examen importa el concepto (región > zona > edge), no el número exacto.

### Configura un entorno de solución en la nube: la jerarquía de recursos

Dentro de GCP existe una **jerarquía de recursos** para organizar y administrar las entidades de forma jerárquica. Está dividida así:

-   Organización
-   Carpetas
-   Proyectos
-   Recursos

Esta organización jerárquica permite establecer **políticas de control de acceso** y la administración de identidades y accesos (**IAM**).

*La política vigente en un recurso = política del propio recurso ∪ política heredada de sus recursos principales.*

#### Árbol con herencia de políticas

🏢 Organización Política X

⬇ hereda X

📁 Carpeta X (heredada) \+ Y (propia)

⬇ hereda X + Y

📦 Proyecto X Y \+ Z (propia)

⬇ hereda X + Y + Z

🖥️ Compute Engine (VM)

📨 Tema de Pub/Sub

🪣 Depósito de Cloud Storage

🎯

#### Propósito de la jerarquía

-   Proporciona una **jerarquía de propiedad**: el ciclo de vida de un recurso se vincula a su superior inmediato.
-   Proporciona **puntos de conexión y herencia** para el control de acceso y las políticas de la organización.
-   Todos los recursos, excepto el nodo organización, tienen un elemento superior.

➕

#### Política vigente

Es la **unión** de la política establecida en el recurso y la política heredada de sus recursos principales. La herencia es **transitiva**.

Las políticas de organización se aplican en cuanto a recursos.

**Herencia = unión, solo hacia abajo.** Un permiso concedido en un nivel superior no puede quitarse en uno inferior con IAM «allow» (la unión solo suma). Por eso se asigna al nivel más bajo posible (mínimo privilegio).

**Ampliación (conocimiento general, no está en el documento original):** **Organization Policy** (restricciones como `constraints/compute.requireOsLogin` o restringir ubicaciones de recursos) define _qué se puede hacer_ (guardarraíles), mientras que IAM define _quién puede hacerlo_. Ambas se heredan por la jerarquía. Existen además políticas IAM «deny» y etiquetas (tags) como complemento moderno.

### ¿Qué es una organización?

Es el **nodo raíz** en la jerarquía de recursos de GCP. Es el recurso principal de las carpetas y los proyectos. Está estrechamente asociado con una cuenta de **Google Workspace** o **Cloud Identity**. Cuando un usuario con cuenta de Google Workspace o Cloud Identity crea un proyecto, se le aprovisiona automáticamente un recurso de organización.

👑

#### Roles de la organización

-   **Administrador de la organización**: control sobre todos los recursos de la nube; útil para auditar.
-   **Creador de proyectos**: controla la creación del proyecto; control sobre quién puede crear proyectos.

🛠️

#### Roles de administrador de recursos

-   **Administrador**: control total sobre todos los recursos.
-   **Visor**: ver acceso a todos los recursos.

### ¿Qué es un recurso de carpeta?

Constituyen un mecanismo de agrupación adicional y suponen **límites de aislamiento entre proyectos**. Se consideran _sub-organizaciones_ dentro de la organización. Se usan para diferenciar entidades legales, departamentos y equipos dentro de una empresa.

-   Las carpetas permiten la **delegación de derechos de administración**.
-   Actúan como **punto de herencia** de políticas de IAM y de la organización.

🔧

#### Administrador

Control total sobre las carpetas.

➕

#### Creador

Explora la jerarquía y crea carpetas.

👁️

#### Visor

Ve carpetas y proyectos debajo de un recurso.

### ¿Qué es un proyecto en GCP?

Puede considerarse la **entidad organizadora básica**. Está compuesto por la configuración, permisos y otros metadatos. Los recursos de un mismo proyecto pueden trabajar en conjunto, sujetos a las reglas de regiones y zonas. **Un proyecto no puede acceder a los recursos de otro**, a menos que se emplee una **VPC compartida** o el **intercambio de tráfico entre redes de VPC (VPC peering)**. Los proyectos se pueden **migrar a otra organización**.

#### Todos los proyectos consisten en:

🆔

#### Dos identificadores

-   **ID de proyecto**: identificador global único asignado por GCP.
-   **Número de proyecto**: se asigna automáticamente al crearlo; de solo lectura.

✏️

#### Nombre para mostrar

Mutable (se puede cambiar).

🔄

#### Estado del ciclo de vida

-   `ACTIVE`
-   `LIFECYCLE_STATE_UNSPECIFIED`
-   `DELETE_REQUESTED`
-   `DELETE_IN_PROGRESS`

🏷️

#### Etiquetas

Para filtrar proyectos.

🕒

#### Hora de creación

Marca temporal del proyecto.

| Identificador | Quién lo asigna | ¿Cambia? | ¿Único? |
| --- | --- | --- | --- |
| **ID de proyecto** | GCP (global) | No | Sí, globalmente |
| **Número de proyecto** | Automático al crear | No (solo lectura) | Sí |
| **Nombre para mostrar** | El usuario | Sí (mutable) | No necesariamente |

#### Crear, borrar y recuperar un proyecto

**Crear**Menú principal → IAM → Manage Resources

**Borrar**El proyecto pasa a DELETE\_REQUESTED

**Recuperar (≤ 30 días)**IAM → Manage Resources → Resources Pending Deletion

-   En un proyecto debe haber **un mínimo de un usuario**. Se pueden agregar tantos usuarios como se quiera y asignarles varios permisos.
-   Para gestionar permisos correctamente se puede usar **Cloud Identity** (hay que ser propietario de un dominio): producto de Identidad como Servicio (IDaaS) y gestión de la movilidad empresarial.

🧰

#### Roles de administrador de recursos (proyecto)

-   **Creador**: crea nuevos proyectos (propietario automático) y migra nuevos proyectos a la organización.
-   **Eliminador**: elimina proyectos.

🔑

#### Roles básicos dentro de proyectos

-   **Owner / Propietario**: acceso completo a todos los recursos.
-   **Editor**: edita el acceso a la mayoría de los recursos.
-   **Viewer**: acceso de lectura a la mayoría de los recursos.
-   **Browser / Navegador**: lectura para navegar en la jerarquía del proyecto (carpeta, organización y política IAM). **No** permite ver los recursos del proyecto.

#### Comparativa de roles básicos

| Rol básico | Alcance | Ver recursos | Editar recursos | Acceso total |
| --- | --- | --- | --- | --- |
| **Owner** (Propietario) | Todos los recursos | ✅ | ✅ | ✅ acceso completo |
| **Editor** | La mayoría de los recursos | ✅ | ✅ (edita el acceso a la mayoría) | ❌ |
| **Viewer** | La mayoría de los recursos | ✅ (lectura) | ❌ | ❌ |
| **Browser** (Navegador) | Jerarquía del proyecto (carpeta, organización, política IAM) | ❌ no ve los recursos | ❌ | ❌ |

**Mínimo privilegio:** los roles básicos (Owner/Editor/Viewer) son muy amplios y afectan a todos los servicios del proyecto. En el examen, si el enunciado pide «acceso granular» o «solo lo necesario» → **roles predefinidos** (o personalizados), no básicos. Y evita asignarlos a cuentas de servicio por defecto con `roles/editor`.

### Las API en los proyectos

En los proyectos podemos habilitar las **API**: interfaces programáticas para los servicios de GCP que permiten automatizar los flujos de trabajo mediante un lenguaje de programación.

\# Eliminar un proyecto de GCP
gcloud projects delete <project\_id>

\# Listar las API habilitadas en un proyecto
\# 1) conocer el Project ID
gcloud projects list
\# 2) listar los servicios habilitados
gcloud services list --project <project\_id>

El documento original escribe `gcloud project list`; el comando correcto de la CLI es `gcloud projects list` (en plural), como se muestra arriba.

### ¿Qué es un recurso?

Son los componentes fundamentales que conforman todos los servicios de Google Cloud. Un recurso puede ser: **máquinas virtuales de Compute Engine**, **temas de Pub/Sub** o **depósitos (buckets) de Cloud Storage**.

### Cuenta de facturación (Cloud Billing)

Define **quién paga** por un conjunto determinado de recursos de Google Cloud. Para usar los servicios hay que tener una cuenta de facturación válida y **vincularla a los proyectos**. También se requiere una cuenta de facturación para pagar el uso de las API de **Google Maps Platform**.

💳 Cuenta de facturación

⬇ se vincula a

📦 Proyecto 1

📦 Proyecto 2

📦 Proyecto N

#### Flujo: crear y vincular una cuenta de facturación

**1\. Crear**Menú principal → Billing → Manage Billing Accounts

**2\. Seleccionar proyecto**Elegir el proyecto a vincular

**3\. Vincular**Menú principal → Billing → «Vincular una cuenta de facturación»

**4\. Elegir cuenta**En el desplegable, la nueva cuenta creada para ese proyecto

⏸️

#### Deshabilitar facturación

Facturación → «Administración de cuentas» → tres puntos a la derecha del proyecto → **«Inhabilitar facturación»** → confirmar de nuevo.

🔒

#### Cerrar una cuenta de facturación

Botón homónimo en la pantalla anterior, en el margen superior. Los gastos en servicios asociados se detendrán y se pasarán a la cuenta principal.

### Cómo crear un presupuesto

Primero, la cuenta de facturación debe tener los permisos: `billing.budgets.create`, `billing.budgets.get` y `billing.budgets.list`.

**1\. Permisos**billing.budgets.create / get / list

**2\. Consola → Facturación**Abrir la sección de facturación

**3\. «Presupuestos y Alertas»**Crear un nuevo presupuesto

**4\. (Opcional) Exportación**«Exportación de la facturación» → BigQuery

También se puede exportar la facturación a una base de datos de **BigQuery**, donde los datos se recopilan, ordenan y filtran para su análisis posterior. Se habilita en «Exportación de la facturación» dentro de la sección de facturación.

«Analizar el coste por proyecto/etiqueta con SQL» → **exportación de facturación a BigQuery**. «Avisar cuando el gasto llegue a un umbral» → **presupuesto + alertas** (las alertas no detienen el gasto por sí solas).

### Roles relacionados con la facturación

Asignar el rol al usuario/grupo a nivel de organización: `roles/billing.admin`.

| Rol | Descripción | Nivel de operación |
| --- | --- | --- |
| `roles/billing.creator` | Creador de cuentas de facturación | Organización / cuenta de facturación |
| `roles/billing.admin` | Administrador de cuentas de facturación (**no puede crear** cuentas) | Organización / cuenta de facturación |
| `roles/billing.costsManager` | Administrador de costes de la cuenta de facturación | Organización / cuenta de facturación |
| `roles/billing.viewer` | Visor de cuentas de facturación | Organización / cuenta de facturación |
| `roles/billing.user` | Usuario de la cuenta de facturación | Organización / cuenta de facturación |
| `roles/billing.projectManager` | Administrador de la cuenta de facturación | Organización, carpeta **o proyecto** |

Los **5 primeros** roles operan a nivel de organización o cuenta de facturación. El **último** puede operar a nivel de organización, carpeta o proyecto.

**Rol vs permiso.** No confundir: **Rol** → `roles/billing.admin`; **Permiso** → `billing.accounts.get`. Los permisos se definen usando el plural (`billing.accounts…`); el rol viene definido por el prefijo `roles/`.

### Cuándo usar qué

| Si el enunciado dice… | Elige… |
| --- | --- |
| Agrupar por departamento/entidad legal y delegar administración | **Carpetas** |
| Aplicar una política a toda la empresa | **Organización** (nodo raíz) |
| Controlar quién puede crear proyectos | Rol **Creador de proyectos** (organización) |
| Comunicar recursos de proyectos distintos | **VPC compartida** o **VPC peering** |
| Analizar gasto con SQL | **Exportación de facturación a BigQuery** |
| Quién puede crear cuentas de facturación | `roles/billing.creator` (el `billing.admin` no puede) |
| Recuperar un proyecto borrado | En **≤ 30 días** desde «Resources Pending Deletion» |

### Autoevaluación

**Una política IAM se concede en una carpeta y otra distinta en el proyecto hijo. ¿Cuál es la política efectiva sobre una VM del proyecto?**

La **unión** de la política del recurso, la del proyecto y la heredada de la carpeta y la organización. La herencia es transitiva y solo baja por la jerarquía.
**Un departamento necesita autonomía para administrar sus proyectos, pero la empresa quiere mantener políticas comunes. ¿Qué recurso usas?**

Una **carpeta** por departamento: permite delegar derechos de administración y sirve de punto de herencia de IAM y políticas de la organización.
**Se borró un proyecto por error hace 10 días. ¿Se puede recuperar?**

Sí, hasta **30 días** desde IAM → Manage Resources → Resources Pending Deletion. Pasado ese plazo, no.
**¿Qué rol necesita un usuario que debe crear cuentas de facturación y cuál NO puede hacerlo?**

`roles/billing.creator` crea cuentas; `roles/billing.admin` las administra pero **no puede crearlas**.
**Un auditor debe poder navegar la jerarquía y ver la política IAM, pero no ver los recursos del proyecto. ¿Qué rol básico encaja?**

**Browser (Navegador)**: lectura para navegar en la jerarquía (incluidas carpeta, organización y política IAM), sin ver los recursos.

02

## Cloud IAM, SSO, Audit Logs y cuentas de servicio

Quién puede hacer qué sobre qué recurso: tipos de roles y miembros, sincronización con el directorio corporativo, auditoría y gestión de identidades de aplicaciones. Tema recurrente en el examen PCA.

### Cloud IAM: administración de acceso e identidad

Permite crear y administrar permisos para los recursos de Google Cloud. **Unifica el control de acceso** para los servicios de GCP en un solo sistema y presenta un conjunto de operaciones coherente. Permite a los administradores decidir quiénes tendrán autorización para usar determinados recursos, con control y visibilidad absolutos para gestionarlos de forma centralizada.

*Una política IAM enlaza miembros con roles en un recurso concreto de la jerarquía.*

**Principio del mínimo privilegio:** buena práctica en Cloud IAM → asignar los permisos **necesarios y suficientes** para desempeñar las actividades dentro de la empresa. Si el enunciado dice «solo lo imprescindible» o «evitar acceso no deseado» → roles predefinidos/personalizados al nivel más bajo posible, y a **grupos**, no a usuarios sueltos.

### Funciones o roles de Cloud IAM

Hay **tres tipos** de roles:

🧱

#### Roles básicos

Se aplican a **todos los servicios** de Google Cloud en un proyecto y afectan a todos los recursos del proyecto. Niveles de acceso fijos: **propietario, editor y visor**.

También existe el **Administrador de Facturación**: administra la facturación y agrega/elimina administradores sin permisos para administrar recursos del proyecto.

Cada proyecto puede tener varios propietarios, editores, visores y administradores de facturación.

📋

#### Roles predefinidos

Permiten especificar **dónde se pueden aplicar**. Dan a los miembros acceso granular a recursos específicos y evitan el acceso no deseado a otros.

Son una **colección de permisos** con mayor detalle sobre servicios particulares.

🧩

#### Roles personalizados

Definen un **conjunto preciso de permisos**.

Ejemplo: limitar que un operador de Compute Engine pueda **encender y apagar** instancias pero **no modificarlas**.

| Tipo de rol | Granularidad | Quién lo mantiene | Cuándo usarlo |
| --- | --- | --- | --- |
| **Básico** | Gruesa (todo el proyecto) | Google | Pruebas/entornos pequeños; evitar en producción |
| **Predefinido** | Fina, por servicio | Google | Opción por defecto para mínimo privilegio |
| **Personalizado** | Exacta (tú eliges permisos) | Tú | Cuando ningún predefinido encaja |

### Miembros de IAM

Quién puede hacer qué en los recursos de GCP. Hay **5 tipos** de miembros:

👤

#### Cuenta de Google

Cualquier persona que interactúa con GCP. Puede ser cualquier dirección de correo asociada a Google (gmail.com u otros dominios).

👥

#### Grupos de Google

Colección con nombres de cuentas de Google y cuentas de servicio; cada grupo tiene una dirección de correo única. Útiles para aplicar una política a una colección de usuarios. **Buena práctica de Google** y de mínimo privilegio.

🌐

#### Dominios de Google Workspace

Representan el nombre de dominio en Internet de la organización. Al crear un nuevo usuario se asocia una cuenta a ese dominio.

🪪

#### Dominios de Cloud Identity

Permite administrar usuarios en grupos mediante la consola de administración de Google, pero no pagan ni reciben los productos colaborativos de Google Workspace.

🤖

#### Cuentas de servicio

Pertenece a la **aplicación**, no a un individuo. Al ejecutar código se especifica dicha cuenta. Se pueden crear tantas como se necesiten para representar los componentes lógicos de la aplicación.

**Nota:** no se puede usar Cloud IAM para **crear o administrar** sus usuarios o grupos (eso se hace con Cloud Identity / Google Workspace).

**Grupos:** «muchos usuarios con los mismos permisos» o «rotación frecuente de personal» → concede el rol a un **grupo de Google** y gestiona la pertenencia al grupo.

#### Comandos gcloud para IAM

\# Copiar un rol de IAM a un proyecto diferente
gcloud iam roles copy --source <rol-existente> --destination=<role-id> --dest-project=<dest-project-id>

\# Actualizar un rol de IAM
gcloud iam roles update <roles/role> --project=<project-id> --permissions=permission1,permission2

\# Crear un rol personalizado de IAM
gcloud iam roles create <custom-role> --project=<project\_id> --title=<role-name> --description=<role description> --permissions=permission1,permission2

**Ampliación (conocimiento general, no está en el documento original):** **Workload Identity Federation** permite que cargas de trabajo externas (AWS, Azure, GitHub Actions, OIDC/SAML) accedan a GCP con credenciales de corta duración **sin crear ni descargar claves de cuenta de servicio**. Para el examen: «evitar claves de SA descargables» → Workload Identity Federation (fuera de GCP) o la cuenta de servicio adjunta al recurso / Workload Identity en GKE (dentro de GCP).

### ¿Directorio corporativo diferente? Google Cloud Directory Sync (GCDS)

Para sincronizar el directorio de usuarios con GCP se usa **Google Cloud Directory Sync**, manteniendo los mismos datos de inicio. Ofrece una **sincronización unidireccional programada**: los cambios realizados en GCP **no afectan** al árbol de Active Directory o LDAP.

### Single Sign-On (SSO)

GCP ofrece inicio de sesión único. Si el usuario que intenta iniciar sesión en Google está registrado en el sistema, Google le da acceso; en caso contrario, le pide las claves de acceso. Esto permite **revocar el acceso a GCP**.

-   El SSO equivale a realizar una autenticación por **federación vía SAML 2.0**: el método más efectivo y seguro para aprovisionar usuarios hacia Cloud Identity.
-   Se puede usar **Cloud Identity** para configurar SAML SSO.
-   Si SAML2 no es compatible, se recomienda una solución de terceros (**ADFS, Ping u Okta**).

*Arriba: aprovisionamiento con GCDS. Abajo: autenticación federada (SSO) vía SAML 2.0.*

| Necesidad | Solución |
| --- | --- |
| Copiar usuarios/grupos de AD o LDAP a Google | **GCDS** (unidireccional, programada) |
| Que los usuarios usen sus credenciales corporativas | **SSO por federación SAML 2.0** con Cloud Identity |
| El IdP no soporta SAML 2.0 | Solución de terceros: **ADFS, Ping u Okta** |
| Revocar acceso a GCP al dar de baja a un empleado | Quitar al usuario en el IdP/directorio (SSO lo propaga) |

«La empresa ya tiene AD y no quiere gestionar usuarios dos veces» → **GCDS** (sync) + **SAML SSO** (autenticación). GCDS **no** sincroniza de vuelta a AD.

### Google Cloud Audit Logs (registros de auditoría)

Responden a «**¿quién hizo qué, dónde y cuándo?**» en los recursos de Google Cloud. Ayudan a los equipos de seguridad, auditoría y cumplimiento. Dan la misma transparencia en actividades administrativas y acceso a datos que en entornos locales, y ayudan al equipo de Asistencia de Google Cloud a solucionar problemas de su cuenta.

#### Tipos de registros de auditoría

| Tipo | Qué contiene | Ejemplo / notas |
| --- | --- | --- |
| **Actividad del administrador** | Llamadas a la API y otras acciones que **modifican la configuración o los metadatos** de los recursos. | Cuándo los usuarios crean instancias de VM o permisos de IAM. |
| **Acceso a los datos** | Llamadas a la API que **leen la configuración o metadatos**, y llamadas controladas por el usuario que crean, modifican o leen datos proporcionados por el usuario. | Lecturas de datos y metadatos. |
| **Eventos del sistema** | Acciones de GCP que **modifican la configuración** de los recursos. | Los generan los **sistemas de Google**; no los impulsa una acción directa del usuario. |
| **Política denegada** | Se registra cuando un servicio de GCP **rechaza el acceso** a un usuario o cuenta de servicio por incumplir una política de seguridad. | Las políticas las determinan los **Controles del servicio de VPC (VPC Service Controls)**, que envían estos registros a Cloud Logging. Se generan por defecto y se **cobra el almacenamiento**. **No se pueden inhabilitar**, pero se pueden usar **filtros de exclusión** para evitar que se transfieran y almacenen. |

🔎

#### Dónde verlos

Consola de GCP → apartado «Operaciones» → **Logging**.

📊

#### Panel simplificado

Pestaña **«Actividad»** en la página de GCP.

«Quién borró la VM / cambió un permiso IAM» → **Admin Activity**. «Quién leyó datos de un bucket/tabla» → **Data Access**. «Acceso denegado por VPC Service Controls» → **Policy Denied** (no se puede desactivar; excluir con filtros).

### Gestión de cuentas de servicio (Service Account)

Proporcionan una **identidad para interacciones de servidor a servidor**. Se identifican mediante una dirección de correo electrónico.

#### Tipos de cuentas de servicio

🛠️

#### Creadas por el usuario

Se crean tantas como se necesiten y se asignan a cualquier instancia de VM.

Roles predefinidos

⚙️

#### Predeterminadas

Creadas automáticamente por proyecto, con nombre y correo generados automáticamente y el **rol de editor**. Ej.: cuenta de servicio de Compute Engine o App Engine.

Básicos y predefinidos (roles/editor)

🏭

#### Administradas por Google

Ejecutan procesos internos de Google en su nombre. Ej.: ejecutar un contenedor de Cloud Run con acceso a cualquier tema de Pub/Sub. **No se enumeran** en la página «Cuentas de servicio».

Básicos (roles/editor)

Los roles de las cuentas de servicio se pueden asignar a grupos o usuarios.

| Tipo de cuenta de servicio | Permisos | ¿Visible en la página? |
| --- | --- | --- |
| Creada por el usuario | Roles predefinidos | Sí |
| Predeterminada | Roles básicos y predefinidos (roles/editor) | Sí |
| Administrada por Google | Roles básicos (roles/editor) | No |

Las cuentas predeterminadas reciben `roles/editor`, un rol muy amplio. Para producción, crea cuentas de servicio propias con roles predefinidos mínimos.

#### ¿Cómo se autentican? Con claves

☁️

#### Claves administradas por GCP

-   **No se pueden descargar**.
-   Rotan automáticamente con un máximo de **2 semanas**.

📥

#### Claves administradas por el usuario

-   El usuario crea y rota las claves.
-   **Sí se pueden descargar**.
-   El usuario es el **único responsable** de su gestión y seguridad.

Si el enunciado destaca «seguridad de credenciales» → prefiere claves **administradas por GCP** (no descargables, rotación automática) o, mejor, **Workload Identity Federation** (ampliación) sin claves. Las claves descargables son el riesgo.

#### Recuperar una cuenta de servicio borrada

Se pueden borrar y recuperar en caso de borrado accidental, si cumplen **ambos** criterios:

⏳

#### Menos de 30 días

Se borró hace menos de 30 días. Pasado ese plazo, se elimina de forma permanente.

🔤

#### Sin homónima

No existe otra cuenta de servicio con el mismo nombre. Si coincide con la nueva, no se puede recuperar la original.

Para recuperarla se debe indicar su **ID numérico** (21 dígitos, identifica de forma única la cuenta). Ejemplo: si se borra una cuenta y se crea otra con el mismo nombre, la segunda tendrá un ID numérico totalmente diferente.

**1\. Explorador de registros**Cloud Logging → Logs Explorer

**2\. Consulta**`resource.type="service_account" resource.labels.email_id="SERVICE_ACCOUNT_EMAIL" "DeleteServiceAccount"`

**3\. Localizar el ID numérico**Buscar el ID de 21 dígitos en la entrada del registro

**4\. Ejecutar gcloud**`gcloud beta iam service-accounts undelete <ACCOUNT_ID>`

\# Consulta del Explorador de registros
resource.type="service\_account" resource.labels.email\_id="SERVICE\_ACCOUNT\_EMAIL" "DeleteServiceAccount"

\# Recuperar la cuenta de servicio (ID numérico de 21 dígitos)
gcloud beta iam service-accounts undelete <ACCOUNT\_ID>

### Organization Policy y gobierno Ampliación

**Ampliación (conocimiento general del examen, no está en el documento original):** **Organization Policy Service** aplica _restricciones_ (constraints) heredables en la jerarquía, p. ej. restringir regiones permitidas, prohibir la creación de claves de cuenta de servicio o IP externas en VM. Complementa IAM: IAM = quién; Organization Policy = qué está permitido a todos, incluso a los propietarios.

### Cuándo usar qué

| Si el enunciado dice… | Elige… |
| --- | --- |
| Permisos mínimos para un servicio concreto | Rol **predefinido** |
| Ningún rol predefinido encaja (p. ej. solo encender/apagar VM) | Rol **personalizado** |
| Aplicar permisos a muchas personas | **Grupo de Google** |
| Identidad para una aplicación/VM | **Cuenta de servicio** |
| Sincronizar AD/LDAP con Google | **GCDS** |
| Login con credenciales corporativas | **SSO SAML 2.0** |
| Auditar quién modificó configuración | Audit Logs **Admin Activity** |
| Seguridad de claves de cuenta de servicio | Claves **administradas por GCP** / Workload Identity Federation |

### Autoevaluación

**Un equipo de operaciones debe poder encender y apagar VM de Compute Engine pero no modificarlas. Ningún rol predefinido lo permite exactamente. ¿Qué haces?**

Crear un **rol personalizado** con solo los permisos de encender/apagar (`gcloud iam roles create …`) y asignarlo a un **grupo** de Google.
**La empresa tiene Active Directory on-premises y quiere que los empleados usen sus credenciales actuales en GCP sin que los cambios en Google modifiquen AD. ¿Solución?**

**GCDS** (sincronización unidireccional programada desde AD/LDAP) más **SSO con federación SAML 2.0** en Cloud Identity. Si el IdP no soporta SAML2: ADFS, Ping u Okta.
**Necesitas saber quién creó una instancia de VM y quién cambió un permiso IAM la semana pasada. ¿Qué log consultas?**

**Registros de auditoría de actividad del administrador** (Admin Activity), en Logging dentro de «Operaciones».
**Se borró por error una cuenta de servicio hace 12 días y después se creó otra con el mismo nombre. ¿Puedes recuperar la original?**

**No**: aunque está dentro de los 30 días, existe otra cuenta con el mismo nombre. Recuperar exige < 30 días **y** que no exista una homónima; además se necesita el ID numérico (21 dígitos).
**Una aplicación fuera de GCP necesita acceder a Cloud Storage. El equipo de seguridad prohíbe descargar claves de cuentas de servicio. ¿Qué recomiendas?**

**Workload Identity Federation** (ampliación): credenciales de corta duración mediante federación con el proveedor de identidad externo, sin claves descargables gestionadas por el usuario.

03

## Recursos de almacenamiento

Bloque (discos), archivo (Filestore) y objeto (Cloud Storage): saber cuál elegir, y cómo mover datos hasta ellos, es una pregunta casi segura en el examen.

Las **bases de datos** también almacenan datos, pero su clave es el software de acceso (capítulo 04). Aquí hablamos de almacenamiento "simple", sin preocuparnos de la estructura de una BBDD.

🧱

#### Bloque

Persistent Disk, Hyperdisk, SSD local.

-   Va pegado a una VM / GKE
-   Alto rendimiento

📁

#### Archivo

Filestore (NAS).

-   Sistema de archivos compartido por red

🪣

#### Objeto

Cloud Storage (buckets).

-   Cualquier cantidad de datos
-   Acceso global por API

### Disco persistente (Persistent Disk)

Almacenamiento en **bloques**, de alto rendimiento, conectado directamente a instancias individuales de **Compute Engine** o **GKE**. Discos HDD o SSD con capacidad máxima de hasta **64 TB**.

📈

#### Escala sin parada

Añade almacenamiento sin tiempo de inactividad.

🔒

#### Cifrado automático

Seguridad de los datos por defecto.

👥

#### Multilector

Comparte datos entre varias instancias sin afectar al coste ni al rendimiento grupal.

🔌

#### Volúmenes independientes

No están en el mismo sitio que la instancia: puedes desconectarlos o moverlos y conservar los datos aunque borres la VM.

El rendimiento del disco persistente **escala automáticamente con el tamaño**: puedes redimensionar discos existentes o añadir más discos a una instancia para cumplir requisitos de rendimiento y espacio.

#### Tipos de disco

| Tipo | Respaldo | Para qué |
| --- | --- | --- |
| `pd-standard` | HDD estándar | Macrodatos y grandes cargas de trabajo secuenciales. |
| `pd-balanced` | SSD | Equilibra rendimiento y coste. Aplicaciones empresariales estándar. **Mejor precio por GB**. |
| `pd-ssd` | SSD | Estadísticas de escalamiento horizontal, BBDD y caché persistente. Cargas sensibles al rendimiento. |
| `pd-extreme` | SSD | Rendimiento sistemáticamente alto, acceso aleatorio y procesamiento masivo. BBDD de gama alta (SAP HANA, Oracle). Permite **aprovisionar las IOPS** deseadas. |

Escalera de rendimiento/coste: **standard (HDD) → balanced → ssd → extreme**. "Mejor precio por GB / apps empresariales estándar" → `pd-balanced`. "SAP HANA / Oracle, IOPS aprovisionadas" → `pd-extreme` (o Hyperdisk Extreme, ver abajo).

#### Compatibilidad con tipos de máquina

#### Zonales: tipos "estándar"

Los primeros tipos de la lista (el fuente dice "los 4 primeros"; standard, balanced y ssd) se admiten en **todos** los tipos de máquina.

#### pd-extreme (zonal)

-   n2-standard con 64 o más vCPU
-   n2-highmem-64 y n2-highmem-80
-   m1-megamem-06
-   m2-ultramem-208 y m2-ultramem-416

#### Discos regionales

Tipos de máquina admitidos: **N1, N2, N2D, E2**.

#### Redimensionado

-   Se puede redimensionar el disco **una vez la VM está apagada** (según el fuente).
-   Se puede redimensionar tanto **adjunto** a una VM como **no adjunto**.
-   Solo se puede **incrementar** el tamaño (nunca reducirlo).

#### Snapshots (instantáneas)

**Disco en uso**puede estar conectado a una VM en ejecución

**Snapshot incremental**copia solo los cambios

**Almacenado**varias copias, varias ubicaciones, sumas de verificación automáticas

**Restaurar**a un disco nuevo

**Hyperdisk** (ampliación; no aparece en el documento original): es la familia de discos de **nueva generación**. `pd-*` sigue existiendo, pero el rendimiento (IOPS/throughput) de Hyperdisk se configura **independiente del tamaño**.

| Hyperdisk actualización | Idea clave |
| --- | --- |
| **Balanced** | La recomendada para la mayoría: apps empresariales, discos de arranque, Postgres/MySQL. Hasta 160 000 IOPS / 2 400 MiB/s. |
| **Balanced High Availability** | Replica en **2 zonas**, RPO 0. |
| **Extreme** | Hasta 350 000 IOPS. SAP HANA, SQL Server/Oracle exigentes. |
| **Throughput** | Analítica scale-out, Hadoop/Spark/Kafka, datos "fríos". IOPS derivadas del throughput. |
| **ML** | HPC/IA: lectura masiva de un mismo volumen por hasta 2 500 instancias. |

### SSD local (almacenamiento efímero de alto rendimiento)

Discos conectados **físicamente al servidor** que aloja la instancia: rendimiento superior, IOPS muy altos y baja latencia frente a otras opciones de bloque. Datos cifrados con una **clave de cifrado efímera**. Los datos solo persisten hasta que se detiene o se borra la instancia.

💽

#### 375 GB

Tamaño de cada disco SSD local.

🗃️

#### Hasta 24 particiones

Total de **9 TB** por instancia.

🧩

#### Volumen lógico

Se pueden formatear varios SSD locales y montarlos como un único volumen lógico.

#### ✅ Los datos SÍ persisten

-   Reinicio del SO invitado.
-   Instancia con migración en vivo que pasa por mantenimiento del host.
-   Error de host (según la lista del fuente, "si el sistema de alojamiento experimenta un error de host").

#### ❌ Los datos NO persisten

-   Cierre del SO invitado o forzar la detención de la instancia.
-   Instancia **preemptible** que sufre la interrupción.
-   Instancia configurada para **detenerse** en eventos de mantenimiento del host.
-   Error del sistema host (el fuente lo lista también aquí).
-   SSD local mal configurado que queda inalcanzable.
-   Se inhabilita la facturación del proyecto.

El fuente enumera "error de host" en **ambas** listas (persiste / no persiste). En el examen, razona con la regla segura: SSD local = **efímero**, no guardes en él nada que no puedas regenerar.

**Usos:** almacenamiento temporal para _media rendering_, análisis de datos, caché y espacio de procesamiento.

"Máximo IOPS / mínima latencia, datos temporales o caché" → **SSD local**. "Los datos deben sobrevivir a la VM" → disco persistente.

### Cloud Storage (almacenamiento de objetos)

Objetos en **cestas o buckets**, para empresas de todos los tamaños. Almacena cualquier cantidad de datos y los recupera cuando quieras. Su **API viene habilitada por defecto**.

#### Nombres de bucket

#### 🌍 Único global

Nombre único en todo Google Cloud.

#### 🔤 Caracteres

Solo minúsculas, números y caracteres especiales.

#### 🔚 Inicio y fin

Deben empezar y terminar por una letra o un número.

#### Tipos de ubicación

*Más cobertura geográfica = más redundancia/disponibilidad; una sola región = menor latencia local.*

#### Control de acceso

#### 🎯 Uniforme (uniform bucket-level access)

Acceso uniforme a todos los objetos mediante **solo permisos a nivel de bucket (IAM)**.

#### 🔬 Preciso (fine-grained)

Acceso por objeto individual con **ACL** (el fuente escribe "LCA") **además** de IAM a nivel de bucket.

"Simplificar y auditar permisos de forma consistente" → acceso **uniforme** (IAM). "Permisos distintos por objeto" → **preciso** (ACL).

#### Comandos de Cloud Shell

El fuente usa `gsutil`. Hoy se recomienda **`gcloud storage`**; `gsutil` es legado y, tras marzo de 2027, dejará de venir incluido en la gcloud CLI (solo vía PyPI).

| Operación | Fuente (`gsutil`, legado) | Actual (`gcloud storage`) |
| --- | --- | --- |
| Crear bucket (valores por defecto) | `gsutil mb gs://nombre-bucket` | `gcloud storage buckets create gs://nombre-bucket` |
| Listar objetos | `gsutil ls` | `gcloud storage ls` |
| Tamaño del bucket | `gsutil du gs://nombre-bucket` | `gcloud storage du gs://nombre-bucket` |
| Borrar bucket y contenido | `gsutil rm -r gs://nombre-bucket` | `gcloud storage rm -r gs://nombre-bucket` |
| Copiar (subir/bajar) | `gsutil cp` | `gcloud storage cp` |

\# Crear bucket con valores personalizados (fuente, gsutil)
gsutil mb -p <id-proyecto> -c <clase-storage> -l <localizacion> -b on gs://nombre-bucket
\# -b on = tipo de control de acceso (uniforme)

\# Equivalente actual (ampliación: nombres de flags de gcloud storage)
gcloud storage buckets create gs://nombre-bucket \\
  --project=<id-proyecto> --default-storage-class=<clase-storage> \\
  --location=<localizacion> --uniform-bucket-level-access

#### Cloud Storage FUSE (gcsfuse)

**FUSE**FileSystem in Userspace

**Adaptador open source**monta buckets como sistema de archivos en Linux o macOS

**Semántica de archivos**las apps suben/descargan objetos con operaciones estándar

**Dónde**en cualquier sitio con conectividad a Cloud Storage

Cloud Storage FUSE **no** es un sistema de archivos NFS o CIFS en el backend. Si necesitas un NAS real con semántica POSIX/NFS → Filestore.

### Clases de almacenamiento

De "caliente" a "frío": cuanto más frío, menor coste de almacenamiento pero **mayor duración mínima** (eliminar antes = cargo por eliminación temprana).

**Standard**0 días · datos activos

**Nearline**30 días · ~1 vez/mes

**Coldline**90 días · ~1 vez/trimestre

**Archive**365 días · ≤1 vez/año

| Clase | Duración mínima | Acceso típico | Usos |
| --- | --- | --- | --- |
| **Standard** | — | Frecuente ("activos") o periodos breves; acceso mundial | Contenido web, streaming de vídeo, cargas interactivas, datos para apps móviles y videojuegos, binarios/object data, datos no estructurados. |
| **Nearline** | 30 días | Poco frecuente, en promedio una vez al mes | Copias de seguridad, contenido multimedia, archivo de datos, Disaster Recovery. Disponibilidad ligeramente menor que Standard. |
| **Coldline** | 90 días | Como máximo una vez al trimestre | Leer o modificar datos una vez por trimestre, copias de seguridad. |
| **Archive** | 365 días | Al menos una vez al año | Más duradero y de menor coste: datos fríos o backups, Disaster Recovery. |

#### Rasgos comunes a todas las clases

-   Almacenamiento ilimitado, **sin tamaño mínimo de objeto**
-   Acceso mundial y ubicaciones en todo el mundo

-   Baja latencia
-   Durabilidad anual de **99,999999999 %** (11 nueves)

-   Redundancia geográfica si los datos están en dual-región o multi-región

#### Cambiar la clase

-   Cambiar la clase por defecto del bucket **solo afecta al bucket y a los objetos nuevos**; los ya almacenados conservan su clase.
-   Para cambiar los existentes: reescribirlos desde Cloud Shell.

\# Fuente (gsutil)
gsutil rewrite -s <clase-storage> gs://nombre-bucket/objeto
gsutil rewrite -s <clase-storage> gs://nombre-bucket/\*\*   \# todos los objetos del bucket

\# Equivalente actual (ampliación)
gcloud storage objects update --storage-class=<clase-storage> gs://nombre-bucket/\*\*

**Clases adicionales (heredadas, no configurables desde la consola):** Multi-Regional Storage (= Standard, solo para multi-región o dual-región), Regional Storage (= Standard, solo para regiones) y Durable Reduced Availability (DRA).

### Autoclass

Mueve automáticamente cada objeto a la clase adecuada según su **patrón de acceso**: los datos sin acceso pasan a clases frías (ahorro) y los datos a los que se accede vuelven a Standard (optimiza accesos futuros). Con Autoclass activado **no hay cargos por eliminación temprana, recuperación ni transacciones de cambio de clase**.

**Objeto nuevo / reescrito**siempre empieza en **Standard**, aunque la petición indique otra clase

**Sin acceso**baja a clases más frías

**Lectura (GET)**vuelve a **Standard**

Detalle de las transiciones (verificado): Standard → **Nearline** a los 30 días sin acceso → **Coldline** a los 90 → **Archive** a los 365. La clase terminal es configurable (Nearline por defecto, o Archive). Hay **tarifa de gestión por objeto**. Los objetos de **menos de 128 KiB no se gestionan** (el fuente indica 128 KB y fecha del 6-mar-2023).

"Patrones de acceso impredecibles/desconocidos y quiero ahorrar sin reglas manuales" → **Autoclass**. "Patrón conocido y estable (p. ej. borrar tras 90 días)" → **Lifecycle**.

### Ciclo de vida, versionado, cifrado, retención y soft delete

#### Lifecycle (ciclo de vida)

-   Se configura en la pestaña **"ciclo de vida (lifecycle)"** del bucket creando una regla. Los cambios pueden tardar **24 horas** en aplicarse.
-   Cada configuración contiene un conjunto de reglas con estas acciones:

#### Delete

Borra el objeto cuando cumple todas las condiciones. **Los objetos eliminados no se pueden recuperar.**

#### SetStorageClass

Cambia la clase del objeto cuando cumple las condiciones.

#### AbortIncompleteMultipartUpload

Anula cargas multiparte incompletas y borra sus partes.

Prioridad entre reglas: la acción **Delete** tiene prioridad sobre cualquier **SetStorageClass**; entre cambios de clase gana el que pasa a la clase de **precio más bajo**.

\# Fuente: solo admite ficheros JSON
gsutil lifecycle set <path-json-file.json> gs://mybucket

\# Equivalente actual (ampliación)
gcloud storage buckets update gs://mybucket --lifecycle-file=<path-json-file.json>

Para **monitorizar** el efecto del lifecycle sobre objetos concretos: **logs de acceso** y el **metadato de tiempo de expiración** (_Expiration time_).

#### Control de versiones (Object Versioning)

-   Se activa por bucket para conservar versiones anteriores de un objeto.
-   **No protege** los datos si se borra el bucket entero.
-   **Aumenta los costes** de almacenamiento: se mitiga con lifecycle (cambiar de clase objetos con más de X días, borrar objetos anteriores a una fecha, conservar solo las X versiones más recientes).

#### Cifrado

#### CMEK

**Customer-Managed Encryption Keys**: creas y administras tus claves mediante **Cloud KMS**.

#### CSEK

**Customer-Supplied Encryption Keys**: creas y administras tú mismo tus claves; se define en la configuración **boto**.

#### Códigos de estado HTTP

**2xx**peticiones correctas

**3xx**requieren redirección

**4xx / 5xx**peticiones fallidas o con error

#### Políticas de retención y bloqueo (almacenamiento inmutable)

**Política de retención**los objetos solo se borran/reemplazan cuando su edad supera el periodo

**Retroactiva**se aplica a los objetos existentes y a los nuevos

**Bloqueo (lock)**ya no se puede borrar la política ni reducir su periodo

"Cumplimiento normativo / WORM / nadie, ni siquiera un admin, puede borrar antes de X años" → **política de retención + bloqueo**. El bloqueo es **irreversible**.

#### Soft delete (borrado no definitivo)

Introducido en **marzo de 2024**, se aplica a buckets nuevos y existentes con una protección por defecto de **7 días**. Se puede configurar de **7 a 90 días** o inhabilitar por completo.

**Borras el objeto**

**Estado "soft deleted"**invisible en el bucket salvo al enumerar/restaurar

**Retención**no se puede modificar; se protegen los metadatos de la versión más reciente

**Fin del periodo**borrado permanente

### Filestore (almacenamiento de archivos)

Almacenamiento de archivos **totalmente gestionado y de alto rendimiento**, tipo **NAS** (conectado a la red).

| Nivel | Capacidad | Notas |
| --- | --- | --- |
| **Estándar / BASIC\_HDD** (HDD) | 1 a 64 TB |  |
| **Premium / BASIC\_SSD** (SSD) | 2,5 a 64 TB |  |
| **ENTERPRISE** | 1 a 10 TB | Aplicaciones fundamentales (SAP). Disponibilidad **regional**. Requiere solicitar y obtener aprobación de aumento de cuota Enterprise (cuota inicial 0). |
| **HIGH\_SCALE\_SSD** | 10 a 100 TB | Mayor rendimiento (SSD de escala masiva). |

"Lift-and-shift de una app que necesita un sistema de archivos NFS compartido por varias VM" → **Filestore**. No confundir con Cloud Storage FUSE.

### Cloud Storage para Firebase

📸

#### Almacenamiento de objetos potente, simple y rentable

Construido para el escalamiento de Google, pensado para **desarrolladores de apps** que almacenan y entregan **contenido generado por usuarios** (fotos, vídeos).

### Cómo llevar datos a Cloud Storage

*El volumen y el ancho de banda disponible deciden el método.*

#### Herramientas de transferencia (consola, JSON API, línea de comandos)

Suben datos directamente desde un ordenador a Cloud Storage; se usan para transferencias pequeñas, hasta unos pocos terabytes. Máximo **5 TB por archivo**; si es mayor, otra opción. Según la documentación citada por el fuente, la CLI es recomendable para transferencias de **menos de 1 TB** desde las instalaciones o desde otra región de Cloud Storage.

| Operación | Fuente (`gsutil`) | Actual (`gcloud storage`, ampliación) |
| --- | --- | --- |
| Sincronizar un directorio | `gsutil rsync <dir-local> gs://mybucket/folder` | `gcloud storage rsync <dir-local> gs://mybucket/folder` |
| Subir | `gsutil cp <dir-local> gs://mybucket/folder` | `gcloud storage cp ...` |
| No sobrescribir existentes | `gsutil cp -n gs://my-bucket/*.txt .` | `gcloud storage cp --no-clobber ...` |
| Copia paralela (multi-thread/multi-process) | `gsutil -m cp -r <directory> gs://mybucket` | `gcloud storage cp -r ...` (paraleliza por defecto) |
| Mover | `gsutil mv <dir-local> gs://mybucket` (o a la inversa) | `gcloud storage mv ...` |
| Renombrar prefijo | `gsutil mv gs://mybucket/oldprefix gs://mybucket/newprefix` | `gcloud storage mv ...` |

#### Cargas compuestas paralelas (parallel composite uploads)

Estrategia para archivos grandes: se divide el archivo **hasta en 32 fragmentos**. Ideal si la velocidad de la red y del disco son los factores limitantes.

#### Consideraciones

-   Usar **Standard**: otras clases tienen tarifas de eliminación temprana (los fragmentos temporales se borran).
-   **No** usar en buckets con **política de retención**.
-   Vienen **deshabilitadas** por defecto.

#### Parámetros de `gsutil cp`

-   `parallel_composite_upload_threshold`: tamaño mínimo total del archivo para hacer carga compuesta.
-   `parallel_composite_upload_component_size`: tamaño máximo de cada objeto temporal.

Diagnóstico de rendimiento: `gsutil perfdiag`.

#### Storage Transfer Service (servicio de transferencia de almacenamiento)

Transferencias seguras y de bajo coste desde **on-premises** u otras nubes (**AWS S3 y Azure**). Restricciones:

#### < 1000 millones

de archivos por transferencia ("menos de mil millones").

#### ≤ 100 agentes

por proyecto de transferencia.

#### \> 1 Mbps

límite de ancho de banda superior a 1 Mbps.

#### Transfer Appliance

Caja **física** para migrar grandes volúmenes cuando **no hay mucho ancho de banda**: transferencia segura y rápida. Dos versiones: **TA40 (40 TB)** y **TA300 (300 TB)**. Recomendada con cargas de **10 TB o más**.

El fuente indica que `gsutil` y Storage Transfer Service son buenas opciones para copiar desde on-premises u otro proveedor cloud.

#### BigQuery Data Transfer Service

Automatiza el movimiento de datos **hacia BigQuery** de forma programada y gestionada: una vez configurada la transferencia, carga los datos automáticamente y con la frecuencia definida.

### ¿Qué almacenamiento elijo?

¿Qué necesitas almacenar?

⬇

🧱 ¿Disco para una VM? → **BLOQUE**

📁 ¿Sistema de archivos compartido (NFS)? → **ARCHIVO**

🪣 ¿Objetos/blobs vía API, escala ilimitada? → **OBJETO**

⬇

Datos deben persistir → **PD / Hyperdisk**  
Temporal, máx. IOPS → **SSD local**

**Filestore**  
(BASIC, ENTERPRISE, HIGH\_SCALE)

**Cloud Storage**  
\+ clase / Autoclass

| Escenario | Elige | Por qué |
| --- | --- | --- |
| Disco de arranque / BBDD en una VM | Persistent Disk (`pd-balanced` / `pd-ssd`) o Hyperdisk Balanced | Bloque, persistente, redimensionable. |
| SAP HANA / Oracle con IOPS aprovisionadas | `pd-extreme` / Hyperdisk Extreme | IOPS configurables. |
| Caché, rendering, espacio de procesamiento temporal | SSD local (375 GB × hasta 24 = 9 TB) | Latencia mínima; efímero. |
| Varias VM leyendo un mismo disco | Disco persistente en modo multilector | Sin impacto en coste/rendimiento. |
| Carpeta compartida NFS (NAS) | Filestore | Sistema de archivos gestionado. |
| Contenido web, vídeo, backups, datos no estructurados, fotos de usuarios | Cloud Storage (o Firebase Storage para apps) | Objetos, escala ilimitada, acceso global. |
| Backups mensuales / trimestrales / anuales | Nearline / Coldline / Archive | Según frecuencia de acceso y duración mínima. |
| Acceso impredecible | Autoclass | Cambia de clase automáticamente. |
| Inmutabilidad regulatoria | Retención + bloqueo | No se puede reducir ni borrar. |
| Montar un bucket como carpeta en Linux/macOS | Cloud Storage FUSE | Semántica de archivos sobre objetos (no es NFS). |

**Reglas rápidas:** (1) Bloque ≠ objeto: un PD solo se adjunta a VM/GKE; Cloud Storage se accede por API. (2) Datos que deben sobrevivir al fin de la VM → nunca SSD local. (3) ≥ 10 TB y poco ancho de banda → Transfer Appliance. (4) Desde AWS S3/Azure → Storage Transfer Service. (5) Carga programada a BigQuery → BigQuery Data Transfer Service. (6) Backups/DR → Nearline o más frías según frecuencia.

### Autoevaluación

**Una app de renderizado de vídeo necesita la menor latencia posible para ficheros intermedios que se regeneran en cada trabajo. ¿Qué almacenamiento?**

**SSD local**: IOPS muy altos y baja latencia, físicamente en el host (375 GB por disco, hasta 24 = 9 TB). Es efímero, pero los intermedios se pueden regenerar. Un disco persistente sería más lento y innecesario.
**Una empresa sube 400 TB desde su CPD con enlace de 100 Mbps y necesita migrarlos pronto. ¿Opción recomendada?**

**Transfer Appliance** (TA300, 300 TB; se recomienda a partir de 10 TB y con poco ancho de banda). Gsutil o Storage Transfer Service tardarían demasiado por el ancho de banda. Con más de una unidad según el volumen.
**Una normativa exige que los registros no puedan borrarse durante 7 años, ni siquiera por un administrador. ¿Qué configuras en el bucket?**

Una **política de retención** de 7 años y **bloquearla** (lock). Una vez bloqueada no se puede eliminar ni reducir el periodo. Se aplica retroactivamente a los objetos existentes y a los nuevos.
**Los objetos de un bucket tienen patrones de acceso impredecibles y no quieres gestionar reglas ni pagar eliminación temprana. ¿Qué haces?**

Activar **Autoclass**: los objetos empiezan en Standard, bajan a clases frías si no se acceden y vuelven a Standard al leerse. No hay cargos por eliminación temprana ni recuperación (sí tarifa de gestión por objeto; objetos < 128 KiB no se gestionan).
**Varias VM Linux deben compartir un sistema de archivos NFS gestionado para una app heredada. ¿Servicio?**

**Filestore** (NAS). Cloud Storage FUSE monta buckets pero **no** es NFS/CIFS en el backend; un disco persistente es bloque, no sistema de archivos de red compartido (salvo modo multilector de solo lectura).

04

## Bases de datos en Google Cloud

Servicios gestionados para datos que no van en buckets: elegir bien entre Cloud SQL, Spanner, Bigtable, Firestore, Memorystore y BigQuery es una de las decisiones más frecuentes del examen PCA.

Las bases de datos se usan como estructura para los datos que no se almacenan en buckets (cestas). GCP ofrece un servicio **gestionado** para cada tipo de carga.

🏦

#### OLTP

On-Line Transaction Processing.

Cloud SQLCloud Spanner

📊

#### OLAP

On-Line Analytical Processing.

BigQuery

📦

#### NoSQL

Documentos, clave-valor.

FirestoreCloud Bigtable

### Solución Bare Metal para Oracle

Base de datos de tipo **relacional** para migrar cargas de trabajo de Oracle a GCP mediante **lift-and-shift**. Infraestructura fiable, certificada, segura, de alto rendimiento y totalmente gestionada en una red de baja latencia.

#### Se usa para

-   Aplicaciones antiguas (legacy).
-   Retirada de centros de datos.

#### Idea clave

Oracle no se rediseña: se traslada tal cual, sin refactorizar.

### Cloud SQL

Servicio de bases de datos **completamente administrado** para configurar, mantener y administrar bases de datos relacionales en GCP. Buena opción para bases de datos que se ejecutan en **un solo servidor**; el usuario escoge el tipo de máquina y de disco.

🐬

#### MySQL

Versiones 5.6, **5.7 (predeterminada)** y 8.0.

🐘

#### PostgreSQL

Versiones 9.6, 10, 11, 12, **13 (predeterminada)** y 14.

🪟

#### SQL Server

Versiones 2017 y 2019 (Web, Express, Enterprise y Standard).

#### Capacidades y límites (escalado vertical)

#### 96

núcleos de CPU

#### 624+ GB

de RAM

#### 40 000

IOPS

#### 30 TB

de almacenamiento

-   Cifrado automático de datos.
-   Escalabilidad **vertical** perfecta a medida que aumentan los datos.
-   Réplicas de lectura y compatibilidad entre regiones.

**Se usa para:** ERPCRMComercio electrónico y WebAplicaciones SaaS

Conexión a una base de datos:

\# Conectar a una instancia de Cloud SQL
gcloud sql connect <mi\_instancia> --user=root

#### ¿Qué es una instancia de Cloud SQL?

Cada instancia de Cloud SQL funciona con una instancia (VM) de Google Cloud. La base de datos se almacena en un **disco persistente** y se dispone de una **dirección IP estática** para garantizar una conexión persistente entre la aplicación y la instancia.

*HA: VM en espera en otra zona, misma región y configuración idéntica. Las réplicas de lectura escalan lecturas.*

#### Alta disponibilidad (HA)

La opción de **HA** proporciona una VM en espera en **otra zona** con una configuración idéntica a la original. Al configurarla puedes seleccionar una zona principal y una secundaria.

-   Zonas predeterminadas: `ANY` en la zona principal y `ANY` (diferente de la primaria) para la secundaria.
-   Si se especifican zonas principal y secundaria, deben ser **distintas**.
-   Al habilitar HA se necesita una segunda instancia configurada como **failover replica** en la **misma región**, pero en una **zona diferente**.

#### Copias de seguridad y recuperación

Cloud SQL permite copias de seguridad automatizadas y **recuperación en un momento dado** (Point-in-time recovery, PITR). Para PITR hay que activar en la instancia:

**1\. Backups automáticos**automatic backup

**2\. Registro binario**binary log (binary registry)

**3\. PITR**recuperación a un momento dado

#### SQL Server en varias zonas

Dentro de Cloud SQL se pueden crear instancias de MS SQL Server. Para una solución de alta disponibilidad en varias zonas se debe usar:

-   Windows Server Failover Clustering.
-   SQL Server AlwaysOn Availability Groups.

Si el enunciado dice «base de datos relacional en **una sola región**, MySQL/PostgreSQL/SQL Server, mínimo cambio» → **Cloud SQL**. HA = failover replica en **otra zona de la misma región**; protección ante fallo de región = réplica entre regiones. PITR exige backups automáticos + registro binario.

### Cloud Spanner

Base de datos **relacional** completamente administrada con **escalamiento ilimitado**, **coherencia sólida** y disponibilidad de hasta **99,999 %**. Soporta escalabilidad **horizontal** a través de regiones.

#### Rendimiento

-   Hasta **2000 QPS** por nodo.
-   Fragmenta (sharding) automáticamente según número de solicitudes y tamaño de datos.

#### Seguridad

-   Datos cifrados en reposo y en tránsito.
-   Integrado con Cloud Identity para cuentas de usuario en aplicaciones.
-   Cloud Identity + IAM controlan las autorizaciones sobre recursos de Spanner.

#### Se usa para

-   Videojuegos.
-   Registro financiero global.
-   Cadena de suministro / inventarios.
-   Aplicaciones logísticas que necesitan información precisa.

«Transacciones globales», «coherencia fuerte multi-región», «escala horizontal relacional», «99,999 %» → **Cloud Spanner**. Cloud SQL escala solo en vertical.

### Cloud Bigtable

Base de datos **NoSQL** escalable y totalmente gestionada, de tipo **clave-valor**, para grandes cargas analíticas y operativas, con disponibilidad de hasta **99,999 %**.

-   Escala hasta **miles de millones de filas** y **miles de columnas**: terabytes o incluso petabytes.
-   Ideal para grandes cantidades de datos con una sola clave y latencia muy baja.
-   Alto rendimiento de lectura y escritura con latencia **inferior a 10 ms**.
-   Se integra con herramientas Big Data: **Hadoop, Dataflow y Dataproc**.
-   Interacción por línea de comandos con `cbt`.

\# Herramienta de línea de comandos de Bigtable
cbt ls

**Se usa para:** Análisis de datos financieroIoTDatos de marketingDatos de grafosSeries temporales

#### Tipos de datos admitidos

Trata **todos los datos como strings de bytes sin procesar**. Solo intenta determinar el tipo cuando quiere aumentar (incrementar) operaciones: debe ser un **entero de 64 bits** codificado como valor **big-endian de 8 bytes**.

#### Visualización y operación

Bigtable **no** se puede usar directamente con Data Studio; la única vía es mediante BigQuery:

**Bigtable → Data Studio**❌ no directo

**Bigtable → BigQuery → Data Studio**✅ correcto

Para **minimizar la carga operacional**, crear un **clúster múltiple** en la instancia de Bigtable y usar la **replicación de Bigtable** para sincronizar los clústeres.

«Millones de eventos IoT / series temporales / latencia < 10 ms / clave única» → **Bigtable**. «Alta disponibilidad con poco mantenimiento» → instancia con varios clústeres y replicación.

### Firestore

Anteriormente conocido como **Cloud Datastore**. Base de datos de **documentos NoSQL**, **serverless** y totalmente gestionada, con ajuste de escala automático, alto rendimiento y facilidad para el desarrollo de aplicaciones.

**Se usa para:** Apps móviles, web e IoTSincronización en tiempo realSincronización sin conexión

-   Dispone de un **emulador** para emular localmente el entorno de producción, útil para desarrollar y probar en local.
-   Si faltan índices, hay que crearlos de nuevo:

\# Crear índices a partir de un fichero YAML
gcloud datastore indexes create <index-file.yaml>

Best practice de Firestore: usa **operaciones por lotes** (batch) en lugar de individuales para lecturas, escrituras y eliminaciones: realizan varias operaciones con la misma sobrecarga que una sola.

### Memorystore

Servicio administrado para **Redis** y **Memcached**: datos en **memoria** en nodos personalizables. Alta disponibilidad, **SLA del 99,9 %** y solución de base de datos segura.

#### Capacidad

-   Escalado de instancias hasta **300 GB**.
-   Hasta **12 Gbps** de capacidad de procesamiento de red.

#### Se usa para

-   Almacenamiento en caché.
-   Videojuegos y marcadores de juegos.
-   Chats de redes sociales o feeds de noticias.

#### Memorystore para Memcached: niveles de servicio

| Nivel | Coste | Capacidad |
| --- | --- | --- |
| **Compartido** (por defecto) | Gratuito | Caché «mejor esfuerzo» (best effort) |
| **Dedicado** | Por GB por hora de tamaño de caché | Capacidad fija asignada exclusivamente a la aplicación |

Patrón de caché: guardar el resultado en una **sola clave** para que las consultas se sirvan de la caché y no de la BBDD directamente. Se recomienda el **nivel dedicado** y crear la clave a partir del **hash de la consulta**.

«Reducir la carga de lectura de la BBDD», «caché», «latencia sub-milisegundo», «marcadores de juego» → **Memorystore**.

### Firebase

Base de datos **NoSQL** de sincronización en **tiempo real** que almacena datos como **documentos JSON**. Permite almacenar, sincronizar y buscar datos de la app a escala global. Arquitectura **serverless**.

**Se usa para:** Apps de chat y mensajeríaOptimización de anuncios según comportamiento del usuarioInicios de sesión móviles

#### Otras bases NoSQL disponibles en GCP

#### MongoDB Atlas

Servicio de bases de datos mundiales en la nube para aplicaciones modernas.

#### Google Cloud Partners

Soluciones gestionadas de partners de código abierto: MongoDB, Datastax, Redis Labs y Neo4j.

### BigQuery

**Almacén de datos empresarial** completamente administrado, **serverless** y con aprendizaje automático integrado. Permite consultas SQL sobre grandes volúmenes sin administrar infraestructura: **terabytes en segundos y petabytes en minutos**. Separa el motor de procesamiento del almacenamiento (más flexibilidad). Durabilidad anual diseñada del **99,999999999 % (11 nueves)**.

\# BigQuery usa su propia CLI: bq (no gcloud)
bq head <dataset.tabla>
bq query --dry-run 'SELECT ...'

#### Roles IAM predefinidos

| Rol | Permite |
| --- | --- |
| `dataViewer` | Listar proyectos y tablas; obtener datos de tabla y metadatos. Permite realizar query. |
| `dataEditor` | Lo mismo que dataViewer + crear y modificar tablas y conjuntos de datos (datasets). |
| `dataOwner` | Similar a dataEditor, pero también crear, modificar y eliminar conjuntos de datos. |
| `metadataViewer` | Listar tablas, proyectos y conjuntos de datos. |
| `user` | Listar proyectos y tablas, ver metadatos, crear conjuntos de datos y crear trabajos (jobs). |
| `jobUser` | Listar proyectos y crear trabajos (jobs) y consultas (queries). |
| `admin` | Todas las operaciones en recursos de BigQuery. |

#### Costes y buenas prácticas

-   Se factura por **información almacenada** y por **datos escaneados** al responder consultas.
-   Para evitar sobrecostes, optimiza las consultas para que devuelvan solo la información necesaria.
-   Para ver la estructura o un ejemplo de datos: **vista preliminar** (Preview) o `bq head` (sin coste de consulta).
-   `--dry-run` devuelve una estimación del número de bytes leídos si la consulta se ejecutara.

Nunca uses `SELECT *` para «mirar» una tabla: usa Preview, `bq head` o `--dry-run`.

#### Carga de datos, vistas y particiones

-   Formatos de carga: **CSV, JSON, Avro, ORC y Parquet**.
-   Carga de ficheros locales: límite de **10 MB** o **16 000 filas**; para superarlo, usar la línea de comandos.
-   Crear una vista requiere el permiso `bigquery.datasets.create`.
-   Crear tablas particionadas requiere: `bigquery.tables.create`, `bigquery.tables.updateData` y `bigquery.tables.getData` (para acceder a los datos que escribes en la tabla).
-   **Expiración de datos**: crear una tabla particionada por fecha/tiempo con valor de expiración; al expirar la partición, los datos se eliminan.

#### Auditoría sin exponer PII

Los auditores no pueden ver datos PII en los registros de actividad del administrador. Hay un panel con acceso a los registros históricos de BigQuery y, a petición, a los registros de actividad del administrador de Cloud Logging. Solución: **habilitar la exportación de Logging a BigQuery** y usar **ACL y vistas** para acotar los datos compartidos con el auditor.

#### Flujo de trabajo para real-time analytics

**Cloud Pub/Sub**recoge la información de los sensores

**Dataflow**análisis de datos

**BigQuery**guarda los resultados

#### BigQuery Data Transfer Service

Servicio especializado para cargar información desde otros servicios en la nube, como **Google Ads** y **Google Ads Managers**; también desde otros servicios de almacenamiento cloud como **AWS S3**. Permite programar la automatización y administración de cargas recurrentes de AWS S3 a BigQuery. Permisos necesarios:

-   `bigquery.transfers.update`
-   `bigquery.datasets.update`

«Análisis SQL de petabytes, serverless, data warehouse, BI» → **BigQuery**. «Cargas recurrentes desde SaaS/AWS S3 sin código» → **Data Transfer Service**. «Streaming de sensores a analítica» → Pub/Sub → Dataflow → BigQuery.

### ¿Qué tipo de BBDD debería usar?

*Árbol de decisión simplificado: sigue las preguntas de arriba abajo.*

#### OLTP

On-Line Transaction Processing: **Cloud SQL** y **Cloud Spanner**.

#### OLAP

On-Line Analytical Processing: **BigQuery**.

#### NoSQL

**Firestore** y **Cloud Bigtable**.

#### Tabla comparativa

| Servicio | Tipo | Escala | Consistencia / disponibilidad | Casos de uso |
| --- | --- | --- | --- | --- |
| **Bare Metal (Oracle)** | Relacional | Hardware dedicado | Gestionado, red de baja latencia | Apps antiguas, retirada de CPD |
| **Cloud SQL** | Relacional (OLTP) | Vertical: 96 vCPU, 624+ GB RAM, 30 TB, 40 000 IOPS; réplicas de lectura | HA con failover replica en otra zona | ERP, CRM, e-commerce/Web, SaaS |
| **Cloud Spanner** | Relacional (OLTP) | Horizontal ilimitada, multi-región; 2000 QPS/nodo | Coherencia sólida; 99,999 % | Videojuegos, registro financiero global, inventarios, logística |
| **Cloud Bigtable** | NoSQL clave-valor | Miles de millones de filas; TB–PB | < 10 ms; 99,999 % | Financiero, IoT, marketing, grafos, series temporales |
| **Firestore** | NoSQL documentos | Autoescala, serverless | Sincronización en tiempo real y offline | Apps móviles, web, IoT |
| **Firebase** | NoSQL JSON en tiempo real | Global, serverless | Sincronización en tiempo real | Chat, anuncios, login móvil |
| **Memorystore** | Caché en memoria (Redis/Memcached) | Hasta 300 GB; 12 Gbps | SLA 99,9 % | Caché, marcadores, feeds, chats |
| **BigQuery** | Analítica (OLAP, data warehouse) | TB en segundos, PB en minutos; serverless | Durabilidad 11 nueves | BI, analítica, ML, real-time analytics |

### Ampliaciones Nuevo

Estos servicios no aparecen en el documento original; son conocimiento general del examen PCA (no verificados con el MCP en esta guía).

Ampliación

#### AlloyDB for PostgreSQL

Base de datos compatible con PostgreSQL, gestionada y de alto rendimiento para cargas transaccionales y analíticas exigentes. Alternativa a Cloud SQL para PostgreSQL cuando se necesita más rendimiento y disponibilidad.

Ampliación

#### Datastream

Servicio serverless de **CDC** (change data capture) y replicación casi en tiempo real desde bases de datos operativas (p. ej. Oracle, MySQL, PostgreSQL) hacia BigQuery o Cloud Storage.

Ampliación

#### Database Migration Service (DMS)

Migración de bases de datos a Cloud SQL o AlloyDB con mínimo tiempo de inactividad (migración continua). Ideal para «migrar MySQL/PostgreSQL on-premises con mínima parada».

**Origen**BD on-premises / otra nube

**DMS**migración continua

**Cloud SQL / AlloyDB**destino gestionado

**Datastream**CDC → BigQuery

### Cuándo usar qué (reglas de examen)

| Si el enunciado dice… | Elige |
| --- | --- |
| Transacciones globales, coherencia fuerte, escala horizontal relacional | Cloud Spanner |
| Aplicación existente MySQL/PostgreSQL/SQL Server, un solo servidor, mínimo cambio | Cloud SQL |
| Migrar Oracle tal cual, retirar CPD | Bare Metal Solution |
| IoT, series temporales, baja latencia < 10 ms, petabytes por clave | Bigtable |
| App móvil/web, documentos, sincronización offline/tiempo real | Firestore / Firebase |
| Caché, reducir carga de BBDD, marcadores de juego | Memorystore |
| Data warehouse, SQL analítico sobre PB, serverless | BigQuery |
| Migrar BD con mínima parada / replicar cambios a BigQuery | DMS / Datastream |

Trampa típica: elegir Cloud SQL para «escala global con coherencia». Cloud SQL escala en vertical y vive en una región; para eso es Spanner. Y Bigtable **no** es transaccional relacional ni se conecta directo a Data Studio.

### Autoevaluación

**Una empresa financiera necesita un registro de transacciones relacional consistente en varias regiones con disponibilidad del 99,999 %. ¿Qué servicio?**

**Cloud Spanner**: relacional, coherencia sólida, escalado horizontal entre regiones y hasta 99,999 %. Cloud SQL solo escala en vertical.
**Millones de sensores IoT envían series temporales con latencia < 10 ms y los analistas quieren verlas en Data Studio. ¿Arquitectura?**

Almacenar en **Bigtable** y conectar **Bigtable → BigQuery → Data Studio**, porque Data Studio no conecta directo con Bigtable.
**Quieres habilitar recuperación a un momento dado en una instancia de Cloud SQL. ¿Qué debes activar?**

**Copias de seguridad automáticas** y **registro binario**. Sin ambas no hay PITR.
**Necesitas reducir el coste de BigQuery y conocer cuántos datos escaneará una consulta antes de ejecutarla.**

Usar `bq query --dry-run` (estima bytes leídos) y consultar solo las columnas necesarias; para ver datos de muestra, Preview o `bq head`.
**Una app web hace las mismas consultas pesadas a la BBDD continuamente. ¿Cómo reducir la carga?**

Usar **Memorystore** (Memcached nivel dedicado o Redis) como caché, con una clave generada del **hash de la consulta**.

05

## Recursos de red

VPC, firewall, balanceo, DNS, CDN, conectividad híbrida y seguridad perimetral: los recursos más importantes para que el resto funcione, y un bloque muy preguntado en el examen PCA.

Es un tema complejo, pero de fácil despliegue dentro de GCP. Mapa del capítulo:

🧱

#### Base

VPC, subredes, firewall, Shared VPC, VPC Peering, IAP.

⚖️

#### Entrega

Cloud Load Balancing, Cloud CDN, Cloud DNS, Traffic Director.

🔗

#### Híbrida

Peering, Interconnect, Cloud VPN, Cloud Router, NCC.

🛡️

#### Seguridad

Cloud IDS, Cloud Armor, VPC Service Controls, Cloud NAT.

### Cloud IDS — Intrusion Detection System

🕵️

#### Sistema de detección de intrusos de Cloud

Servicio administrado que ayuda a detectar cierto **malware, spyware, ataques de comando y control** y otras amenazas basadas en la red.

Funciona mediante la creación de una **red interconectada con VM duplicadas** (tráfico espejado).

### Cloud DNS

Servicio de sistema de nombres de dominio (DNS) **global, resiliente y de alto rendimiento** que publica tus nombres de dominio en el DNS global de manera rentable. Es una BBDD distribuida y jerárquica que permite almacenar direcciones IP y otros datos y buscarlos por nombre. Publicas zonas y registros **sin la carga de administrar tus propios servidores y software DNS**.

🌍

#### Zona pública

Visible para la **Internet pública**.

🔒

#### Zona privada (administrada)

Visible solo desde **una o más redes VPC** que especifiques.

"Resolver nombres internos solo dentro de la VPC" → **zona privada**. "Publicar el dominio de la web a Internet" → **zona pública**.

### Cloud Load Balancing

Servicio gestionado y **definido por software** que te permite ubicar recursos de GCP detrás de **una sola dirección IP** accesible de forma externa o interna para la red VPC. Distribuye el tráfico entre múltiples instancias de tu aplicación, reduciendo el riesgo de problemas de rendimiento. Entrega contenido lo más cerca posible de los usuarios y puede responder a **más de un millón de consultas por segundo**.

*Balanceo global: una sola IP anycast, backends en varias regiones y un mapa de URL que enruta las solicitudes HTTPS a servicios de backend o buckets.*

#### Tipos de balanceador de carga

| Ámbito | Tipo | Qué hace / cuándo |
| --- | --- | --- |
| Global | HTTP(S) externo | Para tráfico HTTP(S). Balanceador más común para una aplicación web típica. |
| Proxy SSL | Proxy inverso que distribuye tráfico SSL de Internet a VM de tu VPC. Diseñado para tráfico que **no es HTTP(S)**. |
| TCP Proxy | Proxy inverso que distribuye tráfico TCP de Internet a VM de la VPC. Para TCP en puertos conocidos específicos, como SMTP (25). |
| Regional | TCP/UDP regional (externo) | Balanceador regional de **transferencia** (pass-through). Distribuye tráfico externo entre VM de la misma región. |
| HTTP(S) interno | Capa 7 basado en proxy; ejecuta y escala servicios tras una **IP interna**. Distribuye HTTP/HTTPS a backends en GCE y GKE. |
| TCP/UDP interno | Regional, construido sobre la pila de virtualización de red **Andromeda**. Distribuye tráfico entre VM internas de la misma región en una VPC. |

🌐

#### Global vs regional

-   **Global**: backends en varias regiones, los usuarios acceden a las mismas aplicaciones y contenido mediante una sola IP **anycast**; IPv4 e IPv6.
-   **Regional**: backends en una región; solo **IPv4**; emplea el nivel de servicio de red **Estándar**.

↔️

#### Interno vs externo

-   **Interno**: distribuye el tráfico a instancias dentro de GCP.
-   **Externo**: distribuye tráfico de Internet a la VPC; requiere el nivel **Premium** de los niveles de servicio de red.

#### Más detalles

-   **IPv6** en balanceadores de proxy: Global External HTTPS LB, External SSL Proxy LB y External TCP Proxy LB.
-   **Mapas de URL** (en LB externos —globales, regionales y clásicos— e internos): conjunto de reglas que enrutan solicitudes HTTPS entrantes a servicios de backend o buckets específicos. Un mapa de URL mínimo coincide con todas las rutas de solicitudes entrantes.

#### Árbol de decisión: ¿qué balanceador?

¿Tráfico de Internet (externo) o interno a la VPC?

⬇

Externo (Premium)

⬇

¿HTTP(S)?

⬇

Sí → HTTP(S) externo (global)

No → ¿SSL o TCP con backends en varias regiones? → Proxy SSL / TCP Proxy (global)

No, una región, pass-through → TCP/UDP regional

Interno

⬇

¿Capa 7 (HTTP/HTTPS)?

⬇

Sí → HTTP(S) interno

No (TCP/UDP) → TCP/UDP interno

"Una sola IP, usuarios en todo el mundo, web" → **HTTP(S) externo global** (anycast, Premium). "Tráfico no HTTP cifrado con SSL" → **Proxy SSL**. "SMTP u otro TCP concreto" → **TCP Proxy**. "Solo en una región / tarifa barata" → regional + nivel **Estándar**. "Microservicios con IP interna" → **interno**.

ampliación Google ha reorganizado la gama (balanceadores de aplicación y de red, externos/internos, regionales/globales/clásicos y de pass-through frente a proxy). La clasificación del documento sigue siendo válida para el razonamiento del examen; trata los nombres exactos como "Application Load Balancer" (capa 7) y "Network Load Balancer" (capa 4) como equivalentes modernos.

### Servicios de emparejamiento de red de GCP (peering)

También conocido como _peering_: procedimiento de interconectar dos redes separadas para que intercambien tráfico (p. ej., recursos de GCP con la red privada de una empresa o un centro de datos). Dos soluciones principales:

🔌

#### Direct Peering — intercambio de tráfico directo

Crea una **conexión dedicada** entre una red privada y la **red perimetral de Google**.

Solo Google Workspace No se usa para acceder a los recursos de computación de GCP.

🏢

#### Carrier Peering — por proveedores

A través de un proveedor de servicios (p. ej., **Verizon**). Accede a las aplicaciones de Google para servicios de red empresarial que conectan tu infraestructura con Google.

-   Mayor disponibilidad y menor latencia.
-   Se suele usar por seguridad, para exponer solo una parte de la red a la Internet pública al acceder a recursos de GCP.

Direct/Carrier Peering **no** es lo mismo que **VPC Peering** (entre dos VPC, ver más abajo) ni que Interconnect.

### Conectividad híbrida de Google Cloud

*Tres caminos de la red local a la VPC: Dedicated Interconnect (físico), Partner Interconnect (vía proveedor) y Cloud VPN (IPsec por Internet). Cloud Router intercambia rutas por BGP.*

#### Cloud Interconnect

Ofrece conexiones de **nivel empresarial** a GCP mediante servicios de Google.

🧵

#### Dedicated Interconnect — interconexión dedicada

-   **Conexión física específica** entre Google y tu red local.
-   Transfiere **grandes cantidades de datos**; puede ser más rentable que pagar más ancho de banda en la Internet pública.
-   **SLA 99,99 %** de disponibilidad.
-   Capacidad de adjuntos por defecto **10 Gbps**; máximo **20 Gbps o 50 Gbps**. Se usa para solucionar problemas de latencia.
-   **Disaster Recovery**: usar Dedicated Interconnect con **Cloud VPN HA** de respaldo por si falla la primera.

🤝

#### Partner Interconnect — Google Partner Interconnect

-   Conectividad entre tu red local y tu VPC a través de un **proveedor de servicios compatible**.
-   Los proveedores ya tienen conexiones físicas a la red de Google que ofrecen a sus clientes.
-   Tras establecer conectividad con el proveedor, le solicitas una interconexión de partner; al aprovisionarla, pasas tráfico entre tus redes a través de la red del proveedor.

#### Cloud VPN

Servicio de red que protege el tráfico entre GCP (VPC) y otro punto de conexión mediante una conexión **IPsec**. Una puerta de enlace VPN **encripta** el tráfico entre las dos redes y la otra lo **desencripta**; garantiza que los datos que vienen de la Internet pública estén seguros antes de llegar a GCP. También permite conectar dos instancias de Cloud VPN entre sí. Permite usar **ECMP** siempre que el túnel esté disponible.

🧓

#### VPN clásica 99,9 %

-   Una única interfaz y una única IP externa.
-   Túneles con enrutamiento dinámico (BGP) o estático (basado en rutas o políticas).
-   SLA del **99,9 %**.

dato del original Nota: ciertas funciones dejarán de estar disponibles a partir del **31 de marzo de 2022**.

🚀

#### VPN con alta disponibilidad (HA) 99,99 %

-   Conecta de forma segura tu red local con una VPC mediante IPsec **en una sola región**.
-   SLA del **99,99 %** (con dos interfaces y dos IP externas).

**Componentes básicos para desplegar una VPN:** Cloud VPN Gateway · Cloud Router · Peer Gateway.

#### Tabla de comparación: HA VPN vs VPN clásica

| Función | VPN con alta disponibilidad | VPN clásica |
| --- | --- | --- |
| SLA | Del **99,99 %** cuando se configura con dos interfaces y dos direcciones IP externas. | Del **99,9 %**. |
| Creación de IP externas y reglas de reenvío | Direcciones IP externas creadas a partir de un grupo; **no requiere reglas de reenvío**. | Se deben crear direcciones IP externas y reglas de reenvío. |
| Opciones de enrutamiento | Enrutamiento dinámico (BGP). | Enrutamiento estático. Enrutamiento dinámico (BGP). |
| Dos túneles desde una puerta de enlace Cloud VPN a la misma puerta de enlace de intercambio de tráfico | Compatible | No compatible |
| Recursos API | Recurso `vpn-gateway` | Recurso `target-vpn-gateway` |

#### Cuándo usar qué (conectividad híbrida)

| Si el enunciado dice… | Elige | Por qué |
| --- | --- | --- |
| Grandes volúmenes de datos, baja latencia, 99,99 %, conexión física propia | Dedicated Interconnect | Conexión física Google↔red local; adjuntos de 10 Gbps por defecto. |
| Interconexión sin llegar a un punto de presencia de Google | Partner Interconnect | Se hace a través de un proveedor con conexión existente a Google. |
| Cifrado IPsec rápido, bajo coste, tráfico moderado | Cloud VPN (HA) | Túnel IPsec por Internet; HA ofrece 99,99 %. |
| Respaldo (DR) de una Interconnect | Cloud VPN HA | El documento lo recomienda si falla la primera. |
| Solo apps de Google Workspace | Direct Peering | No sirve para recursos de computación de GCP. |

**VPN vs Interconnect:** VPN = cifrada (IPsec) por la **Internet pública**, rápida de montar y barata; Interconnect = conexión **dedicada/privada**, más ancho de banda y menor latencia. Si exige **SLA 99,99 %** con VPN → **HA VPN** (dos interfaces y dos IP externas), no la clásica (99,9 %). Para DR de una Dedicated Interconnect → **Cloud VPN HA**.

ampliación La disponibilidad de 99,99 % en Interconnect requiere topología redundante (varias conexiones en distintas zonas de disponibilidad en el borde / metros), no una única conexión: diseña siempre con redundancia. Dato no recogido en el documento original.

### Cloud Router

Servicio de GCP **completamente distribuido y administrado** que usa el **Protocolo de Puerta de Enlace Fronteriza (BGP)**; programa rutas dinámicas personalizadas y escala con tu tráfico. Sirve para redes heredadas y VPC. Intercambia rutas dinámicamente entre tu VPC y tu red local: los cambios de prefijo y siguiente salto se propagan automáticamente, **sin rutas estáticas**.

**Dedicated Interconnect**BGP

**Partner Interconnect**BGP

**HA VPN**BGP

**Dispositivo Router**parte de Network Connectivity Center

Cloud Router puede **bloquear inundaciones SYN**. \*Ataque medio abierto: tipo de DDoS que intenta que un servidor no esté disponible para el tráfico legítimo consumiendo todos sus recursos de red.

### Cloud VPC — Virtual Private Cloud

Versión virtual de una red física, implementada dentro de la red de producción de Google mediante **Andromeda**. Los proyectos pueden contener varias redes VPC. Los proyectos nuevos comienzan con una red **default** con una subred en cada región. Da conectividad de red a GCE, GKE, entre otros.

🌍

#### VPC = recurso global

Una VPC abarca todas las regiones.

📍

#### Subred = recurso regional

Solo se puede crear una subred en una región (cada subred pertenece a una región). Las subredes de la misma VPC tienen interconexión entre ellas.

🧮

#### Rango IP

Cada subred controla el rango de IP de sus instancias. Mínimo para un rango principal o secundario: **8 IP (/29)**.

#### Modo automático vs personalizado

🤖

#### VPC modo automático

Crea subredes en **cada región** de forma automática.

🛠️

#### VPC modo personalizado (custom)

Comienza **sin subredes**: control total. Se puede crear más de una subred por región.

"Control total del direccionamiento / evitar solapamientos con on-prem" → **modo custom**. La red _default_ (automática) no es recomendable para producción.

#### Subredes

-   **Private Google Access** (Acceso Privado a Google): permite a VM con **solo IP privada** alcanzar la IP pública de los servicios y API de Google; el tráfico sale por la ruta por defecto (`0.0.0.0/0`).
-   Rangos IPv4 privados válidos (RFC 1918): `10.0.0.0/8` · `172.16.0.0/12` · `192.168.0.0/16`.
-   Es posible **expandir** el rango de una subred; el prefijo de la nueva longitud debe ser **más pequeño** que el original.

\# Expandir el rango IP de una subred
gcloud compute networks subnets expand-ip-range <my-subnet> --region=region --prefix-length=X

El documento escribe `gcloud compute network subnets …` con un guion largo; la sintaxis real del subcomando es `networks subnets` con `--region`.

#### Shared VPC (VPC compartida)

Proyecto host (aloja la red VPC común)

⬇ IP internas

Proyecto de servicio 1

Proyecto de servicio 2

Proyecto de servicio N

-   Conecta recursos de varios proyectos a una red VPC común para comunicarse de forma segura y eficiente con IP internas.
-   Conecta proyectos **dentro de la misma organización** (misma carpeta o distintas).
-   Debes asignar un **proyecto host** y conectarle uno o más **proyectos de servicio**.
-   Útil para **aislar permisos y acceso** a los recursos.

#### VPC Peering

Conectividad por **IP internas** entre dos redes VPC, sin importar si están en el mismo proyecto u organización. El tráfico permanece dentro de la red de Google y **no se desvía a Internet**.

Misma organización, varios proyectos, administración centralizada de red → **Shared VPC**. Dos VPC independientes (incluso de organizaciones distintas) que deben hablar por IP interna → **VPC Peering**.

ampliación El peering de VPC **no es transitivo**: si A↔B y B↔C, A no alcanza C. Y las subredes con rangos IP solapados no se pueden emparejar. Dato general del examen, no incluido en el documento.

#### Cloud Firewall — reglas de firewall de VPC

Se aplican a un proyecto y a una red determinada. Permiten o rechazan conexiones hacia o desde las VM según tu configuración. Las reglas habilitadas se aplican siempre, protegen las instancias sin importar configuración ni sistema operativo, **incluso si no se iniciaron**.

-   Cada regla se aplica a la conexión **entrante o saliente**, pero no a ambas.
-   Admiten IPv4; IPv6 también en VPC con el protocolo habilitado. Se especifican en notación CIDR (p. ej. `192.168.1.0/24`).
-   Cada regla contiene rangos IPv4 **o** IPv6, no ambos.
-   Acción: **allow** o **deny**; afectan siempre que se apliquen.
-   Al crear la regla debes seleccionar una red VPC (la configuración está asociada a ella), aunque se aplique a nivel de instancia.
-   No vuelven a ensamblar paquetes TCP fragmentados: solo se aplica al **primer fragmento**, que contiene el encabezado TCP.
-   Se pueden usar **etiquetas de red (network tags)** y reglas de firewall para segmentar el tráfico.

#### Máximo de conexiones con estado

| Tipo de máquina de la instancia | Cantidad máxima de conexiones con estado |
| --- | --- |
| Máquinas de núcleo compartido | 130.000 |
| Instancias con 1 a 8 CPU virtuales | 130.000 conexiones por vCPU |
| Instancias de más de 8 CPU virtuales | 1.040.000 conexiones en total |

#### Reglas predeterminadas

| Nombre | Dirección | Prioridad | Rangos de origen | Acción | Protocolo y puertos | Descripción |
| --- | --- | --- | --- | --- | --- | --- |
| `default-allow-internal` | ingress | 65534 | 10.128.0.0/9 | allow | tcp: 0-65535  
udp: 0-65535 | Permite conexiones entrantes a VM desde otras VM de la misma VPC. |
| `default-allow-ssh` | ingress | 65534 | 0.0.0.0/0 | allow | tcp: 22 | Permite conexiones SSH, SCP o SFTP. |
| `default-allow-rdp` | ingress | 65534 | 0.0.0.0/0 | allow | tcp: 3389 | Permite conexiones RDP de Microsoft. |
| `default-allow-icmp` | ingress | 65535 | 0.0.0.0/0 | allow | icmp | Permite usar la herramienta ping. |

Menor número de prioridad = **más prioridad** (0 es la máxima). Las reglas por defecto (65534/65535) son las de menor prioridad, así que cualquier regla tuya las anula. Todo el ingreso está denegado de forma implícita salvo que una regla lo permita.

#### Identity-Aware Proxy — IAP

🪪

#### IAP — servicio global

-   Capa de **autorización central** para operaciones a las que se accede mediante HTTPS.
-   Sirve para la **redirección de TCP**: túnel cifrado para reenviar tráfico **SSH, RDP** y otros a VM.
-   Permite conectarte a instancias Linux/Windows **sin IP externa** (SSH/RDP por IAP).
-   Los proxies de IAP se conectan a la **IP interna principal de nic0** de la VM.

"Administrar VM sin IP externa ni bastión ni VPN" → **IAP TCP forwarding**.

### Serverless VPC Access — Acceso a VPC sin servidores

Conecta directamente a la VPC desde entornos sin servidores: **Cloud Run, App Engine y Cloud Functions**. El entorno envía solicitudes a la VPC con **DNS interno e IP internas**.

🙈

#### Beneficio 1

Las solicitudes a la VPC **nunca se exponen a Internet**.

⚡

#### Beneficio 2

Puede tener **menos latencia** que Internet.

### VPC Service Controls

*El perímetro de VPC Service Controls protege servicios gestionados: se accede solo desde dentro de la red corporativa/perímetro autorizado.*

-   Mitigan el riesgo de **robo de datos (exfiltración)** en servicios de GCP como **Cloud Storage y BigQuery**.
-   Crean **perímetros** que protegen recursos y datos de los servicios que especifiques explícitamente.
-   Los clientes dentro de un perímetro con acceso privado a los recursos no tienen acceso a recursos no autorizados fuera del perímetro.
-   Solo se accede a los recursos siempre que se esté dentro de la red corporativa.

"Evitar exfiltración de datos de BigQuery/Cloud Storage incluso con credenciales válidas" → **VPC Service Controls** (IAM por sí solo no basta).

### Cloud CDN — Content Delivery Network

También conocido como Red de Distribución de Contenidos. Usa la **red perimetral global de Google** para entregar contenido más cerca de los usuarios y acelerar sitios y aplicaciones. Funciona con el **balanceo de cargas HTTP(S) externo**, que aporta puertos e IP de frontend y los backends que responden. Los backends también se denominan **servidores de origen**.

#### Grupo de instancias

#### NEG zonales

Grupos de extremos de red.

#### NEG sin servidores

Servicios de App Engine, Cloud Run o Cloud Functions.

#### NEG de Internet

Para backends externos.

#### Buckets de Cloud Storage

#### Buenas prácticas para optimizar la tasa de aciertos de caché (cache hit ratio)

-   Almacenar en caché el contenido **estático** con el encabezado de control de caché (`Cache-Control`).
-   **No** almacenar en caché el contenido específico del usuario.
-   Usar **claves de caché personalizadas** para que Cloud CDN no fragmente la caché innecesariamente: permiten omitir o incluir cualquier combinación de protocolo, host y string de consulta.

### Traffic Director

Plano de control **administrado** para redes de aplicaciones. Permite servicios globales y de alta disponibilidad con capacidades avanzadas de red de aplicaciones, como **administración del tráfico y observabilidad**. Admite la **malla de servicios** y otros patrones; por ejemplo, ejecutar microservicios en una malla de servicios global.

ampliación Traffic Director forma parte hoy de **Cloud Service Mesh** (nombre vigente de Anthos Service Mesh), que ofrece el plano de control gestionado de malla de servicios basado en Istio/Envoy. En preguntas modernas, "malla de servicios gestionada" → **Cloud Service Mesh**.

### Cloud Armor

Protege tu infraestructura y aplicaciones de ataques **DDoS de capa 3 o capa 4**, ataques volumétricos de **capa 7** y otros dirigidos a aplicaciones. Aprovecha la red global de Google para **detectar y absorber** ataques y filtrar tráfico con **políticas de seguridad** configurables por el usuario.

🛡️

#### Cloud Armor Managed Protection Plus

Suscripción de protección de aplicaciones administradas que combina **Cloud Armor WAF** y **DDoS Protection** con servicios y capacidades adicionales.

"DDoS / WAF / bloquear IP o países en el balanceador" → **Cloud Armor** (se asocia a servicios de backend del LB externo).

### Cloud NAT

Servicio de traducción de direcciones de red **administrado, distribuido y definido por software**. Permite que recursos **sin IP externa** creen conexiones **salientes** a Internet.

-   Instancias de GCE sin direcciones IP externas.
-   Clústeres privados de GKE.
-   Instancias de Cloud Run mediante Serverless VPC Access.
-   Instancias de Cloud Functions mediante Serverless VPC Access.
-   Instancias del entorno estándar de App Engine mediante Serverless VPC Access.

"VM privadas que necesitan salir a Internet (actualizaciones) sin IP pública y sin permitir conexiones entrantes" → **Cloud NAT**.

### Network Connectivity Center

Producto de conectividad con arquitectura **concentrador y radio** (hub-and-spoke) para administrar la conectividad híbrida. Cada recurso de conectividad es un **radio** (spoke) adjunto a un recurso central, el **concentrador** (hub).

Concentrador (hub)

⬇ ⬆

Radio: VPN

Radio: Interconnect

Radio: dispositivo router (SD-WAN)

Radio: VPC

Incluye el **dispositivo router**: instala un dispositivo virtual de red de terceros en GCP e intercambia rutas con Cloud Router. Permite:

-   Conectar una red externa de GCP con un router SD-WAN de terceros u otro dispositivo virtual.
-   Usar la red de Google como **WAN** para conectar sitios fuera de GCP.
-   Supervisar el tráfico de un proyecto con un firewall de terceros.
-   Usar un router virtual de terceros para conectar redes VPC entre sí.

### Network Intelligence Center

Una sola consola para gestionar visibilidad, supervisión y solución de problemas de la red de GCP. **4 funciones**:

🗺️

#### Topología de red

🧪

#### Pruebas de conectividad

🔥

#### Firewall Insights

Recomendaciones de firewall\*

📈

#### Dashboard de rendimiento

\*Para ver detalles hay que habilitar el **registro (logs)** de las reglas de firewall. Para no incurrir en costes de almacenamiento, se pueden deshabilitar los campos de metadatos expandiendo los detalles de los registros.

### Network Service Tiers

Permiten seleccionar distintas redes de calidad (niveles) para el **tráfico saliente a Internet**.

⭐

#### Premium

Requerido por los balanceadores **externos globales**; IP anycast; el tráfico circula por la red global de Google.

💲

#### Estándar

Usado por el balanceo **regional** (solo IPv4).

### Service Directory — Directorio de servicios

Lugar único para **publicar, descubrir y conectarse** a servicios de forma consistente y confiable, independientemente del entorno. Admite servicios en **GCP, multinube y locales** y escala hasta **miles de servicios y terminales** para un solo proyecto.

### Ampliaciones para el examen

ampliación **Private Service Connect (PSC)**: expone servicios (de Google, de terceros o propios) como un **endpoint con IP interna** dentro de tu VPC, sin VPC Peering ni IP públicas, y sin problemas de solapamiento de rangos. Es la forma moderna de consumir/publicar servicios de forma privada, y reemplaza muchos usos de Private Service Access/peering de servicios. Contenido general del examen, no incluido en el documento original.

ampliación **Cloud Service Mesh** (antes Anthos Service Mesh, que usaba Traffic Director como plano de control): malla de servicios gestionada con mTLS, gestión de tráfico y observabilidad entre microservicios.

### Resumen: cuándo usar qué

| Necesidad | Servicio |
| --- | --- |
| Detectar malware / amenazas de red por tráfico espejado | Cloud IDS |
| DNS público o interno (zona privada) | Cloud DNS |
| Una IP global para una web | HTTP(S) LB externo + Cloud CDN + Cloud Armor |
| Unir proyectos de una organización en una red común | Shared VPC |
| Unir dos VPC por IP interna | VPC Peering |
| Acceder a VM sin IP externa por SSH/RDP | IAP |
| Serverless → recursos internos de VPC | Serverless VPC Access |
| Evitar exfiltración de BigQuery / Cloud Storage | VPC Service Controls |
| Salida a Internet sin IP externa | Cloud NAT |
| Híbrido hub-and-spoke / SD-WAN | Network Connectivity Center |
| Diagnóstico y topología de red | Network Intelligence Center |
| Registro y descubrimiento de servicios multi-entorno | Service Directory |
| Malla de servicios global | Traffic Director → Cloud Service Mesh |

### Autoevaluación

**Tu empresa necesita conectar su centro de datos con GCP con un SLA del 99,99 % usando túneles IPsec por Internet. ¿Qué opción eliges?**

**HA VPN** configurada con dos interfaces y dos direcciones IP externas (99,99 %). La VPN clásica solo ofrece 99,9 %.
**Tienes una Dedicated Interconnect y quieres un plan de recuperación ante desastres si falla. ¿Qué añades?**

**Cloud VPN HA** como respaldo, tal como recomienda el documento. Cloud Router con BGP intercambia las rutas dinámicamente.
**Una aplicación web global tiene backends en varias regiones y los usuarios deben acceder con una sola IP. ¿Qué balanceador y qué nivel de red?**

**HTTP(S) externo global** con IP anycast, que requiere el nivel de servicio de red **Premium**. El balanceo regional usaría Estándar y solo IPv4.
**Varios equipos de una misma organización, cada uno con su proyecto, deben compartir una red con IP internas y permisos separados. ¿Shared VPC o VPC Peering?**

**Shared VPC**: un proyecto host y varios proyectos de servicio dentro de la misma organización; aísla permisos y accesos. VPC Peering conecta dos VPC independientes.
**Quieres impedir que datos de BigQuery y Cloud Storage salgan fuera de la red corporativa aunque alguien tenga credenciales válidas. ¿Qué usas?**

**VPC Service Controls**: perímetros de servicio que mitigan la exfiltración de datos de servicios gestionados.

06

## Recursos de procesamiento: Compute Engine y plataformas de cómputo

VM, grupos de instancias, plantillas, VM de bajo coste, IaC y soluciones híbridas (VMware, Bare Metal, Distributed Cloud). Es la base de casi todas las preguntas de "elige el tipo de cómputo y optimiza el coste".

### Panorama del cómputo en GCP

🖥️

#### Compute Engine (GCE)

VM en la infraestructura de Google (IaaS).

☸️

#### GKE

Contenedores orquestados con Kubernetes (cap. 07).

🧩

#### App Engine

PaaS serverless para apps web (cap. 08).

🚀

#### Cloud Run / Functions

Serverless de contenedores y funciones (cap. 08).

🧮

#### Calculadora de precios

[cloud.google.com/products/calculator](https://cloud.google.com/products/calculator?hl=es) para estimar costes antes de desplegar.

🤖

#### Recommender

Recomendaciones y estadísticas por producto, generadas con heurísticas, aprendizaje automático y uso actual. Usa las métricas de **Cloud Monitoring de los últimos 8 días**.

-   Ejemplo: detecta una VM infrautilizada y recomienda **cambiar el tamaño de la máquina** para ahorrar.

### Google Compute Engine (GCE)

Servicio de cómputo seguro y personalizable para crear y ejecutar VM. Sin inversión inicial; miles de vCPU con rendimiento rápido y coherente.

🔌

#### NIC máximas

**8 NIC por instancia**. Además depende del **tipo de máquina** y del **número de vCPU**.

🖼️

#### Imágenes

Imágenes públicas de Linux y Windows de Google, imágenes personalizadas (creadas o importadas) y **Container-Optimized OS** para desplegar contenedores Docker.

🧱

#### Tipos de máquina

Predefinidos o **personalizados**: eliges vCPU, RAM y almacenamiento.

-   **Facturación por segundo** (mínimo 1 minuto).
-   Descuentos por tiempo de encendido de la VM (pueden ser del **25-30 %**).
-   El disco se puede **ampliar en caliente**.
-   Sin IP externa + necesitas Internet (p. ej. parches de seguridad) → habilita **Private Google Access** en la **subred** de la instancia.

#### Ampliar el sistema de archivos tras agrandar el disco

| Sistema de archivos | Comando |
| --- | --- |
| `ext4` | `sudo resize2fs /dev/device_name` |
| `xfs` | `sudo xfs_growfs mount_dir` |

#### Scripts de inicio y apagado

#### ▶ Startup script

-   Copia los comandos en la VM.
-   Configura los permisos de ejecución.
-   Ejecuta como **root** (Linux) o cuenta **System** (Windows).

#### ⏹ Shutdown script

-   Se ejecuta justo antes de que la instancia se detenga o reinicie.
-   Corre durante el **periodo de apagado limitado** previo a detener la VM.
-   Mismo usuario que el de inicio (root / System).

#### Consola en serie (serial connection)

Sirve para depurar problemas de **inicio**, **red** y funcionamiento. Para habilitarla:

**1**Ir a la página de **Metadatos**

**2**Editar entradas de metadatos

**3**Nueva entrada: clave `serial-port` = `TRUE`

**4**Guardar cambios

**5**Editar la instancia: Acceso remoto → casilla "Habilitar la conexión a los puertos serie"

### Ciclo de vida de una VM

*Estados de una VM. REPAIRING: error interno o máquina subyacente no disponible; si la reparación acaba bien, la VM vuelve a uno de los estados anteriores.*

| Estado | Significado |
| --- | --- |
| **PROVISIONING** | Se asignan recursos a la VM. Aún no está en ejecución. |
| **STAGING** | Se adquieren recursos y la VM se prepara para el primer inicio. |
| **RUNNING** | La instancia se está iniciando o ejecutando. |
| **STOPPING** | Se está deteniendo (solicitud o error). Estado temporal; después entra en TERMINATED. |
| **REPAIRING** | Se repara por error interno o porque la máquina subyacente no está disponible (mantenimiento). No se puede usar. |
| **TERMINATED** | VM detenida (por parada o falla). Se puede reiniciar o borrar. |
| **SUSPENDING** | VM en proceso de suspensión. |
| **SUSPENDED** | VM suspendida. Se puede reanudar o borrar. |

### Detener, suspender o restablecer una VM

Suspendida o detenida: **no se generan costes de la VM**, pero **sí pagas** los recursos conectados (IP estáticas, datos de disco persistente). Las IP externas **efímeras se liberan** (al reiniciar se asignan nuevas); las IP externas **estáticas se conservan**.

⏹

#### Detener

Señal de cierre **ACPI**; espera al cierre del SO invitado → **TERMINATED**.

-   No necesitas la VM pero sí sus recursos: IP internas, dirección MAC y discos persistentes.
-   No conserva memoria del SO, estado del dispositivo ni de la aplicación.
-   Para cambiar propiedades que exigen parar el servicio.
-   Se puede reiniciar cuando se precise.

⏸

#### Suspender

Señal de suspensión **ACPI S3** → **SUSPENDED**.

-   Dejas de pagar costes principales y de memoria; pagas solo almacenamiento (más barato) para conservar el estado.
-   Reactivas rápido el SO y el estado de la aplicación.
-   Se puede reanudar cuando se necesite.

🔄

#### Restablecer (reset)

Reinicio **forzado**: limpia la memoria y devuelve la VM a su estado inicial.

-   Conserva todos los datos de los discos persistentes.
-   No cambia propiedades de la VM.
-   Permanece en **RUNNING** durante el restablecimiento.

### Instantáneas (snapshots)

#### Qué son

-   Copia **incremental** de discos persistentes zonales o regionales.
-   Compresión automática; sirven para restaurar en un disco nuevo.
-   GCE guarda varias copias en varias ubicaciones con sumas de verificación.
-   Se crean con la VM en ejecución; ciclo de vida independiente de la VM.

#### Alcance

-   Recursos **globales**: accesibles por cualquier recurso del proyecto.
-   Se pueden **compartir entre proyectos** (vía Cloud Shell).

#### Restricciones

-   No se puede cambiar la ubicación de almacenamiento de una existente.
-   Máx. **una vez cada 10 minutos** por disco; ampliable pidiendo aumento de máx. **6 solicitudes en 60 minutos**.
-   No se pueden editar los datos de una instantánea.

**Snapshot 1**Completa: todos los datos del disco

**Snapshot 2**Solo datos nuevos o modificados desde la 1

**Snapshot 3**Solo cambios desde la 2 (sin datos sin cambios de la 1 o 2)

Al **eliminar** una instantánea se marca de inmediato como `DELETED`; los datos necesarios para restaurar otra pasan a la siguiente instantánea, **aumentando su tamaño**.

#### Compartir una instantánea entre proyectos

\# 1) Crear la instantánea indicando el proyecto de destino
gcloud compute snapshots create <snapshot\_name> --source-disk <param> --project <project-id-dest>

\# 2) Tras completarla, crear el disco zonal/regional a partir de la instantánea
gcloud compute disks create <disk-name> --source-snapshot <snapshot\_name> --project <project-id-dest>

### OS Patch Management (administración de parches del SO)

Aplica parches de SO a un conjunto de VM (Windows y Linux).

📊

#### Informe de cumplimiento de parches

Estadísticas del estado de parches en instancias Windows y Linux, con recomendaciones por instancia.

🗓️

#### Implementación de parches

Automatiza la actualización de parches de software y SO; programa trabajos de aplicación.

-   Crear **aprobaciones** de parches (cuáles aplicar).
-   **Programación flexible** de cuándo ejecutar.
-   Configuración avanzada de parches.
-   Gestión de los trabajos desde una ubicación personalizada.

### Imágenes, plantillas y grupos de instancias

#### Imágenes

Entorno operativo base de la instancia. Una vez registrada, crea réplicas exactas del disco original.

#### Públicas

Las mantienen Google, comunidades open source y terceros. Accesibles desde todos los proyectos. **Sin coste adicional**, salvo algunas imágenes **premium**.

#### Personalizadas

Solo disponibles en tu proyecto; se crean desde discos de arranque u otras imágenes. Sin coste a nivel de instancia, pero **cargo por almacenamiento de imágenes**.

**Proceso** de creación de una imagen para un grupo de instancias (administrado o no):

**1**Crear snapshot del disco

**2**Crear imagen desde snapshot/disco/otra imagen

**3**Plantilla de instancia con la imagen personalizada

**4**Crear el MIG (o grupo no administrado)

**Opcional**Autoescalado en el MIG (best practice)

#### Plantillas de instancias (instance templates)

-   Recurso para crear VM y **MIG**; **necesaria para crear un MIG**.
-   Define tipo de máquina, imagen de arranque o contenedor, etiquetas, script de inicio y otras propiedades.
-   Soporta **versionado**: si hay un problema, eliges una plantilla previa y la despliegas.
-   **Recurso global**, no ligado a zona/región; pero si incluye recursos zonales, queda restringida a esa zona.
-   **Sin cargo** por la plantilla; solo por los recursos que crea.

\# Plantilla con script de inicio
gcloud compute instance-templates create app-template --metadata-from-file startup-script=<script-path>

En el fuente el nombre aparece como "app template" (con espacio); en la CLI el nombre debe ser un único identificador, por eso se escribe `app-template`.

#### MIG vs grupo no administrado

| Característica | Grupo administrado (MIG) | Grupo no administrado |
| --- | --- | --- |
| Definición | VM tratadas como una entidad, basadas en una **plantilla** | Conjunto de VM en **una sola zona, VPC y subred** |
| Autoscaler | ✅ Sí (sube/baja según demanda) | ❌ No; sin escalado horizontal |
| Autorreparación | ✅ Basada en la aplicación (health check) | ❌ |
| Cobertura | Zonal o **regional** (varias zonas de una región) | Una zona |
| Actualizaciones | Rolling update automatizado | Manual |
| Uso típico | Frontends, batch, apps con estado (BBDD, DNS, legacy) | Agrupar VM con configuración individual y aplicar balanceo de carga a flota gestionada por ti |
| Recomendación | **✅ Preferido** | Se recomienda **no usarlo** en favor de MIG |

#### Servicios automatizados de un MIG

🛡️

#### Alta disponibilidad

-   Mantiene las VM en ejecución
-   Autorreparación basada en la app
-   Cobertura regional o zonal\*
-   Balanceo de carga

📈

#### Autoescalado

Aumenta instancias con la demanda y reduce para bajar costes.

🔁

#### Actualizaciones automatizadas

Despliegue seguro de nuevas versiones.

💾

#### Cargas con estado

BBDD, servidores DNS, apps monolíticas heredadas o batch de larga duración con checkpoints.

\*Los MIG **regionales** ofrecen mayor disponibilidad que los zonales: distribuyen las instancias entre varias zonas de una región.

#### Rolling update: maxSurge y maxUnavailable

#### maxSurge

Máx. de instancias **sobreaprovisionadas**: cuántas instancias nuevas puede crear el MIG por encima de su `targetSize` durante la actualización.

Ejemplo del fuente: targetSize = 5 y maxSurge = 1 → máximo **6 instancias** durante la actualización.

#### maxUnavailable

Cuántas instancias pueden estar **no disponibles** a la vez durante la actualización (cuántas se desconectan para actualizarse al mismo tiempo).

#### Actualización automática / proactiva

Aplica los cambios por sí sola.

#### Selectiva / oportunista (opportunistic)

Se aplica al iniciarla manualmente en instancias elegidas o al crear instancias nuevas.

Los MIG **no admiten ficheros de configuración** para desplegar VM. Para desplegar por fichero de configuración se usa **Deployment Manager** (hoy discontinuado, ver más abajo).

**Troubleshooting:** si un MIG con autoescalado termina/apaga instancias repetidamente, **deshabilita los health checks** y **añade claves SSH al proyecto** para entrar a la instancia y resolver la incidencia.

### VM interrumpibles (Preemptible VM)

Cómputo asequible para **batch y cargas tolerantes a fallos**. Descuento 60 %–91 % Compute Engine puede detenerlas para reclamar capacidad. Si se detiene durante un trabajo, este se ralentiza pero no se para por completo.

#### Limitaciones

-   Pueden detenerse en cualquier momento por eventos del sistema (probabilidad baja, variable por día y zona).
-   Se detienen tras **24 horas** de ejecución.
-   Recursos finitos: no siempre disponibles.
-   No se migran en vivo a VM normal ni se reinician automáticamente.
-   **Sin SLA**.
-   Los créditos de la capa gratuita de Compute Engine no aplican.

#### Proceso de interrupción

**1**Aviso: señal ACPI **G2 Soft Off**

**2**Si no se detiene en **30 s**: ACPI **G3 Mechanical Off**

**3**Estado de la instancia → **TERMINATED**

\# Crear una VM interrumpible
gcloud compute instances create <nombre\_vm> --preemptible

\# Mantener el boot disk al interrumpirse (que no se elimine automáticamente)
gcloud compute instances create <instance-name> --preemptible --no-boot-disk-auto-delete

El fuente escribe el segundo comando como `gcloud compute instances <instance-name> –preemptible –no-boot-disk-auto-delete` (omite el verbo). Aquí se muestra con `create`, que es la forma sintácticamente válida; las banderas son las del fuente.

**Ampliación:** las **Spot VM** son el modelo actual que sustituye a las preemptible: mismo concepto de capacidad sobrante con descuento, pero **sin el límite de 24 h**. Siguen sin SLA y pueden ser reclamadas. Para el examen, "tolerante a fallos + coste mínimo" → Spot/preemptible.

### Shielded VM (VM protegida)

🔒

#### Secure Boot

Ejecuta solo software verificado por firma digital de todos los componentes con firmware UEFI.

🔑

#### Measured Boot + vTPM

Módulo de plataforma segura **virtual** para almacenar claves y otros secretos.

🧪

#### Monitorización de integridad

Compara las medidas de arranque con una referencia de confianza; devuelve verdadero si coincide, falso si no.

### Deployment Manager

**Discontinuado.** Soporte finalizado el **1-abr-2026**; nuevos usuarios bloqueados desde el **30-jun-2026**; dejará de funcionar tras el **30-jun-2027**. Reemplazo: **Infrastructure Manager (Infra Manager)**, basado en **Terraform** (estado en Cloud Storage; la herramienta `DM Convert` ayuda a migrar). En proyectos nuevos y en el examen actual piensa en **Terraform / Infra Manager**.

Servicio de implementación de infraestructura que automatiza la creación y administración de recursos con plantillas y archivos de configuración. Las plantillas son **YAML** y deben contener tres componentes:

#### `name`

Cadena que identifica el recurso en GCP.

#### `type`

Tipo de recurso a implementar.

#### `properties`

Parámetros del tipo (p. ej. zona o tipo de disco).

\# Estructura genérica (ejemplo ilustrativo; el fuente muestra uno para un bucket de Cloud Storage)
resources:
- name: <nombre-del-recurso>
  type: <tipo-de-recurso>
  properties:
    <parametro>: <valor>

#### Comandos: `gcloud deployment-manager <comando>`

\# Crear un deployment
gcloud deployment-manager deployments create my-deployment --config=config-file --description="My description"

\# Listar deployments de un proyecto
gcloud deployment-manager deployments list

\# Borrar un deployment
gcloud deployment-manager deployments delete my-deployment

\# Actualizar un deployment basado en un fichero
gcloud deployment-manager deployments update --config=new-file.yaml

\# Actualizar con vista previa (no ejecuta los recursos, permite ver la implementación antes)
gcloud deployment-manager deployments update my-deployment --config myfile.yaml --preview

\# Listar recursos de un deployment
gcloud deployment-manager resources list --deployment=my-deployment

### Descuentos por uso continuo y CUD

**Descuentos por uso continuo (sustained use):** automáticos al ejecutar recursos durante una parte significativa del mes. Aplican a:

#### vCPU y memoria

-   Tipos predefinidos y personalizados de uso general
-   Optimizadas para procesamiento
-   Optimizadas para memoria
-   Nodos de instancia única

#### Premium del 10 %

El coste premium del **10 %** de los nodos de instancia única, aunque vCPU y memoria ya estén cubiertas por descuentos.

#### GPU

Dispositivos GPU.

**Ampliación (CUD):** los **Committed Use Discounts** son descuentos **por compromiso** de 1 o 3 años en recursos (vCPU/memoria) o gasto, a cambio de pagar el compromiso aunque no se use. Aparecen en el examen frente a los descuentos por uso continuo (automáticos, sin compromiso). Los porcentajes concretos varían por tipo de máquina y no se detallan en el fuente.

### Soluciones híbridas y especializadas

#### VMware Engine

Servicio totalmente administrado para ejecutar la plataforma **VMware** en GCP: continuidad operativa, menor TCO, aprovisionamiento a pedido, pago por uso y optimización de capacidad. Se ejecuta de forma nativa sobre infraestructura física de GCP; Google administra infraestructura, red y servicios de gestión. Incluye **vSphere, vCenter, vSAN, NSX-T, HCX** y demás herramientas.

#### Beneficios

-   Agilidad de la infraestructura
-   Solución de problemas, asistencia y supervisión
-   Seguridad
-   Plataforma híbrida
-   Supervisión conveniente
-   Costo menor
-   Continuidad operativa y compatibilidad de políticas

#### Casos de uso

-   Retirada o migración de centros de datos a la nube
-   Escalabilidad de capacidad a pedido
-   Recuperación ante desastres y escritorios virtuales
-   Potenciar aplicaciones y BBDD de alto rendimiento
-   Unificar DevOps en VMware y Google Cloud

#### Bare Metal

Entorno seguro para cargas especializadas en **servidores físicos de alto rendimiento**: software de virtualización de terceros o aplicaciones que requieren **acceso directo y de bajo nivel** al servidor. Solución administrada con servidores preparados para **HPE o Atos**.

#### Responsabilidad de Google

Infraestructura central, red, seguridad física y de red, monitorización de hardware; conexión de **Cloud Interconnect de baja latencia** en el entorno del cliente.

#### Responsabilidad del cliente

Software, aplicaciones y datos que se usan y almacenan en el entorno Bare Metal.

| Servidor | Núcleos CPU | vCPU | Sockets | Memoria | Plataforma CPU | Ethernet |
| --- | --- | --- | --- | --- | --- | --- |
| **Uso general** |
| `o2-standard-16-metal` | 8 | 16 | 2 | 192 GB | Intel Xeon Gold, serie 5200, 3,8 GHz | 4 × 25 GbE |
| `o2-standard-32-metal` | 16 | 32 | 2 | 384 GB | Intel Xeon Gold, serie 6200, 3,2 GHz | 4 × 25 GbE |
| `o2-standard-48-metal` | 24 | 48 | 2 | 768 GB | Intel Xeon Gold, serie 6200, 3,0 GHz | 4 × 25 GbE |
| `o2-standard-112-metal` | 56 | 112 | 2 | 1,5 TB | Intel Xeon Platinum, serie 8200, 2,7 GHz | 4 × 25 GbE |
| **Uso general con alta capacidad de memoria** |
| `o2-highmem-224-metal` | 112 | 224 | 4 | 3 TB | Intel Xeon Platinum, serie 8200, 2,7 GHz | 4 × 25 GbE |
| **Optimización de memoria** |
| `o2-ultramem-672-metal` | 336 | 672 | 12 | 18 TB | Intel Xeon Platinum, serie 8200, 2,7 GHz | 6 × 25 GbE |
| `o2-ultramem-896-metal` | 448 | 896 | 16 | 24 TB | Intel Xeon Platinum, serie 8200, 2,7 GHz | 6 × 25 GbE |

**Disponibilidad regional de Bare Metal (según el fuente)**

| Región | Ubicación |
| --- | --- |
| `asia-northeast1` | Tokio, Japón, APAC |
| `asia-northeast3` | Seúl, Corea del Sur, APAC |
| `asia-southeast1` | Jurong West, Singapur, APAC |
| `australia-southeast1` | Sídney, Australia, APAC |
| `europe-west2` | Londres, Inglaterra, Europa |
| `europe-west3` | Fráncfort, Alemania, Europa |
| `europe-west4` | Puerto de Ems, Países Bajos, Europa |
| `europe-west6` | Zúrich, Suiza, Europa |
| `northamerica-northeast1` | Montreal, Quebec, Canadá, Norteamérica |
| `northamerica-northeast2` | Toronto, Ontario, Canadá, Norteamérica |
| `southamerica-east1` | Osasco, São Paulo, Brasil, Sudamérica |
| `us-central1` | Council Bluffs, Iowa, EE.UU., Norteamérica |
| `us-east4` | Ashburn, Virginia, EE.UU., Norteamérica |
| `us-west2` | Los Ángeles, California, EE.UU., Norteamérica |

#### Google Distributed Cloud

Cartera de soluciones de hardware y software totalmente administradas que extiende la infraestructura y servicios de Google Cloud **al perímetro y a tus centros de datos**. Ideal para procesamiento de datos local, procesamiento perimetral, modernización local, **soberanía**, seguridad de datos estricta y requisitos de privacidad. Permite migrar/modernizar apps y procesar datos localmente con servicios de GCP (BBDD, ML, análisis de datos, gestión de contenedores y de terceros).

#### Red perimetral de Google

#### Operador perimetral

#### Cliente perimetral

#### Centro de datos del cliente

📡

#### Distributed Cloud Edge

Totalmente administrado; acerca infraestructura y servicios de GCP a donde se generan y consumen los datos. Permite a proveedores de telecomunicaciones (CSP) ejecutar **5G Core** y **RAN** en el perímetro.

🏛️

#### Distributed Cloud Hosted

**No requiere conectividad a GCP** para administrar infraestructura, servicios, API o herramientas; usa un plano de control local administrado por Anthos. Para cargas **sensibles** y **soberanía digital**.

**Anthos → GKE Enterprise.** El fuente dice que Anthos habilita Distributed Cloud; Anthos se rebautizó **GKE Enterprise** y sus capacidades se integraron en GKE o en productos separados (Config Sync, Policy Controller, **Cloud Service Mesh**, Google Distributed Cloud). Ver cap. 07.

### ¿Cuándo usar qué? (cómputo)

| Necesidad | GCE | GKE | Cloud Run | App Engine |
| --- | --- | --- | --- | --- |
| Modelo | IaaS (VM) | Contenedores orquestados | Serverless (contenedores) | PaaS serverless |
| Control del SO / software a medida / licencias | ✅ Máximo | Medio (nodos Standard) | ❌ | Limitado (flexible > estándar) |
| Lift & shift de apps existentes | ✅ | Si ya están en contenedores | Si ya están en contenedores | ❌ |
| Microservicios en contenedores a escala | Posible, más trabajo | ✅ | ✅ (sin gestionar clúster) | Posible |
| Escala a cero / sin operar infraestructura | ❌ | Autopilot: parcial | ✅ | ✅ |
| Apps con estado, BBDD en VM, heredadas | ✅ (MIG con estado) | StatefulSet | ❌ | ❌ |

**Ampliación (conocimiento general del examen):** el criterio habitual es "lo más administrado que cumpla los requisitos": Cloud Run / App Engine → GKE Autopilot → GKE Standard → GCE. Tabla de apoyo para otras necesidades:

| Si el enunciado dice… | Elige |
| --- | --- |
| Migrar VMware sin refactorizar | VMware Engine |
| Servidores físicos, acceso directo al hardware (p. ej. Oracle, HPE/Atos) | Bare Metal |
| Nube en el perímetro / on-prem, soberanía, sin conexión a GCP | Distributed Cloud (Edge / Hosted) |
| Batch tolerante a fallos, coste mínimo | Preemptible / Spot VM |
| Uso 24x7 previsible a 1-3 años | CUD (compromiso) |
| Uso alto no planificado en el mes | Descuento por uso continuo (automático) |

**Reglas rápidas:**

• "Sin SLA / máx. 24 h / 60-91 % dto." → **Preemptible** (Spot sin límite de 24 h).

• "Autoescalado, autorreparación, rolling update" → **MIG**; grupo no administrado **no** autoescala.

• "Mayor disponibilidad" → MIG **regional** (varias zonas).

• "Detenida" → pagas IP estáticas y discos; "suspendida" → pagas almacenamiento del estado.

• "Compartir snapshot entre proyectos" → `gcloud compute snapshots create … --project` + `disks create --source-snapshot`.

• "Plantilla de instancia" = recurso **global**, versionable, gratis.

• "Arranque seguro / vTPM / integridad" → **Shielded VM**.

• "IaC" → **Terraform / Infra Manager** (Deployment Manager está discontinuado).

### Autoevaluación

**Un trabajo batch de renderizado tolera interrupciones y debe costar lo mínimo. ¿Qué VM eliges y qué debes saber de su ciclo de vida?**

VM **preemptible** (o Spot): descuento 60-91 %. Se detiene como máximo a las 24 h (preemptible), sin SLA, sin migración en vivo ni reinicio automático. Al interrumpirse: ACPI G2 Soft Off, a los 30 s G3 Mechanical Off y pasa a TERMINATED. Para conservar el disco de arranque se usa `--no-boot-disk-auto-delete`.
**Un MIG con autoescalado termina y recrea instancias en bucle. ¿Cómo investigas?**

Deshabilita los **health checks** (que provocan la reparación continua) y añade **claves SSH al proyecto** para entrar a la instancia y diagnosticar. También puedes habilitar la consola en serie (`serial-port=TRUE`) para ver problemas de arranque.
**Debes actualizar la aplicación de un MIG sin caída de servicio. ¿Qué parámetros usas?**

Rolling update con **maxSurge** (instancias extra sobre targetSize; con targetSize 5 y maxSurge 1 llega a 6) y **maxUnavailable** (instancias fuera de servicio a la vez). Modo **proactivo** para aplicarlo automáticamente u **oportunista** para aplicarlo solo al crear/seleccionar instancias.
**Una VM sin IP externa necesita descargar parches de Internet. ¿Qué configuras?**

**Private Google Access** en la **subred** de la instancia (para APIs/servicios de Google). Para Internet general haría falta además Cloud NAT (ver cap. de red).
**Una empresa quiere mover su vSphere on-prem a GCP sin reescribir las VM, y otra necesita servidores físicos HPE para una app que requiere acceso de bajo nivel. ¿Qué servicios?**

Primera: **VMware Engine** (vSphere, vCenter, vSAN, NSX-T, HCX en infraestructura de Google). Segunda: **Bare Metal** (servidores HPE/Atos en el entorno de la solución, con Cloud Interconnect de baja latencia; el cliente gestiona software, apps y datos).

07

## Google Kubernetes Engine (GKE)

Kubernetes administrado de Google: modos Autopilot y Standard, objetos básicos, comandos y observabilidad. Pieza clave de las preguntas de arquitectura de contenedores y microservicios.

### Qué es GKE

Entorno administrado para **implementar, administrar y escalar aplicaciones en contenedores** sobre la infraestructura de Google. Un clúster GKE agrupa varias máquinas (instancias de Compute Engine) y funciona con **Kubernetes** de código abierto, que proporciona los mecanismos para interactuar con el clúster.

⚖️

#### Balanceo de carga

Para instancias de GCE.

🗂️

#### Grupos de nodos

Subconjuntos de nodos dentro del clúster (node pools).

📈

#### Autoescalado

Del recuento de instancias de nodos del clúster.

⬆️

#### Actualizaciones automáticas

Del software de los nodos.

🩹

#### Reparación automática

Mantiene los nodos disponibles y en buen estado.

📊

#### Logging y monitoring

Con Google Cloud Operations Suite.

### Modos de operación

El nivel de flexibilidad, responsabilidad y control del clúster determina el modo.

🛠️

#### Standard

-   Flexibilidad de configuración de nodos y **control total** sobre la administración del clúster y la infraestructura de nodos.
-   Tú defines la configuración para producción.
-   Pagas por los **nodos** que usas.

🤖

#### Autopilot

-   Infraestructura de clúster y nodos **administrada por Google**.
-   Te enfocas en las cargas de trabajo; pagas solo por los **recursos necesarios** para ejecutar las apps.
-   Preconfigurado con una configuración optimizada para producción.
-   Se puede considerar una opción **serverless**.

| Criterio | Standard | Autopilot |
| --- | --- | --- |
| Quién gestiona nodos | Tú | Google |
| Control / flexibilidad | Total | Menor, con buenas prácticas ya aplicadas |
| Facturación | Por nodos | Por recursos que piden las cargas de trabajo |
| Esfuerzo operativo | Mayor | Menor |

### Arquitectura de un clúster

*El control plane gestiona el clúster; los nodos (VM de GCE) agrupados en node pools ejecutan pods. Los componentes internos del control plane son conocimiento general de Kubernetes (el fuente solo habla de clúster, nodos y pods).*

### Definiciones de Kubernetes

📦

#### Pod

Unidad más pequeña de Kubernetes. Contiene **uno o más contenedores**.

🚢

#### Deployment

Controlador que hace coincidir el estado actual (_current_) con el deseado (_desired_, fichero YAML). Para apps **sin estado** (stateless); el estado se puede guardar adjuntando un **Persistent Volume (PV)** para hacerlo persistente (stateful).

💽

#### StatefulSet

Recurso para gestionar aplicaciones **persistentes (stateful)**.

👾

#### DaemonSet

Garantiza que el pod se ejecute en **todos los nodos**. Si se agrega/quita un nodo, agrega/elimina el pod automáticamente.

🔐

#### Secret

Objetos seguros para datos sensibles: contraseñas, tokens OAuth, claves SSH.

⚙️

#### ConfigMap

Datos **no confidenciales**: archivos de configuración, argumentos de línea de comandos, variables de entorno.

**Pods**nivel más bajo

**Deployments**nivel intermedio

**Services**nivel más alto

**Abstracción de más bajo a más alto en GKE:** Pods → Deployments → Services.

#### Usos comunes de un DaemonSet

-   Daemon de **monitoreo** en cada nodo.
-   Daemon de **colección de logs** en cada nodo.
-   Daemon de **almacenamiento** del clúster (cluster storage daemon) en cada nodo.

### Características y comandos

| Acción | Comando |
| --- | --- |
| Habilitar autoescalado en el clúster | `gcloud container clusters update <cluster-name> --enable-autoscaling` |
| Actualizar ajustes de un clúster existente | `gcloud container clusters update` |
| Cambiar el tamaño de los nodos | `gcloud container clusters resize <cluster-name> --num-nodes=X` |
| Listar pods de todos los namespaces | `kubectl get pods --all-namespaces` |
| Información de un pod | `kubectl describe pods <pod-name>` |
| Listar contextos y clústeres que los usan | `kubectl config get-contexts` |
| Habilitar monitoring y logging en clúster existente | `gcloud container clusters update <cluster-name> --zone=<zone> --monitoring=<parameters> --logging=<parameters> --enable-managed-prometheus` |

\# Autoescalado, redimensionado y observabilidad
gcloud container clusters update <cluster-name> --enable-autoscaling
gcloud container clusters resize <cluster-name> --num-nodes=X
gcloud container clusters update <cluster-name> --zone=<zone> --monitoring=<parameters> --logging=<parameters> --enable-managed-prometheus

\# kubectl
kubectl get pods --all-namespaces
kubectl describe pods <pod-name>
kubectl config get-contexts

#### Reglas y limitaciones

#### Pod no desplegado

Si un pod no se ha desplegado **no hay logs**. Revisa los **detalles del pod** (`kubectl describe pods`) para ver los mensajes de advertencia.

#### GPU

Puedes añadir GPU a node pools **nuevos**. **No** se pueden añadir a node pools **existentes**.

### Logging y Monitoring en GKE

**Por defecto**Cloud Monitoring y Cloud Logging se habilitan al crear el clúster

**Resultado**Panel de monitorización y logs enviados a Cloud Logging

**Si no se habilita**Los logs quedan en el nodo worker y se pierden al eliminar el pod → troubleshooting difícil

-   Para modificar qué métricas y logs se envían: editar el clúster en la sección de **Cloud Logging, Cloud Monitoring o Managed Service for Prometheus**.
-   Recomendado: **habilitar Logging durante la creación** del clúster.
-   Recomendado: exportación de Logging con una **pileta (sink) a GCS** y un trabajo de **Dataflow** para importar los logs de GCS a **BigQuery**.

**Anthos → GKE Enterprise.** Anthos se rebautizó **GKE Enterprise**; sus capacidades hoy están integradas en GKE o en productos/funciones separadas: **Config Sync, Policy Controller, Cloud Service Mesh** (antes Anthos Service Mesh) y Google Distributed Cloud. Usa "Cloud Service Mesh" para lo que el documento original llama Anthos Service Mesh. Las métricas de Cloud Operations se llaman hoy **Google Cloud Observability**.

**Ampliación:** el registro de imágenes para GKE debe ser **Artifact Registry** (Container Registry está obsoleto). Despliegue progresivo: **Cloud Build + Cloud Deploy**. Acceso de pods a APIs de Google: **Workload Identity Federation for GKE** (mejor práctica frente a claves de cuentas de servicio).

### ¿Cuándo usar qué? GCE vs GKE vs Cloud Run vs App Engine

**Ampliación** (conocimiento general del examen; el fuente solo describe cada servicio por separado).

| Si necesitas… | Elige | Por qué |
| --- | --- | --- |
| Control total del SO, software con licencias, lift & shift de VM, BBDD en VM | Compute Engine | IaaS; tú gestionas SO y parches (OS Patch Management) |
| Muchos microservicios en contenedores, portabilidad, ecosistema Kubernetes, sidecars/DaemonSet, GPU | GKE | Orquestación completa; Autopilot reduce la operación |
| Contenedor sin estado HTTP/eventos, escalar a cero, pagar por uso, mínima operación | Cloud Run | Serverless de contenedores; opción preferente si no hace falta Kubernetes |
| App web con runtimes soportados, despliegue sencillo, escalado automático | App Engine | PaaS; entorno estándar o flexible |
| Kubernetes sin gestionar nodos | GKE Autopilot | Google gestiona nodos; pagas por recursos de los pods |
| Kubernetes con configuración de nodos a medida | GKE Standard | Control total; pagas por nodos |

**Reglas rápidas:**

• "Sin gestionar nodos / serverless Kubernetes" → **Autopilot**. "Control total de nodos" → **Standard**.

• "Un pod en cada nodo (agente de logs/monitoring)" → **DaemonSet**.

• "App con estado" → **StatefulSet** (+ Persistent Volume); "sin estado" → **Deployment**.

• "Contraseñas/tokens" → **Secret**; "configuración no sensible" → **ConfigMap**.

• "GPU en un node pool existente" → **no se puede**; crea un node pool nuevo.

• "Pod no arranca y no hay logs" → `kubectl describe pods`.

• "Logs de GKE a BigQuery" → sink a GCS + Dataflow → BigQuery (según el fuente).

### Autoevaluación

**Un equipo pequeño quiere ejecutar contenedores en Kubernetes pagando solo por lo que usan sus pods y sin administrar nodos. ¿Qué modo de GKE?**

**Autopilot**: Google administra la infraestructura del clúster y los nodos, con configuración optimizada para producción; se paga por los recursos necesarios para las apps. Standard exige gestionar y pagar los nodos.
**Necesitas ejecutar un agente de recolección de logs en cada nodo del clúster, también en los nodos que se añadan por autoescalado. ¿Qué objeto usas?**

Un **DaemonSet**: garantiza un pod por nodo y lo agrega/elimina automáticamente cuando se agrega/quita un nodo.
**Un pod no se ha desplegado y kubectl logs no devuelve nada. ¿Cómo diagnosticas?**

Un pod no se ha desplegado y `kubectl logs` no devuelve nada. ¿Cómo diagnosticas?

Si el pod no se desplegó no hay logs; usa `kubectl describe pods <pod-name>` y revisa los mensajes de advertencia (eventos). Además, comprueba que el Logging esté habilitado en el clúster: si no, los logs quedan solo en el nodo worker y se pierden al borrar el pod.
**Quieres añadir GPU a las cargas de un clúster GKE existente. ¿Cómo?**

Crea un **node pool nuevo** con GPU; no se pueden añadir GPU a node pools existentes.
**Tienes una BBDD que debe mantener datos tras reinicios de pods. ¿Deployment o StatefulSet?**

**StatefulSet** para aplicaciones persistentes (stateful), con Persistent Volumes. El Deployment se usa para apps sin estado, aunque se puede hacer persistente adjuntando un PV.

08

## Recursos Serverless

App Engine, Cloud Run y Cloud Functions: tú pones el código, Google pone los servidores. En el examen toca elegir cuál encaja según timeout, contenedores, eventos y escalado.

### Panorama serverless

🌐

#### App Engine

PaaS para apps web a gran escala. Entornos **standard** y **flexible** (se pueden combinar).

Timeout 60 s

📦

#### Cloud Run

Ejecuta **contenedores** invocados por peticiones o eventos. API Knative.

Timeout 60 min

🧩

#### Cloud Functions

FaaS: funciones simples de un solo propósito, activadas por eventos. Escala a cero.

Timeout máx. 10 min

**Cloud Functions**función · evento · 10 min

**App Engine**app web · código/Docker · 60 s

**Cloud Run**contenedor · petición/evento · 60 min

### App Engine

Plataforma sin servidores y completamente administrada para desarrollar y alojar aplicaciones web a gran escala. Permite elegir entre varios lenguajes, bibliotecas y frameworks populares. App Engine se encarga del aprovisionamiento de servidores y del escalamiento de las instancias de tu aplicación a pedido.

Permite ejecutar aplicaciones mediante un entorno flexible o estándar, e incluso ambos a la vez para que cada servicio aproveche las ventajas de cada entorno. Es muy adecuado para aplicaciones con **arquitectura de microservicios**, especialmente si se usan ambos entornos.

1️⃣

#### Una app por proyecto

-   Cada proyecto de Google Cloud solo puede contener **una** aplicación de App Engine.
-   Una vez creada, **no se puede cambiar su región**.
-   Para otra región hay que crear un **nuevo proyecto**.

🔀

#### Versiones y división de tráfico

-   Timeout de **60 segundos**.
-   División de tráfico en porcentaje entre 2 o más versiones → **pruebas A/B**.
-   Control de versiones: se puede **volver a una versión anterior** si hay error/fallo.

#### Cómo dividir el tráfico

#### Cloud Shell

\# Dividir tráfico entre versiones
gcloud app services set-traffic <my-app> --split=<version-number>=weight
\# Ejemplo del fuente
--split=v2=1

#### Consola GCP

**1**Página “Versiones” de App Engine

**2**Seleccionar una o más versiones → clic en “Dividir”

**3**Elegir el método de división y el % de tráfico de cada versión

En el fuente el ejemplo `--split=v2=1` se comenta como “envía todo el tráfico a la V1”; por la sintaxis `versión=peso`, el peso 1 (100 %) va a la versión indicada (v2).

App Engine **no está disponible en las regiones nuevas** (p. ej. Madrid) y se espera que sea un servicio que quede discontinuado. Google recomienda, si se quiere usarlo, elegir regiones antiguas donde sí exista; otra recomendación es **refactorizar la aplicación a GKE o Cloud Run**.

### Standard vs. Flexible

| Aspecto | Entorno estándar | Entorno flexible |
| --- | --- | --- |
| **Dónde corre** | Instancias en una zona de pruebas (**Sandbox**) con el runtime de un lenguaje compatible | Contenedores **Docker** en VM de GCE |
| **Tráfico ideal** | Escalamiento rápido; picos repentinos que requieren escalamiento inmediato | Tráfico coherente, fluctuaciones regulares o que escala gradualmente |
| **Lenguajes** | Versiones concretas: Python 2.7, 3.7 a 3.10 · Java 8, 11 y 17 · Node.js 10, 12, 14 y 16 · PHP 5.5, 7.2, 7.3 y 7.4 · Ruby 2.5, 2.6, 2.7 y 3.0 · Go 1.11 a 1.16 | Python, Java, Node.js, Go, Ruby, PHP o .NET; runtime personalizado en Docker o código en otros lenguajes |
| **Coste** | Diseñado para ejecutarse gratis o a coste muy bajo; la facturación puede bajar a cero si está inactiva | — |
| **Escalado** | Granularidad fina (_fine-grained_) | Gradual |
| **Runtimes** | Google proporciona y mantiene los binarios del runtime | Puedes instalar **binarios de terceros**; usa frameworks con código nativo |
| **Acceso** | — | Puedes hacer **SSH**; la app puede **escribir en disco local**; accede a recursos del proyecto en la red de GCE |
| **Conectividad on-prem** | — | **Recomendado** para conectar con una BBDD on-premises vía **Cloud VPN** |

#### ✅ Ventajas de Standard vs. Flexible

-   _Scaling is fine-grained._
-   _Google provides and maintains runtime binaries._
-   _Billing can drop to zero if your application is idle._

#### ✅ Ventajas de Flexible vs. Standard

-   _You can install third-party binaries._
-   _You can SSH in to your application._
-   _Your application can write to local disk._

#### Comandos de App Engine

\# Administrar despliegues de App Engine
gcloud app

\# Crear una aplicación de App Engine en el proyecto actual
gcloud app create --region=<region>

\# Desplegar código y/o configuración de una aplicación de App Engine
gcloud app deploy

\# Listar las versiones que reciben tráfico (con su porcentaje)
gcloud app versions list --hide-no-traffic

### Cloud Run

Plataforma de procesamiento administrada que te permite ejecutar **contenedores** que se invocan a través de solicitudes o eventos. Es una plataforma sin servidores. Timeout 60 minutos

-   Implementa la **API de servicio de Knative**, que permite ejecutar cargas serverless sobre Kubernetes → **Cloud Run on GKE**.
-   Permite crear una nueva versión (revisión) y configurar un **porcentaje de tráfico entre revisiones**.
-   **Cloud Run for Anthos**: experiencia sin servidores sobre una plataforma de Anthos; si ya usas Anthos, despliega fácilmente cargas en entornos híbridos y multinube.
-   **¿Qué es Anthos?** Plataforma de administración de aplicaciones que ofrece una experiencia de desarrollo y operaciones para entornos locales y en la nube.

Anthos se rebautizó **GKE Enterprise**; sus capacidades hoy están integradas en GKE estándar o como productos separados (Config Sync, Policy Controller, **Cloud Service Mesh**, Google Distributed Cloud). Usa “Cloud Service Mesh” para Anthos Service Mesh.

#### Casos de uso de Cloud Run

🌍

#### Servicios web

-   **Sitios web**: pila tecnológica avanzada que luego accede a una BBDD en Cloud SQL.
-   **Backend de API REST**.
-   **Administración interna**: documentos, hojas de cálculo y otras integraciones personalizadas.

🔄

#### Procesamiento de datos

-   Transformación de datos **ligeros**.

🤖

#### Automatización

-   Generación programada de documentos con **Cloud Scheduler**.
-   Flujo de trabajo empresarial con **webhooks**: conecta operaciones con estrategia basada en eventos.

### Cloud Functions FaaS

Function as a Service. Entorno de ejecución sin servidores para compilar y conectar servicios en la nube: funciones simples, de un solo propósito, vinculadas a eventos emitidos desde tu infraestructura y servicios. Se activan en un entorno totalmente administrado, sin aprovisionar infraestructura. **Puede escalar a cero.** Timeout máximo 10 minutos

Cloud Functions se renombró el **21-ago-2024** a **Cloud Run functions** (2.ª gen = Cloud Run functions; 1.ª gen = “Cloud Run functions (1st gen)”). Desde feb-2025 se despliegan desde Cloud Run (GA). Las versiones de runtime y los 5 tipos de evento del fuente corresponden al documento original; úsalos como referencia conceptual.

#### Tres componentes: eventos → triggers → funciones

**Evento**Acción que ocurre en GCP

**Trigger**Especificación de cómo responder al evento (tiene una función asociada)

**Función**Tu código, en un entorno totalmente administrado

Cloud Functions no trabaja con todos los eventos posibles: está diseñado para responder a **5 tipos de eventos**.

| Tipo de evento | Acciones / detalle |
| --- | --- |
| **Cloud Storage** | Eventos de carga, borrado y archivado |
| **Cloud Pub/Sub** | Eventos de publicación de mensajes |
| **HTTP** | 5 acciones: GET, POST, PUT, DELETE y OPTIONS |
| **Firebase** | Plataforma de desarrollo de apps móviles: triggers de BBDD, de configuración remota y de autenticación |
| **Cloud Monitoring y Logging** | Al escribirse un mensaje en Stackdriver Logging se puede reenviar a Cloud Pub/Sub y desde allí llamar a una Cloud Function |

💳

#### Facturación: pago por uso

-   Número de eventos.
-   Tiempo de computación.
-   Entrada/salida (ingress/egress) de red.

⌨️

#### Lenguajes

Funciones escritas con runtimes de **JavaScript, Python 3, Go y Java**.

Se puede ejecutar en cualquier entorno estándar de: Node.js (10 o 12) · Python (3.7 o 3.8) · Go (1.11 o 1.13) · Java (11).

Cloud Functions quita la carga de administrar servidores, configurar software, actualizar frameworks y parchear el SO. Google administra software e infraestructura; el aprovisionamiento es automático en respuesta a eventos. **El usuario solo agrega el código.**

#### Casos de uso de Cloud Functions

🔄

#### Procesamiento de datos / ETL

🪝

#### Webhooks

🔌

#### API básicas

📱

#### Backend móvil vía Firebase

📡

#### IoT

### Árbol de decisión serverless

*Elección serverless: función (evento) → Cloud Functions; contenedor → Cloud Run; app web con runtimes gestionados → App Engine.*

### ¿Cuándo usar qué?

| Si el enunciado dice… | Elige | Por qué |
| --- | --- | --- |
| Reaccionar a un archivo subido a Cloud Storage / mensaje Pub/Sub, ETL ligero, webhook | **Cloud Functions** | FaaS orientado a eventos, escala a cero, pago por uso |
| Contenedor Docker propio, API REST, tareas de hasta 60 min, sin gestionar clúster | **Cloud Run** | Contenedores serverless, timeout 60 min, división de tráfico por revisión |
| Aplicación web con picos repentinos y coste mínimo, lenguajes soportados | **App Engine Standard** | Sandbox, escalado fino, puede facturar cero |
| Runtime personalizado, binarios de terceros, disco local, SSH, BBDD on-prem por Cloud VPN | **App Engine Flexible** | Docker en VM de GCE dentro de la red de GCE |
| Control total de Kubernetes / app hacia regiones nuevas sin App Engine | **GKE** o **Cloud Run** | Recomendación de Google para refactorizar |

**Timeouts**: App Engine **60 s** · Cloud Functions **10 min** (máx.) · Cloud Run **60 min**.

“Una BBDD on-premises vía Cloud VPN” + App Engine → **Flexible**. “Una sola app de App Engine por proyecto y región inmutable” → nuevo proyecto para otra región.

“Pruebas A/B / rollback” → división de tráfico entre versiones (App Engine) o revisiones (Cloud Run).

### Autoevaluación

**Una aplicación App Engine debe conectarse a una BBDD on-premises a través de Cloud VPN. ¿Qué entorno eliges?**

El **entorno flexible**: corre en contenedores Docker sobre VM de GCE y accede a recursos de la red de GCE; es el recomendado para conectar con on-premises vía Cloud VPN.
**Quieres desplegar la app de App Engine de un proyecto en otra región. ¿Qué haces?**

Crear un **nuevo proyecto**: cada proyecto solo admite una aplicación de App Engine y su región no se puede cambiar una vez creada.
**Una tarea sobre contenedor tarda 40 minutos por petición y no quieres gestionar servidores. ¿Cloud Functions, App Engine o Cloud Run?**

**Cloud Run** (timeout 60 min). Cloud Functions se queda en 10 min y App Engine en 60 s.
**Quieres lanzar una nueva versión de una app de App Engine solo al 10 % del tráfico. ¿Cómo?**

Dividir el tráfico entre versiones con `gcloud app services set-traffic <servicio> --split=v1=0.9,v2=0.1` o desde “Versiones” → “Dividir” en la consola. Permite pruebas A/B y volver atrás.
**Cuando se sube un objeto a un bucket quieres generar una miniatura sin servidores permanentes. ¿Qué usas?**

**Cloud Functions** (hoy Cloud Run functions) con trigger de Cloud Storage: evento de carga, escala a cero y pago por uso.

08b

## Cloud Operations: monitoreo, registros y métricas

Monitoring, Logging, Error Reporting, Trace y Profiler responden preguntas distintas sobre tu sistema; el examen pide saber cuál usar y cómo se retienen y exportan los datos.

La marca Stackdriver → Cloud Operations es hoy **Google Cloud Observability**: Cloud Monitoring, Cloud Logging (con **Log Analytics**), Cloud Trace, Error Reporting, Cloud Profiler, **Managed Service for Prometheus** y Ops Agent con receptor OTLP/OpenTelemetry.

### Pila de observabilidad: qué herramienta responde qué pregunta

*Cada herramienta de Cloud Operations responde una pregunta distinta. Cloud Debugger (inspección en vivo) ya no existe: apagado en 2023.*

| Herramienta | Pregunta | Dato clave |
| --- | --- | --- |
| **Cloud Monitoring** | ¿Rendimiento, uptime y estado? | Métricas, series de tiempo, alertas, alcance de métricas |
| **Cloud Logging** | ¿Qué eventos/registros hay? | Buckets \_Required (400 d) y \_Default (30 d), sinks |
| **Error Reporting** | ¿Qué errores críticos hay? | Agrupación automática y notificación inmediata |
| **Cloud Trace** | ¿Dónde está la latencia? | Rol Cloud Trace Agent; OpenTelemetry recomendado |
| **Cloud Profiler** | ¿Qué consume CPU/memoria? | Datos 30 días; compatible con VPC Service Controls |

### Cloud Monitoring

Según **DORA** (DevOps Resource and Assessment), el monitoreo es “el proceso de recolectar, analizar y usar información para el seguimiento de aplicaciones e infraestructura para guiar las decisiones de negocio. El monitoreo es una capacidad clave porque da una perspectiva dentro de los sistemas y el trabajo”.

Recopila mediciones de tu servicio y de los recursos de Google Cloud, **Amazon Web Services (AWS)**, instrumentación de aplicaciones y sondeos de uptime alojados. Da visibilidad del rendimiento, uptime y estado general de las aplicaciones en la nube.

-   **BindPlane**: recopila datos de más de **150 componentes** de aplicaciones comunes, sistemas locales y nubes híbridas (métricas, eventos y metadatos de proyectos, logs, servicios, sistemas, agentes, código personalizado, Cassandra, Nginx, Apache Web Server, ElasticSearch…). Se incluye en el proyecto de GCP **sin coste adicional**.
-   Genera perspectivas vía **paneles (dashboards)**, gráficas del **explorador de métricas** y **alertas automáticas**.

🆓

#### Automático

Ingesta gratuita en más de **100 recursos monitorizados**; más de **1500 métricas** disponibles sin coste.

🔓

#### Estándar open-source

**Prometheus** y **OpenTelemetry** para recoger métricas en cargas de computación.

🛠️

#### Personalización

Servicio administrado para Prometheus en **GKE** y **agente de Cloud Ops** en Compute Engine.

🔎

#### Visualización en contexto

Visualizaciones y alertas junto a las cargas de trabajo en Google Cloud.

-   Para monitorizar **instancias de Compute Engine** hay que **instalar un agente**. Puede instalarse durante la creación de la instancia. **Ops Agent** está basado en el estándar **OpenTelemetry**.
-   Para **GKE**: buena práctica = **Google Managed Prometheus (GMP)**, parte de Cloud Monitoring; las métricas de cargas y clústeres quedan disponibles como datos de Prometheus.

#### Arquitectura típica: 3 capas

**1 · Recolección**GKE, GCE, App Engine, etc.

**2 · Almacenamiento**Guarda y enruta datos; la API de Cloud Monitoring ayuda a triar métricas para análisis detallado

**3 · Análisis y visualización**Dashboards · uptime checks · políticas de alerta

#### Métricas

Las mediciones se llaman **métricas**. Siguen un patrón: propiedades de una entidad, rangos de tiempo y un valor numérico. Se pueden asociar **etiquetas** (útiles para consultar o filtrar).

#### Series de tiempo (Time Series)

Conjunto de métricas registradas con marca de tiempo, recogidas a intervalos (cada segundo, cada minuto…). Cada serie se asocia con una entidad de monitoreo. Incluye **4 piezas** de información:

#### 1 · metric

-   **Metric-label**: combinación de valores de etiquetas.
-   **Metric type**: etiquetas disponibles y qué representan los puntos.

#### 2 · resource

Resource-label e información del recurso donde se recogen las métricas.

#### 3 · metricKind y valueType

Cómo interpretar los valores; `valueType` es el tipo de datos de la medida.

#### 4 · points

Matriz de valores con marcas de tiempo.

#### Métricas de varios proyectos: alcance de métricas

Por defecto un proyecto solo ve las métricas que almacena. El **alcance de métricas** define el conjunto de proyectos de GCP a los que puede acceder el proyecto actual.

**1**Seleccionar un proyecto principal

**2**Crear un nuevo alcance de métricas

**3**Monitoring → “Configuración”

**4**“Agregar proyectos de GCP” y elegirlos

### Cloud Logging

Servicio completamente administrado para **almacenar\*, buscar, analizar, supervisar y alertar** sobre datos y eventos de registro de GCP y AWS. Registros automáticos integrados en App Engine, Cloud Run, instancias de Compute Engine con el agente de logging y GKE.

\*Se pueden almacenar y exportar a: **Cloud Pub/Sub, Cloud Storage y BigQuery**.

#### 📥 Recolectar

-   Eventos en la nube, cambios de configuración y datos de servicios de cliente.
-   Registros a varios niveles de la jerarquía de recursos.

#### 🔍 Analizar

-   Datos en tiempo real con **Logs Explorer**.
-   Registros exportados a Cloud Storage o BigQuery.

#### 📤 Exportar

-   Cloud Storage; Pub/Sub para análisis en tiempo real; BigQuery para consultas **SQL**.

Incluye almacenamiento (**log buckets**), el **Explorador de registros** y una API para leer/escribir entradas, consultarlas y controlar cómo se enrutan y usan.

-   Agente de Cloud Logging: desde la página de Monitoring (solo Linux); en **Windows**, instalación manual. También al crear la instancia de Compute Engine, **sin importar el SO**.
-   En **GKE** está habilitado por defecto en clústeres nuevos (CLI o consola); la marca `--enable-cloud-logging` lo configura automáticamente.

#### Retención por defecto

**Data access logs**30 días (configurable hasta 3650 días = 10 años)

**Admin logs**400 días

**Exportar (log sink)**Cloud Storage o BigQuery para extender la retención

#### Arquitectura de Cloud Logging

*Collection → Router (filtros) → buckets por defecto o sinks → herramientas de análisis.*

-   **Log Collection**: origen de los registros (servicios Google Cloud como GCE, App Engine, GKE o aplicaciones propias).
-   **Log Router**: enruta los registros a su destino con combinación de filtros de **inclusión o exclusión**. Optimizado para datos en streaming y buffering fiable; envía a cualquier combinación de _sink locations_.
-   Por defecto las entradas van a uno de los depósitos predeterminados. Los **filtros de exclusión** pueden evitarlo parcial o totalmente; inclusión + exclusión controlan qué entradas acaban en cada destino y cuáles se ignoran.

#### Buckets predeterminados

Por cada proyecto Cloud Logging crea automáticamente **dos buckets**, `_Required` y `_Default`, y sus sinks con los mismos nombres.

|  | \_Required | \_Default |
| --- | --- | --- |
| **Contenido** | Registros de auditoría de **Admin Activity, System Event** y **Transparency Access** | Todos los demás registros ingestados, excepto los del bucket \_Required |
| **Retención** | **400 días**, no modificable | **30 días**, salvo regla de retención personalizada |
| **Coste** | No se cobra | Precios estándar de Cloud Logging |
| **Borrado** | No se puede borrar | No se puede borrar, pero se puede **deshabilitar el log sink** que enruta a él |

#### Log Sinks (receptores)

Destinaciones donde se guardan los registros cuando no son las ubicaciones por defecto. Casos de uso: almacenamiento de registros por períodos extensos, consulta con SQL y control de acceso. Se pueden crear en **proyectos, organizaciones, carpetas y cuentas de facturación**.

#### Log buckets

Depósitos diseñados para almacenar registros.

#### Pub/Sub topics

Enrutar a otros servicios: soluciones de terceros o sistemas con código propio.

#### BigQuery

Almacenar y analizar; los registros se vuelcan en un dataset.

#### Cloud Storage

Almacenamiento de registros en un bucket.

#### Splunk

Integrar con un sistema existente basado en Splunk.

#### Otros proyectos

Control de acceso a un subconjunto de entradas.

#### Análisis de registros

-   **Logs Explorer**: optimizado para resolución de incidencias (p. ej. _log streaming_). Se usa para construir consultas; se pueden crear **exclusiones** para filtrar entradas no deseadas, con **efecto inmediato**.
-   **Error Reporting**: reacciona a errores críticos con notificaciones y agrupación automática.
-   **Log Analytics**: amplía las herramientas con análisis de registros _ad hoc_.

#### Tipos de registros disponibles

| Tipo | Qué es |
| --- | --- |
| **Platform logs** | Escritos por servicios de Google Cloud; ayudan a depurar y entender los servicios usados |
| **Component logs** | Como los de plataforma, pero generados por componentes de software de Google que corren en tus sistemas |
| **Security logs** | Responden “¿quién hizo qué, cuándo y dónde?” |
| **Cloud Audit Logs** | Actividades administrativas y accesos en recursos de Google Cloud. Requiere rol **Logging/Logs Viewer** o **Project/Viewer**. Retención **400 días**, sin coste |
| **Access Transparency** | Acciones del **personal de Google** al acceder a tu contenido |
| **User-written logs** | Escritos por apps y servicios propios, vía **Ops Agent**, **API de Cloud Logging** o librerías cliente |

#### Niveles de agregación (Aggregation Levels)

Organization-level sink  
agrega a nivel de organización (subcarpetas y proyectos hijos)

⬇

Folder-level sink  
a nivel de carpeta (subcarpetas o proyectos hijos)

⬇

Project-level sink  
todos los registros de un proyecto específico

### Error Reporting

Agrega y muestra errores generados en los servicios en la nube. Desde una interfaz centralizada se encuentran los errores nuevos o más importantes. Se pueden crear **alertas** para nuevos errores.

⚡

#### Tiempo real

Errores procesados y mostrados en **segundos**.

🔎

#### Vista rápida

Página con detalles de los errores.

🔔

#### Notificación instantánea

Avisa al instante cuando un nuevo error **no puede agruparse** con los existentes.

#### Cómo habilitarlo

-   Habilitar la **API de Error Reporting**.
-   En tu código: instalar las **librerías cliente** y el rol **Error Reporting Writer**.
-   **App Engine (Flexible y Standard), Cloud Run, Cloud Functions y Apps Script**: habilitado automáticamente.
-   **GKE**: añadir el alcance `cloud-platform` (cloud-platform access scope) al crear el clúster.
-   **Compute Engine**: la cuenta de servicio debe tener el rol Error Reporting Writer.
-   **Fuera de Google Cloud**: proporcionar ID de proyecto y credenciales de cuenta de servicio.

### Cloud Debugger Apagado

Permitía inspeccionar el estado de una aplicación en cualquier ubicación de código, sin detenerla ni ralentizarla y sin añadir instrucciones de registro. Servía en pruebas, desarrollo y producción, y añadía **menos de 10 ms** de latencia a la petición solo al capturar el estado.

**Cloud Debugger se apagó el 31-may-2023.** Alternativa: Snapshot Debugger open-source (archivado el 7-sep-2023). Ya no entra en el examen.

### Cloud Trace

Sistema de **seguimiento distribuido** que recopila datos de latencia de aplicaciones y los muestra en la consola casi en tiempo real. Recopila de App Engine, instancias de Compute Engine y GKE. Analiza automáticamente todas las trazas para generar informes de latencia detallados, mostrar degradaciones y detectar continuamente cambios recientes en el rendimiento.

#### Seguimiento automático

-   **App Engine estándar**: apps de Java 8, Python 2.5 y PHP 5 no necesitan librerías cliente para solicitudes URI.
-   **Cloud Functions y Cloud Run**: latencia de solicitudes HTTP entrantes y salientes recogida automáticamente.

#### Instrumentar la app recomendado

Con las librerías cliente de Google o **OpenTelemetry**.

Rol necesario: **Cloud Trace Agent**, que se otorga a sistemas externos o a entornos de Compute Engine y GKE que **no usen la cuenta de servicio por defecto**. Acceso por defecto: App Engine, Cloud Run, Cloud Functions, GKE\* y Compute Engine\*.

_\*Siempre que usen la cuenta de servicio por defecto._

### Cloud Profiler

Generador de perfiles **estadístico y de baja sobrecarga** que recopila continuamente de tus apps de producción la **asignación de memoria y el uso de CPU**, y lo asigna al código fuente para identificar las partes que más recursos consumen.

#### Agente de perfiles

Se instala en las VM que ejecutan la aplicación y recopila datos mientras corre.

#### Interfaz de Profiler

Muestra cómo las estadísticas de CPU y memoria se correlacionan con áreas de la aplicación.

#### Retención y seguridad

-   Perfiles conservados **30 días** (descargables para almacenamiento a largo plazo).
-   Compatible con **VPC Service Controls**.

### ¿Cuándo usar qué?

| Si el enunciado dice… | Elige |
| --- | --- |
| Alertar por uptime/CPU/latencia o ver dashboards de métricas | **Cloud Monitoring** |
| Conservar registros > 30 días / consultar con SQL | **Log sink** a Cloud Storage o BigQuery |
| Enviar logs a Splunk o sistema de terceros | **Log sink** a Pub/Sub |
| Centralizar logs de toda la organización | **Sink a nivel de organización** (o carpeta) |
| Notificar errores nuevos agrupados de la aplicación | **Error Reporting** |
| Un microservicio es lento; ¿en qué llamada? | **Cloud Trace** |
| ¿Qué función gasta CPU/memoria en producción? | **Cloud Profiler** |
| ¿Quién hizo qué en el proyecto? | **Cloud Audit Logs** |
| Monitorizar un clúster GKE con Prometheus | **Google Managed Prometheus** |

**Retenciones**: \_Required **400 d** (no modificable, gratis, no borrable) · \_Default **30 d** · Data access **30 d** (hasta 3650 d) · Admin logs **400 d** · Profiler **30 d**.

Para ver métricas de varios proyectos → **alcance de métricas** (proyecto principal). Para extender retención o consultar con SQL → **sink a Cloud Storage/BigQuery**.

Trampa: instancias de Compute Engine **necesitan agente** (Ops Agent); en GKE, Logging viene habilitado por defecto en clústeres nuevos.

### Autoevaluación

**Auditoría exige conservar los logs de acceso a datos 5 años y consultarlos con SQL. ¿Qué haces?**

Crear un **log sink** a **BigQuery** (consulta SQL); alternativamente Cloud Storage para archivo barato. Por defecto los data access logs se guardan 30 días y pueden configurarse hasta 3650 días.
**Quieres centralizar en un proyecto los logs de todos los proyectos de una carpeta. ¿Qué configuración?**

Un **log sink a nivel de carpeta** (agrega los registros de subcarpetas y proyectos hijos) hacia el destino central; a nivel de organización si abarca toda la empresa.
**¿Puedes reducir la retención de 400 días del bucket _Required o borrarlo?**

¿Puedes reducir la retención de 400 días del bucket \_Required o borrarlo?

No: su retención no se puede modificar ni se puede borrar (no se cobra). Del **\_Default** (30 d) sí puedes personalizar la retención o deshabilitar su sink, pero tampoco borrarlo.
**Un proyecto de monitorización debe mostrar métricas de 10 proyectos de producción. ¿Cómo?**

Elegir un proyecto principal y crear un **alcance de métricas**; en Monitoring → Configuración → “Agregar proyectos de GCP”.
**Una API es lenta y sospechas que depende de varios microservicios. ¿Qué herramienta localiza dónde se pierde el tiempo y cuál identifica la función que gasta CPU?**

**Cloud Trace** (seguimiento distribuido de latencia) para localizar la llamada lenta y **Cloud Profiler** (CPU y memoria por código) para la función costosa.

09

## Análisis de datos

Pub/Sub, Cloud Tasks, Dataproc, Dataflow, Dataprep, Datalab y Composer: cómo se mueve, transforma y orquesta el dato. En el examen, casi siempre toca elegir la herramienta correcta.

### Pipeline de datos: streaming y batch

*Streaming: Apps → Pub/Sub → Dataflow → BigQuery/Bigtable. Batch: Cloud Storage → Dataflow o Dataproc → destino. Composer lo orquesta.*

### 📨 Pub/Sub

Recurso **global**. Permite que los servicios se comuniquen de forma **asíncrona**, con latencias de alrededor de **100 milisegundos**. Se usa en canalizaciones de integración de datos y estadísticas de transmisión (streaming) para transferir y distribuir datos.

Crea sistemas de productores de eventos y consumidores, llamados **publicadores** y **suscriptores**. Se comunican de forma asíncrona mediante transmisión de eventos, en lugar de llamadas de procedimiento remoto (RPC) síncronas.

**Publicador**publica un evento

**Tema (topic)**distribuye

**Suscripción**1 por consumidor

**Suscriptor**procesa el evento

#### Casos de uso

👆

Transferencia de la interacción del usuario y eventos del servidor

⚡

Distribución de eventos en tiempo real

🔁

Replicar datos entre bases de datos

🧵

Procesamiento y flujos de trabajo paralelos

🚌

Bus de eventos empresariales

📡

Transmisión de datos desde aplicaciones, servicios o dispositivos de IoT

🗃️

Actualización de cachés distribuidas

⚖️

Balanceo de cargas para la confiabilidad

Se usa para ejecutar **triggers de Cloud Functions** (hoy Cloud Run functions). Admite **invocación implícita**.

#### Tipos de servicios de Pub/Sub

| Servicio | Cuándo | Características |
| --- | --- | --- |
| **Pub/Sub** | Opción predeterminada para la mayoría de usuarios y aplicaciones | Confiabilidad y el mayor conjunto de integraciones. Garantiza **replicación síncrona de los datos a dos zonas, como mínimo**. |
| **Pub/Sub Lite** | Servicio de mensajería independiente creado para un **costo inferior** | Menor confiabilidad. Temas **zonales** (una sola zona) o **regionales** (replican los datos en una segunda zona de forma **asíncrona**). |

ampliación · no verificado en el MCP Pub/Sub Lite está anunciado como obsoleto por Google (apagado programado en 2026): para exámenes y diseños nuevos, usa Pub/Sub estándar. El documento original lo presenta como opción vigente.

#### Comandos de Pub/Sub

\# Crear un tema
gcloud pubsub topics create <topic-id>
\# Borrar un tema
gcloud pubsub topics delete <topic-id>
\# Listar temas
gcloud pubsub topics list
\# Crear una suscripción
gcloud pubsub subscriptions create <subscription-id> --topic <topic-id>
\# Enumerar suscripciones en un proyecto
gcloud pubsub subscriptions list --project=<project-id>
\# Enumerar suscripciones de un tema
gcloud pubsub topics list-subscriptions <topic-id>
\# Desconectar suscripción de un tema
gcloud pubsub topics detach-subscription <subscription-id>
\# Borrar una suscripción
gcloud pubsub subscriptions delete <subscription-id>

El documento fuente escribe estos dos comandos como `gcloud pubsub topics list subscriptions` y `gcloud pubsub topics detach-subscriptions`; la sintaxis habitual de la CLI usa guiones (`list-subscriptions`, `detach-subscription`), que es lo mostrado arriba.

### ✅ Cloud Tasks

Servicio completamente administrado para administrar la **ejecución, despacho y entrega** de una gran cantidad de tareas distribuidas. Las tareas se pueden ejecutar en **App Engine** o en cualquier **extremo HTTP arbitrario**.

#### Cloud Tasks

-   **Invocación explícita**: el publicador posee el control total de la ejecución
-   Disponibilidad **regional**

#### Pub/Sub

-   **Invocación implícita**: el publicador no sabe quién consume
-   Recurso **global**

### ⚙️ Dataproc

Servicio administrado de **Spark y Hadoop** para procesamientos por lotes, búsquedas, transmisiones y aprendizaje automático. Automatizando Dataproc se pueden crear clústeres, administrarlos con facilidad y **ahorrar dinero desactivándolos cuando no se necesiten**.

Ventajas únicas frente a la competencia para clústeres de **3 a 100 nodos**:

💰

#### Bajo coste

Precio de solo 1 céntimo por vCPU en el clúster por hora. Pueden incluir instancias interrumpibles.

⏱️

#### Rapidez

Inicio, escalado y cierre de clústeres en **90 segundos o menos** de promedio.

🔌

#### Integrado

BigQuery, Cloud Storage, Cloud Bigtable, Cloud Logging y Monitoring.

🧰

#### Administrado

Sin asistencia de un administrador o un software especial.

🚚

#### Simple y conocido

Fácil trasladar proyectos existentes sin volver a desarrollarlos.

#### Comandos de Dataproc

\# Crear y administrar clústeres de Dataproc
gcloud dataproc clusters create <cluster-name> --region=<region>
\# Administrar y ejecutar jobs de Dataproc
gcloud dataproc jobs
\# Modificar un clúster
gcloud dataproc clusters update
\# Borrar un clúster
gcloud dataproc clusters delete
\# Listar todos los clústeres
gcloud dataproc clusters list

### 🌊 Dataflow

Servicio administrado que ejecuta una amplia variedad de patrones de procesamiento de datos. Basado en **Apache Beam** (código abierto; lenguajes **Python y Java**). Sirve para transformar y enriquecer datos de **flujo / stream** (tiempo real) y **lotes / batch** (histórico) con la misma confiabilidad y expresividad. Permite desarrollar **ETL desde cero** en pipelines.

📈

Analíticas de streaming

🧠

Inteligencia artificial en tiempo real

🌡️

Procesamiento de datos de sensores y de registros

#### Comandos de Dataflow

\# Administrar recursos de Dataflow
gcloud dataflow
\# Listar todos los jobs de Dataflow
gcloud dataflow jobs list
\# Ejecutar un job de Dataflow desde una ruta específica
gcloud dataflow jobs run

### 🧹 Dataprep

Servicio integrado de datos inteligente **operado por Trifacta**: examina, limpia y prepara datos estructurados o no estructurados **de forma visual** para análisis, informes y aprendizaje automático. Es **serverless** y funciona a cualquier escala (sin gestionar infraestructura).

-   Los datos a examinar deben estar en un **bucket de Cloud Storage**.
-   Se integra con **BigTable** y **BigQuery**.

### 📓 Datalab

Explora, visualiza, analiza y transforma datos de forma interactiva con **Python y SQL**. Trabaja con **notebooks**.

Según la documentación citada en el original, Datalab dejó de estar disponible el **11 de agosto de 2022**; se sustituye por **Vertex AI Workbench** (y Colab Enterprise). Dataprep sigue documentado; para preparación moderna: BigQuery data preparation con Gemini y Dataform ampliación.

### 🎼 Cloud Composer

Servicio **totalmente gestionado de orquestación de flujos de trabajo** integrado en **Apache Airflow** (código abierto, opera con **Python**). Evita la sobrecarga de instalar y administrar una instancia local de Airflow.

### Cuándo usar qué

| Servicio | Úsalo cuando… | Palabras clave del enunciado |
| --- | --- | --- |
| **Pub/Sub** | Necesitas mensajería asíncrona desacoplada, ingesta de eventos | eventos, IoT, publicador/suscriptor, desacoplar, ~100 ms, global |
| **Cloud Tasks** | Quieres controlar explícitamente la ejecución de tareas hacia un endpoint HTTP/App Engine | cola de tareas, rate limiting, invocación explícita, regional |
| **Dataproc** | Ya tienes trabajos **Spark/Hadoop** y quieres migrarlos sin reescribir | Hadoop, Spark, migrar clúster existente, instancias interrumpibles, 90 s |
| **Dataflow** | Pipeline nuevo, **stream y batch** con el mismo código, serverless | Apache Beam, streaming, ETL, tiempo real, sin gestionar clústeres |
| **Dataprep** | Limpiar datos **visualmente** sin código | Trifacta, preparar, limpiar, wrangling |
| **Composer** | Orquestar flujos con dependencias entre servicios | Airflow, DAG, workflow, programar pipelines |
| **Datalab / Workbench** | Exploración interactiva con notebooks | notebook, Python, SQL |

«Migrar Hadoop/Spark on-premise con el mínimo cambio» → **Dataproc**. «Procesar streaming y batch con un único modelo, sin gestionar infraestructura» → **Dataflow**. «Orquestar varios jobs con dependencias» → **Composer**. «Desacoplar productores y consumidores» → **Pub/Sub**; «yo decido cuándo y cómo se ejecuta cada tarea» → **Cloud Tasks**.

### Autoevaluación

**Tienes cientos de jobs Spark en un clúster Hadoop on-premise y quieres migrar con el mínimo esfuerzo y ahorrar apagando clústeres inactivos. ¿Qué servicio eliges?**

**Dataproc**: Spark/Hadoop administrado, sin reescribir proyectos, clústeres que arrancan en ~90 s y pueden apagarse cuando no se usan; admite instancias interrumpibles.
**Necesitas un pipeline que procese eventos de sensores IoT en tiempo real y también reprocese datos históricos con la misma lógica. ¿Arquitectura?**

Dispositivos → **Pub/Sub** → **Dataflow** (Apache Beam permite el mismo código para stream y batch) → BigQuery/Bigtable.
**Una aplicación debe enviar tareas a un endpoint HTTP controlando la cadencia y reintentos desde el emisor. ¿Pub/Sub o Cloud Tasks?**

**Cloud Tasks**: invocación explícita; el publicador tiene control total de la ejecución. Pub/Sub es de invocación implícita.
**Un equipo de analistas sin programación debe limpiar ficheros CSV de Cloud Storage antes de cargarlos en BigQuery. ¿Qué usarías?**

**Dataprep** (Trifacta): preparación visual, serverless; requiere los datos en un bucket de Cloud Storage y se integra con BigQuery.

10

## Repositorios y CI/CD

Del commit al contenedor desplegado: Source Repositories, Cloud Build, Artifact Registry y Container Registry (más Cloud Deploy como ampliación).

### Flujo CI/CD en Google Cloud

**1\. Repositorio**push / cambio de código

**2\. Trigger**Cloud Build detecta el evento

**3\. Cloud Build**test + build del contenedor

**4\. Artifact Registry**almacena la imagen

**5\. Despliegue**GKE / Cloud Run / GCE / GAE (Cloud Deploy)

*Pipeline típico: cambio de código → trigger → build/test → imagen en Artifact Registry → política Binary Authorization → entorno de ejecución.*

### 📁 Cloud Source Repositories

Repositorios **privados completos de Git** alojados en GCP, para desarrollo colaborativo con control de versiones. Usa los **mismos comandos de Git** y **permisos de Cloud Storage**. Puedes crear varios repositorios en un mismo proyecto y **conectar un repositorio existente de GitHub o BitBucket**.

**Cloud Source Repositories está en End of Sale**: no está disponible para nuevos clientes (apagado futuro anunciado con al menos 1 año de aviso). Alternativas: **Secure Source Manager**, o GitHub/GitLab/Bitbucket vía Developer Connect / Cloud Build repositories.

### 🏗️ Cloud Build

Plataforma **sin servidores** de CI/CD. Ejecuta compilaciones en Google Cloud: importa código fuente desde varios repositorios o espacios de Cloud Storage, ejecuta la compilación según especificaciones y produce artefactos como **contenedores Docker o archivos Java**.

#### Ciclo de vida de una compilación

**Preparar**código de la aplicación y todo lo necesario

**Configurar**archivo de configuración en YAML o JSON con instrucciones para Cloud Build

**Enviar**la compilación a Cloud Build

**Ejecutar**Cloud Build ejecuta según la configuración

**Publicar**si corresponde, los artefactos se envían a Artifact Registry

#### Cloud Build Triggers (Activadores)

Habilitan la **automatización de CI/CD**. Escuchan eventos entrantes (p. ej. una nueva confirmación/commit en un repositorio) y ejecutan automáticamente una compilación; también si hay cambios en el repositorio o código fuente.

**Trigger**: cambio en código/repositorio → activa acciones → **testear el código, construir el contenedor y almacenarlo** en el registro (en el fuente, Container Registry; hoy Artifact Registry).

### 📦 Artifact Registry

Una única ubicación para almacenar y administrar **paquetes e imágenes de contenedor Docker**.

#### Integración

-   Servicios CI/CD de Google Cloud o herramientas existentes
-   Almacena artefactos de Cloud Build
-   Despliega en GKE, Cloud Run, GCE y App Engine Flexible

#### Seguridad

-   IAM: credenciales y control de acceso coherentes
-   Protege la cadena de suministro de software
-   Container Analysis: metadatos y vulnerabilidades
-   Autorización binaria: políticas de implementación
-   Perímetro de seguridad con VPC Service Controls

#### Organización

-   Varios repositorios regionales en un único proyecto de GCP
-   Almacena también las dependencias de confianza usadas en despliegues y compilaciones

Se integra con Cloud Build y otros sistemas de CI/CD. **Amplía las capacidades de Container Registry y es el registro de contenedores recomendado** para Google Cloud.

### 🗂️ Container Registry

Registro privado de imágenes de contenedor que admite los formatos **Docker Image Manifest V2 y OCI**. Ofrece un **subconjunto** de características de Artifact Registry.

Nota del original (21/2/2023): el servicio aún estaba disponible y compatible con la API de Google Enterprise; las nuevas funciones solo en Artifact Registry y solo recibiría correcciones de seguridad críticas. Se recomienda consultar la documentación de transición.

**Container Registry está obsoleto**: deprecado el 15-may-2023 y cierre de escritura desde el **18-mar-2025**. Reemplazo: **Artifact Registry**. En el examen actual, cualquier respuesta con registro de imágenes → Artifact Registry.

### 🚀 Ampliación: Cloud Deploy

ampliación **Cloud Deploy** es el servicio gestionado de **entrega continua (CD)** hacia GKE, Cloud Run y otros destinos: define una _pipeline de entrega_ con etapas (dev → test → producción), promociones y aprobaciones, y soporta estrategias como canary. Cloud Build hace la **C**I; Cloud Deploy hace la **C**D. Binary Authorization puede exigir políticas en el despliegue (ver capítulo 13).

### Cuándo usar qué

| Necesidad | Servicio |
| --- | --- |
| Repositorio Git privado en GCP (histórico; End of Sale) | Cloud Source Repositories → alternativa Secure Source Manager / GitHub |
| Compilar, testear y construir imágenes automáticamente al hacer commit | Cloud Build + Triggers |
| Almacenar imágenes Docker y paquetes (Maven, npm…) con IAM y escaneo | Artifact Registry |
| Promover releases entre entornos con aprobaciones | Cloud Deploy ampliación |
| Bloquear imágenes no firmadas/no aprobadas | Binary Authorization |

«Automatizar tests y build al hacer push» → **Cloud Build trigger**. «Registro de contenedores recomendado» → **Artifact Registry** (no Container Registry). «Solo desplegar imágenes verificadas» → **Binary Authorization**. «Servicio serverless de CI/CD» → Cloud Build.

### Autoevaluación

**Quieres que cada commit a la rama principal lance tests, construya la imagen y la guarde. ¿Qué configuras?**

Un **Cloud Build trigger** sobre el repositorio con un fichero de configuración YAML/JSON; la imagen resultante se publica en **Artifact Registry**.
**Tu empresa usaba Container Registry y debe cumplir con la recomendación actual de Google. ¿Qué haces?**

Migrar a **Artifact Registry**: es el registro recomendado, amplía Container Registry y admite IAM, Container Analysis, Binary Authorization y VPC Service Controls.
**Ya tienes el código en GitHub. ¿Necesitas migrarlo a Cloud Source Repositories para usar Cloud Build?**

No: Cloud Build puede importar código desde varios repositorios y Cloud Source Repositories permite conectar GitHub/BitBucket. Además CSR está en End of Sale.
**¿Qué servicio permite impedir que se despliegue en GKE una imagen que no ha pasado por el pipeline de CI?**

**Binary Authorization**: aplica una política que permite o bloquea la implementación según atestaciones/política.

11

## IA/ML y APIs

Productos de IA para científicos de datos y desarrolladores, y gestión de APIs con Cloud Endpoints. Se complementa con Vertex AI, Gemini y Apigee como ampliación.

### Productos de IA disponibles en Google Cloud

🔬

#### IA para científicos de datos

-   **Vertex AI** / **Explainable AI**
-   **Vertex AI Workbench**

🧑‍💻

#### IA para desarrolladores

-   AutoML
-   API de Cloud (Reference)
-   Cloud Natural Language
-   Dialogflow
-   Vision AI

### 🔍 Explainable AI

Herramienta y frameworks para **interpretar y comprender modelos de aprendizaje automático**. Ayuda a entender los resultados del modelo en tareas de **regresión y clasificación**.

### 👁️ Vision AI

Extrae información valiosa de imágenes con **AutoML Vision** o usa **modelos preentrenados de la API de Vision** para detectar emociones, interpretar texto y más.

### 🔌 API en Google Cloud

-   Las API de Google usan un **esquema de control de versiones** para evitar cambios rotundos (breaking changes).
-   Las interfaces deben proporcionar un **número de versión principal**. Si una API ingresa un cambio rotundo, debe **aumentar su versión** para que el código no falle de repente.
-   Una nueva versión principal **no debe depender de una versión principal anterior** de la misma API. Una API puede depender de otras API; una versión **estable** debe depender solo de versiones **estables** de otras API.

### 🛡️ Cloud Endpoints

Sistema de administración de API que ayuda a **proteger, supervisar, analizar y establecer cuotas** en las API usando la misma infraestructura que Google usa para las suyas. Tras implementar una API, se puede usar el **Portal de Cloud Endpoints** para crear un portal para desarrolladores.

**Cliente**app / desarrollador

**Cloud Endpoints**autenticación · cuotas · monitorización

**Tu API**backend alojado

Tres opciones según dónde esté alojada la API y el protocolo de comunicaciones:

#### Cloud Endpoints para OpenAPI

APIs REST descritas con OpenAPI (el original lo escribe «OpenAI»; es un error tipográfico).

#### Cloud Endpoints para gRPC

APIs con protocolo gRPC.

#### Cloud Endpoints para el entorno estándar de App Engine

APIs alojadas en App Engine standard.

### ✨ Ampliación: Vertex AI, Gemini y Apigee

ampliación

#### Vertex AI

Plataforma unificada de ML/IA: entrenamiento, AutoML, despliegue de modelos, Workbench, Explainable AI y Model Garden.

ampliación

#### Gemini

Familia de modelos generativos de Google, accesibles desde Vertex AI para texto, imagen y multimodal (IA generativa).

ampliación

#### Apigee

Gestión de API de nivel empresarial (portal, monetización, políticas avanzadas, análisis). Cloud Endpoints es la opción ligera para proteger y medir APIs propias.

ampliación Conocimiento general del examen, no extraído del documento original: si el enunciado habla de **IA generativa gestionada** → Vertex AI/Gemini; de **gestión de APIs con monetización y portal empresarial** → Apigee.

### Cuándo usar qué

| Necesidad | Producto |
| --- | --- |
| Entender por qué un modelo da cierta predicción | Explainable AI |
| Detectar objetos, texto o emociones en imágenes | Vision AI (API de Vision preentrenada o AutoML Vision con datos propios) |
| Chatbots/agentes conversacionales | Dialogflow |
| Análisis de texto, sentimiento, entidades | Cloud Natural Language |
| Entrenar modelos sin experiencia en ML | AutoML |
| Autenticar, aplicar cuotas y monitorizar tu API (OpenAPI/gRPC/GAE) | Cloud Endpoints |
| Programa de APIs empresarial con portal, monetización y análisis avanzados | Apigee ampliación |

«Modelo de caja negra, el regulador pide justificar las decisiones» → **Explainable AI**. «Proteger y limitar el uso de una API propia en GKE/GAE» → **Cloud Endpoints**. «Evitar romper clientes al cambiar una API» → **versión principal nueva** sin depender de la anterior.

### Autoevaluación

**Una aseguradora debe justificar a los reguladores por qué su modelo de clasificación rechaza ciertas solicitudes. ¿Qué herramienta usas?**

**Explainable AI**: ayuda a interpretar y comprender los resultados de modelos de regresión y clasificación.
**Quieres detectar texto y emociones en fotos sin entrenar ningún modelo. ¿Qué eliges?**

Los **modelos preentrenados de la API de Vision** (Vision AI). AutoML Vision solo si necesitas un modelo entrenado con tus propias imágenes.
**Quieres proteger, supervisar y poner cuotas a una API gRPC alojada en GKE. ¿Qué servicio?**

**Cloud Endpoints para gRPC**; permite además un portal de desarrolladores.
**Vas a introducir un cambio incompatible en una API pública. ¿Cómo evitas que los clientes fallen?**

Publica una **nueva versión principal** (la versión antigua sigue activa). La nueva no debe depender de la antigua, y una versión estable solo debe depender de versiones estables de otras API.

12

## Estrategias de despliegue y pruebas

Cómo lanzar una versión nueva con el menor riesgo (recreate, rolling, blue/green) y cómo probarla con usuarios reales (canary, A/B, shadow).

### Estrategias de implementación de software

♻️

#### Recreate (recreación)

Finalizas la versión actual de la aplicación y lanzas la nueva.

🔄

#### Rolling update (actualización continua)

Sustituyes la versión actual lanzando de forma **gradual** la nueva.

🔵🟢

#### Blue-Green (azul-verde)

Lanzas la versión nueva **junto a** la actual. Tras las pruebas necesarias, **se cambia el tráfico** a la nueva.

*Recreate = parada; Rolling = gradual; Blue/Green = dos entornos y conmutación de tráfico.*

### Estrategias de prueba de aplicaciones

🐤

#### Canary

Lanzamiento **parcial** de la nueva versión a un **subconjunto de usuarios** para evaluar su rendimiento frente a la implementación de referencia.

🧪

#### A/B

Lanzas la nueva versión a un subconjunto de usuarios **definidos por condiciones específicas** (p. ej. geolocalización) para probar una teoría o hipótesis.

👥

#### Shadow (paralela)

Pruebas la versión nueva **duplicando el tráfico** de la actual, **sin afectar** las solicitudes del usuario.

*Canary expone a usuarios reales a un % pequeño. Shadow no expone a nadie: solo copia el tráfico.*

### Comparativa

| Estrategia | Tipo | Riesgo para el usuario | Rollback | Coste de recursos |
| --- | --- | --- | --- | --- |
| Recreate | Despliegue | Alto (hay parada) | Redesplegar la anterior | Bajo |
| Rolling update | Despliegue | Medio (conviven versiones) | Gradual/lento | Bajo-medio |
| Blue-Green | Despliegue | Bajo | Inmediato (conmutar tráfico) | Alto (doble entorno) |
| Canary | Prueba | Bajo (subconjunto) | Retirar el canary | Medio |
| A/B | Prueba | Controlado por condición | Retirar la variante | Medio |
| Shadow | Prueba | Ninguno (no responde) | No aplica | Medio-alto (duplica carga) |

ampliación En GCP puedes implementarlas con: **MIG** (actualización continua), **App Engine/Cloud Run** (división de tráfico por versión/revisión), **GKE** (Deployments) y **Cloud Deploy** (canary/blue-green gestionados).

«Cero tiempo de inactividad y rollback instantáneo» → **blue/green**. «Probar con un pequeño porcentaje de usuarios reales» → **canary**. «Probar con carga real sin impactar a los usuarios» → **shadow**. «Contrastar una hipótesis por segmento (geolocalización)» → **A/B**. «Aceptable parar la aplicación» → recreate.

### Autoevaluación

**Una empresa quiere validar una nueva versión con carga real de producción sin que ningún usuario reciba su respuesta. ¿Qué estrategia?**

**Shadow test**: se duplica el tráfico de la versión actual hacia la nueva sin afectar las solicitudes del usuario.
**Necesitas poder volver atrás al instante si la nueva versión falla, y se acepta duplicar el coste de infraestructura temporalmente. ¿Qué eliges?**

**Blue-Green**: ambas versiones conviven y el cambio es una conmutación de tráfico (el rollback es volver al entorno anterior).
**Quieres lanzar la versión a un 5 % de usuarios y comparar su rendimiento con la actual antes de ampliar. ¿Cómo se llama?**

**Canary test**: lanzamiento parcial a un subconjunto de usuarios frente a una implementación de referencia.
**Marketing quiere probar una hipótesis solo con usuarios de un país concreto. ¿Qué prueba?**

**A/B test**: subconjunto de usuarios definido por condiciones específicas, como la geolocalización.

13

## Anexo, SRE y buenas prácticas

Glosario, comandos de Cloud Shell, URLs firmadas, Filestore, Cloud Service Mesh, Binary Authorization, Recommender, Golden Signals y SLI/SLO/SLA.

### Conceptos y siglas

| Término | Significado |
| --- | --- |
| **PCI DSS** | Payment Card Industry Data Security Standard: estándar de seguridad de datos para la industria de tarjetas de pago, desarrollado por un comité de las compañías de tarjetas más importantes. |
| **HIPAA** | Serie de estándares normativos federales que esbozan el uso y divulgación de la información médica protegida en EE. UU. |
| **OAuth 2.0** | Protocolo estándar de la industria para la autorización delegada, para que terceros puedan invocar API u otros servicios. |
| **DLP** | Data Loss Prevention: limpieza/saneamiento de datos (data sanitization) → _de-identify the data with Cloud Data Loss Prevention API_. |
| **Sustained Use Discounts** | Descuentos por uso sostenido. |
| **Committed Use Discounts** | Descuento por uso comprometido. |
| **Post Mortem** | Análisis para entender qué ha fallado o ha podido salir mal. Siempre incluye un análisis de logs (registros). |
| **COTS** | Commercial Off-The-Shelf: investigación para decidir entre **construir frente a comprar** una solución. |
| **ETL** | Extract, Transform and Load: integración de datos que mezcla datos de múltiples fuentes, a menudo para construir un almacén de datos: se extraen del origen, se transforman a un formato almacenable y se cargan en un data warehouse u otro sistema. |
| **ACPI** | Advanced Configuration and Power Interface: estándar que controla el funcionamiento de la BIOS y ofrece gestión avanzada y ahorro de energía. |
| **CSP** | Cloud Services Platform: empresas que instalan nubes públicas, privadas u ofrecen elementos de Cloud Computing bajo demanda, ayudando a reducir costes. |
| **BGP** | Border Gateway Protocol (Protocolo de Puerta de Enlace Fronteriza). |
| **Mapa de URL** | \= URL Map. |
| **NEG** | Network Endpoint Group (grupo de extremos de red): objeto de configuración que especifica un grupo de extremos o servicios de backend. Caso práctico: implementación de servicios de contenedores; distribuir tráfico de forma detallada a apps en instancias de backend; backends de algunos balanceadores de carga y de **Traffic Director**. Más información: [cloud.google.com/load-balancing/docs/negs](https://cloud.google.com/load-balancing/docs/negs). |

### Escalamiento vertical vs horizontal

⬆️

#### Vertical (hacia arriba)

Aumentar el hardware por uno más potente: más almacenamiento, memoria, procesador, etc.

↔️

#### Horizontal

Unir varios servidores o nodos para trabajar como uno (clúster); la carga se reparte. Cuando el rendimiento se ve afectado se añaden nodos. Requiere un servidor primario/master que administre el clúster; el resto son esclavos o workers.

### 🧯 Resiliencia: ingeniería del caos

Para poner a prueba la resiliencia de la arquitectura, **valida y documenta el comportamiento de cada etapa** cuando:

Presenta **errores intermitentes**

**Bloquea el acceso** a las dependencias del servicio

**Bloquea todas las comunicaciones** de red

**Finaliza los hosts**

En resumen: introducir **«caos»** en el sistema para provocar una finalización aleatoria de los recursos.

### 🖥️ Comandos de Cloud Shell

Para instalar una herramienta en Cloud Shell y que esté disponible en todas las sesiones, instálala en `~/bin`.

\# Inicializar las herramientas de CLI
gcloud init
\# Listar las cuentas activas
gcloud auth list
\# Generar un token de acceso para la cuenta
gcloud auth print-access-token
\# Cambiar a un proyecto distinto al actual
gcloud config set project <project\_id>
\# Configurar una región predeterminada
gcloud config set compute/region <region>
\# Ver configuración de región en un proyecto
gcloud config get-value compute/region
\# Configurar una zona predeterminada
gcloud config set compute/zone <zone>
\# Ver configuración de zona en un proyecto
gcloud config get-value compute/zone
\# Mostrar metadata/información para un rol
gcloud iam roles describe
\# Crear una nueva configuración de Google Cloud
gcloud config configurations create <new-config>
\# Listar todas las configuraciones disponibles
gcloud config configurations list
\# Activar una configuración específica
gcloud config configurations activate <config-name>
\# Borrar una configuración específica
gcloud config configurations delete <config-name>

### 🔏 Firmar URL en Cloud Storage desde Cloud Shell

Para dotar de seguridad a los objetos de un bucket se puede **firmar la URL**:

**1**Crear una cuenta de servicio y generar una clave en formato JSON

**2**Asignarle el rol de **Viewer** dentro de Cloud Storage

**3**Ejecutar el comando desde Cloud Shell

\# Comando del documento original; -d indica cuánto tiempo estará disponible la URL firmada
gsutil signurl -d <duración> <ubicación\_fichero\_json> gs://<nombre\_bucket>/<objeto>
\# Equivalente con gcloud storage
gcloud storage sign-url --duration=<duración> --private-key-file=<ubicación\_fichero\_json> gs://<nombre\_bucket>/<objeto>

`gsutil` es legado: se recomienda **gcloud storage**, y tras marzo de 2027 gsutil dejará de venir incluido en la gcloud CLI (solo PyPI). El equivalente de `signurl` es `gcloud storage sign-url` (opciones de duración y clave según la versión de gcloud; comprueba `--help`).

### 🗄️ Montar una instancia de Filestore en una instancia de GCE

Con una instancia de Filestore se puede dar acceso al servidor de archivos a servidores Linux. Antes hay que tener la utilidad de NFS:

\# Instalar el cliente NFS
sudo apt-get install nfs-common
\# Montar la instancia de Filestore
sudo mount <punto\_activación> <directorio\_montaje>

### 🕸️ Anthos Service Mesh → Cloud Service Mesh

Malla de servicios **totalmente gestionada basada en Istio**. Sus páginas en Google Cloud ofrecen métricas, diagramas y gráficas para observar el comportamiento: supervisar el estado general de los servicios, o desglosar un servicio para establecer un **SLO** o solucionar problemas.

Anthos se rebautizó **GKE Enterprise**; sus capacidades se han integrado en GKE estándar o como productos separados (Config Sync, Policy Controller, Cloud Service Mesh, Google Distributed Cloud). Usa el término **Cloud Service Mesh** para «Anthos Service Mesh».

### 🔐 Autorización binaria (Binary Authorization)

Seguridad de la **cadena de suministro de software** para aplicaciones basadas en contenedores. Permite configurar una **política** que se aplica al intentar implementar una imagen en las plataformas compatibles; **permite o bloquea** el despliegue según la política. Integraciones citadas:

-   Artifact Registry / Container Registry
-   Container Analysis
-   Google Cloud Deploy

**Pruebas**clúster de test

**Etapas de prueba**staging

**Producción**solo imágenes que cumplen la política

En desarrollo basado en contenedores las imágenes se pueden implementar en una **sucesión de clústeres** (pruebas, etapas de prueba, actualización).

### 💡 Recommender (Recomendador)

Servicio que proporciona **recomendaciones y estadísticas** para usar los recursos de Google Cloud. Son **por producto o servicio** y se generan con **métodos heurísticos, aprendizaje automático y el uso actual** de recursos. Ejemplo: el recomendador de **redimensionamiento de instancias de VM**, cuyas recomendaciones aparecen **24 horas después de la creación**.

### 🌟 Señales de observabilidad: Four Golden Signals

⏳

#### Latencia (latency)

Cuánto tarda una parte del sistema en devolver un resultado. Afecta directamente a la experiencia del usuario; un cambio puede indicar problemas o medir mejoras.

**Cómo se mide:** página de carga, número de solicitudes en espera de un hilo, duración de la consulta (query duration), tiempo hasta la primera respuesta y hasta completar la devolución de datos.

🚗

#### Tráfico (traffic)

Cuántas peticiones alcanzan el sistema. La tendencia histórica sirve para planificar capacidad; clave al calcular el gasto en infraestructura.

**Cómo se mide:** HTTP req/s, estático vs dinámico, I/O de red, sesiones concurrentes, transacciones/s, reintentos/s, peticiones activas, IOPS escritos/leídos y conexiones activas.

🧪

#### Saturación (saturation)

Demanda actual: cómo de lleno está el servicio. Se centra en los recursos más limitados.

**Cómo se mide:** % de memoria, de grupo de subprocesos, de caché, de disco y de CPU; cuota de disco y de memoria; conexiones disponibles; número de usuarios en el sistema.

🚨

#### Errores (errors)

Eventos que miden fallos del sistema u otras incidencias que causan un resultado incorrecto o inesperado. Pueden indicar problemas de configuración o capacidad, o violaciones de SLO.

**Cómo se mide:** respuestas o contenido incorrectos, códigos HTTP 400/500, peticiones fallidas, excepciones, stack traces, servidores con health checks fallidos y conexiones caídas.

Marca vigente de observabilidad: **Google Cloud Observability** (Cloud Monitoring, Cloud Logging con Log Analytics, Cloud Trace, Error Reporting, Cloud Profiler, Managed Service for Prometheus, Ops Agent con receptor OTLP/OpenTelemetry).

### 📏 Niveles de servicio: SLI, SLO, SLA

**SLI**Service Level Indicator: métrica de monitoreo cuidadosamente elegida que mide un aspecto de la confiabilidad

**SLO**Service Level Objective: SLI + objetivo de confiabilidad. Preferiblemente **S.M.A.R.T.**

**SLA**Service Level Agreement: compromiso con clientes sobre el tiempo máximo de caída, y qué ocurre si se incumple

-   **S.M.A.R.T.** = Specific, Measurable, Achievable, Relevant, Time-Bound. Los SLO deben ser específicos y basados en indicadores medibles y realizables.
-   **SLA**: describe el nivel mínimo de servicio prometido y las consecuencias de romper la promesa.

ampliación **Presupuesto de errores (error budget)** = 100 % − SLO. Por ejemplo, un SLO del 99,9 % deja un 0,1 % de indisponibilidad «permitida». Mientras quede presupuesto se pueden lanzar cambios; si se agota, se prioriza la fiabilidad sobre las funcionalidades nuevas. El SLO interno debe ser más estricto que el SLA contractual.

### Cuándo usar qué

| Escenario | Herramienta / concepto |
| --- | --- |
| Compartir un objeto privado temporalmente | URL firmada (service account con JSON + rol Viewer) |
| Compartir sistema de archivos entre VMs Linux | Filestore + `nfs-common` + `mount` |
| Observar, asegurar y gestionar tráfico entre microservicios | Cloud Service Mesh (antes Anthos Service Mesh; basado en Istio) |
| Impedir imágenes no autorizadas | Binary Authorization |
| Reducir costes de VMs sobredimensionadas | Recommender (redimensionamiento) |
| Anonimizar datos sensibles | Cloud DLP API (de-identify) |
| Validar resiliencia | Ingeniería del caos: fallos intermitentes, bloqueos, terminar hosts |
| Medir salud del servicio | Golden Signals; SLI → SLO → SLA |

«Objetivo medible de fiabilidad interno» → **SLO**. «Compromiso contractual con penalización» → **SLA**. «Métrica que mide el aspecto» → **SLI**. Los cuatro Golden Signals: **latencia, tráfico, errores, saturación**. «Permitir o bloquear despliegue de imágenes según política» → **Binary Authorization**. Las recomendaciones de redimensionamiento de VM aparecen 24 h tras la creación.

### Autoevaluación

**Un cliente externo debe descargar un fichero privado durante 1 hora sin cuenta de Google. ¿Cómo?**

Con una **URL firmada**: cuenta de servicio con clave JSON y rol Viewer en Cloud Storage, y el parámetro de duración (`-d` en `gsutil signurl`; hoy `gcloud storage sign-url`).
**Qué distingue un SLO de un SLA y cuándo se agota el presupuesto de errores, ¿qué se hace?**

El SLO es el objetivo interno (SLI + objetivo, S.M.A.R.T.); el SLA es el compromiso con el cliente y sus consecuencias. Si se agota el presupuesto de errores (SLO %, ampliación), se frenan los cambios y se prioriza la fiabilidad.
**El equipo de seguridad exige que solo se desplieguen en GKE imágenes que hayan pasado por el pipeline. ¿Qué servicio usas?**

**Binary Authorization**, con política aplicada al desplegar y atestaciones; integrado con Artifact Registry, Container Analysis y Cloud Deploy.
**¿Cuáles son las cuatro señales doradas y cuál usarías para planificar capacidad?**

Latencia, tráfico, saturación y errores. Para planificar capacidad se usa la tendencia histórica del **tráfico** (y la saturación de los recursos más limitados).
**Quieres montar una unidad Filestore en una VM Linux de Compute Engine. ¿Qué pasos?**

Instalar el cliente NFS (`sudo apt-get install nfs-common`) y ejecutar `sudo mount <punto_activación> <directorio_montaje>`.

14

## Chuleta final: decisiones rápidas

Repaso de última hora: palabras clave del enunciado → servicio recomendado.

### Palabras clave → servicio

| Si el enunciado dice… | Piensa en… | Capítulo |
| --- | --- | --- |
| Transacciones relacionales globales, consistencia fuerte multirregión | Cloud Spanner | 04 |
| Relacional gestionado MySQL/PostgreSQL/SQL Server, una región | Cloud SQL | 04 |
| Series temporales / IoT, miles de millones de filas, baja latencia | Bigtable | 04 |
| Analítica SQL sobre petabytes | BigQuery | 04 |
| Caché en memoria, sesiones, leaderboards | Memorystore | 04 |
| Documentos, móvil/web en tiempo real | Firestore | 04 |
| Archivos compartidos NFS | Filestore | 03 |
| Backups poco accedidos, 1 vez al año | Cloud Storage Archive | 03 |
| Patrón de acceso desconocido / cambiante | Cloud Storage con Autoclass | 03 |
| Disco temporal de máximo rendimiento, datos desechables | SSD local | 03 |
| Conexión privada, ancho de banda alto y latencia estable on-prem ↔ GCP | Cloud Interconnect (Dedicated/Partner) | 05 |
| Conexión cifrada rápida por Internet, 99,99 % de SLA | HA VPN | 05 |
| Reglas de WAF, mitigación DDoS | Cloud Armor | 05 |
| Evitar exfiltración de datos de servicios gestionados | VPC Service Controls | 05 |
| VM sin IP pública que sale a Internet | Cloud NAT | 05 |
| Contenedores sin gestionar infraestructura, HTTP, escala a cero | Cloud Run | 08 |
| Control total de Kubernetes sin gestionar nodos | GKE Autopilot | 07 |
| Carga tolerante a fallos y barata | VM Spot / preemptible | 06 |
| Eventos asíncronos desacoplados, ingestión de mensajes | Pub/Sub | 09 |
| Pipeline batch/streaming gestionado (Apache Beam) | Dataflow | 09 |
| Migrar Hadoop/Spark existentes | Dataproc | 09 |
| Orquestar flujos de trabajo (Airflow) | Cloud Composer | 09 |
| Imágenes de contenedor y paquetes | Artifact Registry | 10 |
| Quién hizo qué, dónde y cuándo | Cloud Audit Logs | 02 |
| Aplicación a aplicación sin claves de usuario | Cuenta de servicio | 02 |

### Reglas de oro

#### 🔐 Seguridad

-   Mínimo privilegio, roles predefinidos antes que básicos.
-   Permisos a grupos, no a usuarios.
-   Evita claves de cuenta de servicio descargables.

#### 🧱 Fiabilidad

-   Multizona por defecto; multirregión si el RTO/RPO lo pide.
-   Instancias efímeras y sin estado detrás de un MIG.
-   Define SLI/SLO antes de alertar.

#### 💰 Costes

-   Elige la clase de almacenamiento por patrón de acceso.
-   Spot para cargas tolerantes.
-   Presupuestos, alertas y exportación de facturación a BigQuery.

### Cambios respecto a los apuntes originales

| Apuntes | Hoy |
| --- | --- |
| `gsutil` | `gcloud storage` (gsutil sale de la gcloud CLI tras mar-2027) |
| Deployment Manager | Infrastructure Manager (Terraform); DM sin soporte desde 1-abr-2026 y apagado el 30-jun-2027 |
| Container Registry | Artifact Registry |
| Cloud Debugger | Apagado el 31-may-2023 |
| Cloud Source Repositories | End of Sale; usar Secure Source Manager o Git externo |
| Cloud Functions | Cloud Run functions (ago-2024) |
| Anthos | GKE Enterprise / Cloud Service Mesh |
| Stackdriver / Cloud Operations | Google Cloud Observability |
| pd-extreme, pd-ssd… | Hyperdisk (Balanced, Extreme, Throughput, ML, Balanced HA) |

### Glosario exprés

#### RTO

Tiempo máximo tolerable para recuperar el servicio.

#### RPO

Pérdida máxima de datos tolerable, medida en tiempo.

#### SLI / SLO / SLA

Indicador medido / objetivo interno / compromiso contractual.

#### IOPS

Operaciones de lectura/escritura por segundo.

#### IaC

Infraestructura como código (Terraform, Infra Manager).

#### CMEK

Clave de cifrado gestionada por el cliente (Cloud KMS).

### Autoevaluación final

**Una app necesita transacciones SQL consistentes entre Europa y EE. UU. con latencia baja de lectura. ¿Qué base de datos?**

**Cloud Spanner** en configuración multirregión: es relacional, con consistencia fuerte global. Cloud SQL no escala en escritura entre regiones.
**Quieres reducir costes de datos con acceso impredecible sin gestionar reglas de ciclo de vida.**

**Autoclass** en el bucket: mueve objetos entre clases según el acceso y evita cargos de recuperación y eliminación temprana en esos objetos.
**Un auditor pide saber quién eliminó una VM. ¿Qué consultas?**

Los **Cloud Audit Logs de actividad del administrador** (siempre activos) en Cloud Logging.
**Tu aplicación on-prem necesita 10 Gbps estables hacia GCP.**

**Dedicated Interconnect** (o Partner Interconnect si no estás en una colocation de Google). Una VPN no garantiza ese ancho de banda.
**Migras una canalización de despliegue que usaba Container Registry y Deployment Manager. ¿Con qué la sustituyes?**

**Artifact Registry** para imágenes e **Infrastructure Manager** (Terraform) para la infraestructura como código.

### Fuentes y siguientes pasos

-   [Guía oficial del examen PCA](https://cloud.google.com/learn/certification/guides/professional-cloud-architect)
-   [Google Cloud Well-Architected Framework](https://cloud.google.com/architecture/framework)
-   [Aviso de retirada de Deployment Manager](https://docs.cloud.google.com/deployment-manager/docs/deprecations)
-   [Autoclass](https://docs.cloud.google.com/storage/docs/autoclass) · [Hyperdisk](https://docs.cloud.google.com/compute/docs/disks/hyperdisks) · [gsutil → gcloud storage](https://docs.cloud.google.com/storage/docs/gsutil-transition-to-gcloud)
