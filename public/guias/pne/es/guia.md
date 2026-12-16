# Guía visual · Google Cloud Professional Cloud Network Engineer

PROFESSIONAL CLOUD NETWORK ENGINEER

# Guía visual · Google Cloud Professional Cloud Network Engineer

Resumen visual y actualizado del temario de redes de Google Cloud, construido a partir de tus apuntes y contrastado con la documentación oficial. Cada capítulo termina con preguntas de escenario de ingeniería de red.

**2 h**duración

**50–60**preguntas test / multi-selección

**200 USD**tasa de registro

**EN · JA**idiomas del examen

00

## El examen y cómo usar la guía

Qué evalúa el PCNE, cómo se reparte y cómo encaja cada capítulo.

Datos contrastados con la [página oficial de la certificación](https://cloud.google.com/learn/certification/guides/cloud-network-engineer): la **nueva versión del examen** en inglés está activa desde el **24 de abril de 2026** (reestructurada, con menos repetición). Tus apuntes originales no incluían esta sección.

### Qué evalúa el examen

El Professional Cloud Network Engineer diseña, implementa y gestiona la infraestructura de red de Google Cloud: arquitecturas de alta disponibilidad, escalables, resilientes y seguras. Domina VPC, enrutamiento, balanceo de carga, Cloud NAT y Cloud DNS; la conectividad híbrida y multicloud con Cloud Interconnect y Cloud VPN; el diagnóstico con Google Cloud Observability y Network Intelligence Center; y la seguridad de red (Cloud NGFW, firewalls de VPC, Secure Web Proxy, VPC Service Controls y Cloud Armor).

📐

#### 1\. Diseñar y planificar la red VPC

Topología, direccionamiento, rutas, Shared VPC, peering. ~21 % (oficial)

🧱

#### 2\. Implementar la red VPC

Subredes, rutas, firewall, acceso privado a servicios.

🧩

#### 3\. Servicios de red gestionados

Cloud DNS, balanceo de carga, CDN, NAT.

🔗

#### 4\. Interconectividad híbrida y multicloud

Interconnect, VPN, Cloud Router, NCC.

📡

#### 5\. Gestionar, monitorizar y solucionar problemas

Network Intelligence Center, logs, métricas.

🛡️

#### 6\. Seguridad de red

Cloud NGFW, VPC-SC, Cloud Armor, Secure Web Proxy.

Solo el peso de la sección 1 (~21 %) está confirmado en la guía oficial. Fuentes no oficiales indican aproximadamente 20 / 16 / 16 / 14 / 13 % para las otras cinco; tómalo como orientación y confirma el reparto en la guía vigente.

### Datos prácticos

| Concepto | Detalle |
| --- | --- |
| Duración / formato | 2 horas · 50–60 preguntas de opción múltiple y multi-selección |
| Idiomas | Inglés y japonés |
| Tasa | 200 USD (más impuestos si aplican) |
| Experiencia recomendada | 3+ años en la industria, con 1+ años diseñando y gestionando soluciones en Google Cloud |
| Modalidad | En línea con supervisión remota o en centro de pruebas |
| Requisitos previos | Ninguno |

### Mapa de la guía

**01 VPC**rutas, PSA, acceso serverless

**02 DNS**zonas, reenvío, peering

**03 Balanceo**tipos, afinidad, NEG

**04 Híbrida**Interconnect, VPN, BGP

**05 Seguridad**NGFW, VPC-SC, Armor

**06 Servicios**CDN, NAT, NCC, tiers

**07 Operaciones**NIC, monitorización

**08 GKE**redes de clúster

**09 Anexo**glosario, health checks

**10 Chuleta**decisiones rápidas

### Cómo leer los avisos

Regla o trampa típica del examen.

Cambio respecto a los apuntes originales (verificado con documentación oficial).

Atajo para recordar o decidir.

Error común o limitación importante.

upd marca contenido ampliado o corregido respecto al documento original. Lo marcado como «ampliación» procede de conocimiento general y no se ha contrastado con la documentación oficial; confírmalo antes de darlo por válido.

01

## Cloud VPC, rutas y acceso privado

La VPC es la base de todo el examen PNE: subredes, rutas, registros de red, duplicación de paquetes y las cuatro formas de llegar a servicios sin pasar por Internet (PGA, PSC, PSA y Serverless VPC Access).

**Correcciones al fuente aplicadas en este capítulo:** los flags con guion largo (`–region`, `–prefix-length`) se han escrito como `--region` y `--prefix-length`; se han corregido erratas («trasnsferencia», «pro múltiples», «sientan para la cuota» → «cuentan para la cuota») y el verbo que faltaba en «las rutas de subred… solo están disponibles para productores como Apigee, Cloud SQL y Cloud TPU». El resto de datos se mantiene tal cual.

### Rol del Professional Cloud Network Engineer

🛠️

#### Qué hace

-   Implementa y administra la arquitectura de red en Google Cloud.
-   Trabaja en equipos de redes o cloud junto a arquitectos que diseñan la infraestructura.
-   Asegura la implementación con CLI o consola.

🎯

#### Experiencia

-   Al menos 1 año con Google Cloud.
-   Experiencia implementando: VPC, conectividad híbrida, servicios de red, redes en aplicaciones y contenedores, y seguridad de red.

🧱

#### Por qué importa

Los recursos de red son los más importantes para que el resto de recursos funcionen en GCP. Es un tema complejo, pero de fácil despliegue.

### GCP en cifras

🌍

#### 34 regiones

📍

#### 101 zonas

⚡

#### 147 ubicaciones de red perimetral

🗺️

#### +200 países y territorios

Son servicios de computación en la nube que el propio Google utiliza en Gmail, Maps, etc. Todos los servicios de GCP proporcionan herramientas que cumplen la normativa **PCI DSS** sobre protección de datos de tarjetas de pago. Fuente: 14-jun-2022

Las cifras (34 regiones, 101 zonas, 147 PoP) son de junio de 2022 y crecen con el tiempo; no se han re-verificado. Para el examen no se memorizan: lo importante es que las **redes VPC son globales** y las **subredes regionales**.

### Cloud VPC — Virtual Private Cloud

Versión virtual de una red física, implementada dentro de la red de producción de Google mediante **Andromeda**. Da conectividad a recursos de GCE, GKE, etc. Un proyecto puede contener varias redes VPC. Los proyectos nuevos arrancan con una red `default` con una subred por región; las regiones nuevas se añaden automáticamente.

*VPC global, subredes regionales, rutas locales de subred a toda la VPC.*

#### Modos de red

| Modo | Cómo funciona | Cuándo |
| --- | --- | --- |
| **Automático** | Crea una subred en cada región; rangos IPv4 de un conjunto predeterminado fijo. **No admite IPv6.** | Pruebas y redes aisladas sencillas. |
| **Personalizado (custom)** | No crea subredes: control total de subredes y rangos. Eliges región, rango y tipo de pila (**IPv4, IPv6 o doble pila**). No crea reglas de firewall por defecto, pero sí rutas de subred y la de salida a Internet. | Recomendado en producción: evita el solapamiento (_overlapping_). |

-   **MTU por defecto: 1460 bytes.**
-   Se puede pasar de **automático a personalizado**; la conversión es **unidireccional** (custom → auto no existe).
-   Tras convertir, revisa llamadas a la API y comandos `gcloud` que referencian _implícitamente_ subredes creadas en modo automático: deben apuntar a la subred de forma explícita (p. ej. plantillas de Cloud Deployment Manager, editadas a mano).

Enunciado con «control de rangos IP / evitar solapamientos / IPv6» → **VPC en modo personalizado**. «Volver a modo automático» → **no es posible**. Las redes con peering o VPN no pueden tener rangos solapados.

### Subredes en GCP

📐

#### Reglas básicas

-   Cada subred controla el rango de IP de sus instancias.
-   Son **recursos regionales**: una subred, una región.
-   Subredes de la misma VPC tienen interconexión entre ellas.
-   Tamaño mínimo de rango principal o secundario: **8 IP (/29)**.
-   Rangos IPv4 válidos (RFC 1918): `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`.

🚫

#### 4 IP inutilizables por subred

GCP usa las **dos primeras** y las **dos últimas** direcciones del rango principal.

Ejemplo /29 = 8 IP → solo **4 utilizables**.

-   **Alta disponibilidad:** crea una segunda subred en **otra región** para que la aplicación siga disponible si cae la región principal.
-   **Instancias de Compute Engine:** la red/subred solo se asigna **antes de crearlas**; después no se pueden añadir ni quitar subredes, únicamente _cambiar_.

#### Expandir el rango de una subred

El prefijo nuevo debe ser **más pequeño** (rango mayor) que el original; solo se puede ampliar, no reducir.

\# Ampliar rango de la subred (ej. /24 -> /20)
gcloud compute networks subnets expand-ip-range <my-subnet> --region=<region> --prefix-length=X

En una subred creada en **modo automático**, el prefijo más amplio al que se puede expandir es **/16**. Si necesitas más, convierte la red a personalizada.

### Rutas en GCP

Definen por dónde viaja el tráfico de una instancia hacia destinos dentro o fuera de la VPC. Una ruta = **un prefijo de destino CIDR + un solo siguiente salto** (_next hop_). La tabla de enrutamiento se define **a nivel de VPC**; cada instancia tiene un controlador informado de las rutas aplicables y un paquete que sale de la VM va al siguiente salto de la ruta aplicable según el orden de enrutamiento.

#### Tipos de rutas

| Tipo | Destino | Siguiente salto | Notas |
| --- | --- | --- | --- |
| Sistema Salida a Internet | `0.0.0.0/0` (IPv4), `::/0` (IPv6) | `default-internet-gateway` | Aplica a toda la VPC; se puede **quitar o reemplazar**. |
| Sistema Subred | Rango de la subred | La propia red VPC (reenvía a VM y a balanceadores internos) | GCP la crea, actualiza y elimina en el ciclo de vida de la subred. Rutas locales para toda la VPC. |
| Personalizada Estática | Admite varios destinos | Puerta de enlace predeterminada, instancia, IP de una instancia, túnel VPN o balanceador de red de transferencia (passthrough) interno | Las crea el administrador. |
| Personalizada Dinámica | Destinos que no entran en conflicto con rutas de subred ni estáticas | Par de una sesión BGP en un Cloud Router | Se añaden y quitan automáticamente según lo aprendido por Cloud Router. |
| Peering Ruta de subred | Rango de una subred en otra VPC conectada con VPC Peering | Siguiente salto en la VPC emparejada | Intercambio de subredes. |
| Peering Estática/dinámica | Rutas estáticas o dinámicas en la VPC emparejada | Siguiente salto en la VPC emparejada | Intercambio de rutas personalizadas (hay que importar/exportar). |

**Ampliación:** cuando varias rutas coinciden, GCP aplica el orden de enrutamiento: primero la **coincidencia de prefijo más largo** (más específica) y, a igual longitud, la de **menor prioridad numérica** (por defecto 1000). Las rutas de subred siempre ganan a las personalizadas que las solapen.

«Una VM sin IP externa no sale a Internet» → falta ruta por defecto, Cloud NAT o IP externa. «Las instancias con una etiqueta deben salir por un appliance» → **ruta estática** con _next hop_ instancia y tag de red.

### VPC Flow Logs

Registran una **muestra** de flujos de red (≈ **1 de cada 10 paquetes**, según el fuente) enviados y recibidos por VMs, incluidos nodos GKE. Usos: monitorizar redes, detectar intrusiones, análisis de seguridad en tiempo real y optimizar gastos.

✅

#### Propiedades

-   Parte de **Andromeda**.
-   Se habilitan **a nivel de subred**; no añaden demora ni penalizan el rendimiento.
-   Solo protocolos **TCP y UDP** (según el fuente).
-   Solo redes VPC, **no redes heredadas**.
-   Exportación en tiempo real: con Pub/Sub se analizan con APIs de streaming.
-   Admiten filtros y VMs con varias interfaces de red.
-   Entre pods del mismo nodo GKE: habilitar _visibilidad dentro de los nodos_ del clúster.

🔥

#### Interacción con el firewall

-   **Salida (egress):** se muestrea **antes** de las reglas de egress → aparecen aunque una regla los rechace.
-   **Entrada (ingress):** se muestrea **después** de las reglas de ingress → si se deniegan, **no aparecen**.

**VM origen**egress

**Flow Log**muestreo antes del firewall de salida

**Firewall egress**puede denegar

**Firewall ingress**puede denegar

**Flow Log**muestreo tras el firewall de entrada

**VM destino**

Se ven en **Cloud Logging** (filtrar entradas `vpc_flows` en Compute Engine, en _Log Name_) y se exportan a cualquier destino que admita exportación de Cloud Logging.

«Quiero saber qué tráfico **entrante** está bloqueando el firewall» → Flow Logs **no** lo muestran; usa **Firewall Rules Logging**. «Detectar un host que exfiltra datos» → Flow Logs.

### Firewall Rules Logging

Las reglas de firewall permiten o deniegan conectividad hacia/desde una VM según una configuración; **siempre están habilitadas** y protegen las instancias sin importar su configuración, SO o si están iniciadas. Los registros permiten auditar, verificar y analizar sus efectos.

-   **Deshabilitados por defecto** al crear una regla; pueden generar muchos registros y **subir el coste de Cloud Logging**.
-   Las **reglas implícitas** no tienen logs ni se pueden habilitar. Solución para ver lo bloqueado: crea una regla de **denegación con logging habilitado y prioridad inferior (número mayor)** a las demás, justo antes de la implícita, para obtener _hits_.
-   Solo conexiones **TCP y UDP**; para otros protocolos usa **Packet Mirroring**.
-   No soportado en redes heredadas.

La guía actual de Google recomienda **Cloud NGFW** (políticas de firewall: jerárquicas, de red globales/regionales) frente a las reglas de firewall de VPC clásicas. El logging por regla se mantiene como concepto; se amplía en el capítulo de seguridad.

### Duplicación de paquetes (Packet Mirroring)

Clona el tráfico de las instancias elegidas de una VPC y lo reenvía a un colector para su análisis. Captura **todo el tráfico**, incluidos **cargas útiles y encabezados**; se puede limitar a ingress, egress o ambos.

La duplicación ocurre **en las VM, no en la red**: consume **ancho de banda adicional** de las VMs duplicadas.

*La política de duplicación define fuente y destino (collector).*

#### Recursos necesarios

-   **Política de Packet Mirroring** que especifique fuente y destino.
-   **Fuente duplicada:** VMs de Compute Engine seleccionadas por **subredes, etiquetas de red (network tags) o nombres de instancia**. (El fuente pregunta «¿equivale a una regla de firewall?»: **no**; solo selecciona qué tráfico copiar, no permite ni deniega nada.)
-   **Instancias colectoras** (_collector instances_): grupo de instancias detrás de un **balanceador de carga interno**.
-   Balanceador de red interno TCP/UDP/SSL (según el fuente; hoy: **passthrough Network Load Balancer interno**).

Más información: [Packet Mirroring (docs)](https://cloud.google.com/vpc/docs/packet-mirroring?hl=es-419)

### Private Google Access (PGA)

Permite que VMs **solo con IP interna** alcancen las IP externas de las API y servicios de Google, a través de la infraestructura de producción de Google. No pasa por Internet pública salvo que conectes a Google Cloud por una conexión externa. También permite el acceso a IP externas de **App Engine**, incluidos servicios de terceros basados en App Engine.

-   Las instancias usan la ruta por defecto (`0.0.0.0/0`) para enviar tráfico a las API de Google.
-   Si lo **inhabilitas**, las VMs solo envían tráfico dentro de la VPC.
-   **No tiene efecto** en instancias con IP externa.
-   **PGA para hosts locales:** acceso a API de Google desde on-prem por Cloud VPN o Cloud Interconnect.

#### Requisitos

📋

#### Obligatorios

-   Habilitar PGA **a nivel de subred** en una VPC (las redes heredadas no lo admiten: no tienen subredes).
-   Habilitar previamente las API de Google que se vayan a usar (todas las API y servicios de Google Cloud lo soportan).
-   Red local conectada a la VPC por **túneles VPN o adjuntos de VLAN**.
-   La red local necesita rutas hacia los rangos de `private.googleapis.com` o `restricted.googleapis.com`.
-   Crear los registros necesarios en **Cloud DNS** si usas esos dominios, y asociarlos a sus IP.

🔢

#### Si se accede por IPv6

-   Instancias con un rango IPv6 **/96**.
-   El software en la instancia debe enviar paquetes con origen en una de esas direcciones IPv6.
-   Puede ser necesario actualizar entradas, rutas y reglas de firewall.

\# Habilitar Private Google Access en una subred (ampliación: comando equivalente a la opción de consola)
gcloud compute networks subnets update <my-subnet> --region=<region> --enable-private-ip-google-access

`restricted.googleapis.com` (199.36.153.4/30) solo da acceso a las API compatibles con **VPC Service Controls**; `private.googleapis.com` (199.36.153.8/30) a todas. _(Ampliación; rangos no verificados en el MCP.)_

### Opciones de acceso privado: PGA, PSC, PSA y Serverless VPC Access

🔒

#### Private Service Connect (PSC)

Conecta a Google, terceros o servicios propios con direccionamiento interno. Puedes consumir, producir o publicar servicios con IP internas.

☁️

#### Serverless VPC Access

Conecta productos serverless a la VPC con direcciones internas (Cloud Run, App Engine estándar, Cloud Functions → IPv4 internas de la VPC).

🤝

#### Private Services Access (PSA)

Conecta a Google y a servicios de terceros de forma interna y directa a la VPC mediante **VPC Network Peering**.

🌐

#### Private Google Access

VMs sin IP externa llegan a las IP públicas de las API de Google por la ruta por defecto.

**Ampliación (no está en el fuente):** Serverless VPC Access (conector) sigue vigente, pero para nuevas cargas de Cloud Run Google recomienda **Direct VPC egress** (sin conector); para ampliar con tablas y límites, consulta el capítulo de servicios. No verificado en el MCP.

### Private Service Connect (PSC)

Permite a los **consumidores** acceder de forma privada, desde su VPC, a servicios administrados y a los **productores** alojar esos servicios en sus propias VPC y ofrecerlos con conexión privada. Ejemplo: acceder a Cloud SQL con PSC → tú eres el consumidor y Google el productor. Los consumidores usan **sus propias IP internas** (rango dedicado) y el tráfico no sale de Google Cloud.

*Conectividad unidireccional: el productor no puede iniciar conexiones hacia el consumidor.*

#### Qué admite PSC

-   Servicios alojados en VPC publicadas: **publicados por Google**, **por terceros**, o **dentro de la organización** (consumidor y productor pueden ser dos VPC distintas de la misma empresa).
-   **API de Google**, como Cloud Storage o BigQuery.

#### Combinado con un Application Load Balancer HTTP(S)

-   Mapear URL y elegir qué servicios están disponibles para los consumidores.
-   Evaluar solicitudes y enrutarlas a la VM o servicio correcto.
-   Usar **certificados TLS administrados por el cliente**.
-   Habilitar **residencia de datos en tránsito** conectando a **endpoints regionales** de las API de Google desde cargas de trabajo en esa misma región.

⭐

#### Beneficios generales

-   Salvo en los balanceadores externos globales HTTP(S), las conexiones usan **IP internas**.
-   El tráfico permanece en la **red troncal de Google**: más seguro y rápido que Internet.
-   Configuración simple: rangos internos que tú das y gestiona la tabla de rutas.

🧑‍💻

#### Para consumidores

-   Muy escalable: soporta **miles de consumidores**.
-   Acceden a VM y servicios de VPC productoras desde su VPC.
-   Controlan la IP interna usada para conectar a servicios gestionados.
-   No reservan rangos para los backends de servicios consumidos: eligen la IP de su propia subred.

🏭

#### Para productores

-   Pueden implementar **multi-tenant** (muchas VPC consumidoras).
-   Escalan a tantas VM como necesiten sin pedir más IP al consumidor.
-   No cambian reglas de firewall basadas en rangos de subred del consumidor.

**Seguridad:** toda comunicación entre VPC consumidora y productora debe iniciarla el **consumidor**. El productor no puede iniciarla. Esa conectividad unidireccional simplifica el firewall y reduce el riesgo de tráfico no deseado originado en el productor.

#### Advertencias

-   No se pueden crear endpoints PSC en la **misma VPC** que el servicio publicado al que acceden: solo para servicios publicados en _otra_ VPC.
-   Las direcciones IP **cuentan para la cuota** del proyecto como direcciones IP internas globales.
-   Los endpoints PSC **no son accesibles desde VPC emparejadas** (peering): se crea un endpoint PSC en el proyecto emparejado.

#### Política de conexión a servicio (_service connection policy_)

Recurso **regional**. Sus campos:

| Campo | Qué especifica |
| --- | --- |
| Clase de servicio (_service class_) | Tipo de servicio administrado para el que es la política. |
| Red de VPC | Alcance de la política. |
| Subredes | Direcciones IP para los endpoints PSC. |
| Límite de conexiones | Máximo de conexiones PSC que un productor puede crear en esa VPC y región. |

Más información: [Private Service Connect (docs)](https://cloud.google.com/vpc/docs/private-service-connect?hl=es-419)

### Private Service Access (PSA)

Igual que PSC, permite consumir servicios del productor con **IPv4 internas**, pero la conexión usa **VPC Network Peering**; por eso **no hace falta importar ni exportar rutas** para la ruta de subred hacia el productor. Las rutas de subred sin PSA solo están disponibles para productores como **Apigee, Cloud SQL y Cloud TPU**. Consumidores y productores deben activar la **Service Networking API** en sus proyectos.

*PSA reutiliza VPC Network Peering (no transitivo); los rangos se reservan en tu VPC.*

#### Advertencias

-   Para conectar con redes **on-premises**, hay que **exportar las rutas** hacia la VPC del productor.
-   No todos los servicios de Google están soportados.
-   Aplican los **mismos límites y cuotas que VPC Network Peering**.

**Ampliación:** el peering no es transitivo; el on-prem solo alcanza al productor si exportas las rutas personalizadas (vía _custom route export_) y, en el otro lado, el productor las importa.

### Serverless VPC Access

Conecta directamente a la VPC desde entornos serverless (**Cloud Run, App Engine y Cloud Functions**), que así envían solicitudes mediante **DNS interno y direcciones IP internas**.

🛡️

#### Beneficio 1

Las solicitudes a la VPC **nunca se exponen a Internet**.

⏱️

#### Beneficio 2

Menos latencia que por Internet.

### Cloud IDS — Intrusion Detection System

Servicio administrado que ayuda a detectar cierto **malware, spyware, ataques de comando y control** y otras amenazas basadas en red. Funciona creando una red interconectada (peered) con **VMs duplicadas** (Packet Mirroring).

**Realidad vigente:** Cloud IDS (tecnología Palo Alto Networks) se basa en **Packet Mirroring** hacia una red emparejada gestionada por Google (tráfico norte-sur y este-oeste). Solo **detecta y alerta**: **no bloquea ni repara**. Para actuar, usa **Cloud NGFW** (nivel Enterprise: IDPS).

### Cuándo usar qué

| Necesidad / enunciado | Elige | Por qué |
| --- | --- | --- |
| VM sin IP externa debe llamar a Cloud Storage/BigQuery | **Private Google Access** (subred) | Acceso a IP externas de Google sin Internet. |
| On-prem debe llamar a API de Google por VPN/Interconnect | **PGA para hosts locales** + DNS `private/restricted.googleapis.com` | Rutas y DNS apuntando a esos rangos. |
| Consumir un servicio publicado por un tercero/otra VPC con IP propia | **Private Service Connect** | Endpoint con IP interna, unidireccional y sin solapamientos. |
| Cloud SQL, Apigee o Cloud TPU por IP privada con rango reservado | **Private Service Access** | VPC Network Peering gestionado vía Service Networking. |
| Cloud Run / App Engine estándar / Cloud Functions hacia recursos de la VPC | **Serverless VPC Access** | Conector con IP y DNS internos. |
| Analizar payload de paquetes (IDS, forense) | **Packet Mirroring** | Copia cabeceras y carga útil. |
| Ver flujos, conteos y detectar patrones sin payload | **VPC Flow Logs** | Muestreo TCP/UDP por subred, sin impacto de rendimiento. |
| Auditar qué regla de firewall permite o deniega | **Firewall Rules Logging** | Por regla (no para las implícitas). |
| Detectar malware y C2 en la red | **Cloud IDS** | Detección gestionada (no bloquea). |

**Reglas de decisión:** «solo IP privadas + API de Google» → PGA · «servicio de tercero con IP interna propia, consumidor decide la IP» → PSC · «Cloud SQL con rango reservado + peering» → PSA · «serverless a recursos privados» → Serverless VPC Access · «PSC desde VPC emparejada» → no funciona, crea el endpoint en la VPC emparejada.

### Autoevaluación (escenarios PNE)

**Una VM sin IP externa en una subred nueva no consigue hablar con Cloud Storage. La ruta por defecto 0.0.0.0/0 existe. ¿Qué compruebas y habilitas?**

Que **Private Google Access** esté habilitado en **esa subred** (es por subred, no por VPC) y que la API esté habilitada y haya DNS/ruta hacia los dominios de Google. Sin PGA ni Cloud NAT ni IP externa, no hay salida. PGA no afecta a VMs con IP externa.
**Quieres convertir una VPC automática en custom, y luego volver a auto «por si acaso». ¿Es posible y qué debes revisar?**

Auto → custom es posible, pero **unidireccional**: custom → auto **no**. Tras convertir, revisa scripts, plantillas (p. ej. Deployment Manager) y llamadas `gcloud`/API que referencian subredes de forma implícita; deben ser explícitas.
**Una subred 10.0.0.0/24 se queda sin direcciones. ¿Qué comando usas y qué restricción hay?**

`gcloud compute networks subnets expand-ip-range <subred> --region=<r> --prefix-length=X`, con X menor que 24 (p. ej. 22). Solo se puede ampliar. Si la subred fue creada por una red **automática**, el máximo es **/16**. El rango no debe solapar otras subredes de la VPC ni de redes conectadas.
**El equipo de seguridad quiere inspeccionar la carga útil del tráfico de un grupo de VMs con un IDS de terceros. ¿Flow Logs sirve?**

No: Flow Logs solo guarda **metadatos de flujos muestreados** (TCP/UDP). Usa **Packet Mirroring**: política con fuente (subred/tag/instancia) y colectores tras un **balanceador interno passthrough**. Ten en cuenta el **ancho de banda extra** que consumen las VMs duplicadas. Para detección gestionada, **Cloud IDS** (que solo alerta).
**Un cliente quiere publicar un servicio desde su VPC a 300 VPC de otros equipos sin pedirles rangos IP ni abrir reglas de firewall hacia ellos. ¿PSA o PSC? ¿Qué limitación hay si una de las consumidoras está emparejada con otra VPC?**

**PSC**: modelo productor/consumidor, escalable a miles de consumidores, IP elegida por el consumidor, conexión unidireccional. Limitación: los endpoints PSC **no son accesibles desde VPC emparejadas**; la VPC emparejada debe crear su propio endpoint. PSA exigiría peering y rangos reservados y comparte las cuotas del peering.
**Quieres ver en logs el tráfico denegado por la regla implícita de ingress. ¿Cómo?**

Las reglas implícitas **no admiten logging**. Crea una regla de **deny** ingress con **logging habilitado** y **prioridad numérica mayor** (menor prioridad) que el resto, de modo que capture el tráfico que habría caído en la implícita. Para protocolos distintos de TCP/UDP, usa Packet Mirroring.

**Sin verificar en el MCP:** el muestreo exacto de VPC Flow Logs (≈1 de cada 10 paquetes) y que solo cubran TCP/UDP se mantienen según el fuente; las cifras de regiones/zonas (jun-2022); los rangos de `private/restricted.googleapis.com` y el flag `--enable-private-ip-google-access` son ampliaciones de conocimiento general; el estado actual de Serverless VPC Access frente a Direct VPC egress tampoco está verificado.

02

## Cloud DNS

Zonas públicas y privadas, DNSSEC, split horizon, reenvío, políticas de servidor y peering de DNS: la resolución de nombres híbrida es una pregunta recurrente del examen PNE.

Correcciones al fuente: «zoan» → zona, «DNBS» → DNS, «Activer Directory» → Active Directory; «intercambio de tráfico de DNS» = **DNS peering**; el formato de importación por defecto de `gcloud dns record-sets import` es registros YAML (el de zona BIND se activa con `--zone-file-format`). Contenido añadido por el redactor va marcado como ampliación o actualizado.

### Qué es Cloud DNS

Servicio DNS **global, resiliente y de alto rendimiento** que publica tus dominios en el DNS global de forma rentable, sin administrar servidores ni software DNS propios. Permite publicar zonas y registros.

🌍

#### Zona pública

Visible para la **Internet pública**. Cloud DNS actúa como servidor autoritativo.

🔒

#### Zona privada

Visible solo desde **una o más redes VPC** que tú especifiques. Aloja registros que solo se ven en tu organización.

### Ecosistema DNS en Google Cloud

🏷️

#### DNS interno

Crea automáticamente nombres DNS para las **VM y balanceadores internos** de Compute Engine.

🔎

#### Cloud DNS

Zona DNS de baja latencia y alta disponibilidad. Servidor autoritativo para zonas públicas o privadas.

🗂️

#### Managed Service for Microsoft AD

Servicio endurecido (_hardened_) y de alta disponibilidad que ejecuta Microsoft Active Directory, con controlador de dominio.

📣

#### DNS público de Google

No forma parte de Google Cloud: agente de resolución de DNS **abierto y recursivo**.

🧾

#### Cloud Domains

Registrador de dominios (_domain registrar_): comprar, transferir y administrar dominios, con API.

### DNSSEC

Autentica las respuestas de búsqueda de dominio: evita que un atacante **manipule o envenene** las respuestas. No cifra ni da privacidad a las consultas.

Hay que habilitarlo en **tres sitios** para protección completa:

**1\. Zona DNS**Al habilitarlo, Cloud DNS gestiona solo la creación y rotación de claves (`DNSKEY`) y firma los datos con `RRSIG`.

**2\. Registro del TLD**Debe existir un registro `DS` que autentique el `DNSKEY` de la zona. Se activa en el **registrador de dominios**.

**3\. Resolvedor**Usar un agente de resolución que **valide las firmas** de dominios firmados.

«Respuestas DNS falsificadas / envenenamiento de caché» → **DNSSEC**. Si el enunciado olvida el `DS` en el registrador, la cadena de confianza queda rota aunque la zona esté firmada.

### Tipos de registros soportados

| Tipo | Descripción | Tipo | Descripción |
| --- | --- | --- | --- |
| `A` | Dirección IPv4 | `NAPTR` | Indicador de autoridad encargada de la asignación de nombres |
| `AAAA` | Dirección IPv6 | `NS` | Servidor de nombres |
| `ALIAS` | Registro de alias | `PTR` | Registro de puntero (inverso) |
| `CAA` | Autorización de autoridad certificadora | `SOA` | Inicio de autoridad |
| `CNAME` | Nombre canónico | `SPF` | Sender Policy Framework |
| `DNSKEY` | Clave DNSSEC de otro operador para transferencia segura | `SRV` | Localizador de servicios |
| `DS` | Huella digital de la clave DNSSEC para la zona delegada segura | `SSHFP` | Huella digital de SSH para clientes SSH |
| `HTTPS` | Vinculación del servicio HTTPS | `SVCB` | Vinculación de servicio |
| `IPSECKEY` | Datos de puerta de enlace de túnel IPsec y claves públicas | `TLSA` | Autenticación de TLS |
| `MX` | Intercambio de correo | `TXT` | Texto |

### Split horizon DNS (horizonte dividido)

Se crean **dos zonas para el mismo dominio**: una privada para la red interna y otra pública para Internet. Mismo nombre, **respuestas distintas según quién pregunte**. Ejemplo: versión de desarrollo si la consulta viene de la red de desarrollo; versión de producción si viene de Internet.

*Split horizon: dos zonas para el mismo dominio; la visibilidad de la zona privada se limita a las VPC vinculadas. (Direcciones de ejemplo.)*

### Reenvío, políticas de servidor y peering

Cloud DNS ofrece **zonas de reenvío** y **políticas de servidor** para resolver nombres entre on-premises y Google Cloud, y **zonas de peering** entre VPC.

| Mecanismo | Dirección | Para qué |
| --- | --- | --- |
| **Zona de reenvío** | VPC → on-prem (saliente) | Consultar DNS locales para el dominio corporativo. Enfoque preferido. |
| **Política de servidor entrante** | On-prem → VPC | Los hosts locales consultan zonas privadas de Cloud DNS (IP internas de DNS y zonas de peering). |
| **Política de servidor saliente** | VPC → servidores alternativos | Enviar las consultas a _alternative name servers_ (p. ej. para supervisar/filtrar el DNS localmente). |
| **Zona de peering** | VPC A → VPC B | Evitar reenvío saliente desde muchas VPC: una VPC centraliza la resolución. |

#### Reenvío saliente (zona de reenvío)

*Las consultas de reenvío salen desde 35.199.192.0/19; el firewall local, el servidor DNS y las rutas de retorno deben permitirlo.*

#### Reenvío entrante (política de servidor entrante)

*Para que on-prem resuelva nombres de Google Cloud se necesita una política de servidor entrante (el fuente indica que solo se puede crear con gcloud).*

#### DNS peering

*Relación unidireccional y con un único salto transitivo; no depende de VPC Network Peering.*

actualizado **Zonas de reenvío**: destino **tipo 1** (rutas de subred de la VPC), **tipo 2** (rutas dinámicas o estáticas personalizadas sin etiquetas de red; típicamente on-prem) o **tipo 3** (Internet). Enrutamiento **estándar** vs **privado**; hasta **50 destinos**; la caché de reenvío dura ≤ 60 s (o el TTL si es menor). Las VM deben usar el servidor de metadatos `169.254.169.254`. **No hay enrutamiento transitivo** hacia destinos de reenvío: usa **zonas de peering** (unidireccionales, un único salto transitivo, independientes de VPC Network Peering).

actualizado **Límites**: 1 000 zonas de peering por red; respuesta UDP máx. 1 440 bytes; 100 000 consultas/10 s por red VPC y zona; 1 política de respuesta (RPZ) por red VPC.

### Buenas prácticas

#### Zonas privadas

-   **VPC Compartida**: aloja todas las zonas privadas en el **proyecto host**; así todos los proyectos de servicio acceden a los registros vinculados a la VPC Compartida.
-   **Automatiza** la creación de registros para que los equipos fijen los suyos en subdominios concretos. Alternativa: descriptores Terraform en un repositorio de código con pull requests, dando `roles/dns.admin` a una cuenta de servicio en el proyecto host.
-   **Mínimo privilegio** en IAM: evita roles básicos (dan acceso más allá de Cloud DNS); usa los roles específicos de DNS.

actualizado El fuente cita **Cloud Source Repositories** y **Cloud Deployment Manager** como ejemplos: ambos están obsoletos/en retirada (Deployment Manager sin soporte desde abr-2026; Source Repositories en fin de venta). Usa Terraform / Infrastructure Manager y GitHub/GitLab/Secure Source Manager.

#### Reenvío y políticas de servidor

-   **Zonas de reenvío** para consultar servidores locales (enfoque preferido): conservas los nombres internos de Compute Engine y las IP públicas se resuelven sin salto extra por un servidor local.
-   Si necesitas **supervisar o filtrar** el DNS en local → **servidores de nombres alternativos**.
-   **Política de servidor entrante** para que hosts locales consulten zonas privadas del proyecto (IP internas y zonas de peering).

#### Firewalls y rutas para el tráfico DNS

🧱

#### Firewall local

Aceptar consultas de Cloud DNS desde `35.199.192.0/19`, puertos **TCP y UDP 53**.

🖥️

#### Servidor DNS local

Configurarlo para aceptar solicitudes del rango `35.199.192.0/19`.

🛣️

#### Cloud Router

Añadir un **anuncio de ruta** para `35.199.192.0/19` para que el tráfico fluya desde on-prem a las IP de reenvío.

#### Acceder desde on-prem a registros en Google Cloud

Cloud DNS solo usa zonas de reenvío para llegar a registros privados en DNS locales. Para lo contrario hay opciones según tu software DNS:

↪️

#### Reenvío condicional recomendado

El DNS local reenvía zonas/subdominios concretos a las IP de reenvío en Google Cloud. Menos complejidad y supervisión centralizada de todas las solicitudes en los servidores locales.

📮

#### Delegación

Si la zona privada de GCP es **subdominio** de la zona local, delégalo con entradas `NS`. Los clientes hablan directamente con las IP de reenvío; el firewall debe permitirlo.

🚫

#### Transferencia de zona

**No soportada** por Cloud DNS: no sincroniza registros con DNS locales.

**DNS peering hacia servidores locales: no recomendado.** Puede crear problemas de tráfico de retorno: Google Cloud solo acepta respuestas de servidores DNS si se enrutan a la **VPC desde la que se originó la consulta**.

### Comandos

\# Importar un fichero de zona (registros en YAML) reemplazando todo lo existente
gcloud dns record-sets import <zone-file\_name> --zone=<cloud-dns-zone> --delete-all-existing --replace-origin-ns

\# Importar un fichero en formato de zona BIND
gcloud dns record-sets import <zone-file\_name> --zone-file-format --zone=<cloud-dns-zone>

\# Política de servidor ENTRANTE (on-prem → VPC)
gcloud dns policies create <name> --networks=<vpc-list> --enable-inbound-forwarding

\# Política de servidor SALIENTE (VPC → servidores alternativos)
gcloud dns policies create <name> --networks=<vpc-list> --alternative-name-servers=<alternative-name-servers> --private-alternative-name-servers=<private-alternative-name-servers>

### Cuándo usar qué

| Si el enunciado dice… | Elige |
| --- | --- |
| VM en VPC deben resolver `*.corp.local` alojado on-prem | Zona de reenvío (tipo 2 si va por VPN/Interconnect) |
| Servidores on-prem deben resolver nombres de zonas privadas de Cloud DNS | Política de servidor entrante + reenvío condicional local |
| Muchas VPC, un único punto de reenvío hacia on-prem | Zona de peering hacia una VPC central con la zona de reenvío |
| Mismo nombre, IP interna vs IP pública | Split horizon (zona privada + pública) |
| Inspeccionar/filtrar todo el DNS en local | Política saliente con servidores alternativos |
| Evitar suplantación/envenenamiento de respuestas | DNSSEC (zona + DS en registrador + resolvedor validador) |
| Sincronizar zonas con DNS locales por transferencia | No posible: usa reenvío condicional o delegación |
| VPC Compartida con zonas privadas | Alojarlas en el proyecto host |

Reglas rápidas: **entrante** = on-prem pregunta a GCP; **saliente/zona de reenvío** = GCP pregunta a on-prem; **peering** ≠ VPC Network Peering. Rango clave `35.199.192.0/19`: firewall + DNS local + anuncio en Cloud Router. Si falla la resolución híbrida, comprueba esas tres cosas.

ampliación Orden de resolución en una VPC (conocimiento general, no verificado en el material de esta guía): si hay política saliente con servidores alternativos, estos tienen prioridad; si no, se elige la zona privada/reenvío/peering con el **sufijo más largo** que coincida; después DNS interno y, por último, DNS público. Consulta la documentación oficial antes de apoyarte en detalles.

### Autoevaluación

**Las VM de una VPC no resuelven db.corp.example, alojado en DNS on-premises conectado por Cloud VPN con BGP. Ya existe una zona de reenvío. ¿Qué compruebas?**

Las VM de una VPC no resuelven `db.corp.example`, alojado en DNS on-premises conectado por Cloud VPN con BGP. Ya existe una zona de reenvío. ¿Qué compruebas?

Que el firewall y el DNS locales acepten consultas desde `35.199.192.0/19` (TCP/UDP 53) y que Cloud Router anuncie esa ruta para el retorno. También que el destino sea de tipo 2 (alcanzable por ruta dinámica) y que las VM usen `169.254.169.254`.
**Los servidores on-prem deben resolver *.gcp.example.com de una zona privada. ¿Qué configuras?**

Los servidores on-prem deben resolver `*.gcp.example.com` de una zona privada. ¿Qué configuras?

Una política de servidor DNS con reenvío entrante en la VPC, y en el DNS local un reenvío condicional hacia las IP de reenvío entrante (o delegación `NS` si `gcp.example.com` es subdominio de la zona local). Cloud DNS no admite transferencia de zona.
**Quince VPC de spokes deben resolver nombres on-prem sin crear 15 zonas de reenvío. ¿Qué diseño?**

Una VPC central con la zona de reenvío y zonas de peering desde las 15 VPC hacia ella. Recuerda: peering unidireccional con un único salto transitivo, y no hacia DNS locales directamente (problemas de tráfico de retorno).
**Quieres que app.example.com devuelva IP internas a las VM y la IP pública a Internet. ¿Cómo?**

Quieres que `app.example.com` devuelva IP internas a las VM y la IP pública a Internet. ¿Cómo?

Split horizon: zona pública y zona privada para `example.com`, esta última vinculada a las VPC internas.
**La zona está firmada con DNSSEC, pero los resolvedores validadores devuelven SERVFAIL. ¿Cuál es la causa más probable?**

Falta (o es incorrecto) el registro `DS` en el TLD vía registrador: sin él no hay cadena de confianza. Habilitar DNSSEC en la zona no basta; hay que activarlo en el registrador.

**No verificado:** el fuente dice que la política entrante «solo se puede crear mediante gcloud»; no lo he contrastado con la documentación actual (la consola puede ofrecerlo). Tampoco se verificó el orden de resolución ampliado ni el uso de Cloud DNS con Cloud Domains más allá del fuente.

03

## Cloud Load Balancing

Una sola IP delante de muchos backends: tipos de balanceador, mapas de URL, vaciado de conexiones, afinidad de sesión, health checks, logs y NEG. Es el núcleo de «elegir el balanceador correcto» en el examen PNE.

**Correcciones al fuente** (typos y errores evidentes): `CLINET_IP_NO_DESTINATION` → `CLIENT_IP_NO_DESTINATION`; «Netowrk Load Balancerl» → _Network Load Balancer_; «Afinidad de cooke» → _cookie_; «extermos» → _extremos_; «puede varias» → _puede variar_; el flag `–port` (guion largo) → `--port`; «accesible manera externa» → _accesible de manera externa_. Los datos, límites y comandos se conservan.

### ¿Qué es Cloud Load Balancing?

⚖️

#### Servicio gestionado y definido por software

Ubica recursos de GCP detrás de **una sola dirección IP**, accesible de forma externa o interna a la red VPC.

🛡️

#### Menos riesgo de rendimiento

Reparte el tráfico entre varias instancias de tu aplicación, lo que reduce los problemas de rendimiento.

🚀

#### Cerca del usuario

Entrega contenido lo más cerca posible de los usuarios; responde a **más de un millón de consultas por segundo**.

### Tipos de balanceador (del fuente)

🌍

#### Global Load Balancing

-   **HTTP(S) externo**: tráfico HTTP(S); el más común para una web típica. Único con **host y path rules**\*.
-   **Proxy SSL**: proxy inverso que distribuye tráfico SSL de Internet a VM de tu VPC. Diseñado para tráfico que **no es HTTP(S)**.
-   **TCP Proxy**: proxy inverso para tráfico TCP de Internet a VM de la VPC, en puertos conocidos concretos (p. ej. SMTP 25).

📍

#### Regional Load Balancing

-   **Network Load Balancer TCP/UDP externo**: regional de _transferencia_ (passthrough); reparte tráfico externo entre VM de la misma región\*\*.
-   **HTTP(S) interno**: capa 7 basado en proxy; ejecuta y escala servicios tras una IP interna. HTTP/HTTPS hacia backends en GCE y GKE.
-   **TCP/UDP interno**: regional, construido sobre la pila de virtualización de red **Andromeda**; reparte entre VM internas de la misma región en una VPC.

\* El LB usa estas reglas para redirigir peticiones a un servicio de backend según el **host y la ruta de la URL** solicitada (p. ej. enviar a un grupo de instancias u otro). También soporta `HEADER_FIELD` como afinidad de sesión. Es el **único** tipo que puede emparejarse con **Cloud CDN**.  
\*\* Este tipo de balanceador **no puede usar Internet NEG** como backend.

upd **Taxonomía actual.** Los nombres del fuente son los antiguos. Hoy se habla de: **Application Load Balancer** (L7, HTTP/S, proxy), **Proxy Network Load Balancer** (L4 TCP, proxy, SSL offload opcional) y **Passthrough Network Load Balancer** (L4, sin terminar la conexión, DSR; TCP/UDP/ESP/GRE/ICMP). Modo **externo / interno** y ámbito **global, regional, entre regiones (cross-region) o clásico**. Esquemas: `EXTERNAL_MANAGED`, `EXTERNAL`, `INTERNAL_MANAGED`, `INTERNAL` y `EXTERNAL_PASSTHROUGH` (global passthrough externo, en Preview). Los globales/cross-region resisten el fallo de una región; los regionales viven en varias zonas de una región.

### Tabla de tipos: nombre del fuente ↔ nombre actual

| Nombre en el fuente | Nombre actual | Capa / modo | Ámbito | Notas clave |
| --- | --- | --- | --- | --- |
| HTTP(S) externo | Application LB externo | L7 · proxy | Global (también regional / clásico) | Host y path rules; único compatible con Cloud CDN; IPv4 e IPv6 (global) |
| Proxy SSL | Proxy Network LB externo (con SSL) | L4 · proxy | Global | Tráfico SSL no HTTP(S); IPv6 soportado |
| TCP Proxy | Proxy Network LB externo | L4 · proxy | Global | Puertos TCP concretos (p. ej. 25); IPv6 soportado; afinidad `NONE` / `CLIENT_IP` |
| Network LB TCP/UDP externo | Passthrough Network LB externo | L4 · passthrough | Regional | Misma región; **sin Internet NEG**; health check heredado si usa target pool |
| HTTP(S) interno | Application LB interno | L7 · proxy | Regional (también cross-region) | IP interna; backends en GCE y GKE; admite afinidad por campo de cabecera |
| TCP/UDP interno | Passthrough Network LB interno | L4 · passthrough | Regional | Basado en Andromeda; afinidad `CLIENT_IP_NO_DESTINATION` disponible |
| TCP Proxy (interno) | Proxy Network LB interno | L4 · proxy | Regional | Aparece en la lista de logs del fuente |

### Árbol de decisión: ¿qué balanceador elijo?

*Árbol de decisión de balanceador. Árbol construido a partir del fuente y de la taxonomía actual (ampliación en lo marcado como «actual»).*

**1 · Protocolo**HTTP(S) / TCP-SSL / UDP-otros

**2 · Origen**Internet (externo) o VPC (interno)

**3 · Alcance**Varias regiones → global; una región → regional

**4 · Extras**Host/path, CDN, afinidad, IPv6

### Global vs regional · interno vs externo

🌍

#### Global

Úsalo cuando los backends estén en **varias regiones**, los usuarios necesiten acceso a las mismas aplicaciones y contenido, y se dé acceso mediante **una sola IP anycast**. Disponible con **IPv4 e IPv6**.

📍

#### Regional

Úsalo cuando los backends estén en **una región**. En el fuente: solo IPv4 y **nivel de servicio de red Estándar**.

🏠

#### Interno

Distribuye el tráfico a instancias **dentro de GCP**.

🌐

#### Externo

Distribuye el tráfico proveniente de **Internet** hacia la VPC de GCP. Requiere el nivel **Premium** de los niveles de servicio de red (según el fuente).

**No verificado.** Las frases del fuente «regional solo IPv4 / nivel Estándar» y «externo requiere Premium» son generalizaciones antiguas: los balanceadores externos regionales y clásicos admiten Estándar, y hoy existen más combinaciones. Se conservan para el examen según el fuente; confirma contra la documentación actual antes de dimensionar un diseño real.

### IPv6 en balanceadores de proxy

Google Cloud admite IPv6 en estos balanceadores de proxy:

#### Global External HTTPS LB

#### External SSL Proxy LB

#### External TCP Proxy LB

### Mapas de URL

En los LB externos (globales, regionales y clásicos) e internos se configuran **mapas de URL**: conjuntos de reglas que enrutan solicitudes entrantes HTTPS a **servicios de backend o buckets** específicos. Un mapa de URL **mínimo** coincide con todas las rutas de solicitudes entrantes.

Solicitud HTTPS

⬇

Mapa de URL (host rule + path rule)

⬇

/api → servicio de backend A (MIG)

/static → backend bucket

resto → servicio por defecto

### Draining Connections — Vaciado de conexiones

**VM se retira**del grupo de instancias

**Timeout de vaciado**0 – 3600 s

**Conexiones en curso**terminan con normalidad

**Fin del plazo**se cierran las que queden

Garantiza que las solicitudes existentes en curso tengan tiempo para completarse cuando se quita una VM de un grupo de instancias. Se configura el _connection draining timeout_ en el **servicio de backend** (entre **0 y 3600 s**). El proceso lo ejecuta el balanceador en el servicio de backend.

Escenario típico: «al hacer rolling update o autoscaling in se cortan peticiones largas» → **aumenta el connection draining timeout** (máx. 3600 s) en el servicio de backend.

### Affinity Session — Afinidad de sesión

Controla cómo el LB selecciona backends para **conexiones nuevas** de forma predecible, **siempre que la cantidad de backends en buen estado se mantenga constante**. Útil para que varias solicitudes de un usuario vayan al mismo backend o extremo. Los LB de Google Cloud ofrecen afinidad de **mejor esfuerzo** (best effort).

| Tipo (valor) | Qué hace | Dónde / condiciones |
| --- | --- | --- |
| IP de cliente sin afinidad de destino  
`CLIENT_IP_NO_DESTINATION` | Misma IP de origen del cliente → misma instancia de backend. | Solo **balanceadores de red de transferencia internos**. |
| Afinidad de IP de cliente  
`CLIENT_IP` | Misma IP de cliente → misma instancia de backend. | Todos los LB de Google Cloud que usan servicios de backend. |
| Cookie generada  
`GENERATED_COOKIE` | El LB emite una cookie en la primera solicitud; cada solicitud con esa cookie va a la misma VM o extremo. | Application LB (incl. clásico). |
| Campo de encabezado  
`HEADER_FIELD` | Hash por el valor de un encabezado HTTP. | **Traffic Director** y **Application LB internos** con: política de localidad `RING_HASH` o `MAGLEV` y `consistentHash` del servicio de backend con `httpHeaderName`. |
| Cookie HTTP  
`HTTP_COOKIE` | Enruta a extremos de VM de un **NEG** según la cookie HTTP indicada; si el cliente no la envía, el proxy la genera y la devuelve en `Set-Cookie`. | Backends NEG. |

upd **Opciones vigentes** en Application LB global/regional externo e interno: `NONE` (por defecto, hash de 5 tuplas), `CLIENT_IP`, `GENERATED_COOKIE`, `HEADER_FIELD`, `HTTP_COOKIE` y `STRONG_COOKIE_AFFINITY` (cookie con estado). **Application LB clásico: solo `NONE`, `CLIENT_IP`, `GENERATED_COOKIE`.** Proxy Network LB externo: `NONE` y `CLIENT_IP` (hash de 2 tuplas). Passthrough interno: tiempo de inactividad del seguimiento de conexión de **10 min a 16 h** (`connectionTrackingPolicy.idleTimeoutSec`, solo con afinidad menor que 5-tupla).

«Un usuario debe volver al mismo backend» → afinidad de sesión. «Detrás de NAT/proxy muchos usuarios comparten IP» → evita `CLIENT_IP` y usa cookie. «Afinidad en un LB de red interno ignorando la IP de destino» → `CLIENT_IP_NO_DESTINATION`. Es de **mejor esfuerzo**: si cambia el número de backends sanos, se puede perder.

### Health checks y balanceadores

Los **network load balancers basados en target pool** requieren **health checks heredados (legacy)**, que usan el protocolo **HTTP** aunque el target pool soporte TCP o UDP. Debes ejecutar un **servidor HTTP** en las VM del grupo de instancias para que respondan a las comprobaciones.

\# Crear un health check heredado (HTTP)
gcloud compute http-health-checks create <name> --check-interval=<check-interval> --healthy-threshold=<healthy-threshold> --port=<port> --timeout=<timeout> --unhealthy-threshold=<unhealthy-threshold>

Más información: [referencia de Cloud SDK para http-health-checks create](https://cloud.google.com/sdk/gcloud/reference/compute/http-health-checks/create).

### Load Balancer Logs

Varios LB de Google Cloud soportan **Cloud Monitoring** y **Cloud Logging** para analizar y depurar el tráfico de usuario. El tipo y los campos de registro varían según el tipo de balanceador. Soportados:

#### Application LB HTTP/S

Interno y externo.

#### Network LB TCP/UDP

Interno y externo.

#### SSL Proxy y TCP Proxy

Externo.

#### TCP Proxy

Interno.

-   **Network LB**: el _per-connection logging_ informa de cómo se enruta cada conexión a los servicios de backend.
-   **HTTP/S externo con backend buckets**: los registros se habilitan **automáticamente y no pueden deshabilitarse** (según el fuente).
-   Los registros se pueden ver y **exportar a Cloud Storage, BigQuery o Pub/Sub** para su análisis.

### NEG — Network Endpoint Group

Objeto de configuración que especifica un **grupo de extremos o servicios de backend**.

-   **Caso práctico**: implementación de servicios de contenedores; permite distribuir el tráfico de forma detallada a las aplicaciones de las instancias de backend.
-   Se usan como backends de algunos LB y con **Traffic Director**.
-   Los **NEG regionales no son un backend válido** para los LB de aplicaciones HTTP(S) externos (según el fuente).
-   El Network LB externo (regional) **no admite Internet NEG**.

Más información: [cloud.google.com/load-balancing/docs/negs](https://cloud.google.com/load-balancing/docs/negs)

**No verificado / posible imprecisión del fuente.** «NEG regionales no válidos para HTTP(S) externo» contradice el uso habitual de NEG serverless (regionales) y de zonales/Internet NEG con el Application LB global externo. Se deja como en el fuente; conviene comprobarlo con la documentación de NEG antes de contestar con certeza.

### Cuándo usar qué

| Si el enunciado dice… | Elige | Por qué |
| --- | --- | --- |
| Web con rutas `/api` y `/img`, CDN, WAF | Application LB externo global | Host/path rules, único con Cloud CDN, IPv6, anycast |
| Tráfico SSL no HTTP, global | Proxy Network LB (SSL Proxy) | Terminación SSL, L4, IP anycast |
| SMTP u otro TCP en puerto concreto, global | Proxy Network LB (TCP Proxy) | Proxy inverso TCP |
| UDP / conservar IP origen / misma región | Passthrough Network LB externo | Transferencia, regional, sin Internet NEG |
| Microservicios internos HTTP(S) tras una IP privada | Application LB interno | L7 proxy, GCE y GKE |
| TCP/UDP interno entre capas de una VPC | Passthrough Network LB interno | Andromeda; afinidad `CLIENT_IP_NO_DESTINATION` |
| Afinidad por cabecera HTTP | Application LB interno / Traffic Director con `RING_HASH` o `MAGLEV` | Requiere `consistentHash` + `httpHeaderName` |

Atajos: **host/path o Cloud CDN → HTTP(S) externo**; **no HTTP + global → TCP/SSL Proxy**; **UDP o misma región → Network LB de transferencia**; **retirar VM sin cortar peticiones → connection draining (0–3600 s)**; **target pool → health check heredado HTTP**.

### Autoevaluación (escenarios de ingeniería de red)

**Una aplicación web tiene backends en EE. UU. y Europa, y se quiere una sola IP pública con enrutamiento por /video y /img y caché en el borde. ¿Qué balanceador?**

Una aplicación web tiene backends en EE. UU. y Europa, y se quiere una sola IP pública con enrutamiento por `/video` y `/img` y caché en el borde. ¿Qué balanceador?

**HTTP(S) externo global (Application LB externo)**: IP anycast, host/path rules y es el único que se empareja con Cloud CDN.
**Un servicio SMTP (puerto 25) para clientes de Internet en varias regiones debe salir por una sola IP. ¿Qué opción cuadra?**

**TCP Proxy (Proxy Network LB externo global)**: diseñado para TCP en puertos conocidos como SMTP 25; admite IPv6.
**Al escalar hacia dentro un MIG se cortan descargas de 20 min. ¿Qué ajustas y con qué límite?**

El **connection draining timeout** del servicio de backend, entre **0 y 3600 s**; 20 min = 1200 s, dentro del rango.
**Los usuarios de una oficina comparten una IP de salida NAT y todos acaban en el mismo backend con CLIENT_IP. ¿Qué cambias?**

Los usuarios de una oficina comparten una IP de salida NAT y todos acaban en el mismo backend con `CLIENT_IP`. ¿Qué cambias?

Todos comparten una IP de cliente, así que el hash los envía al mismo backend. Usa **afinidad de cookie generada** (o cookie HTTP / por cabecera si el LB lo permite) para distinguir sesiones. Recuerda que es de mejor esfuerzo.
**Un LB de red basado en target pool marca todas las VM como no sanas aunque aceptan TCP. ¿Qué compruebas?**

Estos LB requieren **health checks heredados HTTP**: las VM deben ejecutar un **servidor HTTP** que responda a la verificación (`gcloud compute http-health-checks create …`). Un check TCP no aplica.
**Quieres afinidad por un encabezado HTTP en un LB interno. ¿Qué condiciones deben darse?**

Application LB interno (o Traffic Director) con política de localidad `RING_HASH` o `MAGLEV` y `consistentHash` del servicio de backend con `httpHeaderName`.

04

## Conectividad híbrida y multicloud

Peering, Cloud Interconnect (Dedicated, Partner, Cross-Cloud), Cloud VPN, Cloud Router/BGP e IAP: cuál elegir, cómo se llega al 99,99 % y cómo se enruta. Es el objetivo 4 del examen PNE.

**Correcciones al fuente.** «menos de 50 Gbps» en Partner Interconnect es en realidad **50 Mbps**; el flag de IAP es `--local-host-port=localhost:<puerto>` (el fuente ponía «:»); «activo-activo(activo-pasivo.» y «pro completo»/«provar» eran erratas. Se ha completado «las rangos IP» y se ha aclarado que Classic VPN y las redes heredadas están obsoletas (ver avisos de actualización).

🤝

#### Peering

Direct / Carrier: acceso a Google Workspace y APIs de Google, **no** a recursos de VPC.

🔌

#### Interconnect

Dedicated, Partner y Cross-Cloud. Privado, sin Internet. SLA 99,9 % o 99,99 %.

🔐

#### Cloud VPN

IPsec sobre Internet. HA VPN 99,99 %; clásica 99,9 %.

🧭

#### Cloud Router

BGP gestionado: intercambia rutas dinámicas con on-prem.

### Servicios de peering (intercambio de tráfico)

El _peering_ interconecta dos redes separadas para que intercambien tráfico (por ejemplo, GCP con la red privada o el centro de datos de una empresa). Hay dos soluciones:

📡

#### Direct Peering

-   Conexión dedicada entre tu red privada y la **red perimetral** de Google.
-   Solo para **Google Workspace y APIs de Google**.
-   **No** sirve para acceder a recursos de computación de GCP.

🏢

#### Carrier Peering

-   A través de un proveedor de servicios (p. ej. Verizon).
-   Acceso a aplicaciones de Google para servicios de red empresarial; mayor disponibilidad y menor latencia.
-   Se usa por seguridad para exponer a Internet pública solo una parte de la red.

**Ampliación / estado vigente:** Direct y Carrier Peering son opciones de _peering_ de borde, distintas de Cloud Interconnect. Si el enunciado exige llegar a **recursos de VPC** por una conexión privada, la respuesta es Interconnect o VPN, no peering. (Dato de estado vigente de estos productos no verificado en el MCP; se mantiene lo del fuente.)

### Cloud Interconnect: la familia

Conexiones de nivel empresarial a GCP. El tráfico no pasa por Internet pública y puede ser más rentable que pagar más ancho de banda de Internet.

| Modalidad | Qué es | Capacidad | Requisito clave |
| --- | --- | --- | --- |
| **Dedicated Interconnect** | Conexión física directa entre Google y tu red local. | Circuitos de 10 Gbps o 100 Gbps (no mezclar en una conexión). Máx. 8×10 Gbps = 80 Gbps o 2×100 Gbps = 200 Gbps. Adjuntos VLAN: máx. 16. | Tu red a ≤ 10 km de una instalación de colocación de Google. |
| **Partner Interconnect** | Conectividad vía un proveedor de servicios con conexión física a Google. | Desde 50 Mbps. | No tienes presencia física en una colocación de Google. |
| **Cross-Cloud Interconnect** | Conexión física dedicada entre Google y otro proveedor cloud (AWS, Azure, OCI, Alibaba Cloud). | 10 Gbps o 100 Gbps. | Estrategia multicloud. |

### Dedicated Interconnect

#### Requisitos técnicos on-prem

-   Fibra **single-mode**
-   **VLAN 802.1Q**
-   **BGP**
-   OSPF **no** es un requisito técnico

#### Capacidad

-   Adjunto por defecto: 10 Gbps (máximo 20 o 50 Gbps).
-   Se usa para problemas de latencia.
-   Si necesitas < 10 Gbps → **Partner Interconnect**.

#### Disaster Recovery

Usa Dedicated Interconnect **con Cloud VPN HA** como respaldo si la primera falla.

#### Aprovisionamiento paso a paso

**1\. Pedir**Consola de Google Cloud. Google envía el **LOA-CFA** (Letter of Authorization and Connecting Facility Assignment); también se puede descargar.

**2\. LOA-CFA al proveedor**Para que complete la conexión física.

**3\. Pruebas**Google envía IPs para probar los niveles de luz de cada circuito; luego IPs para probar conectividad, que se aplican a los Cloud Routers.

**4\. VLAN + BGP**Crear adjuntos de VLAN y sesiones BGP.

**5\. Router on-prem**Configurar sesiones BGP contra el Cloud Router.

### Topologías de alta disponibilidad (SLA)

**Qué dice el fuente y qué se ha verificado.** El fuente describe el 99,99 % con 4 adjuntos VLAN en dos áreas metropolitanas y 2 Cloud Routers en dos regiones. La documentación vigente distingue: **99,99 %** en multirregión (4 conexiones, 2 pares redundantes en 2 regiones; cada par en la misma área metropolitana pero en distintos _edge availability domains_; 4 adjuntos VLAN; VPC con enrutamiento dinámico **global**) o en una sola región (4 conexiones Dedicated en 2 combinaciones instalación/dominio de un metro, grupo de interconexión `PRODUCTION_CRITICAL`, 4 adjuntos en la región del metro). **99,9 %**: 2 conexiones redundantes en una región, en dos dominios de disponibilidad de borde del mismo metro.

*99,99 % multirregión: 4 conexiones (2 pares), 4 adjuntos VLAN, 2 Cloud Routers en 2 regiones y routing dinámico global en la VPC.*
*99,9 %: 2 conexiones redundantes en una región, en dos dominios de disponibilidad de borde (EAD) del mismo metro.*

| SLA | Conexiones | Adjuntos VLAN / Cloud Routers | Notas |
| --- | --- | --- | --- |
| 99,99 % multirregión | 4 (2 pares en 2 regiones; cada par en un metro, en EAD distintos) | 4 adjuntos; ≥ 2 Cloud Routers en 2 regiones (2 adjuntos por Cloud Router) | Enrutamiento dinámico de la VPC = **global** |
| 99,99 % una región | 4 Dedicated en 2 combinaciones instalación/dominio de un metro | 4 adjuntos en la región del metro | Grupo de interconexión `PRODUCTION_CRITICAL` |
| 99,9 % | 2 redundantes, 2 EAD del mismo metro | Una región | También es el mínimo para Cross-Cloud Interconnect |

Para el SLA 99,99 % de **HA VPN**, el Cloud Router de la sesión BGP **no** debe gestionar a la vez una sesión de un adjunto Partner Interconnect (ver más abajo).

#### Escenario clásico: Interconnect de 100 Gbps que solo rinde la mitad

Tras aprovisionar una interconexión dedicada de 100 Gbps y sus adjuntos de VLAN, el ancho de banda real alcanza solo la mitad. El fuente indica como solución crear **un segundo adjunto de VLAN de 50 Gbps en la misma región que el primero** y configurar el router on-premises para anunciar rutas con el **mismo valor MED** (así se reparte el tráfico por ECMP entre ambos adjuntos).

La cifra de capacidad de adjuntos y esta solución están tal como aparecen en el fuente; no se han verificado en el MCP (**no verificado**).

### Partner Interconnect: capa 2 vs capa 3

Proporciona conectividad entre tu red local y la VPC mediante un proveedor compatible. Una vez establecida la conectividad con el proveedor, le pides una interconexión de partner y, al aprovisionarla, ya puedes pasar tráfico a través de su red. Tamaño mínimo: **50 Mbps** (si necesitas menos, plantéate Cloud VPN).

| Aspecto | Capa 2 (L2) | Capa 3 (L3) |
| --- | --- | --- |
| Quién configura BGP | **Tú**: sesión BGP entre tus routers y cada Cloud Router, por cada adjunto VLAN. Te encargas también de las IP. | El **proveedor** establece BGP entre sus routers y los Cloud Routers. No hay BGP en tu router local. |
| Rol del proveedor | Configura el adjunto VLAN y te da la información de configuración BGP. | Google y el proveedor automatizan la configuración BGP. |
| Pre-activación del adjunto | No | Sí (se activa en cuanto lo configura el proveedor) |
| MED | Admitido: puedes priorizar rutas | **No** pasan valores MED |
| Cuándo | Quieres controlar BGP y el enrutamiento | No quieres tráfico por Internet ni administrar la conexión y sesiones BGP |

«No quiero gestionar BGP ni que el tráfico pase por Internet» → **Partner Interconnect L3**. «Necesito controlar prioridades con MED» → **L2** (o Dedicated). «Necesito < 50 Mbps» → Cloud VPN.

### Cross-Cloud Interconnect

☁️

#### Proveedores soportados

-   Amazon Web Services (AWS)
-   Microsoft Azure
-   Oracle Cloud Infrastructure (OCI)
-   Alibaba Cloud

Tamaños: **10 Gbps** y **100 Gbps**.

⚠️

#### SLA y soporte

-   Mínimo **2 conexiones** (primaria + redundante), cada una en un **EAD** distinto de un área metropolitana → **99,9 %**.
-   Google **no garantiza** el uptime del otro proveedor ni abre tiques de soporte por ti.

**Ampliación:** Cross-Cloud Interconnect conecta con otro proveedor cloud mediante un router externo; Google soporta la conexión hasta el punto donde se alcanza la red del otro proveedor.

### Seguridad y permisos de Interconnect

🛡️

#### MACsec for Cloud Interconnect

-   **Dedicated:** cifra entre el router perimetral de Google y el router on-prem.
-   **Partner:** cifra entre el router perimetral de Google y el router perimetral del proveedor.
-   **No** cifra el tránsito dentro de Google.
-   Buena práctica: combinar con **IPsec y TLS**.

🔑

#### Permisos

Principio de **mínimo privilegio**: crea un **rol personalizado** con los permisos `compute.interconnect*`.

### Cloud VPN

Protege el tráfico entre la VPC y otro punto mediante **IPsec**: una puerta de enlace cifra y la otra descifra. Garantiza que los datos que vienen de Internet pública estén protegidos antes de llegar a GCP, y también permite conectar dos instancias de Cloud VPN entre sí.

-   Admite **ECMP** mientras el túnel esté disponible.
-   MTU recomendada para la puerta de enlace remota (peer VPN gateway): **1460**.
-   SLA general indicado en el fuente: **99,9 %** (la HA VPN sube a 99,99 % con la configuración correcta).
-   Componentes: **Cloud VPN Gateway**, **Cloud Router**, **Peer Gateway**.

📝

#### Registros

Cloud Logging guarda los registros de Cloud VPN solo **30 días**. Para más tiempo, expórtalos a **Pub/Sub** o **BigQuery**.

📈

#### Monitorización

Para contar túneles establecidos, la métrica es `tunnel_established`.

#### VPN clásica

Una única interfaz y una única IP externa; túneles con enrutamiento dinámico (BGP) o estático (basado en rutas o políticas). SLA **99,9 %**.

**Obsolescencia:** el fuente indica que ciertas funciones de la VPN clásica dejaban de estar disponibles el **31-mar-2022**. Trátala como legada y prefiere **HA VPN** (la comparación con la actualidad no se ha verificado en el MCP; conocimiento general).

| Tipo de enrutamiento (clásica) | Cómo funciona |
| --- | --- |
| **BGP (dinámico)** | No se puede usar para conexiones externas a Google Cloud; sí para software de puerta de enlace VPN en instancias de Compute Engine. |
| **Route-based** | Indicas los rangos IP remotos. Para el lado Google Cloud, el _local traffic selector_ es todo (0.0.0.0/0). |
| **Policy-based** | Indicas rangos IP de Google Cloud y remotos; se generan rutas estáticas hacia los rangos remotos con el túnel VPN como next hop. |

Los **traffic selectors no se pueden modificar** tras crear la VPN. Y si conviertes una VPC de **modo automático a personalizado**, hay que **borrar y recrear los túneles** de Cloud VPN.

#### HA VPN

Conecta de forma segura tu red local con una VPC mediante IPsec **en una sola región**. SLA **99,99 %**. Funciona **exclusivamente con BGP**.

*99,99 %: al menos un túnel en cada interfaz del gateway (0↔0, 1↔1), ambos gateways en la misma región.*

**Requisitos verificados del 99,99 %:** un gateway HA VPN por red VPC (o peer HA), **ambos en la misma región**; **al menos un túnel en cada interfaz** de cada gateway con interfaz 0↔0 y 1↔1; ningún gateway Classic VPN; y el Cloud Router de la sesión BGP **no** debe gestionar a la vez una sesión de un adjunto Partner Interconnect.

#### Activo/activo vs activo/pasivo

-   Por defecto, HA VPN es **activo/activo**: las rutas de las sesiones BGP tienen la misma prioridad (ECMP).
-   Para pasar a **activo/pasivo**, modifica la **prioridad de ruta anunciada** (_advertised route priority_), que se transmite con el atributo BGP **MED** (Multi-Exit Discriminator) y afecta a la selección de la mejor ruta.
-   Prioridad: **0–65535**; **0 = la más alta** (menor número = mayor prioridad). Por defecto: **100**.
-   La prioridad se puede modificar en **túneles de Cloud VPN** y en **adjuntos de VLAN**; se ve en la tabla _Routes_.
-   Coste región a región: valores entre **201 y 9999**, según distancia, latencia y otros factores; Google los genera automáticamente y **no se pueden modificar**.

**ASN.** El ASN de Google Cloud debe ser **único** (no usado por otro Cloud Router ni en la red on-prem). El ASN remoto debe ser **el mismo en todos los routers on-prem**: si son distintos, el tráfico solo se envía por un túnel; si coinciden, se puede balancear (activo/activo) o configurar activo/pasivo.

**Migrar de clásica a HA:** los túneles existentes **no se pueden migrar**; hay que recrearlos, porque en la clásica las rutas son estáticas y en HA son dinámicas (se aprenden y anuncian vía Cloud Router).

#### Tabla comparativa: HA VPN vs VPN clásica

| Función | HA VPN | VPN clásica |
| --- | --- | --- |
| SLA | 99,99 % con dos interfaces y dos IP externas | 99,9 % |
| IP externas y reglas de reenvío | IP externas creadas desde un grupo; **no** requiere reglas de reenvío | Hay que crear IP externas y reglas de reenvío |
| Enrutamiento | Dinámico (BGP) | Estático y dinámico (BGP) |
| Dos túneles a la misma puerta par | Compatible | No compatible |
| Recurso API | `vpn-gateway` | `target-vpn-gateway` |

### Cloud Router y BGP

Servicio de GCP distribuido y gestionado que usa **BGP** para programar **rutas dinámicas** personalizadas y escala con tu tráfico. El fuente indica que sirve tanto para redes heredadas como VPC (las heredadas están obsoletas, ver cap-09). Intercambia rutas dinámicamente entre la VPC y la red local: los cambios de prefijo y de siguiente salto se propagan sin rutas estáticas.

#### Dedicated Interconnect

Servicios BGP.

#### Partner Interconnect

Servicios BGP.

#### HA VPN

Servicios BGP.

#### Router appliance

Parte de Network Connectivity Center.

El fuente añade que Cloud Router **puede bloquear inundaciones SYN** (ataque medio abierto: DDoS que consume los recursos de red del servidor). no verificado

#### Conceptos BGP para el examen (ampliación)

| Concepto | Qué hace |
| --- | --- |
| **Modo de enrutamiento dinámico** | **Regional**: Cloud Router solo anuncia/propaga en su región. **Global**: anuncia todas las subredes y propaga lo aprendido a todas, sea cual sea la región (obligatorio en la topología 99,99 % multirregión). |
| **MED** | Prioridad de la ruta anunciada (0 = mejor). Decide qué enlace/túnel es principal. En Partner L3 no se transmite. |
| **Custom advertisements** | El Cloud Router anuncia por defecto las subredes de la VPC; puedes anunciar rangos personalizados. |
| **AS-path y comunidades** ampliación | Atributos BGP adicionales para influir en la selección de ruta y etiquetar rutas. |
| **ECMP** | Con rutas de igual prioridad se reparte el tráfico entre túneles/adjuntos disponibles. |

#### Comandos de Cloud Router

\# Anunciar una IP personalizada en una sesión BGP existente
gcloud compute routers update-bgp-peer <cloud-router-name> --peer-name=<peer-name> --set-advertisement-ranges=<ip-range/32>

\# Anunciar una IP personalizada en el Cloud Router
gcloud compute routers update <cloud-router-name> --set-advertisement-ranges=<ip-range/32>

### Árbol de decisión: ¿Interconnect o VPN?

¿Necesitas llegar a Workspace/APIs de Google, no a la VPC?

Sí → Direct / Carrier Peering

No ⬇

¿Debe evitar Internet pública o necesitas mucho ancho de banda / baja latencia?

No → **Cloud VPN** (HA VPN: 99,99 %)

Sí ⬇

¿Puedes llegar a una colocación de Google (≤ 10 km) y necesitas ≥ 10 Gbps?

Sí → **Dedicated Interconnect**

No ⬇

¿Conectas con otra nube?

Sí → **Cross-Cloud Interconnect**

No → **Partner Interconnect** (L2 control BGP / L3 sin BGP; ≥ 50 Mbps)

| Cuándo usar qué | Opción |
| --- | --- |
| Rápido, barato, cifrado, < 3 Gbps, sin hardware | **HA VPN** |
| < 50 Mbps | **Cloud VPN** |
| ≥ 10 Gbps, en colocación de Google | **Dedicated Interconnect** |
| Sin presencia en colocación, desde 50 Mbps | **Partner Interconnect** |
| Sin BGP en on-prem, sin Internet | **Partner L3** |
| Interconexión con AWS/Azure/OCI/Alibaba | **Cross-Cloud Interconnect** |
| DR de una Interconnect | **HA VPN** como respaldo |
| Cifrar L2 en Interconnect | **MACsec** (+ IPsec/TLS) |

La referencia «< 3 Gbps» es conocimiento general del examen (capacidad aproximada por túnel); no aparece en el fuente ni se verificó en el MCP.

**Reglas rápidas:** «SLA 99,99 %» en Interconnect → **4 adjuntos VLAN**, 2 Cloud Routers en 2 regiones, enrutamiento global; en VPN → **HA VPN** con 2 interfaces/2 túneles. «Rutas dinámicas» → Cloud Router. «No cambia el ASN» → recuerda que debe ser igual en los peers on-prem. «Prioridad más alta» → MED/prioridad **0**. «Fibra single-mode, 802.1Q, BGP» (no OSPF) → Dedicated.

### Identity-Aware Proxy (IAP)

Servicio global de GCP: capa de **autorización central** para operaciones HTTPS. Se usa también para **reenvío TCP**: un túnel cifrado para SSH, RDP y otro tráfico a VMs **sin IP externa**. Los proxies de IAP se conectan a la **IP interna principal de nic0** de la VM.

#### Opción 1: regla de firewall

-   Permitir el rango `35.235.240.0/20` (IAP) en TCP 22 y 3389.
-   Dar al usuario el rol `roles/iap.tunnelResourceAccessor` (Usuario de túnel protegido con IAP) → acceso a todas las instancias del proyecto.

#### Opción 2: página de IAP

-   En «Recursos SSH y TCP», selecciona las instancias → panel lateral → **Add principals**.
-   Asigna el rol `roles/iap.tunnelResourceAccessor` al usuario o grupo.

\# Iniciar un túnel IAP (puerto de instancia: 22 SSH, 3389 RDP)
gcloud compute start-iap-tunnel <instance-name> <instance-port> --local-host-port=localhost:<local-port> --zone=<zone>

En estaciones Windows se puede usar la aplicación **IAP Desktop**.

### Autoevaluación (escenarios de red)

**Tu empresa necesita 99,99 % de disponibilidad en Dedicated Interconnect con VPC en varias regiones. ¿Qué debes desplegar?**

Cuatro conexiones (dos pares redundantes en dos regiones, cada par en un metro y en distintos EAD), 4 adjuntos VLAN, Cloud Routers en dos regiones con 2 adjuntos cada uno y **enrutamiento dinámico global** en la VPC, para que Cloud Router anuncie y propague todas las subredes sin importar región.
**No tienes presencia en una colocación de Google, no quieres gestionar BGP ni pasar por Internet y necesitas 200 Mbps. ¿Qué eliges?**

**Partner Interconnect de capa 3**: el proveedor establece BGP con los Cloud Routers, no se configura BGP on-prem y se puede preactivar el adjunto. (La capa 2 exigiría que tú gestiones BGP.)
**Quieres que HA VPN use un túnel como principal y otro como respaldo. ¿Cómo lo haces y con qué atributo?**

Cambia la **prioridad de ruta anunciada** (0–65535; menor = mejor, por defecto 100); se transmite como **MED**. Con prioridades iguales sería activo/activo (ECMP). El ASN remoto debe coincidir en los routers on-prem.
**Un adjunto VLAN de 100 Gbps solo alcanza la mitad del ancho de banda. ¿Qué indica el material que se haga?**

Según el fuente: crear un segundo adjunto de VLAN (50 Gbps) en la misma región y configurar el router on-prem para anunciar rutas con el **mismo MED**, de modo que el tráfico se reparta entre ambos adjuntos. no verificado
**Necesitas SSH a VMs sin IP externa sin montar VPN. ¿Qué haces?**

Usa **IAP TCP forwarding**: regla de firewall para `35.235.240.0/20` en TCP 22 (y 3389 para RDP), rol `roles/iap.tunnelResourceAccessor` al usuario y `gcloud compute start-iap-tunnel`; IAP conecta a la IP interna de nic0.
**Quieres cifrar el tráfico de Dedicated Interconnect entre tu router y el de Google. ¿Basta MACsec?**

MACsec cifra el enlace entre el router de borde de Google y el on-prem (en Partner, hasta el router del proveedor), pero **no** el tránsito dentro de Google; para mayor seguridad combínalo con **IPsec y TLS**.

05

## Seguridad de red

Firewall (reglas de VPC y Cloud NGFW), VPC Service Controls, Shared VPC, VPC Peering y Cloud Armor: el bloque de control de tráfico y de perímetro que más se pregunta en el objetivo 6 del examen PNE.

**Correcciones al fuente** (el documento original no se modifica): «upd» → `udp` en `default-allow-internal`; «Clodu Armor» → Cloud Armor; «accesión» → «acción»; «Managed Protection Plus» → **Cloud Armor Enterprise** (ver actualización). Resto de datos, cifras y comandos tal cual el fuente.

🧱

#### Firewall

Reglas de VPC y políticas Cloud NGFW: qué entra y sale de cada VM.

🏛️

#### VPC Service Controls

Perímetros de servicio a nivel de organización contra exfiltración de datos.

🤝

#### Shared VPC / Peering

Redes compartidas o emparejadas entre proyectos y organizaciones.

🛡️

#### Cloud Armor

WAF y protección DDoS en el borde de Google.

### Acceso a VM sin IP pública: IAP Desktop

Si la estación de trabajo usa **Windows**, se puede usar la aplicación **IAP Desktop** para conectarse (RDP/SSH) a las VM a través de IAP.

### Cloud Firewall — reglas de firewall de VPC

Se aplican a **un proyecto y a una red** determinada. Permiten o rechazan conexiones **hacia o desde** instancias de VM según tu configuración. Las reglas **habilitadas siempre se aplican**: protegen las instancias sin importar su configuración ni su sistema operativo, **incluso si no se han iniciado**.

📋

#### Características de las reglas de VPC

-   Cada regla se aplica a conexión **entrante o saliente, pero no a ambas**.
-   IPv4 siempre; **IPv6** en VPC con ese protocolo habilitado. CIDR (p. ej. `192.168.1.0/24`).
-   Una regla contiene rangos **IPv4 o IPv6, pero no ambos**.
-   La acción de cada regla es **allow** o **deny**; afecta mientras se aplique.
-   Al crearla hay que elegir una **red VPC** (la configuración está asociada a ella), aunque la regla se aplique a nivel de instancia.
-   **No reensambla** paquetes TCP fragmentados: solo se aplica al **primer fragmento** (contiene el encabezado TCP).

🏷️

#### Segmentación

-   Se pueden usar **etiquetas de red (network tags)** y reglas de firewall para segmentar el tráfico.
-   Redes de **modo automático**: crean una subred en cada región automáticamente.
-   Redes de **modo personalizado**: empiezan sin subredes (control total); puede haber **más de una subred por región**.

#### Máximo de conexiones con estado por instancia

| Tipo de máquina | Cantidad máxima de conexiones con estado |
| --- | --- |
| Máquinas de núcleo compartido | 130.000 |
| Instancias con 1 a 8 vCPU | 130.000 conexiones **por vCPU** |
| Instancias con más de 8 vCPU | 1.040.000 conexiones en total |

#### Reglas predeterminadas (red por defecto)

| Regla | Dir. | Prioridad | Origen | Acción | Protocolo : puertos | Descripción |
| --- | --- | --- | --- | --- | --- | --- |
| `default-allow-internal` | ingress | 65534 | 10.128.0.0/9 | allow | tcp: 0-65535, udp: 0-65535 | Conexiones entrantes a VM desde otras VM de la misma VPC. |
| `default-allow-ssh` | ingress | 65534 | 0.0.0.0/0 | allow | tcp: 22 | SSH, SCP o SFTP. |
| `default-allow-rdp` | ingress | 65534 | 0.0.0.0/0 | allow | tcp: 3389 | RDP de Microsoft. |
| `default-allow-icmp` | ingress | 65535 (según fuente) | 0.0.0.0/0 | allow | icmp | Permite usar `ping`. |

Ampliación (no verificada en el MCP): en la documentación oficial las cuatro reglas por defecto tienen prioridad **65534**; **65535** es la prioridad de las reglas **implícitas** (permitir todo el egress / denegar todo el ingress). Si una pregunta usa la cifra del fuente, léela con ese matiz. Menor número = mayor prioridad.

### Cloud NGFW y orden de evaluación actualizado

El fuente habla solo de «reglas de firewall de VPC». Hoy el producto es **Cloud Next Generation Firewall (Cloud NGFW)**. Las reglas de VPC tienen menos funciones: la **buena práctica es usar políticas de firewall**.

🟢

#### Essentials gratis

-   IP, puertos y protocolos
-   Tags seguros (secure tags)
-   Grupos de direcciones
-   Inspección con estado

🟡

#### Standard

-   Objetos **FQDN**
-   **Geolocalización**
-   Inteligencia de amenazas
-   Cobro por GiB norte-sur

🔴

#### Enterprise

-   **IDPS** (prevención de intrusiones)
-   Sandbox antimalware
-   Filtrado de URL e inspección TLS
-   Cobro por endpoint + GiB

#### Tipos de política

| Tipo | Ámbito | Notas |
| --- | --- | --- |
| **Jerárquica** | Organización / carpeta | Se evalúa primero; delega con `goto_next` (ampliación). |
| **De red global** | Red VPC (global) | Sustituye/complementa las reglas de VPC. |
| **De red regional** | Red VPC, una región | Para reglas por región. |
| **De sistema regional** | Región | Gestionada por Google; **solo** se puede activar/desactivar el registro (logging). |

#### Orden de evaluación

**1 · Jerárquicas**Organización → carpeta

**2 · Sistema regional**Gestionada por Google

**3 · Reglas de VPC / política de red**Por prioridad (nº menor gana)

**4 · Implícitas**Allow egress · Deny ingress

*Una política superior que decide (allow/deny) corta la evaluación; las inferiores solo se consultan si la superior delega o no coincide.*

«Una regla en la VPC permite SSH pero sigue bloqueado» → mira primero las **políticas jerárquicas** (org/carpeta): se evalúan **antes**. «Bloquear tráfico por país o por nombre de dominio» → **Cloud NGFW Standard** (geolocalización / FQDN). «Inspeccionar TLS, IDPS o filtrar URL» → **Enterprise**. Cloud IDS solo **detecta**; para **bloquear** usa NGFW Enterprise.

ampliación **Secure Web Proxy** (proxy de salida gestionado para controlar tráfico web saliente) también forma parte del temario actual.

### VPC Service Controls

Mejoran la capacidad de **mitigar el riesgo de robo (exfiltración) de datos** de servicios de Google Cloud, como **Cloud Storage y BigQuery**. Permiten crear **perímetros** que protegen los recursos y datos de los servicios que especifiques de forma explícita. Los clientes dentro de un perímetro con acceso privado a los recursos **no pueden acceder a recursos no autorizados fuera del perímetro**.

Se crean a **nivel de organización** (política de acceso), **no a nivel de proyecto**.

*Perímetros que aíslan proyectos y servicios; el puente permite la comunicación entre perímetros distintos; la red local entra por VPN/Interconnect autorizada.*

#### Casos de uso

-   Aislar recursos de Google Cloud y redes de VPC en **perímetros de servicio**.
-   **Extender los perímetros a redes locales** mediante VPN autorizadas o redes VPC de la zona de destino de Cloud Interconnect.
-   Controlar el acceso a recursos de Google Cloud **desde Internet**.
-   Proteger el intercambio de datos entre perímetros y organizaciones con **reglas de entrada y salida**.
-   Acceso **adaptado al contexto** según atributos del cliente mediante reglas de entrada.

Existe una lista oficial de productos y servicios compatibles; entre ellos se destaca **Memorystore**.

El fuente afirma que «solo se puede acceder a los recursos si se está dentro de la red corporativa». Es una simplificación: el acceso desde fuera del perímetro se puede permitir de forma explícita con **reglas de entrada** (niveles de acceso / atributos del cliente), como indican sus propios casos de uso.

#### Dry run — modo de ejecución de pruebas

Es difícil prever el impacto de crear o cambiar un perímetro. Con **dry run** se crean perímetros nuevos o se modifican existentes **sin impacto** en el entorno: **nunca se bloquean** las solicitudes que infringen la nueva configuración.

**1 · Crear en dry run**Perímetro nuevo o cambios

**2 · Analizar logs**Buscar rechazos (violaciones)

**3 · Ajustar**Corregir la configuración

**4 · Aplicar**Pasar a modo enforced

#### Perimeter bridge — puentes perimetrales

Permiten que proyectos y servicios de **diferentes perímetros** se comuniquen. Según el fuente, los puentes perimetrales **solo se pueden crear entre dos proyectos**.

No verificado en el MCP: la documentación oficial describe el puente como un recurso que une **perímetros** (con proyectos miembros) y es bidireccional; no se ha confirmado la restricción «entre dos proyectos». Conserva el dato del fuente para el examen, pero ten presente que hoy se recomiendan las **reglas de entrada y salida** frente a los puentes.

«Evitar que un usuario con credenciales válidas copie un bucket de BigQuery/Storage a un proyecto externo» → **VPC Service Controls** (IAM y firewall no lo impiden). «Probar un perímetro sin romper producción» → **dry run**. «Dos perímetros deben intercambiar datos» → **puente** (o reglas ingress/egress). «¿A qué nivel se crea?» → **organización**.

### Shared VPC

Conecta recursos de **varios proyectos** a una red VPC común, comunicándose de forma segura y eficiente con **IP internas** de esa red. Conecta proyectos dentro de la **misma organización**, en la misma carpeta o en carpetas distintas. Es útil para **aislar permisos** y acceso a recursos.

*Un proyecto solo es host o de servicio, nunca ambos; el servicio solo se asocia a un host.*

🏠

#### Proyecto host

Aquí se crean las redes VPC y sus subredes. Hay que **habilitarlo** como host:

gcloud compute shared-vpc enable <host-project-id>

🔌

#### Proyecto de servicio

Cualquier proyecto conectado a un host. Para asociarlo:

gcloud compute shared-vpc associated-projects add \\
  --host-project=<host-project-id> <service-project-id>

Para crear la Shared VPC hace falta el rol `roles/compute.xpnAdmin`.

#### Características

-   Un proyecto **no puede ser host y de servicio a la vez**; por tanto, un proyecto de servicio no puede ser host de otros.
-   Se pueden crear **múltiples proyectos host**, pero un proyecto de servicio solo se vincula a **un único host**.
-   En el host se crean redes, subredes, rangos secundarios, reglas de firewall y otros recursos; el host comparte las **subredes seleccionadas** (incluidos rangos secundarios) con los proyectos de servicio.
-   **Retención (lien)**: bloqueo especial que evita borrar accidentalmente el proyecto host; se quita automáticamente cuando deja de usarse como Shared VPC.
-   Para limitar quién puede quitar manualmente la retención, se aplica una **política a nivel de organización** (afecta a todos los proyectos, en vez de proyecto a proyecto).
-   **Proyecto independiente**: no participa en Shared VPC. **Red VPC independiente**: red no compartida en un proyecto independiente o de servicio.

### VPC Peering — intercambio de tráfico entre redes de VPC

Conectividad por **IP internas** entre dos redes VPC: mismo proyecto, proyectos distintos de la misma organización o proyectos de **otras organizaciones**. El tráfico permanece en la red de Google, **no pasa por Internet pública**. Ofrece conectividad IPv4 e IPv6 interna de **baja latencia**; funciona con Compute Engine, GKE y el entorno flexible de App Engine.

Crear y borrar peerings requiere el rol `roles/compute.networkAdmin`.

\# Crear un VPC Peering
gcloud compute networks peering create <peering-name> \\
  --network=<network-name> \\
  --peer-project=<peer-project-id> \\
  --peer-network=<peer-network-name>
\# --peer-project: ID del proyecto que contiene la red a la que conectar
\# --peer-network: nombre de la red con la que se intercambia tráfico

**VPC Peering no soporta subredes que se superpongan (overlapping).** ampliación Tampoco es **transitivo**: si A↔B y B↔C, A no llega a C. Y el peering debe crearse desde **ambos lados** para quedar activo.

#### Cuándo usar qué: Shared VPC vs VPC Peering

| Criterio | Shared VPC | VPC Peering |
| --- | --- | --- |
| Alcance | Misma **organización** | Misma org u **otras organizaciones** |
| Redes | **Una** red compartida (control central) | **Dos** redes independientes, cada una con su administración |
| Administración | Centralizada en el host (`compute.xpnAdmin`) | Descentralizada (`compute.networkAdmin`) |
| Rangos IP | Un único espacio de direcciones | **No pueden solaparse** |
| Caso típico | Equipo de red central + equipos de aplicaciones separados por proyecto | Conectar VPC de distintas organizaciones o de servicios gestionados |

### Cloud Armor

Servicio que protege infraestructura y aplicaciones frente a ataques **DDoS** de capa 3 o 4, ataques **volumétricos de capa 7** y otros ataques dirigidos a aplicaciones. Aprovecha la **red global y la infraestructura distribuida de Google** para detectar y absorber ataques y filtrar tráfico mediante **políticas de seguridad** configurables por el usuario.

**Managed Protection Plus ahora se llama Cloud Armor Enterprise.** El fuente (con «Managed Protection Plus») describe una suscripción que combina WAF y DDoS Protection con servicios adicionales. Hoy hay **dos niveles**: **Standard** y **Enterprise**. Enterprise tiene modalidad **Annual** (compromiso de 12 meses) o **Paygo**; ambas incluyen Adaptive Protection, Google Threat Intelligence, protección DDoS de red avanzada y WAF; **solo Enterprise Annual** incluye **DDoS bill protection** y **DDoS response support**.

| Capacidad | Standard | Enterprise Paygo | Enterprise Annual |
| --- | --- | --- | --- |
| Políticas de seguridad / WAF | ✔ | ✔ | ✔ |
| Adaptive Protection · Threat Intelligence · DDoS de red avanzada | — | ✔ | ✔ |
| DDoS bill protection · DDoS response support | — | — | ✔ |

Nota: el brief solo verifica lo que incluye **Enterprise**; que Standard no incluya esas capacidades avanzadas es una deducción (no verificada en detalle).

#### Criterios con los que se pueden crear políticas de Cloud Armor

🌐

#### IP

La expresión coincide con solicitudes desde una **dirección IP**.

🍪

#### Cookie

Solicitudes con una cookie con un **valor específico**.

🗺️

#### Región

Solicitudes desde una **región concreta**.

🧭

#### Ruta (path)

Si el **URI** coincide con una **expresión regular**.

🔑

#### Cabecera

El valor **decodificado en Base64** del encabezado `user-id` contiene un valor específico.

💉

#### SQLi

Conjunto de expresiones **preconfiguradas** para ataques de **inyección SQL**.

«Bloquear IP maliciosas, un país o patrones SQLi/XSS delante del balanceador HTTP(S)» → **Cloud Armor** (política adjunta al servicio de backend). «Absorber un DDoS volumétrico» → Cloud Armor aprovechando la red global de Google. «Protección contra facturas por picos DDoS» → **Enterprise Annual**. Cloud Armor **no** sustituye al firewall de VPC: uno filtra en el borde/L7, el otro por VM.

### Cuándo usar qué

| Necesidad del enunciado | Elige |
| --- | --- |
| Permitir/denegar puertos e IP entre VM de una VPC | Reglas de firewall de VPC / **política Cloud NGFW Essentials** |
| Bloqueo por **FQDN** o **geolocalización** | Cloud NGFW **Standard** |
| IDPS, antimalware, inspección TLS, filtrado de URL | Cloud NGFW **Enterprise** |
| Reglas para toda la organización o carpeta | Política de firewall **jerárquica** |
| Evitar exfiltración de datos de BigQuery/Storage | **VPC Service Controls** |
| Probar un perímetro sin bloquear | **Dry run** |
| Red común administrada centralmente para varios proyectos | **Shared VPC** |
| Unir dos VPC (incluso de otra org) sin solapamiento | **VPC Peering** |
| WAF y DDoS L3/L4/L7 en el borde | **Cloud Armor** |

### Autoevaluación (escenarios PNE)

**Una regla de VPC de prioridad 100 permite tcp:22 desde 0.0.0.0/0, pero las conexiones SSH fallan. No hay ninguna otra regla de VPC que lo impida. ¿Dónde buscas?**

En las **políticas de firewall jerárquicas** (organización/carpeta) y en las de sistema regional: se evalúan **antes** que las reglas de VPC. Una regla `deny` allí prevalece. Usa **Firewall Insights** o **Connectivity Tests** para localizar la regla que bloquea.
**Quieres bloquear el tráfico saliente hacia un dominio concreto (por nombre) sin mantener listas de IP, y registrar las coincidencias. ¿Qué eliges?**

**Cloud NGFW Standard**: soporta objetos **FQDN** (y geolocalización / inteligencia de amenazas). Essentials solo usa IP, puertos y protocolos; Enterprise añade IDPS/TLS/URL, innecesarios aquí.
**Un administrador con rol válido copia datos de un bucket a un proyecto personal. Las reglas de firewall y IAM no lo evitan. ¿Cómo lo mitigas y cómo pruebas el cambio sin afectar a producción?**

Crea un **perímetro de VPC Service Controls** (a nivel de organización) que incluya los proyectos y servicios (Storage/BigQuery). Despliega primero en **dry run**, revisa los logs de violaciones, ajusta reglas de entrada/salida y después aplica el perímetro.
**Dos perímetros de servicio deben compartir datos entre un proyecto de cada uno. ¿Qué recurso usas?**

Un **perimeter bridge** (puente perimetral), que permite la comunicación entre proyectos/servicios de perímetros distintos. Alternativa moderna: **reglas de entrada y salida**.
**Un equipo de red central debe gestionar subredes y firewall mientras tres equipos despliegan VM en proyectos propios usando IP internas de la misma red. ¿Qué diseño y qué rol?**

**Shared VPC**: un proyecto host (habilitado con `gcloud compute shared-vpc enable`) y tres proyectos de servicio asociados. Requiere `roles/compute.xpnAdmin`. Un proyecto de servicio no puede asociarse a dos hosts.
**Tienes que conectar tu VPC con la de otra organización, pero ambas usan 10.0.0.0/16. ¿Funciona VPC Peering?**

**No**: VPC Peering no soporta subredes solapadas. Hay que rediseñar los rangos (o usar otra opción de conectividad como Private Service Connect o NAT).

No verificado: la prioridad exacta de `default-allow-icmp` (fuente: 65535 vs documentación: 65534), la restricción «puente entre dos proyectos» y los detalles finos de Cloud Armor Standard frente a Enterprise. El orden de evaluación del firewall se ha tomado del brief verificado.

06

## Servicios de red gestionados

CDN, malla de servicios, NAT, Network Connectivity Center, Network Service Tiers y Service Directory: las piezas que completan el objetivo «configurar servicios de red gestionados» del examen PNE.

**Correcciones al fuente.** Se han normalizado las comillas tipográficas de los comandos (`“…”` → `"…"`), se ha corregido «VIP (Volatile IP)» por **VIP = Virtual IP** y erratas menores (_perta_ → puerta, _habilitador_ → habilitados, _Pâra_). Los nombres antiguos de balanceadores («HTTP(S) externo global o clásico») se muestran con la taxonomía actual: **Application Load Balancer externo global o clásico**.

🚀

#### Cloud CDN

Caché en el borde de Google, sobre un Application LB externo.

🕸️

#### Cloud Service Mesh

Antes Traffic Director: plano de control gestionado para redes de aplicaciones.

🚪

#### Cloud NAT

NAT saliente gestionado para recursos sin IP externa.

🧭

#### Network Connectivity Center

Hub-and-spoke para conectividad híbrida y entre VPC.

🎚️

#### Network Service Tiers

Premium vs Standard para el tráfico a Internet.

📒

#### Service Directory

Registro único para publicar y descubrir servicios.

### Cloud CDN — Content Delivery Network

Usa la **red perimetral global de Google** para entregar contenido más cerca de los usuarios y acelerar sitios y aplicaciones. Funciona **junto con el Application Load Balancer externo** (global o clásico): el balanceador aporta los puertos y las IP de frontend que reciben las solicitudes y los backends que responden. En Cloud CDN los backends también se llaman **servidores de origen**.

*Cloud CDN actúa en el borde: un acierto de caché evita el viaje al origen.*

#### Tipos de backend (origen)

#### Grupos de instancias

MIG / no administrados de Compute Engine.

#### NEG zonales

Grupos de extremos de red zonales.

#### NEG sin servidores

Uno o más servicios de App Engine, Cloud Run o Cloud Functions (hoy _Cloud Run functions_).

#### NEG de Internet

Backends externos: contenido on-premises o en otra nube.

#### Buckets de Cloud Storage

Contenido estático servido por el LB.

Los **NEG de Internet** (backends externos) solo son compatibles con el **Application LB externo**. Si el enunciado dice «contenido alojado on-premises u otra nube y quiero CDN de Google» → NEG de Internet + Application LB externo + Cloud CDN.

#### Mejorar la tasa de aciertos de caché (cache hit ratio)

**Cachea lo estático**usa la cabecera `Cache-Control`

**No caches lo específico del usuario**contenido personalizado fuera

**Claves de caché personalizadas**evita fragmentar la caché sin necesidad

**Omitir / incluir**cualquier combinación de protocolo, host y query string

-   **TTL por defecto: 3600 s (1 hora).**
-   Para **evitar que Cloud CDN cachee** contenido de un bucket de Cloud Storage: establecer `cache-control:private` y **desactivar signed URL**.

#### Invalidación de caché

Un objeto en caché permanece hasta su vencimiento o hasta ser expulsado para dejar sitio a contenido nuevo. Si hay que retirarlo antes, se hace una **solicitud de invalidación**: la caché ignora ese objeto o conjunto de objetos. Hay tres tipos:

| Alcance | Comando |
| --- | --- |
| Un solo archivo | `gcloud compute url-maps invalidate-cdn-cache <lb-name> --path "/my-path/file.jpg"` |
| Un directorio completo | `gcloud compute url-maps invalidate-cdn-cache <lb-name> --path "/my-path/*"` |
| Todo | `gcloud compute url-maps invalidate-cdn-cache <lb-name> --path "/*"` |

#### Compresión

-   Cloud CDN ofrece **compresión dinámica** para orígenes que no pueden comprimir sus respuestas. Buena práctica: **comprimir en el origen** para reducir costes de llenado de caché.
-   Si las respuestas deberían ir comprimidas y no lo están, comprueba el servidor web: algunos **desactivan la compresión** en solicitudes con cabecera `Via` (indica que un proxy reenvió la solicitud, como hace el Application LB externo). Hay que anular ese valor por defecto.

Ejemplo en **nginx** (`nginx.conf`, dentro de la sección `http`):

\# Habilita la compresión, incluidas las solicitudes enviadas por un proxy (p. ej. el Application LB externo)
gzip\_proxied any;
\# Agrega un encabezado Vary: Accept-Encoding a las respuestas
gzip\_vary on;

ampliación Modos de caché del backend: `CACHE_ALL_STATIC` (por defecto), `USE_ORIGIN_HEADERS` y `FORCE_CACHE_ALL`; además admite URL y cookies firmadas para contenido protegido. No verificado en el MCP: conocimiento general.

### Traffic Director → Cloud Service Mesh

actualizado Anthos Service Mesh y Traffic Director **convergieron en Cloud Service Mesh**. La arquitectura de Traffic Director es el plano de control gestionado global y multi-tenant. El plano de control gestionado `ISTIOD` antiguo y el de clúster en GKE están **deprecados desde el 28-sep-2026**: migrar a la implementación `TRAFFIC_DIRECTOR`.

Es un **plano de control administrado para redes de aplicaciones**. Permite entregar servicios **globales y con alta disponibilidad** con capacidades avanzadas de red de aplicaciones, como **administración del tráfico** y **observabilidad**. Ayuda a resolver los retos de una implementación moderna basada en servicios y admite la **malla de servicios** (p. ej. ejecutar microservicios en una malla global) y otros patrones de implementación.

🧠

#### Plano de control

Gestionado por Google, global; tú no operas el control plane.

🔀

#### Gestión del tráfico

Enrutamiento avanzado entre servicios de la malla.

👁️

#### Observabilidad

Visibilidad del tráfico entre microservicios.

ampliación Los proxies de datos (Envoy en sidecar o gRPC _proxyless_) reciben la configuración por la API xDS desde el plano de control; en Traffic Director se usa el esquema de balanceo `INTERNAL_SELF_MANAGED`. No verificado en el MCP.

### Cloud NAT

Servicio de traducción de direcciones de red **administrado, distribuido y definido por software**. Permite que recursos **sin IP externa** creen **conexiones salientes** a Internet. Soporta **TCP, UDP e ICMP**.

*NAT solo saliente; el tráfico a las IP de las APIs de Google no se traduce.*

#### Recursos que cubre (conectividad saliente)

-   **Instancias de GCE sin IP externa**: actualizaciones, parches, gestión de configuración…
-   **Clústeres privados de GKE**.
-   **Cloud Run**, **Cloud Functions** y **App Engine (entorno estándar)**, a través de **Acceso a VPC sin servidores** (Serverless VPC Access).

#### Cómo funciona y beneficios

-   Sin cuellos de botella (_chokepoints_): **no depende de un único dispositivo físico**; es muy fiable, eficaz y escalable.
-   **Escala según el tamaño de la red** sin añadir ni administrar otra puerta de enlace NAT.
-   Reduce la necesidad de IP públicas por VM, incluidos los **MIG con autoescalado**; escala automáticamente el número de IP NAT que usa.
-   La pasarela NAT se configura en un **Cloud Router**, que aporta el **plano de control** y contiene los parámetros del NAT.
-   Solo **NAT saliente** (_outbound_). **No hay NAT entrante**: los hosts de fuera de la VPC no pueden acceder directamente a las instancias privadas, que permanecen aisladas.

#### Asignación de IP para NAT

#### Manual

Tú reservas las direcciones: útil si la otra parte filtra por IP de origen (permitir direcciones NAT en el lado receptor).

#### Automática

Las IP NAT se asignan y escalan automáticamente según el número de instancias.

En una pasarela NAT pública con asignación **manual**, al reducir IP de NAT puedes elegir:

-   **Quitar** la IP asignada manualmente: las conexiones NAT establecidas se **interrumpen de inmediato**.
-   **Desviar (drain)** manualmente la IP: las conexiones existentes terminan con normalidad antes de retirarla.

#### Cloud NAT + Private Google Access

**Nunca hace NAT**al tráfico hacia las IP externas de las API y servicios de Google: se enruta internamente

**Activación automática**al aplicar una pasarela a un rango de subred, Google habilita Private Google Access en ese rango

**No se puede desactivar**mientras una pasarela dé NAT a ese rango

#### Cloud NAT Logs

Telemetría de red de Cloud NAT. Se habilitan al **crear** la pasarela o **editando** una existente.

-   Se generan registros cuando se **crea una conexión** usando NAT y cuando un **paquete se pierde (drop) por puerto no disponible**.
-   Permiten registrar **conexiones y/o errores** de NAT; contienen **solo tráfico TCP y UDP**.
-   Umbral de tasa de registros: máximo **50–100 entradas por segundo, por vCPU**.
-   Solo **dos tipos** se envían a Cloud Logging: Translation logs Error logs
-   En **Logs Explorer**: filtrar por el recurso **Cloud NAT Gateway** y, opcionalmente, por región o pasarela concreta.

\# Ampliación (no verificado en el MCP): crear pasarela NAT con registros de errores
gcloud compute routers nats create my-nat --router=my-router --region=europe-west1 \\
  --auto-allocate-nat-external-ips --nat-all-subnet-ip-ranges \\
  --enable-logging --log-filter=ERRORS\_ONLY

«VM sin IP externa necesita descargar parches» → **Cloud NAT**. «Alguien de Internet debe iniciar la conexión hacia la VM» → Cloud NAT **no** sirve (no hay NAT entrante): usa un balanceador, IP externa o reenvío de protocolo. «Drops por puerto no disponible» → mira los **Error logs** (agotamiento de puertos); ampliación remedios: más IP NAT, más puertos mínimos por VM o asignación dinámica de puertos.

### Network Connectivity Center (NCC)

Producto de conectividad con arquitectura **concentrador y radio (hub-and-spoke)** para gestionar la conectividad híbrida desde una plataforma lógica y centralizada. Cada recurso de conectividad es un **radio (spoke)**; cada radio se adjunta a un **concentrador (hub)**, el recurso de administración central. Permite **transferencia de datos entre sitios**.

*Hub-and-spoke: conectividad VPC↔VPC, site-to-cloud y site-to-site (transferencia de datos entre sitios por la red de Google).*

actualizado El fuente dice «dos tipos de radios». Hoy NCC tiene: **VPC spokes**, **producer VPC spokes**, **NCC Gateway spokes** (inserción de servicios de seguridad, p. ej. SSE de terceros) y **hybrid spokes** (adjuntos VLAN de Interconnect, túneles HA VPN, VM de router appliance). El hub es un recurso **global lógico**. El fuente añade que «solo admite uno de estos dos tipos, no ambos»: **no verificado** con la documentación actual, contrástalo antes de darlo por válido.

#### Tipos de radio según el fuente

#### Radios de VPC

Conectan varias VPC entre sí, aunque estén en proyectos de la misma organización o de organizaciones distintas.

#### Radios híbridos

-   Túneles **HA VPN**
-   Adjuntos **VLAN** de Cloud Interconnect
-   Radios de **dispositivo de router** (router appliance)

#### Qué permite

| Capacidad | Descripción |
| --- | --- |
| **VPC ↔ VPC** | Conectar varias redes VPC (mismo o distinto proyecto/organización). |
| **Site-to-cloud** | Conectar una red externa a una VPC mediante VM de dispositivo de router. Para on-premises ↔ Google Cloud **no hace falta configurar nada**: al crear un radio, la conectividad site-to-cloud se habilita automáticamente. |
| **Gestión entre VPC** | Usar las VM del dispositivo de router para administrar la conectividad entre redes VPC. |
| **Site-to-site data transfer** | Usar una VPC de Google Cloud como **WAN** para conectar redes externas, vía túneles Cloud VPN, adjuntos VLAN de Interconnect o VM de router appliance. |

-   Las **rutas instaladas por un hub** de NCC se tratan como **rutas dinámicas**.
-   **Router appliance**: instalar un dispositivo virtual de red de terceros (instancia de Compute Engine) en GCP e intercambiar rutas con **Cloud Router**.
-   Se integra con **Network Intelligence Center** para monitorizar, visualizar y probar la conectividad de las arquitecturas hub-and-spoke (Google Cloud, on-premises y otras nubes).

#### VPC compartida con NCC

El **hub se crea en el proyecto host**. Buena práctica: asignar el rol `networkconnectivity.googleapis.com/spokeAdmin` a los administradores de proyectos de servicio.

#### Roles predefinidos

| Rol | Descripción |
| --- | --- |
| Hub & Spoke Admin  
`roles/networkconnectivity.hubAdmin` | Control total sobre recursos de hub y radio. |
| Hub & Spoke Viewer  
`roles/networkconnectivity.hubViewer` | Solo lectura sobre hub y radio. |
| Spoke Admin  
`roles/networkconnectivity.spokeAdmin` | Control total sobre radios y solo lectura sobre hubs. |

Los roles se pueden asignar a nivel de proyecto.

**NCC no soporta:** direccionamiento **IPv6**; **comunidades BGP**; **redes VPC heredadas (legacy)**; **túneles Cloud VPN clásicos**. Además, la transferencia de datos site-to-site **solo está disponible en las regiones soportadas**.

### Network Service Tiers

Permiten elegir distintos niveles de calidad de red para el **tráfico saliente a Internet**, optimizando rendimiento o coste: **Premium** o **Standard** (en el fuente «nuevo»; hoy ya es un nivel consolidado).

**Premium**red global de Google · > 100 PoP · SLA global

**Standard**menor coste · ISP · LB regional

| Criterio | Premium por defecto | Standard |
| --- | --- | --- |
| Ruta del tráfico | Dentro de la **red global de Google**, entrando/saliendo por el **PoP más cercano** al usuario; enrutamiento de alto rendimiento. | Entregado por las **redes de los ISP** en vez de la red de Google; el tráfico viaja poco por la red de Google. |
| Calidad | Red bien aprovisionada, de baja latencia y muy fiable; fibra privada global con **más de 100 PoP**. Único en Google Cloud. | Comparable a la de otros proveedores cloud públicos; inferior a Premium. |
| Precio | Basado en **origen y destino** del tráfico. | Más bajo; basado en el **origen** (_source-based_). |
| SLA | Ofrece **SLA global**. | **Sin SLA global**. |
| Balanceo / CDN | **Balanceador global**, Cloud CDN. | Balanceador **limitado a regional** (una VIP por región). |
| Prioridad | El **rendimiento** es la consideración principal. | El **coste** es la consideración principal. |

#### Árbol de decisión

**¿Qué prioriza el proyecto?**rendimiento global vs coste

**Rendimiento / SLA global / LB global / CDN**→ Premium

**Coste mínimo, usuarios en una sola región, LB regional**→ Standard

El nivel **Premium es el predeterminado a nivel de proyecto**; se cambia en la página _Network Service Tiers_ de la consola. El nivel también se puede fijar por recurso (p. ej. por IP externa).

\# Ampliación (no verificado en el MCP): nivel por defecto del proyecto y de una IP
gcloud compute project-info update --default-network-tier=STANDARD
gcloud compute addresses create my-ip --region=europe-west1 --network-tier=STANDARD

«Minimizar coste del tráfico de salida; los usuarios no necesitan rendimiento global» → **Standard**. «Balanceador global HTTP(S) con una única IP anycast, SLA global» → **Premium**. Standard solo permite balanceo regional (en el fuente); ampliación las capacidades de LB por nivel se han ampliado con el tiempo: compruébalas en la documentación vigente.

### Service Directory

Lugar **único** para **publicar, descubrir y conectarse** a servicios de forma consistente y fiable, **independientemente del entorno**. Admite servicios en **GCP, multinube y on-premises** y escala hasta **miles de servicios y endpoints para un solo proyecto**.

📣

#### Publicar

Registra servicios y sus endpoints.

🔍

#### Descubrir

Consulta un registro central, sin importar dónde viva el servicio.

🔌

#### Conectar

Resolución consistente entre GCP, multinube y on-prem.

ampliación Modelo de recursos: **namespace → servicio → endpoint** (con metadatos), consultable por API o por DNS (zonas de Cloud DNS respaldadas por Service Directory). No verificado en el MCP.

### ¿Cuándo usar qué?

| Necesidad del enunciado | Servicio | Clave |
| --- | --- | --- |
| Acelerar contenido estático global, reducir carga del origen | Cloud CDN + Application LB externo | Claves de caché, `Cache-Control`, invalidación |
| Origen on-premises/otra nube detrás de CDN | NEG de Internet + Application LB externo | Solo Application LB externo |
| Malla de microservicios con control de tráfico gestionado | Cloud Service Mesh (antes Traffic Director) | Plano de control gestionado global |
| VM sin IP externa que necesitan salir a Internet | Cloud NAT (sobre Cloud Router) | Solo saliente; TCP/UDP/ICMP |
| Muchas VPC y sedes con enrutamiento centralizado | Network Connectivity Center | Hub y radios; sin IPv6 ni BGP communities |
| Tránsito entre sedes usando la red de Google | NCC site-to-site data transfer | Solo regiones soportadas |
| Rendimiento global y SLA global / coste mínimo | Tier Premium / Tier Standard | Premium por defecto |
| Registro y descubrimiento de servicios multi-entorno | Service Directory | Miles de endpoints por proyecto |

### Autoevaluación (escenarios de ingeniería de red)

**Una VM sin IP externa en una subred con Cloud NAT pierde paquetes salientes de forma intermitente en horas punta. ¿Dónde miras y qué sospechas?**

Activa/consulta los **Cloud NAT logs** de tipo **Error** en Logs Explorer (recurso Cloud NAT Gateway): los paquetes se descartan cuando **no hay puerto disponible**. Sospecha agotamiento de puertos/IP NAT; con asignación automática el número de IP escala, con manual hay que añadir IP. (ampliación también ajustar puertos mínimos por VM o usar asignación dinámica de puertos.)
**Un socio solo permite tráfico desde IP conocidas, y tus VM privadas salen por Cloud NAT con IP automática. ¿Qué cambias?**

Pasa a **asignación manual de IP NAT** con direcciones externas reservadas y comunícaselas al socio. Si luego retiras una IP, las conexiones se cortan al instante salvo que primero la **desvíes (drain)**.
**El contenido de tu backend en un bucket sigue sirviéndose desde caché tras actualizarlo y no puedes esperar al TTL (3600 s). ¿Qué haces?**

Lanza una **invalidación de caché** en el url-map: `gcloud compute url-maps invalidate-cdn-cache <lb> --path "/ruta/archivo"` (o `/ruta/*` / `/*`). A futuro, usa `Cache-Control` adecuado o claves de caché personalizadas.
**Tu empresa tiene tres VPC en distintas organizaciones, dos interconexiones y una VPN HA, y quiere intercambio de rutas centralizado. ¿Qué diseñas y qué limitaciones comprobarías?**

Un **hub de Network Connectivity Center** con **radios VPC** para las VPC y **radios híbridos** para los adjuntos VLAN y los túneles HA VPN. Comprueba que no uses **IPv6**, **comunidades BGP**, **VPN clásica** ni redes legacy (no soportados) y que el site-to-site esté en una **región soportada**. Las rutas del hub se tratan como dinámicas. Si el hub vive en una VPC compartida, créalo en el **proyecto host**.
**Una aplicación global necesita latencia baja y SLA global; otra aplicación interna de bajo coste vive en una sola región. ¿Qué nivel de red asignas a cada una?**

La primera: **Premium** (red global de Google, balanceador global, SLA global). La segunda: **Standard** (menor coste, enrutamiento por ISP, LB regional).
**Quieres migrar tu malla gestionada con ISTIOD en GKE. ¿Qué plano de control usas?**

Quieres migrar tu malla gestionada con `ISTIOD` en GKE. ¿Qué plano de control usas?

La implementación **TRAFFIC\_DIRECTOR** de **Cloud Service Mesh**: el plano de control `ISTIOD` gestionado antiguo y el de clúster están deprecados desde el 28-sep-2026.

07

## Network Intelligence Center, monitoreo y resolución de errores

Las herramientas para ver, probar y diagnosticar la red de Google Cloud antes y después de que falle. Es el núcleo del objetivo 5 del examen PNE (gestionar, monitorizar y solucionar problemas de red).

Correcciones al fuente: el original anuncia «6 funciones» pero describe **5** (Network Topology, Connectivity Tests, Firewall Insights, Performance Dashboard, Network Analyzer); aquí se tratan las 5. «Overly permissive _role_ insights» es en realidad _rule_ insights (reglas, no roles). Se corrigen erratas menores («pro» → «por», «revisado» → «revisando»).

### Network Intelligence Center (NIC)

Una sola consola para dar **visibilidad**, **auditar**, **supervisar** y **resolver problemas** de la red de GCP, con el objetivo de **prevenir interrupciones y problemas de rendimiento antes de que ocurran**.

*Los cinco módulos de NIC descritos en el fuente y su relación con la red analizada.*

🗺️

#### Network Topology

Vista de la red como **gráfico**. Sirve para explorar configuraciones y resolver incidencias rápido.

-   Seleccionar _network entities_ y filtrar
-   Líneas de comunicación con info de **ancho de banda**
-   Expandir/contraer jerarquías
-   Seleccionar **límites de tiempo**

Límite No muestra tráfico hacia/desde algunos servicios gestionados: Memcache de App Engine, Filestore, Memorystore, Cloud SQL y soluciones de socios y marketplace.

🧪

#### Connectivity Tests

Diagnostica problemas de conectividad **dentro de Google Cloud** o entre Google Cloud y una **IP externa** (on-premises u otro cloud). Ayuda a **aislar si la incidencia está en Google Cloud o fuera**.

-   Es la herramienta que usan los equipos de soporte de Google Cloud
-   Ejemplo del fuente: no se puede iniciar sesión en una VM Linux de Compute Engine

upd Simula la ruta de un paquete y, en rutas compatibles, verifica además el plano de datos.

🔥

#### Firewall Insights

Informes sobre el **uso** de las reglas de firewall y su impacto en la VPC. Expone configuraciones erróneas e identifica reglas que podrían ser más estrictas.

-   Identificar configuraciones erróneas de reglas
-   Identificar ataques de seguridad
-   Optimizar reglas y reforzar límites de seguridad

⏱️

#### Performance Dashboard

Métricas en **tiempo real** de **latencia** y **paquetes perdidos** entre **zonas** donde hay VMs. Permite saber dónde se pierden paquetes y si el problema es de red.

-   _Workers_ en los **hosts físicos** que alojan las VM
-   Inyectan y reciben **paquetes de sonda** por la misma red que el tráfico real
-   No consumen recursos de la VM; las VM no ven ese tráfico

🔬

#### Network Analyzer

-   Monitoriza automáticamente la config. de la VPC y detecta errores y configuraciones **subóptimas**
-   Da perspectivas de topologías, firewall, rutas, dependencias y conectividad a servicios/aplicaciones
-   Identifica fallos, da la **causa principal** y sugiere resoluciones
-   Se ejecuta **continuamente**, disparado por cambios de configuración en tiempo real

📊

#### Cloud Monitoring

Con la herramienta de monitoreo de Google Cloud se crean **métricas y alertas** para que se notifique ante un fallo (VPN, Interconnect, balanceadores, flow logs…).

#### Firewall Insights: si no aparecen resultados

#### 1 · Sin registro

No se habilitó el **registro (logging)** en las reglas de firewall; es necesario.

#### 2 · Opción apagada

Falta habilitar «**Overly permissive rule insights**»: viene **deshabilitada por defecto**.

#### 3 · Tráfico ICMP

El tráfico **ICMP no se incluye** en los análisis: no habrá registros.

**Overly permissive rule insights**: detectan reglas _allow_ **no utilizadas**, reglas _allow_ con **atributos no utilizados** y reglas _allow_ cuyos atributos podrían estar **definidos de forma demasiado amplia**.

Para ver detalles hay que habilitar los **logs de las reglas de firewall**. Si quieres evitar costes de almacenamiento, puedes **deshabilitar los campos de metadatos** al expandir los detalles del registro.

upd Las **reglas de firewall de VPC** se están sustituyendo en la práctica por **políticas de Cloud NGFW** (jerárquicas, de red globales/regionales). Firewall Insights sigue siendo la herramienta para detectar **reglas ensombrecidas** y demasiado permisivas. Network Analyzer pasa a describirse como detección continua de errores de configuración con causa raíz y recomendaciones.

### Monitoreo de red y resolución de errores

Según **DORA** (_DevOps Research and Assessment_; el fuente lo desarrolla como «DevOps Resource and Assessment»), el monitoreo es «el proceso de recolectar, analizar y usar información para el seguimiento de aplicaciones e infraestructura para guiar las decisiones de negocio». Es una **capacidad clave** porque da perspectiva sobre los sistemas y el trabajo.

#### Flujo de troubleshooting por capas ampliación

Ordena el diagnóstico de abajo arriba y descarta capas con la herramienta adecuada. Las herramientas de NIC son las del fuente; el orden por capas es una guía práctica de examen.

**1 · ¿Es Google Cloud o es externo?**Connectivity Test hacia/desde la IP externa. Si la ruta simulada en GCP es correcta, el fallo está fuera (on-prem / otro cloud).

**2 · Capa física / enlace híbrido**Estado de túneles VPN, adjuntos VLAN e Interconnect; sesiones BGP del Cloud Router (alertas en Cloud Monitoring). Performance Dashboard para latencia/pérdida entre zonas.

**3 · Direccionamiento y rutas**Subred correcta, rangos que no se solapan, tabla de rutas y _next hop_ (Network Analyzer y Connectivity Test señalan la ruta aplicada).

**4 · Firewall**Regla de entrada/salida que bloquea (Connectivity Test indica la regla). Firewall Insights + logs de reglas para ver el uso real y reglas ensombrecidas o laxas.

**5 · Servicios de red: DNS, NAT, balanceador**Resolución de nombres, Cloud NAT, estado de _health checks_ y backends; logs del balanceador.

**6 · Aplicación y VM**Servicio escuchando en el puerto, SO/firewall del invitado, métricas y logs de la VM.

#### Síntoma → herramienta

| Síntoma / necesidad | Herramienta | Por qué |
| --- | --- | --- |
| No puedo iniciar sesión (SSH) en una VM Linux | **Connectivity Test** | Muestra si la ruta o una regla de firewall corta el paquete. |
| ¿El fallo es de Google Cloud o de on-premises? | **Connectivity Test** | Aísla en qué lado está la incidencia. |
| Quiero ver cómo se conectan mis recursos y cuánto tráfico fluye | **Network Topology** | Grafo con líneas de comunicación y ancho de banda. |
| Pérdida de paquetes o latencia entre zonas | **Performance Dashboard** | Sondas en los hosts físicos; indica si es problema de red. |
| Reglas de firewall sin uso o demasiado amplias | **Firewall Insights** | Métricas de uso e _overly permissive rule insights_. |
| Detectar errores de configuración y su causa raíz de forma continua | **Network Analyzer** | Análisis continuo disparado por cambios de config. |
| Avisarme cuando algo falle | **Cloud Monitoring** (métricas y alertas) | Notificación automática. |

**Reglas de examen.** «Problemas para conectar / aislar si es GCP o externo» → **Connectivity Test**. «Pérdida de paquetes / latencia entre zonas» → **Performance Dashboard**. «Reglas de firewall no usadas o demasiado permisivas» → **Firewall Insights** (¡con logging activo!). «Configuración errónea detectada automáticamente con recomendación» → **Network Analyzer**. «Tráfico de Cloud SQL, Memorystore o Filestore no aparece» → es una **limitación de Network Topology**, no un fallo de red.

### Cuándo usar qué

| Necesito… | Usa | Ten en cuenta |
| --- | --- | --- |
| Prueba puntual y bajo demanda de una ruta | Connectivity Tests | Simulación; también cubre destinos externos. |
| Vigilancia permanente de la configuración | Network Analyzer | Se ejecuta solo y sugiere la solución. |
| Calidad del transporte (latencia/pérdida) | Performance Dashboard | Entre zonas con VMs; no usa recursos de la VM. |
| Higiene del firewall | Firewall Insights | Requiere logs y habilitar overly permissive. |
| Visión global y ancho de banda | Network Topology | No muestra algunos servicios gestionados. |
| Alertar al equipo | Cloud Monitoring | Métricas + políticas de alerta. |

### Autoevaluación

**Los administradores no pueden iniciar sesión por SSH en una VM Linux de Compute Engine y no sabes si lo bloquea una regla, una ruta o la red corporativa. ¿Qué haces primero?**

Ejecutar un **Connectivity Test** (origen: IP del administrador o VM; destino: la VM; TCP/22). Indica en qué salto o regla se descarta el paquete y ayuda a aislar si el problema está en Google Cloud o fuera (es el ejemplo del propio fuente).
**Has activado Firewall Insights y no aparece ningún resultado sobre reglas permisivas. Enumera las tres causas más probables.**

(1) Las reglas no tienen el **registro** habilitado; (2) no está habilitada la opción **Overly permissive rule insights** (desactivada por defecto); (3) estás revisando tráfico **ICMP**, que no se incluye en los análisis.
**Los usuarios notan lentitud entre dos VMs en zonas distintas. Necesitas saber si la causa es la red de Google o tu aplicación. ¿Qué módulo usas?**

**Performance Dashboard**: muestra latencia y pérdida de paquetes entre zonas medidas con sondas en los hosts físicos, en la misma red que el tráfico real. Si las métricas son normales, el problema probablemente esté en la aplicación o la VM.
**Quieres que alguien te avise cuando un cambio de configuración deje sin conectividad a un servicio, indicando la causa y cómo solucionarlo. ¿Qué herramienta?**

**Network Analyzer**: se ejecuta de forma continua, reacciona a cambios de configuración en tiempo real, identifica la causa principal y recomienda una solución. Las alertas por métricas (p. ej., túnel caído) se crean con Cloud Monitoring.
**En Network Topology no ves tráfico entre tu clúster y Cloud SQL. ¿Es un fallo de la red?**

No necesariamente: Network Topology **no muestra el tráfico hacia o desde algunos servicios gestionados** (Memcache de App Engine, Filestore, Memorystore, Cloud SQL y soluciones de socios/marketplace). Verifica la conectividad con un Connectivity Test.

08

## Networking en GKE

Cómo asigna GKE las IP a nodos, pods y servicios, cómo se protege el plano de control y qué falla cuando se agotan las direcciones. Pregunta habitual del examen PNE.

Correcciones al fuente: el apartado «Crear un clúster en el que se usa una subred personalizada» aparece **vacío**; se completa más abajo marcado como ampliación (no verificado en esta revisión contra la documentación oficial). Se corrige «pro nodo» → «por nodo», «alías» → «alias» y se unifica el formato de los flags de gcloud. En el fuente «--create-subnetwork name=my-subnet-1» es válido tal cual.

### Clúster nativo de la VPC vs. basado en rutas

Se diferencian por **cómo se enruta el tráfico de un pod a otro**: con **IP de alias** → **nativo de la VPC** (VPC-native); con **rutas de Google Cloud** → **basado en rutas** (route-based).

*Nativo de la VPC (rangos secundarios + IP de alias) frente a basado en rutas (/24 por nodo y una ruta por nodo).*

| Aspecto | Nativo de la VPC IP de alias | Basado en rutas route-based |
| --- | --- | --- |
| Enrutamiento pod ↔ pod | IP de alias | Rutas de Google Cloud |
| Rangos | Un rango para pods y **otro** para servicios (secundarios de la subred) | **Un solo** rango para pods y servicios |
| IP de pods por nodo | Configurable (_pods máximos por nodo_) | A cada nodo se le asigna un **/24** para los pods |
| Configuración | Más **manipulable** y flexible | Más rígida |
| Cómo reconocerlo | Rangos de IP de alias en la subred | `next hop` de las rutas = nombre de un nodo del clúster |

**Regla de examen.** «Rangos secundarios / IP de alias / pods máximos por nodo configurables» → **VPC-native**. «El _next hop_ de la ruta es un nodo del clúster» → **basado en rutas**. Para configurar «pods máximos por nodo» hace falta **VPC-native**. ampliación Los clústeres nuevos se crean VPC-native por defecto y es el modelo recomendado.

### Rangos de IP con acceso al plano de control

Aplica a dos casos distintos: crear un clúster con subred **automática** o con una subred **personalizada**.

#### Caso 1 · GKE crea la subred automáticamente

🌐

#### Subred de nodos

Con **acceso privado a Google** habilitado.

🧩

#### Dos rangos secundarios

Uno para **pods** y otro para **servicios**.

🎛️

#### Rango del plano de control

Un rango de IP internas (_opcional en Autopilot_). Es **permanente** y debe ser **único en la VPC**.

\# Crear un clúster privado con subred creada automáticamente
gcloud container clusters create private-cluster-1 \\
  --create-subnetwork name=my-subnet-1 \\
  --enable-master-authorized-networks \\
  --enable-ip-alias \\
  --enable-private-nodes \\
  --master-ipv4-cidr 172.16.0.0/28

\# Autorizar un rango para acceder al extremo público del plano de control
gcloud container clusters update private-cluster-1 \\
  --enable-master-authorized-networks \\
  --master-authorized-networks 203.0.113.0/29

`--enable-master-authorized-networks` restringe el acceso al **extremo público** a los rangos autorizados. Solo tendrán acceso al plano de control:

**Rango principal**de la nueva subred (nodos)

**Rango secundario**usado para los pods

**Rangos autorizados**(p. ej. 203.0.113.0/29)

#### Caso 2 · Subred personalizada ampliación

El fuente deja este apartado vacío. Idea general (no verificado en esta revisión): creas antes la subred con sus **rangos secundarios** (pods y servicios) y los indicas al crear el clúster; sigue siendo necesario el rango `--master-ipv4-cidr` para el plano de control, único en la VPC, y activar el acceso privado a Google en la subred si los nodos son privados.

\# Ampliación (no verificada): clúster VPC-native en subred existente
gcloud container clusters create my-cluster \\
  --enable-ip-alias \\
  --network my-vpc --subnetwork my-subnet \\
  --cluster-secondary-range-name pods-range \\
  --services-secondary-range-name services-range \\
  --enable-private-nodes --master-ipv4-cidr 172.16.0.16/28

### GKE y Cloud Armor

Para proteger una aplicación desplegada en GKE con Cloud Armor, al elegir el **target** hay que indicar que es un **Ingress de GKE**. Después se crea un objeto **BackendConfig** que referencia la política:

apiVersion: cloud.google.com/v1
kind: BackendConfig
metadata:
  name: my-backendconfig
spec:
  securityPolicy:
    name: "cloud-armor-policy-name"

ampliación El BackendConfig se asocia al Service mediante la anotación `cloud.google.com/backend-config`; el Ingress externo de GKE crea un Application Load Balancer, que es donde se aplica Cloud Armor.

upd Cloud Armor tiene hoy dos niveles: **Standard** y **Enterprise** (antes «Managed Protection Plus»; modalidades Annual y Paygo).

### Pods máximos por nodo (GKE estándar)

Este valor determina el **tamaño de los rangos de direcciones IP asignados a los nodos**. Los pods de un nodo reciben direcciones del rango CIDR de ese nodo. GKE usa esa cantidad para decidir si hay capacidad para programar un pod, y solo cuenta los pods asignados al nodo que aún no han finalizado.

#### Solo VPC-native

Solo se pueden configurar los pods máximos por nodo en clústeres nativos de VPC.

#### Límite por direcciones

La creación de nodos está limitada por el número de direcciones disponibles en el rango de pods.

#### Pods del sistema

Al reducir el máximo, cuenta los pods de la carga de trabajo **y los del sistema**.

-   Se configura al **crear el clúster** o un **grupo de nodos**; **no se puede cambiar** después.
-   Si te quedas sin IP de pods, puedes añadir rangos adicionales con **CIDR de varios pods no contiguos**.
-   En `gcloud`: `--default-max-pods-per-node`. **Máximo 256**; si se omite, el valor por defecto es **110**.

| Máx. pods por nodo | CIDR de pods reservado por nodo ampliación |
| --- | --- |
| 8 | /28 |
| 16 | /27 |
| 32 | /26 |
| 64 | /25 |
| 110 (por defecto) | /24 |
| 256 | /23 |

Regla práctica no verificada en esta revisión: GKE reserva aproximadamente el **doble** de direcciones que el máximo de pods para facilitar la rotación de pods. Referencia del fuente: documentación «flexible-pod-cidr» (rangos CIDR para clústeres) en cloud.google.com/kubernetes-engine.

Dimensionamiento: nodos máximos ≈ tamaño del rango de pods ÷ CIDR por nodo. Reducir pods por nodo permite **más nodos** con el mismo rango, pero deja menos pods por nodo (recuerda los pods del sistema).

### Resolución de errores en GKE

⏳

#### Clúster VPC-native atascado en «aprovisionando»

Si el clúster tarda mucho tiempo en el estado de aprovisionamiento, la causa es que **no hay direcciones IP suficientes en el rango de pods**.

-   Revisa el tamaño del rango secundario de pods y los pods máx. por nodo
-   Amplía con CIDR de pods adicionales no contiguos

🛡️

#### Brecha de seguridad: limitar la comunicación entre pods

Hay que configurar una **política de red (NetworkPolicy)** en el clúster de GKE.

-   ampliación Requiere tener habilitada la aplicación de políticas de red (Calico) o Dataplane V2

### Cuándo usar qué

| Necesidad | Elige |
| --- | --- |
| Rangos separados para pods y servicios, y pods por nodo ajustables | Clúster **VPC-native** (IP de alias) |
| Restringir quién llega al extremo público del plano de control | `--enable-master-authorized-networks` + `--master-authorized-networks` |
| Nodos sin IP pública, plano de control con rango interno | `--enable-private-nodes` + `--master-ipv4-cidr` |
| Aplicar Cloud Armor a un servicio de GKE | **Ingress** + **BackendConfig** (`securityPolicy`) |
| Aislar pods tras un incidente de seguridad | **NetworkPolicy** |
| Más nodos con el mismo rango de pods | Reducir `--default-max-pods-per-node` (al crear) o añadir CIDR de pods no contiguos |

**Trampas.** (1) Pods máx. por nodo: **no se cambia** tras crear el clúster/grupo de nodos; por defecto **110**, máx. **256**. (2) El rango del plano de control es **permanente y único** en la VPC. (3) Clúster atascado en aprovisionamiento = **faltan IP de pods**. (4) Basado en rutas: **/24 por nodo** y un solo rango para pods+servicios.

### Autoevaluación

**Al crear un clúster VPC-native, queda durante mucho tiempo en «aprovisionando». ¿Cuál es la causa más probable y cómo la mitigas?**

No hay **IP suficientes en el rango de direcciones de pods**. Mitigación: usar un rango de pods mayor, reducir los pods máximos por nodo al crear o añadir rangos de pods adicionales mediante CIDR de varios pods no contiguos.
**Un grupo de nodos se creó con el máximo por defecto de pods por nodo y ahora quieres reducirlo. ¿Puedes modificarlo?**

No: el valor **no se puede cambiar** tras crear el clúster o el grupo de nodos. Habría que crear un nuevo grupo de nodos con el valor deseado (`--default-max-pods-per-node`; por defecto 110, máximo 256). Además solo es configurable en clústeres VPC-native.
**Tienes que proteger con Cloud Armor una aplicación en GKE. ¿Qué recursos creas?**

La política de Cloud Armor con el target de tipo **Ingress de GKE** y un objeto **BackendConfig** con `spec.securityPolicy.name` apuntando a la política.
**Por una brecha de seguridad debes impedir que los pods se comuniquen libremente entre sí. ¿Qué configuras?**

Una **política de red (NetworkPolicy)** en el clúster de GKE para limitar la comunicación entre pods.
**Al listar las rutas de la VPC ves rutas cuyo next hop es el nombre de varios nodos de un clúster GKE. ¿Qué tipo de clúster es y qué implica para los pods?**

Al listar las rutas de la VPC ves rutas cuyo _next hop_ es el nombre de varios nodos de un clúster GKE. ¿Qué tipo de clúster es y qué implica para los pods?

Es un clúster **basado en rutas**: cada nodo recibe un rango **/24** para sus pods y el clúster usa un único rango para pods y servicios. Un clúster nativo de la VPC usaría IP de alias, con un rango de pods y otro de servicios.
**Tu clúster privado debe ser administrable desde la oficina (203.0.113.0/29) pero no desde internet. ¿Qué haces?**

Habilitar **redes autorizadas del plano de control**: `gcloud container clusters update … --enable-master-authorized-networks --master-authorized-networks 203.0.113.0/29`. Solo el rango principal de la subred, el rango secundario de pods y los rangos autorizados accederán al plano de control.

09

## Anexo: redes heredadas, observabilidad y vocabulario

Piezas sueltas que el examen usa como distractores o como detalle de troubleshooting: legacy networks, IP forwarding, logs, rangos de health checks, URL firmadas, Golden Signals y el glosario de siglas.

**Correcciones al fuente:** «PerKit» → **PerfKit** Benchmarker, «Jija2» → **Jinja2**, «dónd ey» → «dónde y», «par ayudar» → «para ayudar», «habilita» → «habilitar», y el espacio sobrante en «los backends». Las definiciones vacías del vocabulario (MTU, WAN, SD-WAN, BGP, TLS, PoP) se completan abajo y se marcan como ampliación.

### Redes heredadas (Legacy Network)

**Obsoletas:** ya no se pueden crear y muchas funciones nuevas de Google Cloud no las soportan. Buena práctica: usar **redes de VPC**. (Dato no verificado contra documentación oficial en esta guía: tratar como conocimiento general, «no crear redes nuevas de este tipo».)

| Aspecto | Red heredada ❌ | Red de VPC ✅ |
| --- | --- | --- |
| Creación | Ya no se pueden crear | Se pueden crear |
| Rango de IP | Un único rango global, no divisible en subredes | Se divide en subredes |
| Subredes | No existen subredes regionales | Cero o más subredes en cada región |
| Herramientas de red | Ciertas funciones no disponibles | Todas las herramientas de red de Google Cloud |

Si el enunciado habla de una red con **un solo rango global sin subredes** y pide usar funciones modernas → **migrar a una VPC** (no hay opción de «crear otra legacy»).

### IP forwarding (reenvío de IP)

🔀

#### Por defecto: deshabilitado

La VM descarta paquetes cuyo origen/destino no sea su propia IP.

⚙️

#### Nivel de instancia

Se configura por VM; según el fuente se puede habilitar después de crearla editando sus propiedades.

🧭

#### Uso típico

ampliación Appliances de red (NVA, firewall, router) que actúan como siguiente salto de una ruta.

\# ampliación: habilitar al crear la VM
gcloud compute instances create nva-1 --zone=europe-west1-b --can-ip-forward

**No verificado:** la documentación oficial indica que `canIpForward` normalmente se fija en la **creación**; el fuente dice que se puede editar después. Comprueba el comportamiento actual antes de darlo por válido en un examen o en producción.

### Cloud Audit Logs y Cloud Logging

**Cloud Audit Logs**: visibilidad de **quién hizo qué, cuándo y dónde** para toda la actividad de usuarios en GCP. Se integra con herramientas SIEM populares.

#### Categorías de registros de Cloud Logging

☁️

#### Platform Logs

Registros de plataforma: los escriben los servicios de Google Cloud.

🧱

#### Component Logs

Como los de plataforma, pero los generan componentes de software de Google que se ejecutan en tus sistemas.

🔐

#### Security Logs

Responden «¿quién hizo qué, dónde y cuándo?».

-   Cloud Audit Logs
-   Access Transparency

✍️

#### User-written Logs

Los escriben tus aplicaciones y servicios.

-   Ops Agent / Agent Log
-   Cloud Logging API
-   Cloud Logging y librerías de cliente

🌍

#### Multicloud & Hybrid-cloud logs

Registros de otros proveedores cloud y de nubes híbridas.

### Health checks (verificaciones de estado)

Para que funcionen hay que crear una regla de firewall de **entrada (allow)** que permita al tráfico de los sistemas de sondeo de Google llegar a los backends. Sin ella los backends se marcan **unhealthy**.

| Rangos de origen de los sondeos |
| --- |
| `35.191.0.0/16` |
| `130.211.0.0/22` |
| `209.85.152.0/22` |
| `209.85.204.0/22` |

*Sin la regla de entrada, los backends aparecen como no saludables aunque la aplicación funcione.*

**No verificado:** la lista del fuente agrupa los 4 rangos. Según el tipo de balanceador, Google documenta subconjuntos distintos (p. ej. `35.191.0.0/16` y `130.211.0.0/22` en la mayoría; los rangos `209.85.*` para el passthrough externo). Confirma el rango exacto de tu balanceador en la documentación vigente.

### Crear una URL firmada para un bucket

**1 · Crear clave de solicitud firmada**El bucket necesita tener habilitado el acceso a Cloud CDN (backend bucket).

**2 · Añadir la clave**Asociar la clave creada al bucket.

**3 · Dar permisos a la cuenta de servicio de Cloud CDN\***Rol: `objectViewer`.

**4 · Generar la URL firmada**Solo con gcloud (no existe en la consola): `gcloud compute sign-url`.

\# ampliación: ejemplo orientativo de los 4 pasos (sustituye valores)
head -c 16 /dev/urandom | base64 | tr +/ -\_ | tr -d '\\n' > key.txt
gcloud compute backend-buckets add-signed-url-key BACKEND\_BUCKET --key-name=KEY --key-file=key.txt
gcloud storage buckets add-iam-policy-binding gs://BUCKET \\
  --member=serviceAccount:service-PROJECT\_NUMBER@cloud-cdn-fill.iam.gserviceaccount.com \\
  --role=roles/storage.objectViewer
gcloud compute sign-url "https://DOMINIO/objeto" --key-name=KEY --key-file=key.txt --expires-in=30m

\*La cuenta de servicio de Cloud CDN **no aparece** en la lista de cuentas de servicio del proyecto: es propiedad de Cloud CDN, no del proyecto. Referencia: [cloud.google.com/cdn/docs/using-signed-urls](https://cloud.google.com/cdn/docs/using-signed-urls). El ejemplo de comandos es ampliación y no está verificado contra la versión actual de la CLI.

### PerfKit Benchmarker

📊

#### PerfKit Benchmarker

Herramienta **open-source creada por Google** que facilita y acelera las tareas de rendimiento de red y las pruebas (benchmarks). Consulta su documentación y la de **mejores prácticas en el diseño de redes VPC**.

### Señales de observabilidad: Four Golden Signals

Cuatro señales que miden el **rendimiento y la fiabilidad** de los sistemas.

⏱️

#### Latencia (latency)

Cuánto tarda una parte del sistema en devolver un resultado. Afecta directamente a la experiencia del usuario; un cambio puede indicar problemas emergentes o medir mejoras.

**Cómo se mide:**

-   Página de carga de latencia
-   Nº de solicitudes esperando un hilo
-   Duración de la consulta (query duration)
-   Tiempo hasta la primera respuesta
-   Tiempo hasta completar la devolución de datos

🚦

#### Tráfico (traffic)

Cuántas peticiones alcanzan el sistema. La tendencia histórica sirve para **planificar capacidad** y calcular el gasto en infraestructura.

**Cómo se mide:**

-   Peticiones HTTP/s
-   Estático vs dinámico
-   I/Os de red
-   Sesiones concurrentes
-   Transacciones y reintentos por segundo
-   Peticiones y conexiones activas
-   IOPS escritos/leídos

📈

#### Saturación (saturation)

Demanda actual: cómo de lleno está el servicio, centrándose en los **recursos más limitados**.

**Cómo se mide:**

-   % de memoria, de grupo de subprocesos, de caché, de disco y de CPU
-   Cuota de disco y de memoria
-   Conexiones disponibles
-   Nº de usuarios en el sistema

❌

#### Errores (errors)

Eventos que miden fallos u otras incidencias: resultados incorrectos o comportamiento no deseado. Pueden indicar problemas de configuración, capacidad o **violaciones de SLO**.

**Cómo se miden:**

-   Respuestas o contenido incorrectos
-   Códigos HTTP 400/500
-   Peticiones fallidas, excepciones, stack traces
-   Servidores que fallan health checks
-   Conexiones caídas

| Síntoma en el enunciado | Señal | Ejemplo de métrica de red |
| --- | --- | --- |
| «Las páginas tardan más en cargar» | Latencia | Tiempo hasta primera respuesta |
| «Planificar capacidad / coste» | Tráfico | Peticiones/s, conexiones activas |
| «Casi sin recursos / cuota» | Saturación | % CPU, conexiones disponibles |
| «Aumentan los 5xx / health checks fallan» | Errores | Códigos 500, peticiones fallidas |

Memoriza **L-T-S-E**: Latency, Traffic, Saturation, Errors. Los health checks fallidos cuentan como **errores**; el % de uso de un recurso limitado es **saturación**.

### Vocabulario (glosario visual)

📏

#### MTU

**Maximum Transmission Unit** (Unidad Máxima de Transmisión).

ampliación Tamaño máximo de paquete sin fragmentar; en VPC el valor por defecto es 1460 bytes y es configurable.

📄

#### TFTP

**Trivial File Transfer Protocol**: versión básica de FTP para transferir archivos pequeños. Usa **UDP puerto 69**. En Google Cloud se usa detrás de un **network load balancer**.

🌐

#### WAN

**Wide Area Network**.

ampliación Red que conecta sedes geográficamente distantes (p. ej. on-prem ↔ nube).

🛰️

#### SD-WAN

**Software-Defined Wide Area Network**.

ampliación WAN gestionada por software que elige el mejor enlace; en GCP se integra, p. ej., con router appliances de NCC.

🧭

#### BGP

**Border Gateway Protocol**.

ampliación Protocolo de enrutamiento dinámico que usa Cloud Router para intercambiar rutas con Interconnect y VPN.

🔒

#### TLS

**Transport Layer Security**.

ampliación Cifrado de transporte; los balanceadores proxy pueden terminarlo (SSL offload).

📍

#### PoP

**Point of Presence**.

ampliación Punto de presencia de Google en el borde donde se conecta con proveedores e ISP (peering, Interconnect, CDN).

🧩

#### Deployment Manager

Servicio de GCP para automatizar, mediante código, el despliegue de infraestructura. Plantillas con **Jinja2** y **Python**.

actualizado Soporte discontinuado el 1-abr-2026; sustituido por **Infrastructure Manager** (Terraform).

Deployment Manager: dato de la guía hermana (PCA), verificado allí; no se ha vuelto a verificar para esta guía PNE. En ejercicios nuevos de IaC de red, usa **Terraform / Infrastructure Manager**.

### Cuándo usar qué

| Necesidad | Elige |
| --- | --- |
| Quién hizo qué, cuándo y dónde | Cloud Audit Logs (Security Logs) |
| Logs de tu app en una VM | Ops Agent (User-written Logs) |
| Backends «unhealthy» tras crear el balanceador | Regla de firewall ingress allow para rangos de sondeo |
| Acceso temporal a contenido privado vía CDN | URL firmada (`gcloud compute sign-url`) |
| Medir rendimiento de red de forma repetible | PerfKit Benchmarker |
| Una VM debe enrutar tráfico ajeno (appliance) | IP forwarding en la instancia |
| Red sin subredes, un rango global | Legacy: migrar a VPC |

### Autoevaluación

**Acabas de crear un balanceador y todos los backends salen como unhealthy, pero la app responde bien por IP interna. ¿Qué compruebas primero?**

Que exista una regla de firewall de **entrada (allow)** para los rangos de sondeo de Google (`35.191.0.0/16`, `130.211.0.0/22`; y los `209.85.*` según el tipo de balanceador) hacia el puerto del health check. Sin ella los sondeos no llegan.
**Una VM actúa como appliance de firewall y es next hop de una ruta, pero descarta el tráfico en tránsito. ¿Qué falta?**

Habilitar **IP forwarding** en la instancia (deshabilitado por defecto; se configura a nivel de VM). Sin él la VM descarta paquetes que no son para su propia IP.
**Un cliente tiene una red heredada con un único rango global y quiere segmentar por región. ¿Es posible?**

No: las redes heredadas no admiten subredes regionales y ya no se pueden crear. Hay que migrar a una **red de VPC**, que admite cero o más subredes por región.
**Al generar una URL firmada para un backend bucket obtienes 403 aunque la firma es correcta. ¿Qué paso del procedimiento probablemente falta?**

Dar a la **cuenta de servicio de Cloud CDN** el rol `objectViewer` sobre el bucket. Esa cuenta es propiedad de Cloud CDN y no aparece en la lista de cuentas de servicio del proyecto, por lo que hay que concederla por su identificador.
**Los usuarios reportan lentitud y ves que los health checks de varios servidores fallan y suben los 5xx. ¿Qué Golden Signals indican esto?**

**Errores** (5xx, servidores que fallan health checks) y, como consecuencia, probablemente **latencia**. Comprueba además **saturación** (CPU, conexiones disponibles) como causa raíz.
**Necesitas generar una URL firmada desde la consola de Google Cloud. ¿Cómo?**

No se puede: solo con `gcloud compute sign-url` (o librerías/firma propia). La consola no ofrece esta opción.

10

## Chuleta final: decisiones de red rápidas

Repaso de última hora: palabras clave del enunciado → decisión de red.

### Palabras clave → servicio

| Si el enunciado dice… | Piensa en… | Cap. |
| --- | --- | --- |
| Resolver nombres on-prem desde la VPC | Zona de reenvío de Cloud DNS | 02 |
| Resolver nombres de la VPC desde on-prem | Política de servidor DNS entrante | 02 |
| Varias VPC deben consultar los mismos servidores on-prem | Zona de peering de DNS (no hay reenvío transitivo) | 02 |
| Mismo nombre, respuesta distinta dentro y fuera | Split horizon DNS | 02 |
| HTTP/S global con una sola IP anycast y URL map | Application Load Balancer global externo | 03 |
| TCP con terminación en el borde y SSL offload | Proxy Network Load Balancer | 03 |
| Conservar IP de origen, UDP o protocolos no TCP | Passthrough Network Load Balancer | 03 |
| La misma sesión siempre al mismo backend | Afinidad de sesión (cookie / IP de cliente) | 03 |
| Ancho de banda alto y latencia predecible hacia on-prem | Dedicated Interconnect | 04 |
| Sin presencia en una colocation de Google | Partner Interconnect (L2 o L3) | 04 |
| Cifrado por IPsec sobre Internet con SLA 99,99 % | HA VPN (2 túneles/interfaz) | 04 |
| Rutas dinámicas entre VPC y on-prem | Cloud Router (BGP) | 04 |
| Filtrado por FQDN, geolocalización o amenazas | Cloud NGFW Standard | 05 |
| Prevención de intrusiones, filtrado de URL, inspección TLS | Cloud NGFW Enterprise | 05 |
| Solo detectar amenazas (sin bloquear) | Cloud IDS | 01 |
| Evitar exfiltración desde servicios gestionados | VPC Service Controls | 05 |
| WAF y mitigación DDoS en el borde | Cloud Armor (Enterprise para protección avanzada) | 05 |
| VMs sin IP pública con salida a Internet | Cloud NAT | 06 |
| Conectar muchas VPC y sedes en hub-and-spoke | Network Connectivity Center | 06 |
| Cachear contenido estático cerca del usuario | Cloud CDN | 06 |
| Verificar si A llega a B y por qué no | Connectivity Tests (Network Intelligence Center) | 07 |
| Reglas de firewall sin uso o demasiado permisivas | Firewall Insights | 07 |
| Pods con IPs enrutables de la VPC | Clúster GKE nativo de VPC (alias IP) | 08 |

### Árbol de diagnóstico por capas

**1 · ¿Hay ruta?**Connectivity Tests, tabla de rutas, Cloud Router y anuncios BGP

**2 · ¿Lo permite el firewall?**Políticas, reglas implícitas, Firewall Insights, registro de reglas

**3 · ¿Resuelve el nombre?**Zonas, reenvío, peering, metadatos 169.254.169.254

**4 · ¿Está sano el backend?**Health checks, logs del balanceador, afinidad y capacidad

**5 · ¿Es la red o la aplicación?**Performance Dashboard, Monitoring, Trace, Golden Signals

### Reglas de oro

#### 🛡️ Seguridad

-   Prefiere políticas de firewall a reglas de VPC.
-   Etiquetas seguras en lugar de IPs fijas.
-   Prueba VPC-SC en modo dry run antes de aplicar.

#### 🧱 Disponibilidad

-   Dos túneles por interfaz en HA VPN.
-   Cuatro conexiones para el 99,99 % de Interconnect.
-   Balanceadores globales frente a fallos regionales.

#### 💰 Costes y rendimiento

-   Premium Tier para el mejor rendimiento global.
-   Cloud CDN para reducir salida y latencia.
-   Dimensiona rangos IP de subred, pods y NAT con holgura.

### Cambios respecto a los apuntes originales

| Apuntes | Hoy |
| --- | --- |
| Cloud Armor Managed Protection Plus | Cloud Armor Enterprise (Annual o Paygo) |
| Traffic Director / Anthos Service Mesh | Cloud Service Mesh |
| Reglas de firewall de VPC | Cloud NGFW (Essentials, Standard, Enterprise) con políticas jerárquicas y de red |
| HTTP(S) LB, TCP/SSL proxy, LB interno | Application, Proxy Network y Passthrough Network Load Balancer |
| NCC con dos tipos de radios | Radios VPC, VPC de productor, NCC Gateway e híbridos |
| Afinidad: IP de cliente, cookie generada… | Se añade STRONG\_COOKIE\_AFFINITY; el balanceador clásico solo admite tres opciones |
| Deployment Manager | Infrastructure Manager (Terraform) |

### Autoevaluación final

**Dos VPC necesitan resolver los nombres de un DNS on-prem conectado solo a la primera. ¿Cómo?**

Zona de **reenvío** autorizada en la VPC que tiene la conexión y una zona de **peering** en la segunda que apunta a la primera: Cloud DNS no enruta de forma transitiva hacia destinos de reenvío.
**Necesitas 99,99 % de disponibilidad con Dedicated Interconnect en una región. ¿Qué mínimo despliegas?**

**Cuatro conexiones** repartidas en dos combinaciones de instalación y dominio de disponibilidad de borde dentro de un mismo metro, con cuatro adjuntos VLAN.
**El proveedor de Partner Interconnect gestiona BGP por ti. ¿Qué tipo es y qué limitación tiene?**

**Capa 3**. Puedes pre-activar el adjunto, pero no se pasan valores MED, así que no priorizas rutas con ellos.
**Quieres bloquear malware y filtrar URL completas en tráfico de salida de VMs.**

**Cloud NGFW Enterprise** (IDPS, sandbox antimalware, filtrado de URL con inspección TLS). Cloud IDS por sí solo solo detecta.
**Una app tras un balanceador clásico necesita afinidad por cabecera. ¿Es posible?**

No: el Application LB clásico solo admite **NONE, CLIENT\_IP y GENERATED\_COOKIE**. La afinidad por cabecera exige un Application LB global o regional moderno.

### Fuentes y siguientes pasos

-   [Guía oficial del examen PCNE](https://cloud.google.com/learn/certification/guides/cloud-network-engineer)
-   [Elegir un balanceador de carga](https://docs.cloud.google.com/load-balancing/docs/choosing-load-balancer) · [Cloud NGFW](https://docs.cloud.google.com/firewall/docs/about-firewalls)
-   [Network Intelligence Center](https://docs.cloud.google.com/network-intelligence-center/docs/overview) · [SLA de Cloud Interconnect](https://docs.cloud.google.com/network-connectivity/docs/interconnect/sla)
