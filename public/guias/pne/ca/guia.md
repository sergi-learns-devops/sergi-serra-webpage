# Guia visual · Google Cloud Professional Cloud Network Engineer

PROFESSIONAL CLOUD NETWORK ENGINEER

# Guia visual · Google Cloud Professional Cloud Network Engineer

Resum visual i actualitzat del temari de xarxes de Google Cloud, construït a partir dels teus apunts i contrastat amb la documentació oficial. Cada capítol acaba amb preguntes d'escenari d'enginyeria de xarxa.

**2 h**durada

**50–60**preguntes test / multiselecció

**200 USD**taxa d'inscripció

**EN · JA**idiomes de l'examen

00

## L'examen i com utilitzar la guia

Què avalua el PCNE, com es reparteix i com encaixa cada capítol.

Dades contrastades amb la [pàgina oficial de la certificació](https://cloud.google.com/learn/certification/guides/cloud-network-engineer): la **nova versió de l'examen** en anglès és activa des del **24 d'abril de 2026** (reestructurada, amb menys repetició). Els teus apunts originals no incloïen aquesta secció.

### Què avalua l'examen

El Professional Cloud Network Engineer dissenya, implementa i gestiona la infraestructura de xarxa de Google Cloud: arquitectures d'alta disponibilitat, escalables, resilients i segures. Domina VPC, encaminament, balanceig de càrrega, Cloud NAT i Cloud DNS; la connectivitat híbrida i multicloud amb Cloud Interconnect i Cloud VPN; el diagnòstic amb Google Cloud Observability i Network Intelligence Center; i la seguretat de xarxa (Cloud NGFW, tallafocs de VPC, Secure Web Proxy, VPC Service Controls i Cloud Armor).

📐

#### 1\. Dissenyar i planificar la xarxa VPC

Topologia, adreçament, rutes, Shared VPC, peering. ~21 % (oficial)

🧱

#### 2\. Implementar la xarxa VPC

Subxarxes, rutes, tallafocs, accés privat a serveis.

🧩

#### 3\. Serveis de xarxa gestionats

Cloud DNS, balanceig de càrrega, CDN, NAT.

🔗

#### 4\. Interconnectivitat híbrida i multicloud

Interconnect, VPN, Cloud Router, NCC.

📡

#### 5\. Gestionar, monitorar i resoldre problemes

Network Intelligence Center, logs, mètriques.

🛡️

#### 6\. Seguretat de xarxa

Cloud NGFW, VPC-SC, Cloud Armor, Secure Web Proxy.

Només el pes de la secció 1 (~21 %) està confirmat a la guia oficial. Fonts no oficials indiquen aproximadament 20 / 16 / 16 / 14 / 13 % per a les altres cinc; pren-ho com a orientació i confirma el repartiment a la guia vigent.

### Dades pràctiques

| Concepte | Detall |
| --- | --- |
| Durada / format | 2 hores · 50–60 preguntes d'opció múltiple i multiselecció |
| Idiomes | Anglès i japonès |
| Taxa | 200 USD (més impostos si s'apliquen) |
| Experiència recomanada | 3+ anys a la indústria, amb 1+ anys dissenyant i gestionant solucions a Google Cloud |
| Modalitat | En línia amb supervisió remota o en un centre de proves |
| Requisits previs | Cap |

### Mapa de la guia

**01 VPC**rutes, PSA, accés serverless

**02 DNS**zones, reenviament, peering

**03 Balanceig**tipus, afinitat, NEG

**04 Híbrida**Interconnect, VPN, BGP

**05 Seguretat**NGFW, VPC-SC, Armor

**06 Serveis**CDN, NAT, NCC, tiers

**07 Operacions**NIC, monitoratge

**08 GKE**xarxes de clúster

**09 Annex**glossari, health checks

**10 Xuleta**decisions ràpides

### Com llegir els avisos

Regla o trampa típica de l'examen.

Canvi respecte als apunts originals (verificat amb documentació oficial).

Drecera per recordar o decidir.

Error comú o limitació important.

upd marca contingut ampliat o corregit respecte al document original. El que està marcat com a «ampliació» procedeix de coneixement general i no s'ha contrastat amb la documentació oficial; confirma'l abans de donar-lo per vàlid.

01

## Cloud VPC, rutes i accés privat

La VPC és la base de tot l'examen PNE: subxarxes, rutes, registres de xarxa, duplicació de paquets i les quatre maneres d'arribar a serveis sense passar per Internet (PGA, PSC, PSA i Serverless VPC Access).

**Correccions a la font aplicades en aquest capítol:** els flags amb guió llarg (`–region`, `–prefix-length`) s'han escrit com `--region` i `--prefix-length`; s'han corregit errates («trasnsferencia», «pro múltiples», «sientan para la cuota» → «cuentan para la cuota») i el verb que faltava a «las rutas de subred… solo están disponibles para productores como Apigee, Cloud SQL y Cloud TPU». La resta de dades es manté tal qual.

### Rol del Professional Cloud Network Engineer

🛠️

#### Què fa

-   Implementa i administra l'arquitectura de xarxa a Google Cloud.
-   Treballa en equips de xarxes o cloud al costat d'arquitectes que dissenyen la infraestructura.
-   Assegura la implementació amb CLI o consola.

🎯

#### Experiència

-   Almenys 1 any amb Google Cloud.
-   Experiència implementant: VPC, connectivitat híbrida, serveis de xarxa, xarxes en aplicacions i contenidors, i seguretat de xarxa.

🧱

#### Per què importa

Els recursos de xarxa són els més importants perquè la resta de recursos funcionin a GCP. És un tema complex, però de desplegament fàcil.

### GCP en xifres

🌍

#### 34 regions

📍

#### 101 zones

⚡

#### 147 ubicacions de xarxa perimetral

🗺️

#### +200 països i territoris

Són serveis de computació al núvol que el mateix Google utilitza a Gmail, Maps, etc. Tots els serveis de GCP proporcionen eines que compleixen la normativa **PCI DSS** sobre protecció de dades de targetes de pagament. Font: 14-jun-2022

Les xifres (34 regions, 101 zones, 147 PoP) són de juny de 2022 i creixen amb el temps; no s'han reverificat. Per a l'examen no es memoritzen: el que importa és que les **xarxes VPC són globals** i les **subxarxes regionals**.

### Cloud VPC — Virtual Private Cloud

Versió virtual d'una xarxa física, implementada dins de la xarxa de producció de Google mitjançant **Andromeda**. Dona connectivitat a recursos de GCE, GKE, etc. Un projecte pot contenir diverses xarxes VPC. Els projectes nous arrenquen amb una xarxa `default` amb una subxarxa per regió; les regions noves s'afegeixen automàticament.

*VPC global, subxarxes regionals, rutes locals de subxarxa a tota la VPC.*

#### Modes de xarxa

| Mode | Com funciona | Quan |
| --- | --- | --- |
| **Automàtic** | Crea una subxarxa a cada regió; rangs IPv4 d'un conjunt predeterminat fix. **No admet IPv6.** | Proves i xarxes aïllades senzilles. |
| **Personalitzat (custom)** | No crea subxarxes: control total de subxarxes i rangs. Tries regió, rang i tipus de pila (**IPv4, IPv6 o doble pila**). No crea regles de tallafocs per defecte, però sí rutes de subxarxa i la de sortida a Internet. | Recomanat en producció: evita el solapament (_overlapping_). |

-   **MTU per defecte: 1460 bytes.**
-   Es pot passar d'**automàtic a personalitzat**; la conversió és **unidireccional** (custom → auto no existeix).
-   Després de convertir, revisa les crides a l'API i les ordres `gcloud` que fan referència _implícitament_ a subxarxes creades en mode automàtic: han d'apuntar a la subxarxa de manera explícita (p. ex. plantilles de Cloud Deployment Manager, editades a mà).

Enunciat amb «control de rangs IP / evitar solapaments / IPv6» → **VPC en mode personalitzat**. «Tornar a mode automàtic» → **no és possible**. Les xarxes amb peering o VPN no poden tenir rangs solapats.

### Subxarxes a GCP

📐

#### Regles bàsiques

-   Cada subxarxa controla el rang d'IP de les seves instàncies.
-   Són **recursos regionals**: una subxarxa, una regió.
-   Les subxarxes de la mateixa VPC tenen interconnexió entre elles.
-   Mida mínima del rang principal o secundari: **8 IP (/29)**.
-   Rangs IPv4 vàlids (RFC 1918): `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`.

🚫

#### 4 IP inutilitzables per subxarxa

GCP fa servir les **dues primeres** i les **dues últimes** adreces del rang principal.

Exemple /29 = 8 IP → només **4 utilitzables**.

-   **Alta disponibilitat:** crea una segona subxarxa en **una altra regió** perquè l'aplicació continuï disponible si cau la regió principal.
-   **Instàncies de Compute Engine:** la xarxa/subxarxa només s'assigna **abans de crear-les**; després no es poden afegir ni treure subxarxes, només _canviar-les_.

#### Expandir el rang d'una subxarxa

El prefix nou ha de ser **més petit** (rang més gran) que l'original; només es pot ampliar, no reduir.

\# Ampliar rango de la subred (ej. /24 -> /20)
gcloud compute networks subnets expand-ip-range <my-subnet> --region=<region> --prefix-length=X

En una subxarxa creada en **mode automàtic**, el prefix més ampli al qual es pot expandir és **/16**. Si en necessites més, converteix la xarxa a personalitzada.

### Rutes a GCP

Defineixen per on viatja el trànsit d'una instància cap a destinacions dins o fora de la VPC. Una ruta = **un prefix de destinació CIDR + un sol següent salt** (_next hop_). La taula d'encaminament es defineix **a nivell de VPC**; cada instància té un controlador informat de les rutes aplicables i un paquet que surt de la VM va al següent salt de la ruta aplicable segons l'ordre d'encaminament.

#### Tipus de rutes

| Tipus | Destinació | Següent salt | Notes |
| --- | --- | --- | --- |
| Sistema Sortida a Internet | `0.0.0.0/0` (IPv4), `::/0` (IPv6) | `default-internet-gateway` | S'aplica a tota la VPC; es pot **treure o reemplaçar**. |
| Sistema Subxarxa | Rang de la subxarxa | La pròpia xarxa VPC (reenvia a VM i a balancejadors interns) | GCP la crea, l'actualitza i l'elimina en el cicle de vida de la subxarxa. Rutes locals per a tota la VPC. |
| Personalitzada Estàtica | Admet diverses destinacions | Porta d'enllaç predeterminada, instància, IP d'una instància, túnel VPN o balancejador de xarxa de transferència (passthrough) intern | Les crea l'administrador. |
| Personalitzada Dinàmica | Destinacions que no entren en conflicte amb rutes de subxarxa ni estàtiques | Parell d'una sessió BGP en un Cloud Router | S'afegeixen i s'eliminen automàticament segons el que ha après Cloud Router. |
| Peering Ruta de subxarxa | Rang d'una subxarxa en una altra VPC connectada amb VPC Peering | Següent salt a la VPC emparellada | Intercanvi de subxarxes. |
| Peering Estàtica/dinàmica | Rutes estàtiques o dinàmiques a la VPC emparellada | Següent salt a la VPC emparellada | Intercanvi de rutes personalitzades (cal importar/exportar). |

**Ampliació:** quan diverses rutes coincideixen, GCP aplica l'ordre d'encaminament: primer la **coincidència de prefix més llarg** (més específica) i, a igual longitud, la de **menor prioritat numèrica** (per defecte 1000). Les rutes de subxarxa sempre guanyen a les personalitzades que les solapin.

«Una VM sense IP externa no surt a Internet» → falta ruta per defecte, Cloud NAT o IP externa. «Les instàncies amb una etiqueta han de sortir per un appliance» → **ruta estàtica** amb _next hop_ instància i tag de xarxa.

### VPC Flow Logs

Registren una **mostra** de fluxos de xarxa (≈ **1 de cada 10 paquets**, segons la font) enviats i rebuts per VM, inclosos nodes GKE. Usos: monitorar xarxes, detectar intrusions, anàlisi de seguretat en temps real i optimitzar despeses.

✅

#### Propietats

-   Part d'**Andromeda**.
-   S'habiliten **a nivell de subxarxa**; no afegeixen demora ni penalitzen el rendiment.
-   Només protocols **TCP i UDP** (segons la font).
-   Només xarxes VPC, **no xarxes heretades**.
-   Exportació en temps real: amb Pub/Sub s'analitzen amb APIs de streaming.
-   Admeten filtres i VM amb diverses interfícies de xarxa.
-   Entre pods del mateix node GKE: habilitar _visibilitat dins dels nodes_ del clúster.

🔥

#### Interacció amb el tallafocs

-   **Sortida (egress):** es mostreja **abans** de les regles d'egress → apareixen encara que una regla els rebutgi.
-   **Entrada (ingress):** es mostreja **després** de les regles d'ingress → si es denieguen, **no apareixen**.

**VM origen**egress

**Flow Log**mostreig abans del tallafocs de sortida

**Tallafocs egress**pot denegar

**Tallafocs ingress**pot denegar

**Flow Log**mostreig després del tallafocs d'entrada

**VM destinació**

Es veuen a **Cloud Logging** (filtrar entrades `vpc_flows` a Compute Engine, a _Log Name_) i s'exporten a qualsevol destinació que admeti exportació de Cloud Logging.

«Vull saber quin trànsit **entrant** està bloquejant el tallafocs» → els Flow Logs **no** el mostren; usa **Firewall Rules Logging**. «Detectar un host que exfiltra dades» → Flow Logs.

### Firewall Rules Logging

Les regles de tallafocs permeten o deneguen connectivitat cap a/des d'una VM segons una configuració; **sempre estan habilitades** i protegeixen les instàncies sense importar la seva configuració, el SO o si estan iniciades. Els registres permeten auditar, verificar i analitzar-ne els efectes.

-   **Deshabilitats per defecte** en crear una regla; poden generar molts registres i **pujar el cost de Cloud Logging**.
-   Les **regles implícites** no tenen logs ni es poden habilitar. Solució per veure el que es bloqueja: crea una regla de **denegació amb logging habilitat i prioritat inferior (nombre més gran)** a les altres, just abans de la implícita, per obtenir _hits_.
-   Només connexions **TCP i UDP**; per a altres protocols usa **Packet Mirroring**.
-   No suportat a xarxes heretades.

La guia actual de Google recomana **Cloud NGFW** (polítiques de tallafocs: jeràrquiques, de xarxa globals/regionals) enfront de les regles de tallafocs de VPC clàssiques. El logging per regla es manté com a concepte; s'amplia al capítol de seguretat.

### Duplicació de paquets (Packet Mirroring)

Clona el trànsit de les instàncies triades d'una VPC i el reenvia a un col·lector per analitzar-lo. Captura **tot el trànsit**, inclosos **càrregues útils i capçaleres**; es pot limitar a ingress, egress o ambdós.

La duplicació ocorre **a les VM, no a la xarxa**: consumeix **ample de banda addicional** de les VM duplicades.

*La política de duplicació defineix font i destinació (collector).*

#### Recursos necessaris

-   **Política de Packet Mirroring** que especifiqui font i destinació.
-   **Font duplicada:** VM de Compute Engine seleccionades per **subxarxes, etiquetes de xarxa (network tags) o noms d'instància**. (La font pregunta «equival a una regla de tallafocs?»: **no**; només selecciona quin trànsit copiar, no permet ni denega res.)
-   **Instàncies col·lectores** (_collector instances_): grup d'instàncies darrere d'un **balancejador de càrrega intern**.
-   Balancejador de xarxa intern TCP/UDP/SSL (segons la font; avui: **passthrough Network Load Balancer intern**).

Més informació: [Packet Mirroring (docs)](https://cloud.google.com/vpc/docs/packet-mirroring?hl=es-419)

### Private Google Access (PGA)

Permet que les VM **només amb IP interna** arribin a les IP externes de les API i serveis de Google, a través de la infraestructura de producció de Google. No passa per la Internet pública tret que connectis a Google Cloud per una connexió externa. També permet l'accés a IP externes d'**App Engine**, inclosos serveis de tercers basats en App Engine.

-   Les instàncies fan servir la ruta per defecte (`0.0.0.0/0`) per enviar trànsit a les API de Google.
-   Si el **inhabilites**, les VM només envien trànsit dins de la VPC.
-   **No té cap efecte** en instàncies amb IP externa.
-   **PGA per a hosts locals:** accés a API de Google des d'on-prem per Cloud VPN o Cloud Interconnect.

#### Requisits

📋

#### Obligatoris

-   Habilitar PGA **a nivell de subxarxa** en una VPC (les xarxes heretades no ho admeten: no tenen subxarxes).
-   Habilitar prèviament les API de Google que es vagin a utilitzar (totes les API i serveis de Google Cloud ho suporten).
-   Xarxa local connectada a la VPC per **túnels VPN o adjunts de VLAN**.
-   La xarxa local necessita rutes cap als rangs de `private.googleapis.com` o `restricted.googleapis.com`.
-   Crear els registres necessaris a **Cloud DNS** si fas servir aquests dominis, i associar-los a les seves IP.

🔢

#### Si s'accedeix per IPv6

-   Instàncies amb un rang IPv6 **/96**.
-   El programari de la instància ha d'enviar paquets amb origen en una d'aquestes adreces IPv6.
-   Pot ser necessari actualitzar entrades, rutes i regles de tallafocs.

\# Habilitar Private Google Access en una subred (ampliación: comando equivalente a la opción de consola)
gcloud compute networks subnets update <my-subnet> --region=<region> --enable-private-ip-google-access

`restricted.googleapis.com` (199.36.153.4/30) només dona accés a les API compatibles amb **VPC Service Controls**; `private.googleapis.com` (199.36.153.8/30) a totes. _(Ampliació; rangs no verificats a l'MCP.)_

### Opcions d'accés privat: PGA, PSC, PSA i Serverless VPC Access

🔒

#### Private Service Connect (PSC)

Connecta a Google, tercers o serveis propis amb adreçament intern. Pots consumir, produir o publicar serveis amb IP internes.

☁️

#### Serverless VPC Access

Connecta productes serverless a la VPC amb adreces internes (Cloud Run, App Engine estàndard, Cloud Functions → IPv4 internes de la VPC).

🤝

#### Private Services Access (PSA)

Connecta a Google i a serveis de tercers de manera interna i directa a la VPC mitjançant **VPC Network Peering**.

🌐

#### Private Google Access

Les VM sense IP externa arriben a les IP públiques de les API de Google per la ruta per defecte.

**Ampliació (no és a la font):** Serverless VPC Access (connector) continua vigent, però per a noves càrregues de Cloud Run Google recomana **Direct VPC egress** (sense connector); per ampliar amb taules i límits, consulta el capítol de serveis. No verificat a l'MCP.

### Private Service Connect (PSC)

Permet als **consumidors** accedir de manera privada, des de la seva VPC, a serveis administrats i als **productors** allotjar aquests serveis a les seves pròpies VPC i oferir-los amb connexió privada. Exemple: accedir a Cloud SQL amb PSC → tu ets el consumidor i Google el productor. Els consumidors fan servir **les seves pròpies IP internes** (rang dedicat) i el trànsit no surt de Google Cloud.

*Connectivitat unidireccional: el productor no pot iniciar connexions cap al consumidor.*

#### Què admet PSC

-   Serveis allotjats en VPC publicades: **publicats per Google**, **per tercers**, o **dins de l'organització** (consumidor i productor poden ser dues VPC diferents de la mateixa empresa).
-   **API de Google**, com Cloud Storage o BigQuery.

#### Combinat amb un Application Load Balancer HTTP(S)

-   Mapar URL i triar quins serveis estan disponibles per als consumidors.
-   Avaluar sol·licituds i encaminar-les a la VM o servei correcte.
-   Usar **certificats TLS administrats pel client**.
-   Habilitar **residència de dades en trànsit** connectant a **endpoints regionals** de les API de Google des de càrregues de treball en aquesta mateixa regió.

⭐

#### Beneficis generals

-   Tret dels balancejadors externs globals HTTP(S), les connexions fan servir **IP internes**.
-   El trànsit es queda a la **xarxa troncal de Google**: més segur i ràpid que Internet.
-   Configuració simple: rangs interns que tu dónes i gestiona la taula de rutes.

🧑‍💻

#### Per a consumidors

-   Molt escalable: suporta **milers de consumidors**.
-   Accedeixen a VM i serveis de VPC productores des de la seva VPC.
-   Controlen la IP interna usada per connectar a serveis gestionats.
-   No reserven rangs per als backends de serveis consumits: trien la IP de la seva pròpia subxarxa.

🏭

#### Per a productors

-   Poden implementar **multi-tenant** (moltes VPC consumidores).
-   Escalen a tantes VM com necessitin sense demanar més IP al consumidor.
-   No canvien regles de tallafocs basades en rangs de subxarxa del consumidor.

**Seguretat:** tota comunicació entre VPC consumidora i productora l'ha d'iniciar el **consumidor**. El productor no pot iniciar-la. Aquesta connectivitat unidireccional simplifica el tallafocs i redueix el risc de trànsit no desitjat originat al productor.

#### Advertències

-   No es poden crear endpoints PSC a la **mateixa VPC** que el servei publicat al qual accedeixen: només per a serveis publicats en _una altra_ VPC.
-   Les adreces IP **compten per a la quota** del projecte com a adreces IP internes globals.
-   Els endpoints PSC **no són accessibles des de VPC emparellades** (peering): es crea un endpoint PSC al projecte emparellat.

#### Política de connexió a servei (_service connection policy_)

Recurs **regional**. Els seus camps:

| Camp | Què especifica |
| --- | --- |
| Classe de servei (_service class_) | Tipus de servei administrat per al qual és la política. |
| Xarxa de VPC | Abast de la política. |
| Subxarxes | Adreces IP per als endpoints PSC. |
| Límit de connexions | Màxim de connexions PSC que un productor pot crear en aquesta VPC i regió. |

Més informació: [Private Service Connect (docs)](https://cloud.google.com/vpc/docs/private-service-connect?hl=es-419)

### Private Service Access (PSA)

Igual que PSC, permet consumir serveis del productor amb **IPv4 internes**, però la connexió fa servir **VPC Network Peering**; per això **no cal importar ni exportar rutes** per a la ruta de subxarxa cap al productor. Les rutes de subxarxa sense PSA només estan disponibles per a productors com **Apigee, Cloud SQL i Cloud TPU**. Consumidors i productors han d'activar la **Service Networking API** als seus projectes.

*PSA reutilitza VPC Network Peering (no transitiu); els rangs es reserven a la teva VPC.*

#### Advertències

-   Per connectar amb xarxes **on-premises**, cal **exportar les rutes** cap a la VPC del productor.
-   No tots els serveis de Google estan suportats.
-   S'apliquen els **mateixos límits i quotes que VPC Network Peering**.

**Ampliació:** el peering no és transitiu; l'on-prem només arriba al productor si exportes les rutes personalitzades (via _custom route export_) i, a l'altre costat, el productor les importa.

### Serverless VPC Access

Connecta directament a la VPC des d'entorns serverless (**Cloud Run, App Engine i Cloud Functions**), que així envien sol·licituds mitjançant **DNS intern i adreces IP internes**.

🛡️

#### Benefici 1

Les sol·licituds a la VPC **mai s'exposen a Internet**.

⏱️

#### Benefici 2

Menys latència que per Internet.

### Cloud IDS — Intrusion Detection System

Servei administrat que ajuda a detectar cert **malware, spyware, atacs de comandament i control** i altres amenaces basades en xarxa. Funciona creant una xarxa interconnectada (peered) amb **VM duplicades** (Packet Mirroring).

**Realitat vigent:** Cloud IDS (tecnologia Palo Alto Networks) es basa en **Packet Mirroring** cap a una xarxa emparellada gestionada per Google (trànsit nord-sud i est-oest). Només **detecta i alerta**: **no bloqueja ni repara**. Per actuar, fes servir **Cloud NGFW** (nivell Enterprise: IDPS).

### Quan usar què

| Necessitat / enunciat | Tria | Per què |
| --- | --- | --- |
| VM sense IP externa ha de cridar Cloud Storage/BigQuery | **Private Google Access** (subxarxa) | Accés a IP externes de Google sense Internet. |
| On-prem ha de cridar API de Google per VPN/Interconnect | **PGA per a hosts locals** + DNS `private/restricted.googleapis.com` | Rutes i DNS apuntant a aquests rangs. |
| Consumir un servei publicat per un tercer/una altra VPC amb IP pròpia | **Private Service Connect** | Endpoint amb IP interna, unidireccional i sense solapaments. |
| Cloud SQL, Apigee o Cloud TPU per IP privada amb rang reservat | **Private Service Access** | VPC Network Peering gestionat via Service Networking. |
| Cloud Run / App Engine estàndard / Cloud Functions cap a recursos de la VPC | **Serverless VPC Access** | Connector amb IP i DNS interns. |
| Analitzar payload de paquets (IDS, forense) | **Packet Mirroring** | Copia capçaleres i càrrega útil. |
| Veure fluxos, recomptes i detectar patrons sense payload | **VPC Flow Logs** | Mostreig TCP/UDP per subxarxa, sense impacte de rendiment. |
| Auditar quina regla de tallafocs permet o denega | **Firewall Rules Logging** | Per regla (no per a les implícites). |
| Detectar malware i C2 a la xarxa | **Cloud IDS** | Detecció gestionada (no bloqueja). |

**Regles de decisió:** «només IP privades + API de Google» → PGA · «servei de tercer amb IP interna pròpia, el consumidor decideix la IP» → PSC · «Cloud SQL amb rang reservat + peering» → PSA · «serverless a recursos privats» → Serverless VPC Access · «PSC des de VPC emparellada» → no funciona, crea l'endpoint a la VPC emparellada.

### Autoavaluació (escenaris PNE)

**Una VM sense IP externa en una subxarxa nova no aconsegueix parlar amb Cloud Storage. La ruta per defecte 0.0.0.0/0 existeix. Què comproves i habilites?**

Que **Private Google Access** estigui habilitat a **aquesta subxarxa** (és per subxarxa, no per VPC) i que l'API estigui habilitada i hi hagi DNS/ruta cap als dominis de Google. Sense PGA ni Cloud NAT ni IP externa, no hi ha sortida. PGA no afecta les VM amb IP externa.
**Vols convertir una VPC automàtica en custom, i després tornar a auto «per si de cas». És possible i què has de revisar?**

Auto → custom és possible, però **unidireccional**: custom → auto **no**. Després de convertir, revisa scripts, plantilles (p. ex. Deployment Manager) i crides `gcloud`/API que fan referència a subxarxes de manera implícita; han de ser explícites.
**Una subxarxa 10.0.0.0/24 es queda sense adreces. Quina ordre fas servir i quina restricció hi ha?**

`gcloud compute networks subnets expand-ip-range <subred> --region=<r> --prefix-length=X`, amb X menor que 24 (p. ex. 22). Només es pot ampliar. Si la subxarxa va ser creada per una xarxa **automàtica**, el màxim és **/16**. El rang no ha de solapar altres subxarxes de la VPC ni de xarxes connectades.
**L'equip de seguretat vol inspeccionar la càrrega útil del trànsit d'un grup de VM amb un IDS de tercers. Serveixen els Flow Logs?**

No: els Flow Logs només guarden **metadades de fluxos mostrejats** (TCP/UDP). Fes servir **Packet Mirroring**: política amb font (subxarxa/tag/instància) i col·lectors darrere d'un **balancejador intern passthrough**. Tingues en compte l'**ample de banda extra** que consumeixen les VM duplicades. Per a detecció gestionada, **Cloud IDS** (que només alerta).
**Un client vol publicar un servei des de la seva VPC a 300 VPC d'altres equips sense demanar-los rangs IP ni obrir regles de tallafocs cap a ells. PSA o PSC? Quina limitació hi ha si una de les consumidores està emparellada amb una altra VPC?**

**PSC**: model productor/consumidor, escalable a milers de consumidors, IP triada pel consumidor, connexió unidireccional. Limitació: els endpoints PSC **no són accessibles des de VPC emparellades**; la VPC emparellada ha de crear el seu propi endpoint. PSA exigiria peering i rangs reservats i comparteix les quotes del peering.
**Vols veure als logs el trànsit denegat per la regla implícita d'ingress. Com?**

Les regles implícites **no admeten logging**. Crea una regla de **deny** ingress amb **logging habilitat** i **prioritat numèrica més gran** (menor prioritat) que la resta, de manera que capturi el trànsit que hauria caigut a la implícita. Per a protocols diferents de TCP/UDP, fes servir Packet Mirroring.

**Sense verificar a l'MCP:** el mostreig exacte de VPC Flow Logs (≈1 de cada 10 paquets) i que només cobreixin TCP/UDP es mantenen segons la font; les xifres de regions/zones (juny 2022); els rangs de `private/restricted.googleapis.com` i el flag `--enable-private-ip-google-access` són ampliacions de coneixement general; l'estat actual de Serverless VPC Access enfront de Direct VPC egress tampoc no està verificat.

02

## Cloud DNS

Zones públiques i privades, DNSSEC, split horizon, reenviament, polítiques de servidor i peering de DNS: la resolució de noms híbrida és una pregunta recurrent de l'examen PNE.

Correccions a la font: «zoan» → zona, «DNBS» → DNS, «Activer Directory» → Active Directory; «intercambio de tráfico de DNS» = **DNS peering**; el format d'importació per defecte de `gcloud dns record-sets import` és registres YAML (el de zona BIND s'activa amb `--zone-file-format`). El contingut afegit pel redactor va marcat com a ampliació o actualitzat.

### Què és Cloud DNS

Servei DNS **global, resilient i d'alt rendiment** que publica els teus dominis al DNS global de manera rendible, sense administrar servidors ni programari DNS propis. Permet publicar zones i registres.

🌍

#### Zona pública

Visible per a la **Internet pública**. Cloud DNS actua com a servidor autoritatiu.

🔒

#### Zona privada

Visible només des d'**una o més xarxes VPC** que tu especifiquis. Allotja registres que només es veuen a la teva organització.

### Ecosistema DNS a Google Cloud

🏷️

#### DNS intern

Crea automàticament noms DNS per a les **VM i balancejadors interns** de Compute Engine.

🔎

#### Cloud DNS

Zona DNS de baixa latència i alta disponibilitat. Servidor autoritatiu per a zones públiques o privades.

🗂️

#### Managed Service for Microsoft AD

Servei enfortit (_hardened_) i d'alta disponibilitat que executa Microsoft Active Directory, amb controlador de domini.

📣

#### DNS públic de Google

No forma part de Google Cloud: agent de resolució de DNS **obert i recursiu**.

🧾

#### Cloud Domains

Registrador de dominis (_domain registrar_): comprar, transferir i administrar dominis, amb API.

### DNSSEC

Autentica les respostes de cerca de domini: evita que un atacant **manipuli o enverini** les respostes. No xifra ni dona privadesa a les consultes.

Cal habilitar-lo a **tres llocs** per a una protecció completa:

**1\. Zona DNS**En habilitar-lo, Cloud DNS gestiona només la creació i rotació de claus (`DNSKEY`) i signa les dades amb `RRSIG`.

**2\. Registre del TLD**Ha d'existir un registre `DS` que autentiqui el `DNSKEY` de la zona. S'activa al **registrador de dominis**.

**3\. Resolutor**Usar un agent de resolució que **validi les signatures** de dominis signats.

«Respostes DNS falsificades / enverinament de memòria cau» → **DNSSEC**. Si l'enunciat oblida el `DS` al registrador, la cadena de confiança queda trencada encara que la zona estigui signada.

### Tipus de registres suportats

| Tipus | Descripció | Tipus | Descripció |
| --- | --- | --- | --- |
| `A` | Adreça IPv4 | `NAPTR` | Indicador d'autoritat encarregada de l'assignació de noms |
| `AAAA` | Adreça IPv6 | `NS` | Servidor de noms |
| `ALIAS` | Registre d'àlies | `PTR` | Registre de punter (invers) |
| `CAA` | Autorització d'autoritat certificadora | `SOA` | Inici d'autoritat |
| `CNAME` | Nom canònic | `SPF` | Sender Policy Framework |
| `DNSKEY` | Clau DNSSEC d'un altre operador per a transferència segura | `SRV` | Localitzador de serveis |
| `DS` | Empremta digital de la clau DNSSEC per a la zona delegada segura | `SSHFP` | Empremta digital d'SSH per a clients SSH |
| `HTTPS` | Vinculació del servei HTTPS | `SVCB` | Vinculació de servei |
| `IPSECKEY` | Dades de porta d'enllaç de túnel IPsec i claus públiques | `TLSA` | Autenticació de TLS |
| `MX` | Intercanvi de correu | `TXT` | Text |

### Split horizon DNS (horitzó dividit)

Es creen **dues zones per al mateix domini**: una de privada per a la xarxa interna i una altra de pública per a Internet. Mateix nom, **respostes diferents segons qui pregunti**. Exemple: versió de desenvolupament si la consulta ve de la xarxa de desenvolupament; versió de producció si ve d'Internet.

*Split horizon: dues zones per al mateix domini; la visibilitat de la zona privada es limita a les VPC vinculades. (Adreces d'exemple.)*

### Reenviament, polítiques de servidor i peering

Cloud DNS ofereix **zones de reenviament** i **polítiques de servidor** per resoldre noms entre on-premises i Google Cloud, i **zones de peering** entre VPC.

| Mecanisme | Direcció | Per a què |
| --- | --- | --- |
| **Zona de reenviament** | VPC → on-prem (sortint) | Consultar DNS locals per al domini corporatiu. Enfocament preferit. |
| **Política de servidor entrant** | On-prem → VPC | Els hosts locals consulten zones privades de Cloud DNS (IP internes de DNS i zones de peering). |
| **Política de servidor sortint** | VPC → servidors alternatius | Enviar les consultes a _alternative name servers_ (p. ex. per supervisar/filtrar el DNS localment). |
| **Zona de peering** | VPC A → VPC B | Evitar reenviament sortint des de moltes VPC: una VPC centralitza la resolució. |

#### Reenviament sortint (zona de reenviament)

*Les consultes de reenviament surten des de 35.199.192.0/19; el tallafocs local, el servidor DNS i les rutes de retorn ho han de permetre.*

#### Reenviament entrant (política de servidor entrant)

*Perquè l'on-prem resolgui noms de Google Cloud cal una política de servidor entrant (la font indica que només es pot crear amb gcloud).*

#### DNS peering

*Relació unidireccional i amb un únic salt transitiu; no depèn de VPC Network Peering.*

actualitzat **Zones de reenviament**: destinació **tipus 1** (rutes de subxarxa de la VPC), **tipus 2** (rutes dinàmiques o estàtiques personalitzades sense etiquetes de xarxa; típicament on-prem) o **tipus 3** (Internet). Encaminament **estàndard** vs **privat**; fins a **50 destinacions**; la memòria cau de reenviament dura ≤ 60 s (o el TTL si és menor). Les VM han d'usar el servidor de metadades `169.254.169.254`. **No hi ha encaminament transitiu** cap a destinacions de reenviament: fes servir **zones de peering** (unidireccionals, un únic salt transitiu, independents de VPC Network Peering).

actualitzat **Límits**: 1 000 zones de peering per xarxa; resposta UDP màx. 1 440 bytes; 100 000 consultes/10 s per xarxa VPC i zona; 1 política de resposta (RPZ) per xarxa VPC.

### Bones pràctiques

#### Zones privades

-   **VPC Compartida**: allotja totes les zones privades al **projecte host**; així tots els projectes de servei accedeixen als registres vinculats a la VPC Compartida.
-   **Automatitza** la creació de registres perquè els equips fixin els seus en subdominis concrets. Alternativa: descriptors Terraform en un repositori de codi amb pull requests, donant `roles/dns.admin` a un compte de servei al projecte host.
-   **Mínim privilegi** a IAM: evita rols bàsics (donen accés més enllà de Cloud DNS); fes servir els rols específics de DNS.

actualitzat La font cita **Cloud Source Repositories** i **Cloud Deployment Manager** com a exemples: tots dos estan obsolets/en retirada (Deployment Manager sense suport des d'abr-2026; Source Repositories en fi de venda). Fes servir Terraform / Infrastructure Manager i GitHub/GitLab/Secure Source Manager.

#### Reenviament i polítiques de servidor

-   **Zones de reenviament** per consultar servidors locals (enfocament preferit): conserves els noms interns de Compute Engine i les IP públiques es resolen sense salt extra per un servidor local.
-   Si necessites **supervisar o filtrar** el DNS en local → **servidors de noms alternatius**.
-   **Política de servidor entrant** perquè els hosts locals consultin zones privades del projecte (IP internes i zones de peering).

#### Tallafocs i rutes per al trànsit DNS

🧱

#### Tallafocs local

Acceptar consultes de Cloud DNS des de `35.199.192.0/19`, ports **TCP i UDP 53**.

🖥️

#### Servidor DNS local

Configurar-lo per acceptar sol·licituds del rang `35.199.192.0/19`.

🛣️

#### Cloud Router

Afegir un **anunci de ruta** per a `35.199.192.0/19` perquè el trànsit flueixi des d'on-prem a les IP de reenviament.

#### Accedir des d'on-prem a registres a Google Cloud

Cloud DNS només fa servir zones de reenviament per arribar a registres privats en DNS locals. Per al contrari hi ha opcions segons el teu programari DNS:

↪️

#### Reenviament condicional recomanat

El DNS local reenvia zones/subdominis concrets a les IP de reenviament a Google Cloud. Menys complexitat i supervisió centralitzada de totes les sol·licituds als servidors locals.

📮

#### Delegació

Si la zona privada de GCP és **subdomini** de la zona local, delega-la amb entrades `NS`. Els clients parlen directament amb les IP de reenviament; el tallafocs ho ha de permetre.

🚫

#### Transferència de zona

**No suportada** per Cloud DNS: no sincronitza registres amb DNS locals.

**DNS peering cap a servidors locals: no recomanat.** Pot crear problemes de trànsit de retorn: Google Cloud només accepta respostes de servidors DNS si s'encaminen a la **VPC des de la qual es va originar la consulta**.

### Ordres

\# Importar un fichero de zona (registros en YAML) reemplazando todo lo existente
gcloud dns record-sets import <zone-file\_name> --zone=<cloud-dns-zone> --delete-all-existing --replace-origin-ns

\# Importar un fichero en formato de zona BIND
gcloud dns record-sets import <zone-file\_name> --zone-file-format --zone=<cloud-dns-zone>

\# Política de servidor ENTRANTE (on-prem → VPC)
gcloud dns policies create <name> --networks=<vpc-list> --enable-inbound-forwarding

\# Política de servidor SALIENTE (VPC → servidores alternativos)
gcloud dns policies create <name> --networks=<vpc-list> --alternative-name-servers=<alternative-name-servers> --private-alternative-name-servers=<private-alternative-name-servers>

### Quan usar què

| Si l'enunciat diu… | Tria |
| --- | --- |
| Les VM d'una VPC han de resoldre `*.corp.local` allotjat on-prem | Zona de reenviament (tipus 2 si va per VPN/Interconnect) |
| Els servidors on-prem han de resoldre noms de zones privades de Cloud DNS | Política de servidor entrant + reenviament condicional local |
| Moltes VPC, un únic punt de reenviament cap a on-prem | Zona de peering cap a una VPC central amb la zona de reenviament |
| Mateix nom, IP interna vs IP pública | Split horizon (zona privada + pública) |
| Inspeccionar/filtrar tot el DNS en local | Política sortint amb servidors alternatius |
| Evitar suplantació/enverinament de respostes | DNSSEC (zona + DS al registrador + resolutor validador) |
| Sincronitzar zones amb DNS locals per transferència | No és possible: fes servir reenviament condicional o delegació |
| VPC Compartida amb zones privades | Allotjar-les al projecte host |

Regles ràpides: **entrant** = l'on-prem pregunta a GCP; **sortint/zona de reenviament** = GCP pregunta a l'on-prem; **peering** ≠ VPC Network Peering. Rang clau `35.199.192.0/19`: tallafocs + DNS local + anunci a Cloud Router. Si falla la resolució híbrida, comprova aquestes tres coses.

ampliació Ordre de resolució en una VPC (coneixement general, no verificat en el material d'aquesta guia): si hi ha política sortint amb servidors alternatius, aquests tenen prioritat; si no, es tria la zona privada/reenviament/peering amb el **sufix més llarg** que coincideixi; després DNS intern i, finalment, DNS públic. Consulta la documentació oficial abans de basar-te en detalls.

### Autoavaluació

**Les VM d'una VPC no resolen db.corp.example, allotjat en DNS on-premises connectat per Cloud VPN amb BGP. Ja existeix una zona de reenviament. Què comproves?**

Les VM d'una VPC no resolen `db.corp.example`, allotjat en DNS on-premises connectat per Cloud VPN amb BGP. Ja existeix una zona de reenviament. Què comproves?

Que el tallafocs i el DNS locals acceptin consultes des de `35.199.192.0/19` (TCP/UDP 53) i que Cloud Router anunciï aquesta ruta per al retorn. També que la destinació sigui de tipus 2 (abastable per ruta dinàmica) i que les VM facin servir `169.254.169.254`.
**Els servidors on-prem han de resoldre *.gcp.example.com d'una zona privada. Què configures?**

Els servidors on-prem han de resoldre `*.gcp.example.com` d'una zona privada. Què configures?

Una política de servidor DNS amb reenviament entrant a la VPC, i al DNS local un reenviament condicional cap a les IP de reenviament entrant (o delegació `NS` si `gcp.example.com` és subdomini de la zona local). Cloud DNS no admet transferència de zona.
**Quinze VPC de spokes han de resoldre noms on-prem sense crear 15 zones de reenviament. Quin disseny?**

Una VPC central amb la zona de reenviament i zones de peering des de les 15 VPC cap a ella. Recorda: peering unidireccional amb un únic salt transitiu, i no cap a DNS locals directament (problemes de trànsit de retorn).
**Vols que app.example.com retorni IP internes a les VM i la IP pública a Internet. Com?**

Vols que `app.example.com` retorni IP internes a les VM i la IP pública a Internet. Com?

Split horizon: zona pública i zona privada per a `example.com`, aquesta última vinculada a les VPC internes.
**La zona està signada amb DNSSEC, però els resolutors validadors retornen SERVFAIL. Quina és la causa més probable?**

Falta (o és incorrecte) el registre `DS` al TLD via registrador: sense ell no hi ha cadena de confiança. Habilitar DNSSEC a la zona no n'hi ha prou; cal activar-lo al registrador.

**No verificat:** la font diu que la política entrant «solo se puede crear mediante gcloud»; no ho he contrastat amb la documentació actual (la consola podria oferir-ho). Tampoc es va verificar l'ordre de resolució ampliat ni l'ús de Cloud DNS amb Cloud Domains més enllà de la font.

03

## Cloud Load Balancing

Una sola IP davant de molts backends: tipus de balancejador, mapes d'URL, buidatge de connexions, afinitat de sessió, health checks, logs i NEG. És el nucli de «triar el balancejador correcte» a l'examen PNE.

**Correccions a la font** (typos i errors evidents): `CLINET_IP_NO_DESTINATION` → `CLIENT_IP_NO_DESTINATION`; «Netowrk Load Balancerl» → _Network Load Balancer_; «Afinidad de cooke» → _cookie_; «extermos» → _extremos_; «puede varias» → _puede variar_; el flag `–port` (guió llarg) → `--port`; «accesible manera externa» → _accesible de manera externa_. Les dades, límits i ordres es conserven.

### Què és Cloud Load Balancing?

⚖️

#### Servei gestionat i definit per programari

Ubica recursos de GCP darrere d'**una sola adreça IP**, accessible de manera externa o interna a la xarxa VPC.

🛡️

#### Menys risc de rendiment

Reparteix el trànsit entre diverses instàncies de la teva aplicació, cosa que redueix els problemes de rendiment.

🚀

#### A prop de l'usuari

Lliura contingut el més a prop possible dels usuaris; respon a **més d'un milió de consultes per segon**.

### Tipus de balancejador (de la font)

🌍

#### Global Load Balancing

-   **HTTP(S) extern**: trànsit HTTP(S); el més comú per a una web típica. Únic amb **host i path rules**\*.
-   **Proxy SSL**: proxy invers que distribueix trànsit SSL d'Internet a VM de la teva VPC. Dissenyat per a trànsit que **no és HTTP(S)**.
-   **TCP Proxy**: proxy invers per a trànsit TCP d'Internet a VM de la VPC, en ports coneguts concrets (p. ex. SMTP 25).

📍

#### Regional Load Balancing

-   **Network Load Balancer TCP/UDP extern**: regional de _transferència_ (passthrough); reparteix trànsit extern entre VM de la mateixa regió\*\*.
-   **HTTP(S) intern**: capa 7 basat en proxy; executa i escala serveis darrere d'una IP interna. HTTP/HTTPS cap a backends a GCE i GKE.
-   **TCP/UDP intern**: regional, construït sobre la pila de virtualització de xarxa **Andromeda**; reparteix entre VM internes de la mateixa regió en una VPC.

\* El LB fa servir aquestes regles per redirigir peticions a un servei de backend segons el **host i la ruta de l'URL** sol·licitada (p. ex. enviar a un grup d'instàncies o a un altre). També suporta `HEADER_FIELD` com a afinitat de sessió. És l'**únic** tipus que es pot emparellar amb **Cloud CDN**.  
\*\* Aquest tipus de balancejador **no pot usar Internet NEG** com a backend.

upd **Taxonomia actual.** Els noms de la font són els antics. Avui es parla de: **Application Load Balancer** (L7, HTTP/S, proxy), **Proxy Network Load Balancer** (L4 TCP, proxy, SSL offload opcional) i **Passthrough Network Load Balancer** (L4, sense terminar la connexió, DSR; TCP/UDP/ESP/GRE/ICMP). Mode **extern / intern** i àmbit **global, regional, entre regions (cross-region) o clàssic**. Esquemes: `EXTERNAL_MANAGED`, `EXTERNAL`, `INTERNAL_MANAGED`, `INTERNAL` i `EXTERNAL_PASSTHROUGH` (global passthrough extern, en Preview). Els globals/cross-region resisteixen la fallada d'una regió; els regionals viuen en diverses zones d'una regió.

### Taula de tipus: nom de la font ↔ nom actual

| Nom a la font | Nom actual | Capa / mode | Àmbit | Notes clau |
| --- | --- | --- | --- | --- |
| HTTP(S) extern | Application LB extern | L7 · proxy | Global (també regional / clàssic) | Host i path rules; únic compatible amb Cloud CDN; IPv4 i IPv6 (global) |
| Proxy SSL | Proxy Network LB extern (amb SSL) | L4 · proxy | Global | Trànsit SSL no HTTP(S); IPv6 suportat |
| TCP Proxy | Proxy Network LB extern | L4 · proxy | Global | Ports TCP concrets (p. ex. 25); IPv6 suportat; afinitat `NONE` / `CLIENT_IP` |
| Network LB TCP/UDP extern | Passthrough Network LB extern | L4 · passthrough | Regional | Mateixa regió; **sense Internet NEG**; health check heretat si fa servir target pool |
| HTTP(S) intern | Application LB intern | L7 · proxy | Regional (també cross-region) | IP interna; backends a GCE i GKE; admet afinitat per camp de capçalera |
| TCP/UDP intern | Passthrough Network LB intern | L4 · passthrough | Regional | Basat en Andromeda; afinitat `CLIENT_IP_NO_DESTINATION` disponible |
| TCP Proxy (intern) | Proxy Network LB intern | L4 · proxy | Regional | Apareix a la llista de logs de la font |

### Arbre de decisió: quin balancejador trio?

*Arbre de decisió de balancejador. Arbre construït a partir de la font i de la taxonomia actual (ampliació en el que està marcat com a «actual»).*

**1 · Protocol**HTTP(S) / TCP-SSL / UDP-altres

**2 · Origen**Internet (extern) o VPC (intern)

**3 · Abast**Diverses regions → global; una regió → regional

**4 · Extres**Host/path, CDN, afinitat, IPv6

### Global vs regional · intern vs extern

🌍

#### Global

Fes-lo servir quan els backends estiguin en **diverses regions**, els usuaris necessitin accés a les mateixes aplicacions i contingut, i es doni accés mitjançant **una sola IP anycast**. Disponible amb **IPv4 i IPv6**.

📍

#### Regional

Fes-lo servir quan els backends estiguin en **una regió**. A la font: només IPv4 i **nivell de servei de xarxa Estàndard**.

🏠

#### Intern

Distribueix el trànsit a instàncies **dins de GCP**.

🌐

#### Extern

Distribueix el trànsit procedent d'**Internet** cap a la VPC de GCP. Requereix el nivell **Premium** dels nivells de servei de xarxa (segons la font).

**No verificat.** Les frases de la font «regional solo IPv4 / nivel Estándar» i «externo requiere Premium» són generalitzacions antigues: els balancejadors externs regionals i clàssics admeten Estàndard, i avui hi ha més combinacions. Es conserven per a l'examen segons la font; confirma-ho amb la documentació actual abans de dimensionar un disseny real.

### IPv6 en balancejadors de proxy

Google Cloud admet IPv6 en aquests balancejadors de proxy:

#### Global External HTTPS LB

#### External SSL Proxy LB

#### External TCP Proxy LB

### Mapes d'URL

Als LB externs (globals, regionals i clàssics) i interns es configuren **mapes d'URL**: conjunts de regles que encaminen sol·licituds HTTPS entrants a **serveis de backend o buckets** específics. Un mapa d'URL **mínim** coincideix amb totes les rutes de sol·licituds entrants.

Sol·licitud HTTPS

⬇

Mapa d'URL (host rule + path rule)

⬇

/api → servei de backend A (MIG)

/static → backend bucket

la resta → servei per defecte

### Draining Connections — Buidatge de connexions

**La VM es retira**del grup d'instàncies

**Timeout de buidatge**0 – 3600 s

**Connexions en curs**acaben amb normalitat

**Fi del termini**es tanquen les que quedin

Garanteix que les sol·licituds existents en curs tinguin temps per completar-se quan es treu una VM d'un grup d'instàncies. Es configura el _connection draining timeout_ al **servei de backend** (entre **0 i 3600 s**). El procés l'executa el balancejador al servei de backend.

Escenari típic: «en fer rolling update o autoscaling in es tallen peticions llargues» → **augmenta el connection draining timeout** (màx. 3600 s) al servei de backend.

### Affinity Session — Afinitat de sessió

Controla com el LB selecciona backends per a **connexions noves** de manera predictible, **sempre que la quantitat de backends en bon estat es mantingui constant**. Útil perquè diverses sol·licituds d'un usuari vagin al mateix backend o extrem. Els LB de Google Cloud ofereixen afinitat de **millor esforç** (best effort).

| Tipus (valor) | Què fa | On / condicions |
| --- | --- | --- |
| IP de client sense afinitat de destinació  
`CLIENT_IP_NO_DESTINATION` | Mateixa IP d'origen del client → mateixa instància de backend. | Només **balancejadors de xarxa de transferència interns**. |
| Afinitat d'IP de client  
`CLIENT_IP` | Mateixa IP de client → mateixa instància de backend. | Tots els LB de Google Cloud que fan servir serveis de backend. |
| Galeta generada  
`GENERATED_COOKIE` | El LB emet una galeta (cookie) a la primera sol·licitud; cada sol·licitud amb aquesta galeta va a la mateixa VM o extrem. | Application LB (incl. clàssic). |
| Camp de capçalera  
`HEADER_FIELD` | Hash pel valor d'una capçalera HTTP. | **Traffic Director** i **Application LB interns** amb: política de localitat `RING_HASH` o `MAGLEV` i `consistentHash` del servei de backend amb `httpHeaderName`. |
| Galeta HTTP  
`HTTP_COOKIE` | Encamina a extrems de VM d'un **NEG** segons la galeta HTTP indicada; si el client no l'envia, el proxy la genera i la retorna a `Set-Cookie`. | Backends NEG. |

upd **Opcions vigents** a Application LB global/regional extern i intern: `NONE` (per defecte, hash de 5 tuples), `CLIENT_IP`, `GENERATED_COOKIE`, `HEADER_FIELD`, `HTTP_COOKIE` i `STRONG_COOKIE_AFFINITY` (galeta amb estat). **Application LB clàssic: només `NONE`, `CLIENT_IP`, `GENERATED_COOKIE`.** Proxy Network LB extern: `NONE` i `CLIENT_IP` (hash de 2 tuples). Passthrough intern: temps d'inactivitat del seguiment de connexió de **10 min a 16 h** (`connectionTrackingPolicy.idleTimeoutSec`, només amb afinitat menor que 5 tuples).

«Un usuari ha de tornar al mateix backend» → afinitat de sessió. «Darrere de NAT/proxy molts usuaris comparteixen IP» → evita `CLIENT_IP` i fes servir galeta. «Afinitat en un LB de xarxa intern ignorant la IP de destinació» → `CLIENT_IP_NO_DESTINATION`. És de **millor esforç**: si canvia el nombre de backends sans, es pot perdre.

### Health checks i balancejadors

Els **network load balancers basats en target pool** requereixen **health checks heretats (legacy)**, que fan servir el protocol **HTTP** encara que el target pool suporti TCP o UDP. Has d'executar un **servidor HTTP** a les VM del grup d'instàncies perquè responguin a les comprovacions.

\# Crear un health check heredado (HTTP)
gcloud compute http-health-checks create <name> --check-interval=<check-interval> --healthy-threshold=<healthy-threshold> --port=<port> --timeout=<timeout> --unhealthy-threshold=<unhealthy-threshold>

Més informació: [referència de Cloud SDK per a http-health-checks create](https://cloud.google.com/sdk/gcloud/reference/compute/http-health-checks/create).

### Load Balancer Logs

Diversos LB de Google Cloud suporten **Cloud Monitoring** i **Cloud Logging** per analitzar i depurar el trànsit d'usuari. El tipus i els camps de registre varien segons el tipus de balancejador. Suportats:

#### Application LB HTTP/S

Intern i extern.

#### Network LB TCP/UDP

Intern i extern.

#### SSL Proxy i TCP Proxy

Extern.

#### TCP Proxy

Intern.

-   **Network LB**: el _per-connection logging_ informa de com s'encamina cada connexió als serveis de backend.
-   **HTTP/S extern amb backend buckets**: els registres s'habiliten **automàticament i no es poden deshabilitar** (segons la font).
-   Els registres es poden veure i **exportar a Cloud Storage, BigQuery o Pub/Sub** per analitzar-los.

### NEG — Network Endpoint Group

Objecte de configuració que especifica un **grup d'extrems o serveis de backend**.

-   **Cas pràctic**: implementació de serveis de contenidors; permet distribuir el trànsit de manera detallada a les aplicacions de les instàncies de backend.
-   Es fan servir com a backends d'alguns LB i amb **Traffic Director**.
-   Els **NEG regionals no són un backend vàlid** per als LB d'aplicacions HTTP(S) externs (segons la font).
-   El Network LB extern (regional) **no admet Internet NEG**.

Més informació: [cloud.google.com/load-balancing/docs/negs](https://cloud.google.com/load-balancing/docs/negs)

**No verificat / possible imprecisió de la font.** «NEG regionals no vàlids per a HTTP(S) extern» contradiu l'ús habitual de NEG serverless (regionals) i de zonals/Internet NEG amb l'Application LB global extern. Es deixa com a la font; convé comprovar-ho amb la documentació de NEG abans de contestar amb certesa.

### Quan usar què

| Si l'enunciat diu… | Tria | Per què |
| --- | --- | --- |
| Web amb rutes `/api` i `/img`, CDN, WAF | Application LB extern global | Host/path rules, únic amb Cloud CDN, IPv6, anycast |
| Trànsit SSL no HTTP, global | Proxy Network LB (SSL Proxy) | Terminació SSL, L4, IP anycast |
| SMTP o un altre TCP en port concret, global | Proxy Network LB (TCP Proxy) | Proxy invers TCP |
| UDP / conservar IP origen / mateixa regió | Passthrough Network LB extern | Transferència, regional, sense Internet NEG |
| Microserveis interns HTTP(S) darrere d'una IP privada | Application LB intern | L7 proxy, GCE i GKE |
| TCP/UDP intern entre capes d'una VPC | Passthrough Network LB intern | Andromeda; afinitat `CLIENT_IP_NO_DESTINATION` |
| Afinitat per capçalera HTTP | Application LB intern / Traffic Director amb `RING_HASH` o `MAGLEV` | Requereix `consistentHash` + `httpHeaderName` |

Dreceres: **host/path o Cloud CDN → HTTP(S) extern**; **no HTTP + global → TCP/SSL Proxy**; **UDP o mateixa regió → Network LB de transferència**; **retirar VM sense tallar peticions → connection draining (0–3600 s)**; **target pool → health check heretat HTTP**.

### Autoavaluació (escenaris d'enginyeria de xarxa)

**Una aplicació web té backends als EUA i a Europa, i es vol una sola IP pública amb encaminament per /video i /img i memòria cau a la vora. Quin balancejador?**

Una aplicació web té backends als EUA i a Europa, i es vol una sola IP pública amb encaminament per `/video` i `/img` i memòria cau a la vora. Quin balancejador?

**HTTP(S) extern global (Application LB extern)**: IP anycast, host/path rules i és l'únic que s'emparella amb Cloud CDN.
**Un servei SMTP (port 25) per a clients d'Internet en diverses regions ha de sortir per una sola IP. Quina opció quadra?**

**TCP Proxy (Proxy Network LB extern global)**: dissenyat per a TCP en ports coneguts com SMTP 25; admet IPv6.
**En escalar cap a dins un MIG es tallen descàrregues de 20 min. Què ajustes i amb quin límit?**

El **connection draining timeout** del servei de backend, entre **0 i 3600 s**; 20 min = 1200 s, dins del rang.
**Els usuaris d'una oficina comparteixen una IP de sortida NAT i tots acaben al mateix backend amb CLIENT_IP. Què canvies?**

Els usuaris d'una oficina comparteixen una IP de sortida NAT i tots acaben al mateix backend amb `CLIENT_IP`. Què canvies?

Tots comparteixen una IP de client, així que el hash els envia al mateix backend. Fes servir **afinitat de galeta generada** (o galeta HTTP / per capçalera si el LB ho permet) per distingir sessions. Recorda que és de millor esforç.
**Un LB de xarxa basat en target pool marca totes les VM com a no sanes encara que accepten TCP. Què comproves?**

Aquests LB requereixen **health checks heretats HTTP**: les VM han d'executar un **servidor HTTP** que respongui a la verificació (`gcloud compute http-health-checks create …`). Un check TCP no s'aplica.
**Vols afinitat per una capçalera HTTP en un LB intern. Quines condicions s'han de donar?**

Application LB intern (o Traffic Director) amb política de localitat `RING_HASH` o `MAGLEV` i `consistentHash` del servei de backend amb `httpHeaderName`.

04

## Connectivitat híbrida i multicloud

Peering, Cloud Interconnect (Dedicated, Partner, Cross-Cloud), Cloud VPN, Cloud Router/BGP i IAP: quin triar, com s'arriba al 99,99 % i com s'encamina. És l'objectiu 4 de l'examen PNE.

**Correccions a la font.** «menos de 50 Gbps» a Partner Interconnect és en realitat **50 Mbps**; el flag d'IAP és `--local-host-port=localhost:<puerto>` (la font posava «:»); «activo-activo(activo-pasivo.» i «pro completo»/«provar» eren errates. S'ha completat «las rangos IP» i s'ha aclarit que Classic VPN i les xarxes heretades estan obsoletes (vegeu avisos d'actualització).

🤝

#### Peering

Direct / Carrier: accés a Google Workspace i APIs de Google, **no** a recursos de VPC.

🔌

#### Interconnect

Dedicated, Partner i Cross-Cloud. Privat, sense Internet. SLA 99,9 % o 99,99 %.

🔐

#### Cloud VPN

IPsec sobre Internet. HA VPN 99,99 %; clàssica 99,9 %.

🧭

#### Cloud Router

BGP gestionat: intercanvia rutes dinàmiques amb l'on-prem.

### Serveis de peering (intercanvi de trànsit)

El _peering_ interconnecta dues xarxes separades perquè intercanviïn trànsit (per exemple, GCP amb la xarxa privada o el centre de dades d'una empresa). Hi ha dues solucions:

📡

#### Direct Peering

-   Connexió dedicada entre la teva xarxa privada i la **xarxa perimetral** de Google.
-   Només per a **Google Workspace i APIs de Google**.
-   **No** serveix per accedir a recursos de computació de GCP.

🏢

#### Carrier Peering

-   A través d'un proveïdor de serveis (p. ex. Verizon).
-   Accés a aplicacions de Google per a serveis de xarxa empresarial; més disponibilitat i menor latència.
-   Es fa servir per seguretat per exposar a Internet pública només una part de la xarxa.

**Ampliació / estat vigent:** Direct i Carrier Peering són opcions de _peering_ de vora, diferents de Cloud Interconnect. Si l'enunciat exigeix arribar a **recursos de VPC** per una connexió privada, la resposta és Interconnect o VPN, no peering. (Dada d'estat vigent d'aquests productes no verificada a l'MCP; es manté el que diu la font.)

### Cloud Interconnect: la família

Connexions de nivell empresarial a GCP. El trànsit no passa per Internet pública i pot ser més rendible que pagar més ample de banda d'Internet.

| Modalitat | Què és | Capacitat | Requisit clau |
| --- | --- | --- | --- |
| **Dedicated Interconnect** | Connexió física directa entre Google i la teva xarxa local. | Circuits de 10 Gbps o 100 Gbps (no es poden barrejar en una connexió). Màx. 8×10 Gbps = 80 Gbps o 2×100 Gbps = 200 Gbps. Adjunts VLAN: màx. 16. | La teva xarxa a ≤ 10 km d'una instal·lació de colocació de Google. |
| **Partner Interconnect** | Connectivitat mitjançant un proveïdor de serveis amb connexió física a Google. | Des de 50 Mbps. | No tens presència física en una colocació de Google. |
| **Cross-Cloud Interconnect** | Connexió física dedicada entre Google i un altre proveïdor de núvol (AWS, Azure, OCI, Alibaba Cloud). | 10 Gbps o 100 Gbps. | Estratègia multinúvol. |

### Dedicated Interconnect

#### Requisits tècnics on-prem

-   Fibra **single-mode**
-   **VLAN 802.1Q**
-   **BGP**
-   OSPF **no** és un requisit tècnic

#### Capacitat

-   Adjunt per defecte: 10 Gbps (màxim 20 o 50 Gbps).
-   Es fa servir per a problemes de latència.
-   Si necessites < 10 Gbps → **Partner Interconnect**.

#### Disaster Recovery

Fes servir Dedicated Interconnect **amb Cloud VPN HA** com a suport si la primera falla.

#### Aprovisionament pas a pas

**1\. Demanar**Consola de Google Cloud. Google envia el **LOA-CFA** (Letter of Authorization and Connecting Facility Assignment); també es pot descarregar.

**2\. LOA-CFA al proveïdor**Perquè completi la connexió física.

**3\. Proves**Google envia IP per provar els nivells de llum de cada circuit; després IP per provar la connectivitat, que s'apliquen als Cloud Routers.

**4\. VLAN + BGP**Crear adjunts de VLAN i sessions BGP.

**5\. Router on-prem**Configurar sessions BGP contra el Cloud Router.

### Topologies d'alta disponibilitat (SLA)

**Què diu la font i què s'ha verificat.** La font descriu el 99,99 % amb 4 adjunts VLAN en dues àrees metropolitanes i 2 Cloud Routers en dues regions. La documentació vigent distingeix: **99,99 %** en multiregió (4 connexions, 2 parells redundants en 2 regions; cada parell a la mateixa àrea metropolitana però en diferents _edge availability domains_; 4 adjunts VLAN; VPC amb enrutament dinàmic **global**) o en una sola regió (4 connexions Dedicated en 2 combinacions instal·lació/domini d'un metro, grup d'interconnexió `PRODUCTION_CRITICAL`, 4 adjunts a la regió del metro). **99,9 %**: 2 connexions redundants en una regió, en dos dominis de disponibilitat de vora del mateix metro.

*99,99 % multiregió: 4 connexions (2 parells), 4 adjunts VLAN, 2 Cloud Routers en 2 regions i enrutament dinàmic global a la VPC.*
*99,9 %: 2 connexions redundants en una regió, en dos dominis de disponibilitat de vora (EAD) del mateix metro.*

| SLA | Connexions | Adjunts VLAN / Cloud Routers | Notes |
| --- | --- | --- | --- |
| 99,99 % multiregió | 4 (2 parells en 2 regions; cada parell en un metro, en EAD diferents) | 4 adjunts; ≥ 2 Cloud Routers en 2 regions (2 adjunts per Cloud Router) | Enrutament dinàmic de la VPC = **global** |
| 99,99 % una regió | 4 Dedicated en 2 combinacions instal·lació/domini d'un metro | 4 adjunts a la regió del metro | Grup d'interconnexió `PRODUCTION_CRITICAL` |
| 99,9 % | 2 redundants, 2 EAD del mateix metro | Una regió | També és el mínim per a Cross-Cloud Interconnect |

Per a l'SLA 99,99 % d'**HA VPN**, el Cloud Router de la sessió BGP **no** ha de gestionar alhora una sessió d'un adjunt Partner Interconnect (vegeu més avall).

#### Escenari clàssic: Interconnect de 100 Gbps que només rendeix la meitat

Després d'aprovisionar una interconnexió dedicada de 100 Gbps i els seus adjunts de VLAN, l'ample de banda real arriba només a la meitat. La font indica com a solució crear **un segon adjunt de VLAN de 50 Gbps a la mateixa regió que el primer** i configurar el router on-premises per anunciar rutes amb el **mateix valor MED** (així el trànsit es reparteix per ECMP entre tots dos adjunts).

La xifra de capacitat d'adjunts i aquesta solució són tal com apareixen a la font; no s'han verificat a l'MCP (**no verificat**).

### Partner Interconnect: capa 2 vs capa 3

Proporciona connectivitat entre la teva xarxa local i la VPC mitjançant un proveïdor compatible. Un cop establerta la connectivitat amb el proveïdor, li demanes una interconnexió de partner i, en aprovisionar-la, ja pots passar trànsit a través de la seva xarxa. Mida mínima: **50 Mbps** (si en necessites menys, considera Cloud VPN).

| Aspecte | Capa 2 (L2) | Capa 3 (L3) |
| --- | --- | --- |
| Qui configura BGP | **Tu**: sessió BGP entre els teus routers i cada Cloud Router, per cada adjunt VLAN. T'encarregues també de les IP. | El **proveïdor** estableix BGP entre els seus routers i els Cloud Routers. No hi ha BGP al teu router local. |
| Paper del proveïdor | Configura l'adjunt VLAN i et dona la informació de configuració BGP. | Google i el proveïdor automatitzen la configuració BGP. |
| Preactivació de l'adjunt | No | Sí (s'activa tan bon punt el configura el proveïdor) |
| MED | Admès: pots prioritzar rutes | **No** es passen valors MED |
| Quan | Vols controlar BGP i l'enrutament | No vols trànsit per Internet ni administrar la connexió i les sessions BGP |

«No vull gestionar BGP ni que el trànsit passi per Internet» → **Partner Interconnect L3**. «Necessito controlar prioritats amb MED» → **L2** (o Dedicated). «Necessito < 50 Mbps» → Cloud VPN.

### Cross-Cloud Interconnect

☁️

#### Proveïdors compatibles

-   Amazon Web Services (AWS)
-   Microsoft Azure
-   Oracle Cloud Infrastructure (OCI)
-   Alibaba Cloud

Mides: **10 Gbps** i **100 Gbps**.

⚠️

#### SLA i suport

-   Mínim **2 connexions** (primària + redundant), cadascuna en un **EAD** diferent d'una àrea metropolitana → **99,9 %**.
-   Google **no garanteix** l'uptime de l'altre proveïdor ni obre tiquets de suport per tu.

**Ampliació:** Cross-Cloud Interconnect connecta amb un altre proveïdor de núvol mitjançant un router extern; Google dona suport a la connexió fins al punt on s'arriba a la xarxa de l'altre proveïdor.

### Seguretat i permisos d'Interconnect

🛡️

#### MACsec for Cloud Interconnect

-   **Dedicated:** xifra entre el router perimetral de Google i el router on-prem.
-   **Partner:** xifra entre el router perimetral de Google i el router perimetral del proveïdor.
-   **No** xifra el trànsit dins de Google.
-   Bona pràctica: combinar-lo amb **IPsec i TLS**.

🔑

#### Permisos

Principi de **mínim privilegi**: crea un **rol personalitzat** amb els permisos `compute.interconnect*`.

### Cloud VPN

Protegeix el trànsit entre la VPC i un altre punt mitjançant **IPsec**: una passarel·la xifra i l'altra desxifra. Garanteix que les dades que vénen d'Internet pública estiguin protegides abans d'arribar a GCP, i també permet connectar dues instàncies de Cloud VPN entre elles.

-   Admet **ECMP** mentre el túnel estigui disponible.
-   MTU recomanada per a la passarel·la remota (peer VPN gateway): **1460**.
-   SLA general indicat a la font: **99,9 %** (la HA VPN puja a 99,99 % amb la configuració correcta).
-   Components: **Cloud VPN Gateway**, **Cloud Router**, **Peer Gateway**.

📝

#### Registres

Cloud Logging desa els registres de Cloud VPN només **30 dies**. Per conservar-los més temps, exporta'ls a **Pub/Sub** o **BigQuery**.

📈

#### Monitoratge

Per comptar túnels establerts, la mètrica és `tunnel_established`.

#### VPN clàssica

Una única interfície i una única IP externa; túnels amb enrutament dinàmic (BGP) o estàtic (basat en rutes o en polítiques). SLA **99,9 %**.

**Obsolescència:** la font indica que certes funcions de la VPN clàssica deixaven d'estar disponibles el **31-mar-2022**. Tracta-la com a llegada i prefereix **HA VPN** (la comparació amb l'actualitat no s'ha verificat a l'MCP; coneixement general).

| Tipus d'enrutament (clàssica) | Com funciona |
| --- | --- |
| **BGP (dinàmic)** | No es pot fer servir per a connexions externes a Google Cloud; sí per a programari de passarel·la VPN en instàncies de Compute Engine. |
| **Route-based** | Indiques els rangs IP remots. Per al costat de Google Cloud, el _local traffic selector_ és tot (0.0.0.0/0). |
| **Policy-based** | Indiques rangs IP de Google Cloud i remots; es generen rutes estàtiques cap als rangs remots amb el túnel VPN com a next hop. |

Els **traffic selectors no es poden modificar** un cop creada la VPN. I si converteixes una VPC de **mode automàtic a personalitzat**, cal **esborrar i recrear els túnels** de Cloud VPN.

#### HA VPN

Connecta de manera segura la teva xarxa local amb una VPC mitjançant IPsec **en una sola regió**. SLA **99,99 %**. Funciona **exclusivament amb BGP**.

*99,99 %: almenys un túnel a cada interfície de la passarel·la (0↔0, 1↔1), tots dos gateways a la mateixa regió.*

**Requisits verificats del 99,99 %:** un gateway HA VPN per xarxa VPC (o peer HA), **tots dos a la mateixa regió**; **almenys un túnel a cada interfície** de cada gateway amb interfície 0↔0 i 1↔1; cap gateway Classic VPN; i el Cloud Router de la sessió BGP **no** ha de gestionar alhora una sessió d'un adjunt Partner Interconnect.

#### Actiu/actiu vs actiu/passiu

-   Per defecte, HA VPN és **actiu/actiu**: les rutes de les sessions BGP tenen la mateixa prioritat (ECMP).
-   Per passar a **actiu/passiu**, modifica la **prioritat de ruta anunciada** (_advertised route priority_), que es transmet amb l'atribut BGP **MED** (Multi-Exit Discriminator) i afecta la selecció de la millor ruta.
-   Prioritat: **0–65535**; **0 = la més alta** (menor número = major prioritat). Per defecte: **100**.
-   La prioritat es pot modificar en **túnels de Cloud VPN** i en **adjunts de VLAN**; es veu a la taula _Routes_.
-   Cost regió a regió: valors entre **201 i 9999**, segons distància, latència i altres factors; Google els genera automàticament i **no es poden modificar**.

**ASN.** L'ASN de Google Cloud ha de ser **únic** (no usat per un altre Cloud Router ni a la xarxa on-prem). L'ASN remot ha de ser **el mateix a tots els routers on-prem**: si són diferents, el trànsit només s'envia per un túnel; si coincideixen, es pot balancejar (actiu/actiu) o configurar actiu/passiu.

**Migrar de clàssica a HA:** els túnels existents **no es poden migrar**; cal recrear-los, perquè a la clàssica les rutes són estàtiques i a HA són dinàmiques (s'aprenen i s'anuncien via Cloud Router).

#### Taula comparativa: HA VPN vs VPN clàssica

| Funció | HA VPN | VPN clàssica |
| --- | --- | --- |
| SLA | 99,99 % amb dues interfícies i dues IP externes | 99,9 % |
| IP externes i regles de reenviament | IP externes creades des d'un grup; **no** requereix regles de reenviament | Cal crear IP externes i regles de reenviament |
| Enrutament | Dinàmic (BGP) | Estàtic i dinàmic (BGP) |
| Dos túnels a la mateixa passarel·la parell | Compatible | No compatible |
| Recurs API | `vpn-gateway` | `target-vpn-gateway` |

### Cloud Router i BGP

Servei de GCP distribuït i gestionat que fa servir **BGP** per programar **rutes dinàmiques** personalitzades i escala amb el teu trànsit. La font indica que serveix tant per a xarxes heretades com VPC (les heretades són obsoletes, vegeu cap-09). Intercanvia rutes dinàmicament entre la VPC i la xarxa local: els canvis de prefix i de següent salt es propaguen sense rutes estàtiques.

#### Dedicated Interconnect

Serveis BGP.

#### Partner Interconnect

Serveis BGP.

#### HA VPN

Serveis BGP.

#### Router appliance

Part de Network Connectivity Center.

La font afegeix que Cloud Router **pot bloquejar inundacions SYN** (atac mig obert: DDoS que consumeix els recursos de xarxa del servidor). no verificat

#### Conceptes BGP per a l'examen (ampliació)

| Concepte | Què fa |
| --- | --- |
| **Mode d'enrutament dinàmic** | **Regional**: Cloud Router només anuncia/propaga a la seva regió. **Global**: anuncia totes les subxarxes i propaga el que ha après a totes, sigui quina sigui la regió (obligatori a la topologia 99,99 % multiregió). |
| **MED** | Prioritat de la ruta anunciada (0 = millor). Decideix quin enllaç/túnel és principal. A Partner L3 no es transmet. |
| **Custom advertisements** | El Cloud Router anuncia per defecte les subxarxes de la VPC; pots anunciar rangs personalitzats. |
| **AS-path i comunitats** ampliació | Atributs BGP addicionals per influir en la selecció de ruta i etiquetar rutes. |
| **ECMP** | Amb rutes d'igual prioritat es reparteix el trànsit entre els túnels/adjunts disponibles. |

#### Ordres de Cloud Router

\# Anunciar una IP personalizada en una sesión BGP existente
gcloud compute routers update-bgp-peer <cloud-router-name> --peer-name=<peer-name> --set-advertisement-ranges=<ip-range/32>

\# Anunciar una IP personalizada en el Cloud Router
gcloud compute routers update <cloud-router-name> --set-advertisement-ranges=<ip-range/32>

### Arbre de decisió: Interconnect o VPN?

Necessites arribar a Workspace/APIs de Google, no a la VPC?

Sí → Direct / Carrier Peering

No ⬇

Ha d'evitar Internet pública o necessites molt ample de banda / baixa latència?

No → **Cloud VPN** (HA VPN: 99,99 %)

Sí ⬇

Pots arribar a una colocació de Google (≤ 10 km) i necessites ≥ 10 Gbps?

Sí → **Dedicated Interconnect**

No ⬇

Connectes amb un altre núvol?

Sí → **Cross-Cloud Interconnect**

No → **Partner Interconnect** (L2 control BGP / L3 sense BGP; ≥ 50 Mbps)

| Quan usar què | Opció |
| --- | --- |
| Ràpid, barat, xifrat, < 3 Gbps, sense maquinari | **HA VPN** |
| < 50 Mbps | **Cloud VPN** |
| ≥ 10 Gbps, en colocació de Google | **Dedicated Interconnect** |
| Sense presència en colocació, des de 50 Mbps | **Partner Interconnect** |
| Sense BGP a on-prem, sense Internet | **Partner L3** |
| Interconnexió amb AWS/Azure/OCI/Alibaba | **Cross-Cloud Interconnect** |
| DR d'una Interconnect | **HA VPN** com a suport |
| Xifrar L2 a Interconnect | **MACsec** (+ IPsec/TLS) |

La referència «< 3 Gbps» és coneixement general de l'examen (capacitat aproximada per túnel); no apareix a la font ni es va verificar a l'MCP.

**Regles ràpides:** «SLA 99,99 %» a Interconnect → **4 adjunts VLAN**, 2 Cloud Routers en 2 regions, enrutament global; a VPN → **HA VPN** amb 2 interfícies/2 túnels. «Rutes dinàmiques» → Cloud Router. «No canvia l'ASN» → recorda que ha de ser igual als peers on-prem. «Prioritat més alta» → MED/prioritat **0**. «Fibra single-mode, 802.1Q, BGP» (no OSPF) → Dedicated.

### Identity-Aware Proxy (IAP)

Servei global de GCP: capa d'**autorització central** per a operacions HTTPS. Es fa servir també per al **reenviament TCP**: un túnel xifrat per a SSH, RDP i altre trànsit cap a VM **sense IP externa**. Els proxies d'IAP es connecten a la **IP interna principal de nic0** de la VM.

#### Opció 1: regla de tallafoc

-   Permetre el rang `35.235.240.0/20` (IAP) a TCP 22 i 3389.
-   Donar a l'usuari el rol `roles/iap.tunnelResourceAccessor` (Usuari de túnel protegit amb IAP) → accés a totes les instàncies del projecte.

#### Opció 2: pàgina d'IAP

-   A «Recursos SSH i TCP», selecciona les instàncies → panell lateral → **Add principals**.
-   Assigna el rol `roles/iap.tunnelResourceAccessor` a l'usuari o grup.

\# Iniciar un túnel IAP (puerto de instancia: 22 SSH, 3389 RDP)
gcloud compute start-iap-tunnel <instance-name> <instance-port> --local-host-port=localhost:<local-port> --zone=<zone>

A estacions Windows es pot fer servir l'aplicació **IAP Desktop**.

### Autoavaluació (escenaris de xarxa)

**La teva empresa necessita un 99,99 % de disponibilitat a Dedicated Interconnect amb VPC en diverses regions. Què has de desplegar?**

Quatre connexions (dos parells redundants en dues regions, cada parell en un metro i en EAD diferents), 4 adjunts VLAN, Cloud Routers en dues regions amb 2 adjunts cadascun i **enrutament dinàmic global** a la VPC, perquè Cloud Router anunciï i propagui totes les subxarxes sense importar la regió.
**No tens presència en una colocació de Google, no vols gestionar BGP ni passar per Internet i necessites 200 Mbps. Què tries?**

**Partner Interconnect de capa 3**: el proveïdor estableix BGP amb els Cloud Routers, no es configura BGP on-prem i es pot preactivar l'adjunt. (La capa 2 exigiria que gestionessis tu BGP.)
**Vols que HA VPN faci servir un túnel com a principal i un altre com a suport. Com ho fas i amb quin atribut?**

Canvia la **prioritat de ruta anunciada** (0–65535; menor = millor, per defecte 100); es transmet com a **MED**. Amb prioritats iguals seria actiu/actiu (ECMP). L'ASN remot ha de coincidir als routers on-prem.
**Un adjunt VLAN de 100 Gbps només arriba a la meitat de l'ample de banda. Què indica el material que es faci?**

Segons la font: crear un segon adjunt de VLAN (50 Gbps) a la mateixa regió i configurar el router on-prem per anunciar rutes amb el **mateix MED**, de manera que el trànsit es reparteixi entre tots dos adjunts. no verificat
**Necessites SSH a VM sense IP externa sense muntar una VPN. Què fas?**

Fes servir **IAP TCP forwarding**: regla de tallafoc per a `35.235.240.0/20` a TCP 22 (i 3389 per a RDP), rol `roles/iap.tunnelResourceAccessor` a l'usuari i `gcloud compute start-iap-tunnel`; IAP es connecta a la IP interna de nic0.
**Vols xifrar el trànsit de Dedicated Interconnect entre el teu router i el de Google. N'hi ha prou amb MACsec?**

MACsec xifra l'enllaç entre el router de vora de Google i l'on-prem (a Partner, fins al router del proveïdor), però **no** el trànsit dins de Google; per a més seguretat combina'l amb **IPsec i TLS**.

05

## Seguretat de xarxa

Tallafoc (regles de VPC i Cloud NGFW), VPC Service Controls, Shared VPC, VPC Peering i Cloud Armor: el bloc de control de trànsit i de perímetre que més es pregunta a l'objectiu 6 de l'examen PNE.

**Correccions a la font** (el document original no es modifica): «upd» → `udp` a `default-allow-internal`; «Clodu Armor» → Cloud Armor; «accesión» → «acción»; «Managed Protection Plus» → **Cloud Armor Enterprise** (vegeu l'actualització). La resta de dades, xifres i ordres, tal com a la font.

🧱

#### Tallafoc

Regles de VPC i polítiques Cloud NGFW: què entra i surt de cada VM.

🏛️

#### VPC Service Controls

Perímetres de servei a nivell d'organització contra l'exfiltració de dades.

🤝

#### Shared VPC / Peering

Xarxes compartides o emparellades entre projectes i organitzacions.

🛡️

#### Cloud Armor

WAF i protecció DDoS a la vora de Google.

### Accés a VM sense IP pública: IAP Desktop

Si l'estació de treball fa servir **Windows**, es pot fer servir l'aplicació **IAP Desktop** per connectar-se (RDP/SSH) a les VM a través d'IAP.

### Cloud Firewall — regles de tallafoc de VPC

S'apliquen a **un projecte i a una xarxa** determinada. Permeten o rebutgen connexions **cap a o des de** instàncies de VM segons la teva configuració. Les regles **habilitades sempre s'apliquen**: protegeixen les instàncies sense importar la seva configuració ni el seu sistema operatiu, **fins i tot si no s'han iniciat**.

📋

#### Característiques de les regles de VPC

-   Cada regla s'aplica a una connexió **entrant o sortint, però no a totes dues**.
-   IPv4 sempre; **IPv6** a VPC amb aquest protocol habilitat. CIDR (p. ex. `192.168.1.0/24`).
-   Una regla conté rangs **IPv4 o IPv6, però no tots dos**.
-   L'acció de cada regla és **allow** o **deny**; afecta mentre s'apliqui.
-   En crear-la cal triar una **xarxa VPC** (la configuració hi està associada), encara que la regla s'apliqui a nivell d'instància.
-   **No reensambla** paquets TCP fragmentats: només s'aplica al **primer fragment** (conté l'encapçalament TCP).

🏷️

#### Segmentació

-   Es poden fer servir **etiquetes de xarxa (network tags)** i regles de tallafoc per segmentar el trànsit.
-   Xarxes de **mode automàtic**: creen una subxarxa a cada regió automàticament.
-   Xarxes de **mode personalitzat**: comencen sense subxarxes (control total); pot haver-hi **més d'una subxarxa per regió**.

#### Màxim de connexions amb estat per instància

| Tipus de màquina | Quantitat màxima de connexions amb estat |
| --- | --- |
| Màquines de nucli compartit | 130.000 |
| Instàncies amb 1 a 8 vCPU | 130.000 connexions **per vCPU** |
| Instàncies amb més de 8 vCPU | 1.040.000 connexions en total |

#### Regles predeterminades (xarxa per defecte)

| Regla | Dir. | Prioritat | Origen | Acció | Protocol : ports | Descripció |
| --- | --- | --- | --- | --- | --- | --- |
| `default-allow-internal` | ingress | 65534 | 10.128.0.0/9 | allow | tcp: 0-65535, udp: 0-65535 | Connexions entrants a VM des d'altres VM de la mateixa VPC. |
| `default-allow-ssh` | ingress | 65534 | 0.0.0.0/0 | allow | tcp: 22 | SSH, SCP o SFTP. |
| `default-allow-rdp` | ingress | 65534 | 0.0.0.0/0 | allow | tcp: 3389 | RDP de Microsoft. |
| `default-allow-icmp` | ingress | 65535 (segons la font) | 0.0.0.0/0 | allow | icmp | Permet fer servir `ping`. |

Ampliació (no verificada a l'MCP): a la documentació oficial les quatre regles per defecte tenen prioritat **65534**; **65535** és la prioritat de les regles **implícites** (permetre tot l'egress / denegar tot l'ingress). Si una pregunta fa servir la xifra de la font, llegeix-la amb aquest matís. Menor número = major prioritat.

### Cloud NGFW i ordre d'avaluació actualitzat

La font parla només de «regles de tallafoc de VPC». Avui el producte és **Cloud Next Generation Firewall (Cloud NGFW)**. Les regles de VPC tenen menys funcions: la **bona pràctica és fer servir polítiques de tallafoc**.

🟢

#### Essentials gratuït

-   IP, ports i protocols
-   Tags segurs (secure tags)
-   Grups d'adreces
-   Inspecció amb estat

🟡

#### Standard

-   Objectes **FQDN**
-   **Geolocalització**
-   Intel·ligència d'amenaces
-   Cobrament per GiB nord-sud

🔴

#### Enterprise

-   **IDPS** (prevenció d'intrusions)
-   Sandbox antimalware
-   Filtratge d'URL i inspecció TLS
-   Cobrament per endpoint + GiB

#### Tipus de política

| Tipus | Àmbit | Notes |
| --- | --- | --- |
| **Jeràrquica** | Organització / carpeta | S'avalua primer; delega amb `goto_next` (ampliació). |
| **De xarxa global** | Xarxa VPC (global) | Substitueix/complementa les regles de VPC. |
| **De xarxa regional** | Xarxa VPC, una regió | Per a regles per regió. |
| **De sistema regional** | Regió | Gestionada per Google; **només** es pot activar/desactivar el registre (logging). |

#### Ordre d'avaluació

**1 · Jeràrquiques**Organització → carpeta

**2 · Sistema regional**Gestionada per Google

**3 · Regles de VPC / política de xarxa**Per prioritat (nº menor guanya)

**4 · Implícites**Allow egress · Deny ingress

*Una política superior que decideix (allow/deny) talla l'avaluació; les inferiors només es consulten si la superior delega o no coincideix.*

«Una regla a la VPC permet SSH però continua bloquejat» → mira primer les **polítiques jeràrquiques** (org/carpeta): s'avaluen **abans**. «Bloquejar trànsit per país o per nom de domini» → **Cloud NGFW Standard** (geolocalització / FQDN). «Inspeccionar TLS, IDPS o filtrar URL» → **Enterprise**. Cloud IDS només **detecta**; per **bloquejar** fes servir NGFW Enterprise.

ampliació **Secure Web Proxy** (proxy de sortida gestionat per controlar el trànsit web sortint) també forma part del temari actual.

### VPC Service Controls

Milloren la capacitat de **mitigar el risc de robatori (exfiltració) de dades** de serveis de Google Cloud, com **Cloud Storage i BigQuery**. Permeten crear **perímetres** que protegeixen els recursos i dades dels serveis que especifiquis de manera explícita. Els clients dins d'un perímetre amb accés privat als recursos **no poden accedir a recursos no autoritzats fora del perímetre**.

Es creen a **nivell d'organització** (política d'accés), **no a nivell de projecte**.

*Perímetres que aïllen projectes i serveis; el pont permet la comunicació entre perímetres diferents; la xarxa local hi entra per VPN/Interconnect autoritzada.*

#### Casos d'ús

-   Aïllar recursos de Google Cloud i xarxes de VPC en **perímetres de servei**.
-   **Estendre els perímetres a xarxes locals** mitjançant VPN autoritzades o xarxes VPC de la zona de destinació de Cloud Interconnect.
-   Controlar l'accés a recursos de Google Cloud **des d'Internet**.
-   Protegir l'intercanvi de dades entre perímetres i organitzacions amb **regles d'entrada i sortida**.
-   Accés **adaptat al context** segons atributs del client mitjançant regles d'entrada.

Hi ha una llista oficial de productes i serveis compatibles; entre ells es destaca **Memorystore**.

La font afirma que «només es pot accedir als recursos si s'és dins de la xarxa corporativa». És una simplificació: l'accés des de fora del perímetre es pot permetre de manera explícita amb **regles d'entrada** (nivells d'accés / atributs del client), tal com indiquen els seus propis casos d'ús.

#### Dry run — mode d'execució de proves

És difícil preveure l'impacte de crear o canviar un perímetre. Amb **dry run** es creen perímetres nous o es modifiquen els existents **sense impacte** a l'entorn: **mai es bloquegen** les sol·licituds que infringeixen la nova configuració.

**1 · Crear en dry run**Perímetre nou o canvis

**2 · Analitzar logs**Cercar rebuigs (violacions)

**3 · Ajustar**Corregir la configuració

**4 · Aplicar**Passar a mode enforced

#### Perimeter bridge — ponts perimetrals

Permeten que projectes i serveis de **diferents perímetres** es comuniquin. Segons la font, els ponts perimetrals **només es poden crear entre dos projectes**.

No verificat a l'MCP: la documentació oficial descriu el pont com un recurs que uneix **perímetres** (amb projectes membres) i és bidireccional; no s'ha confirmat la restricció «entre dos projectes». Conserva la dada de la font per a l'examen, però tingues present que avui es recomanen les **regles d'entrada i sortida** davant dels ponts.

«Evitar que un usuari amb credencials vàlides copiï un bucket de BigQuery/Storage a un projecte extern» → **VPC Service Controls** (IAM i tallafoc no ho eviten). «Provar un perímetre sense trencar producció» → **dry run**. «Dos perímetres han d'intercanviar dades» → **pont** (o regles ingress/egress). «A quin nivell es crea?» → **organització**.

### Shared VPC

Connecta recursos de **diversos projectes** a una xarxa VPC comuna, comunicant-se de manera segura i eficient amb **IP internes** d'aquesta xarxa. Connecta projectes dins de la **mateixa organització**, a la mateixa carpeta o en carpetes diferents. És útil per **aïllar permisos** i accés a recursos.

*Un projecte només és host o de servei, mai tots dos; el servei només s'associa a un host.*

🏠

#### Projecte host

Aquí es creen les xarxes VPC i les seves subxarxes. Cal **habilitar-lo** com a host:

gcloud compute shared-vpc enable <host-project-id>

🔌

#### Projecte de servei

Qualsevol projecte connectat a un host. Per associar-lo:

gcloud compute shared-vpc associated-projects add \\
  --host-project=<host-project-id> <service-project-id>

Per crear la Shared VPC cal el rol `roles/compute.xpnAdmin`.

#### Característiques

-   Un projecte **no pot ser host i de servei alhora**; per tant, un projecte de servei no pot ser host d'altres.
-   Es poden crear **múltiples projectes host**, però un projecte de servei només es vincula a **un únic host**.
-   Al host es creen xarxes, subxarxes, rangs secundaris, regles de tallafoc i altres recursos; el host comparteix les **subxarxes seleccionades** (inclosos els rangs secundaris) amb els projectes de servei.
-   **Retenció (lien)**: bloqueig especial que evita esborrar accidentalment el projecte host; s'elimina automàticament quan deixa d'usar-se com a Shared VPC.
-   Per limitar qui pot eliminar manualment la retenció, s'aplica una **política a nivell d'organització** (afecta tots els projectes, en lloc de projecte a projecte).
-   **Projecte independent**: no participa en Shared VPC. **Xarxa VPC independent**: xarxa no compartida en un projecte independent o de servei.

### VPC Peering — intercanvi de trànsit entre xarxes de VPC

Connectivitat per **IP internes** entre dues xarxes VPC: mateix projecte, projectes diferents de la mateixa organització o projectes d'**altres organitzacions**. El trànsit es manté a la xarxa de Google, **no passa per Internet pública**. Ofereix connectivitat IPv4 i IPv6 interna de **baixa latència**; funciona amb Compute Engine, GKE i l'entorn flexible d'App Engine.

Crear i esborrar peerings requereix el rol `roles/compute.networkAdmin`.

\# Crear un VPC Peering
gcloud compute networks peering create <peering-name> \\
  --network=<network-name> \\
  --peer-project=<peer-project-id> \\
  --peer-network=<peer-network-name>
\# --peer-project: ID del proyecto que contiene la red a la que conectar
\# --peer-network: nombre de la red con la que se intercambia tráfico

**VPC Peering no admet subxarxes que se superposin (overlapping).** ampliació Tampoc no és **transitiu**: si A↔B i B↔C, A no arriba a C. I el peering s'ha de crear des de **tots dos costats** per quedar actiu.

#### Quan fer servir què: Shared VPC vs VPC Peering

| Criteri | Shared VPC | VPC Peering |
| --- | --- | --- |
| Abast | Mateixa **organització** | Mateixa org o **altres organitzacions** |
| Xarxes | **Una** xarxa compartida (control central) | **Dues** xarxes independents, cadascuna amb la seva administració |
| Administració | Centralitzada al host (`compute.xpnAdmin`) | Descentralitzada (`compute.networkAdmin`) |
| Rangs IP | Un únic espai d'adreces | **No es poden solapar** |
| Cas típic | Equip de xarxa central + equips d'aplicacions separats per projecte | Connectar VPC de diferents organitzacions o de serveis gestionats |

### Cloud Armor

Servei que protegeix infraestructura i aplicacions davant d'atacs **DDoS** de capa 3 o 4, atacs **volumètrics de capa 7** i altres atacs dirigits a aplicacions. Aprofita la **xarxa global i la infraestructura distribuïda de Google** per detectar i absorbir atacs i filtrar trànsit mitjançant **polítiques de seguretat** configurables per l'usuari.

**Managed Protection Plus ara es diu Cloud Armor Enterprise.** La font (amb «Managed Protection Plus») descriu una subscripció que combina WAF i DDoS Protection amb serveis addicionals. Avui hi ha **dos nivells**: **Standard** i **Enterprise**. Enterprise té modalitat **Annual** (compromís de 12 mesos) o **Paygo**; totes dues inclouen Adaptive Protection, Google Threat Intelligence, protecció DDoS de xarxa avançada i WAF; **només Enterprise Annual** inclou **DDoS bill protection** i **DDoS response support**.

| Capacitat | Standard | Enterprise Paygo | Enterprise Annual |
| --- | --- | --- | --- |
| Polítiques de seguretat / WAF | ✔ | ✔ | ✔ |
| Adaptive Protection · Threat Intelligence · DDoS de xarxa avançada | — | ✔ | ✔ |
| DDoS bill protection · DDoS response support | — | — | ✔ |

Nota: el brief només verifica el que inclou **Enterprise**; que Standard no inclogui aquestes capacitats avançades és una deducció (no verificada en detall).

#### Criteris amb què es poden crear polítiques de Cloud Armor

🌐

#### IP

L'expressió coincideix amb sol·licituds des d'una **adreça IP**.

🍪

#### Cookie

Sol·licituds amb una cookie amb un **valor específic**.

🗺️

#### Regió

Sol·licituds des d'una **regió concreta**.

🧭

#### Ruta (path)

Si l'**URI** coincideix amb una **expressió regular**.

🔑

#### Capçalera

El valor **descodificat en Base64** de l'encapçalament `user-id` conté un valor específic.

💉

#### SQLi

Conjunt d'expressions **preconfigurades** per a atacs d'**injecció SQL**.

«Bloquejar IP malicioses, un país o patrons SQLi/XSS davant del balancejador HTTP(S)» → **Cloud Armor** (política adjunta al servei de backend). «Absorbir un DDoS volumètric» → Cloud Armor aprofitant la xarxa global de Google. «Protecció contra factures per pics DDoS» → **Enterprise Annual**. Cloud Armor **no** substitueix el tallafoc de VPC: un filtra a la vora/L7, l'altre per VM.

### Quan usar què

| Necessitat de l'enunciat | Tria |
| --- | --- |
| Permetre/denegar ports i IP entre VM d'una VPC | Regles de tallafoc de VPC / **política Cloud NGFW Essentials** |
| Bloqueig per **FQDN** o **geolocalització** | Cloud NGFW **Standard** |
| IDPS, antimalware, inspecció TLS, filtratge d'URL | Cloud NGFW **Enterprise** |
| Regles per a tota l'organització o carpeta | Política de tallafoc **jeràrquica** |
| Evitar l'exfiltració de dades de BigQuery/Storage | **VPC Service Controls** |
| Provar un perímetre sense bloquejar | **Dry run** |
| Xarxa comuna administrada centralment per a diversos projectes | **Shared VPC** |
| Unir dues VPC (fins i tot d'una altra org) sense solapament | **VPC Peering** |
| WAF i DDoS L3/L4/L7 a la vora | **Cloud Armor** |

### Autoavaluació (escenaris PNE)

**Una regla de VPC de prioritat 100 permet tcp:22 des de 0.0.0.0/0, però les connexions SSH fallen. No hi ha cap altra regla de VPC que ho impedeixi. On busques?**

A les **polítiques de tallafoc jeràrquiques** (organització/carpeta) i a les de sistema regional: s'avaluen **abans** que les regles de VPC. Una regla `deny` allà preval. Fes servir **Firewall Insights** o **Connectivity Tests** per localitzar la regla que bloqueja.
**Vols bloquejar el trànsit sortint cap a un domini concret (per nom) sense mantenir llistes d'IP, i registrar les coincidències. Què tries?**

**Cloud NGFW Standard**: admet objectes **FQDN** (i geolocalització / intel·ligència d'amenaces). Essentials només fa servir IP, ports i protocols; Enterprise afegeix IDPS/TLS/URL, innecessaris aquí.
**Un administrador amb rol vàlid copia dades d'un bucket a un projecte personal. Les regles de tallafoc i IAM no ho eviten. Com ho mitigues i com proves el canvi sense afectar la producció?**

Crea un **perímetre de VPC Service Controls** (a nivell d'organització) que inclogui els projectes i serveis (Storage/BigQuery). Desplega primer en **dry run**, revisa els logs de violacions, ajusta les regles d'entrada/sortida i després aplica el perímetre.
**Dos perímetres de servei han de compartir dades entre un projecte de cadascun. Quin recurs fas servir?**

Un **perimeter bridge** (pont perimetral), que permet la comunicació entre projectes/serveis de perímetres diferents. Alternativa moderna: **regles d'entrada i sortida**.
**Un equip de xarxa central ha de gestionar subxarxes i tallafoc mentre tres equips despleguen VM en projectes propis fent servir IP internes de la mateixa xarxa. Quin disseny i quin rol?**

**Shared VPC**: un projecte host (habilitat amb `gcloud compute shared-vpc enable`) i tres projectes de servei associats. Requereix `roles/compute.xpnAdmin`. Un projecte de servei no es pot associar a dos hosts.
**Has de connectar la teva VPC amb la d'una altra organització, però totes dues fan servir 10.0.0.0/16. Funciona VPC Peering?**

**No**: VPC Peering no admet subxarxes solapades. Cal redissenyar els rangs (o fer servir una altra opció de connectivitat com Private Service Connect o NAT).

No verificat: la prioritat exacta de `default-allow-icmp` (font: 65535 vs documentació: 65534), la restricció «pont entre dos projectes» i els detalls fins de Cloud Armor Standard davant d'Enterprise. L'ordre d'avaluació del tallafoc s'ha pres del brief verificat.

06

## Serveis de xarxa gestionats

CDN, malla de serveis, NAT, Network Connectivity Center, Network Service Tiers i Service Directory: les peces que completen l'objectiu «configurar serveis de xarxa gestionats» de l'examen PNE.

**Correccions a la font.** S'han normalitzat les cometes tipogràfiques de les ordres (`“…”` → `"…"`), s'ha corregit «VIP (Volatile IP)» per **VIP = Virtual IP** i errates menors (_perta_ → porta, _habilitador_ → habilitats, _Pâra_). Els noms antics de balancejadors («HTTP(S) extern global o clàssic») es mostren amb la taxonomia actual: **Application Load Balancer extern global o clàssic**.

🚀

#### Cloud CDN

Memòria cau a la vora de Google, sobre un Application LB extern.

🕸️

#### Cloud Service Mesh

Abans Traffic Director: pla de control gestionat per a xarxes d'aplicacions.

🚪

#### Cloud NAT

NAT sortint gestionat per a recursos sense IP externa.

🧭

#### Network Connectivity Center

Hub-and-spoke per a connectivitat híbrida i entre VPC.

🎚️

#### Network Service Tiers

Premium vs Standard per al trànsit cap a Internet.

📒

#### Service Directory

Registre únic per publicar i descobrir serveis.

### Cloud CDN — Content Delivery Network

Fa servir la **xarxa perimetral global de Google** per lliurar contingut més a prop dels usuaris i accelerar llocs i aplicacions. Funciona **juntament amb l'Application Load Balancer extern** (global o clàssic): el balancejador aporta els ports i les IP de frontend que reben les sol·licituds i els backends que responen. A Cloud CDN els backends també s'anomenen **servidors d'origen**.

*Cloud CDN actua a la vora: un encert de memòria cau evita el viatge a l'origen.*

#### Tipus de backend (origen)

#### Grups d'instàncies

MIG / no administrats de Compute Engine.

#### NEG zonals

Grups d'extrems de xarxa zonals.

#### NEG sense servidors

Un o més serveis d'App Engine, Cloud Run o Cloud Functions (avui _Cloud Run functions_).

#### NEG d'Internet

Backends externs: contingut on-premises o en un altre núvol.

#### Buckets de Cloud Storage

Contingut estàtic servit pel LB.

Els **NEG d'Internet** (backends externs) només són compatibles amb l'**Application LB extern**. Si l'enunciat diu «contingut allotjat on-premises o en un altre núvol i vull CDN de Google» → NEG d'Internet + Application LB extern + Cloud CDN.

#### Millorar la taxa d'encerts de memòria cau (cache hit ratio)

**Desa a la memòria cau el que és estàtic**fes servir la capçalera `Cache-Control`

**No desis el que és específic de l'usuari**contingut personalitzat fora

**Claus de memòria cau personalitzades**evita fragmentar la memòria cau sense necessitat

**Ometre / incloure**qualsevol combinació de protocol, host i query string

-   **TTL per defecte: 3600 s (1 hora).**
-   Per **evitar que Cloud CDN desi a la memòria cau** contingut d'un bucket de Cloud Storage: establir `cache-control:private` i **desactivar signed URL**.

#### Invalidació de memòria cau

Un objecte a la memòria cau hi roman fins que caduca o fins que és expulsat per fer lloc a contingut nou. Si cal retirar-lo abans, es fa una **sol·licitud d'invalidació**: la memòria cau ignora aquest objecte o conjunt d'objectes. Hi ha tres tipus:

| Abast | Ordre |
| --- | --- |
| Un sol fitxer | `gcloud compute url-maps invalidate-cdn-cache <lb-name> --path "/my-path/file.jpg"` |
| Un directori complet | `gcloud compute url-maps invalidate-cdn-cache <lb-name> --path "/my-path/*"` |
| Tot | `gcloud compute url-maps invalidate-cdn-cache <lb-name> --path "/*"` |

#### Compressió

-   Cloud CDN ofereix **compressió dinàmica** per a orígens que no poden comprimir les seves respostes. Bona pràctica: **comprimir a l'origen** per reduir els costos d'emplenament de la memòria cau.
-   Si les respostes haurien d'anar comprimides i no ho estan, comprova el servidor web: alguns **desactiven la compressió** en sol·licituds amb capçalera `Via` (indica que un proxy ha reenviat la sol·licitud, com fa l'Application LB extern). Cal anul·lar aquest valor per defecte.

Exemple a **nginx** (`nginx.conf`, dins de la secció `http`):

\# Habilita la compresión, incluidas las solicitudes enviadas por un proxy (p. ej. el Application LB externo)
gzip\_proxied any;
\# Agrega un encabezado Vary: Accept-Encoding a las respuestas
gzip\_vary on;

ampliació Modes de memòria cau del backend: `CACHE_ALL_STATIC` (per defecte), `USE_ORIGIN_HEADERS` i `FORCE_CACHE_ALL`; a més admet URL i cookies signades per a contingut protegit. No verificat a l'MCP: coneixement general.

### Traffic Director → Cloud Service Mesh

actualitzat Anthos Service Mesh i Traffic Director **han convergit a Cloud Service Mesh**. L'arquitectura de Traffic Director és el pla de control gestionat global i multi-tenant. El pla de control gestionat `ISTIOD` antic i el de clúster a GKE estan **deprecats des del 28-sep-2026**: migrar a la implementació `TRAFFIC_DIRECTOR`.

És un **pla de control administrat per a xarxes d'aplicacions**. Permet lliurar serveis **globals i amb alta disponibilitat** amb capacitats avançades de xarxa d'aplicacions, com **administració del trànsit** i **observabilitat**. Ajuda a resoldre els reptes d'una implementació moderna basada en serveis i admet la **malla de serveis** (p. ex. executar microserveis en una malla global) i altres patrons d'implementació.

🧠

#### Pla de control

Gestionat per Google, global; tu no operes el control plane.

🔀

#### Gestió del trànsit

Enrutament avançat entre serveis de la malla.

👁️

#### Observabilitat

Visibilitat del trànsit entre microserveis.

ampliació Els proxies de dades (Envoy en sidecar o gRPC _proxyless_) reben la configuració per l'API xDS des del pla de control; a Traffic Director es fa servir l'esquema de balanceig `INTERNAL_SELF_MANAGED`. No verificat a l'MCP.

### Cloud NAT

Servei de traducció d'adreces de xarxa **administrat, distribuït i definit per programari**. Permet que recursos **sense IP externa** creïn **connexions sortints** a Internet. Admet **TCP, UDP i ICMP**.

*NAT només sortint; el trànsit cap a les IP de les APIs de Google no es tradueix.*

#### Recursos que cobreix (connectivitat sortint)

-   **Instàncies de GCE sense IP externa**: actualitzacions, pegats, gestió de configuració…
-   **Clústers privats de GKE**.
-   **Cloud Run**, **Cloud Functions** i **App Engine (entorn estàndard)**, a través d'**Accés a VPC sense servidors** (Serverless VPC Access).

#### Com funciona i beneficis

-   Sense colls d'ampolla (_chokepoints_): **no depèn d'un únic dispositiu físic**; és molt fiable, eficaç i escalable.
-   **Escala segons la mida de la xarxa** sense afegir ni administrar una altra passarel·la NAT.
-   Redueix la necessitat d'IP públiques per VM, incloent-hi els **MIG amb autoescalat**; escala automàticament el nombre d'IP NAT que fa servir.
-   La passarel·la NAT es configura en un **Cloud Router**, que aporta el **pla de control** i conté els paràmetres del NAT.
-   Només **NAT sortint** (_outbound_). **No hi ha NAT entrant**: els hosts de fora de la VPC no poden accedir directament a les instàncies privades, que continuen aïllades.

#### Assignació d'IP per a NAT

#### Manual

Tu reserves les adreces: útil si l'altra part filtra per IP d'origen (permetre adreces NAT al costat receptor).

#### Automàtica

Les IP NAT s'assignen i escalen automàticament segons el nombre d'instàncies.

En una passarel·la NAT pública amb assignació **manual**, en reduir IP de NAT pots triar:

-   **Treure** la IP assignada manualment: les connexions NAT establertes s'**interrompen immediatament**.
-   **Desviar (drain)** manualment la IP: les connexions existents acaben amb normalitat abans de retirar-la.

#### Cloud NAT + Private Google Access

**Mai fa NAT**al trànsit cap a les IP externes de les API i serveis de Google: s'enruta internament

**Activació automàtica**en aplicar una passarel·la a un rang de subxarxa, Google habilita Private Google Access en aquest rang

**No es pot desactivar**mentre una passarel·la faci NAT a aquest rang

#### Cloud NAT Logs

Telemetria de xarxa de Cloud NAT. S'habiliten en **crear** la passarel·la o **editant** una d'existent.

-   Es generen registres quan es **crea una connexió** fent servir NAT i quan un **paquet es perd (drop) per port no disponible**.
-   Permeten registrar **connexions i/o errors** de NAT; contenen **només trànsit TCP i UDP**.
-   Llindar de taxa de registres: màxim **50–100 entrades per segon, per vCPU**.
-   Només **dos tipus** s'envien a Cloud Logging: Translation logs Error logs
-   A **Logs Explorer**: filtrar pel recurs **Cloud NAT Gateway** i, opcionalment, per regió o passarel·la concreta.

\# Ampliación (no verificado en el MCP): crear pasarela NAT con registros de errores
gcloud compute routers nats create my-nat --router=my-router --region=europe-west1 \\
  --auto-allocate-nat-external-ips --nat-all-subnet-ip-ranges \\
  --enable-logging --log-filter=ERRORS\_ONLY

«VM sense IP externa necessita descarregar pegats» → **Cloud NAT**. «Algú d'Internet ha d'iniciar la connexió cap a la VM» → Cloud NAT **no** serveix (no hi ha NAT entrant): fes servir un balancejador, IP externa o reenviament de protocol. «Drops per port no disponible» → mira els **Error logs** (esgotament de ports); ampliació remeis: més IP NAT, més ports mínims per VM o assignació dinàmica de ports.

### Network Connectivity Center (NCC)

Producte de connectivitat amb arquitectura **concentrador i radi (hub-and-spoke)** per gestionar la connectivitat híbrida des d'una plataforma lògica i centralitzada. Cada recurs de connectivitat és un **radi (spoke)**; cada radi s'adjunta a un **concentrador (hub)**, el recurs d'administració central. Permet **transferència de dades entre llocs**.

*Hub-and-spoke: connectivitat VPC↔VPC, site-to-cloud i site-to-site (transferència de dades entre llocs per la xarxa de Google).*

actualitzat La font diu «dos tipus de radis». Avui NCC té: **VPC spokes**, **producer VPC spokes**, **NCC Gateway spokes** (inserció de serveis de seguretat, p. ex. SSE de tercers) i **hybrid spokes** (adjunts VLAN d'Interconnect, túnels HA VPN, VM de router appliance). El hub és un recurs **global lògic**. La font afegeix que «només admet un d'aquests dos tipus, no tots dos»: **no verificat** amb la documentació actual, contrasta-ho abans de donar-ho per vàlid.

#### Tipus de radi segons la font

#### Radis de VPC

Connecten diverses VPC entre elles, tot i que siguin en projectes de la mateixa organització o d'organitzacions diferents.

#### Radis híbrids

-   Túnels **HA VPN**
-   Adjunts **VLAN** de Cloud Interconnect
-   Radis de **dispositiu de router** (router appliance)

#### Què permet

| Capacitat | Descripció |
| --- | --- |
| **VPC ↔ VPC** | Connectar diverses xarxes VPC (mateix o diferent projecte/organització). |
| **Site-to-cloud** | Connectar una xarxa externa a una VPC mitjançant VM de dispositiu de router. Per a on-premises ↔ Google Cloud **no cal configurar res**: en crear un radi, la connectivitat site-to-cloud s'habilita automàticament. |
| **Gestió entre VPC** | Fer servir les VM del dispositiu de router per administrar la connectivitat entre xarxes VPC. |
| **Site-to-site data transfer** | Fer servir una VPC de Google Cloud com a **WAN** per connectar xarxes externes, via túnels Cloud VPN, adjunts VLAN d'Interconnect o VM de router appliance. |

-   Les **rutes instal·lades per un hub** de NCC es tracten com a **rutes dinàmiques**.
-   **Router appliance**: instal·lar un dispositiu virtual de xarxa de tercers (instància de Compute Engine) a GCP i intercanviar rutes amb **Cloud Router**.
-   S'integra amb **Network Intelligence Center** per monitorar, visualitzar i provar la connectivitat de les arquitectures hub-and-spoke (Google Cloud, on-premises i altres núvols).

#### VPC compartida amb NCC

El **hub es crea al projecte host**. Bona pràctica: assignar el rol `networkconnectivity.googleapis.com/spokeAdmin` als administradors de projectes de servei.

#### Rols predefinits

| Rol | Descripció |
| --- | --- |
| Hub & Spoke Admin  
`roles/networkconnectivity.hubAdmin` | Control total sobre recursos de hub i radi. |
| Hub & Spoke Viewer  
`roles/networkconnectivity.hubViewer` | Només lectura sobre hub i radi. |
| Spoke Admin  
`roles/networkconnectivity.spokeAdmin` | Control total sobre radis i només lectura sobre hubs. |

Els rols es poden assignar a nivell de projecte.

**NCC no admet:** adreçament **IPv6**; **comunitats BGP**; **xarxes VPC heretades (legacy)**; **túnels Cloud VPN clàssics**. A més, la transferència de dades site-to-site **només està disponible a les regions compatibles**.

### Network Service Tiers

Permeten triar diferents nivells de qualitat de xarxa per al **trànsit sortint cap a Internet**, optimitzant rendiment o cost: **Premium** o **Standard** (a la font «nou»; avui ja és un nivell consolidat).

**Premium**xarxa global de Google · > 100 PoP · SLA global

**Standard**menor cost · ISP · LB regional

| Criteri | Premium per defecte | Standard |
| --- | --- | --- |
| Ruta del trànsit | Dins de la **xarxa global de Google**, entrant/sortint pel **PoP més proper** a l'usuari; enrutament d'alt rendiment. | Lliurat per les **xarxes dels ISP** en lloc de la xarxa de Google; el trànsit viatja poc per la xarxa de Google. |
| Qualitat | Xarxa ben aprovisionada, de baixa latència i molt fiable; fibra privada global amb **més de 100 PoP**. Únic a Google Cloud. | Comparable a la d'altres proveïdors de núvol públics; inferior a Premium. |
| Preu | Basat en **origen i destinació** del trànsit. | Més baix; basat en l'**origen** (_source-based_). |
| SLA | Ofereix **SLA global**. | **Sense SLA global**. |
| Balanceig / CDN | **Balancejador global**, Cloud CDN. | Balancejador **limitat a regional** (una VIP per regió). |
| Prioritat | El **rendiment** és la consideració principal. | El **cost** és la consideració principal. |

#### Arbre de decisió

**Què prioritza el projecte?**rendiment global vs cost

**Rendiment / SLA global / LB global / CDN**→ Premium

**Cost mínim, usuaris en una sola regió, LB regional**→ Standard

El nivell **Premium és el predeterminat a nivell de projecte**; es canvia a la pàgina _Network Service Tiers_ de la consola. El nivell també es pot fixar per recurs (p. ex. per IP externa).

\# Ampliación (no verificado en el MCP): nivel por defecto del proyecto y de una IP
gcloud compute project-info update --default-network-tier=STANDARD
gcloud compute addresses create my-ip --region=europe-west1 --network-tier=STANDARD

«Minimitzar el cost del trànsit de sortida; els usuaris no necessiten rendiment global» → **Standard**. «Balancejador global HTTP(S) amb una única IP anycast, SLA global» → **Premium**. Standard només permet balanceig regional (a la font); ampliació les capacitats de LB per nivell s'han ampliat amb el temps: comprova-les a la documentació vigent.

### Service Directory

Lloc **únic** per **publicar, descobrir i connectar-se** a serveis de manera consistent i fiable, **independentment de l'entorn**. Admet serveis a **GCP, multinúvol i on-premises** i escala fins a **milers de serveis i endpoints per a un sol projecte**.

📣

#### Publicar

Registra serveis i els seus endpoints.

🔍

#### Descobrir

Consulta un registre central, sense importar on visqui el servei.

🔌

#### Connectar

Resolució consistent entre GCP, multinúvol i on-prem.

ampliació Model de recursos: **namespace → servei → endpoint** (amb metadades), consultable per API o per DNS (zones de Cloud DNS recolzades per Service Directory). No verificat a l'MCP.

### Quan fer servir què?

| Necessitat de l'enunciat | Servei | Clau |
| --- | --- | --- |
| Accelerar contingut estàtic global, reduir la càrrega de l'origen | Cloud CDN + Application LB extern | Claus de memòria cau, `Cache-Control`, invalidació |
| Origen on-premises/un altre núvol darrere de CDN | NEG d'Internet + Application LB extern | Només Application LB extern |
| Malla de microserveis amb control de trànsit gestionat | Cloud Service Mesh (abans Traffic Director) | Pla de control gestionat global |
| VM sense IP externa que necessiten sortir a Internet | Cloud NAT (sobre Cloud Router) | Només sortint; TCP/UDP/ICMP |
| Moltes VPC i seus amb enrutament centralitzat | Network Connectivity Center | Hub i radis; sense IPv6 ni BGP communities |
| Trànsit entre seus fent servir la xarxa de Google | NCC site-to-site data transfer | Només regions compatibles |
| Rendiment global i SLA global / cost mínim | Tier Premium / Tier Standard | Premium per defecte |
| Registre i descobriment de serveis multi-entorn | Service Directory | Milers d'endpoints per projecte |

### Autoavaluació (escenaris d'enginyeria de xarxa)

**Una VM sense IP externa en una subxarxa amb Cloud NAT perd paquets sortints de manera intermitent en hores punta. On mires i què sospites?**

Activa/consulta els **Cloud NAT logs** de tipus **Error** a Logs Explorer (recurs Cloud NAT Gateway): els paquets es descarten quan **no hi ha port disponible**. Sospita esgotament de ports/IP NAT; amb assignació automàtica el nombre d'IP escala, amb manual cal afegir IP. (ampliació també ajustar ports mínims per VM o fer servir assignació dinàmica de ports.)
**Un soci només permet trànsit des d'IP conegudes, i les teves VM privades surten per Cloud NAT amb IP automàtica. Què canvies?**

Passa a **assignació manual d'IP NAT** amb adreces externes reservades i comunica-les al soci. Si després retires una IP, les connexions es tallen a l'instant tret que primer la **desviïs (drain)**.
**El contingut del teu backend en un bucket continua servint-se des de la memòria cau després d'actualitzar-lo i no pots esperar al TTL (3600 s). Què fas?**

Llança una **invalidació de memòria cau** a l'url-map: `gcloud compute url-maps invalidate-cdn-cache <lb> --path "/ruta/archivo"` (o `/ruta/*` / `/*`). En el futur, fes servir un `Cache-Control` adequat o claus de memòria cau personalitzades.
**La teva empresa té tres VPC en diferents organitzacions, dues interconnexions i una VPN HA, i vol intercanvi de rutes centralitzat. Què dissenyes i quines limitacions comprovaries?**

Un **hub de Network Connectivity Center** amb **radis VPC** per a les VPC i **radis híbrids** per als adjunts VLAN i els túnels HA VPN. Comprova que no facis servir **IPv6**, **comunitats BGP**, **VPN clàssica** ni xarxes legacy (no compatibles) i que el site-to-site sigui en una **regió compatible**. Les rutes del hub es tracten com a dinàmiques. Si el hub viu en una VPC compartida, crea'l al **projecte host**.
**Una aplicació global necessita latència baixa i SLA global; una altra aplicació interna de baix cost viu en una sola regió. Quin nivell de xarxa assignes a cadascuna?**

La primera: **Premium** (xarxa global de Google, balancejador global, SLA global). La segona: **Standard** (menor cost, enrutament per ISP, LB regional).
**Vols migrar la teva malla gestionada amb ISTIOD a GKE. Quin pla de control fas servir?**

Vols migrar la teva malla gestionada amb `ISTIOD` a GKE. Quin pla de control fas servir?

La implementació **TRAFFIC\_DIRECTOR** de **Cloud Service Mesh**: el pla de control `ISTIOD` gestionat antic i el de clúster estan deprecats des del 28-sep-2026.

07

## Network Intelligence Center, monitoratge i resolució d'errors

Les eines per veure, provar i diagnosticar la xarxa de Google Cloud abans i després que falli. És el nucli de l'objectiu 5 de l'examen PNE (gestionar, monitorar i solucionar problemes de xarxa).

Correccions a la font: l'original anuncia «6 funcions» però descriu **5** (Network Topology, Connectivity Tests, Firewall Insights, Performance Dashboard, Network Analyzer); aquí es tracten les 5. «Overly permissive _role_ insights» és en realitat _rule_ insights (regles, no rols). Es corregeixen errates menors («pro» → «por», «revisado» → «revisando»).

### Network Intelligence Center (NIC)

Una sola consola per donar **visibilitat**, **auditar**, **supervisar** i **resoldre problemes** de la xarxa de GCP, amb l'objectiu de **prevenir interrupcions i problemes de rendiment abans que passin**.

*Els cinc mòduls de NIC descrits a la font i la seva relació amb la xarxa analitzada.*

🗺️

#### Network Topology

Vista de la xarxa com a **gràfic**. Serveix per explorar configuracions i resoldre incidències ràpidament.

-   Seleccionar _network entities_ i filtrar
-   Línies de comunicació amb informació d'**ample de banda**
-   Expandir/contreure jerarquies
-   Seleccionar **límits de temps**

Límit No mostra trànsit cap a/des d'alguns serveis gestionats: Memcache d'App Engine, Filestore, Memorystore, Cloud SQL i solucions de socis i marketplace.

🧪

#### Connectivity Tests

Diagnostica problemes de connectivitat **dins de Google Cloud** o entre Google Cloud i una **IP externa** (on-premises o un altre núvol). Ajuda a **aïllar si la incidència és a Google Cloud o fora**.

-   És l'eina que fan servir els equips de suport de Google Cloud
-   Exemple de la font: no es pot iniciar sessió en una VM Linux de Compute Engine

upd Simula la ruta d'un paquet i, en rutes compatibles, verifica a més el pla de dades.

🔥

#### Firewall Insights

Informes sobre l'**ús** de les regles de tallafoc i el seu impacte a la VPC. Exposa configuracions errònies i identifica regles que podrien ser més estrictes.

-   Identificar configuracions errònies de regles
-   Identificar atacs de seguretat
-   Optimitzar regles i reforçar límits de seguretat

⏱️

#### Performance Dashboard

Mètriques en **temps real** de **latència** i **paquets perduts** entre **zones** on hi ha VM. Permet saber on es perden paquets i si el problema és de xarxa.

-   _Workers_ als **hosts físics** que allotgen les VM
-   Injecten i reben **paquets de sondeig** per la mateixa xarxa que el trànsit real
-   No consumeixen recursos de la VM; les VM no veuen aquest trànsit

🔬

#### Network Analyzer

-   Monitora automàticament la config. de la VPC i detecta errors i configuracions **subòptimes**
-   Dona perspectives de topologies, tallafoc, rutes, dependències i connectivitat a serveis/aplicacions
-   Identifica fallades, dona la **causa principal** i suggereix resolucions
-   S'executa **contínuament**, disparat per canvis de configuració en temps real

📊

#### Cloud Monitoring

Amb l'eina de monitoratge de Google Cloud es creen **mètriques i alertes** perquè es notifiqui davant d'una fallada (VPN, Interconnect, balancejadors, flow logs…).

#### Firewall Insights: si no apareixen resultats

#### 1 · Sense registre

No s'ha habilitat el **registre (logging)** a les regles de tallafoc; és necessari.

#### 2 · Opció apagada

Falta habilitar «**Overly permissive rule insights**»: ve **deshabilitada per defecte**.

#### 3 · Trànsit ICMP

El trànsit **ICMP no s'inclou** a les anàlisis: no hi haurà registres.

**Overly permissive rule insights**: detecten regles _allow_ **no utilitzades**, regles _allow_ amb **atributs no utilitzats** i regles _allow_ els atributs de les quals podrien estar **definits de manera massa àmplia**.

Per veure detalls cal habilitar els **logs de les regles de tallafoc**. Si vols evitar costos d'emmagatzematge, pots **deshabilitar els camps de metadades** en expandir els detalls del registre.

upd Les **regles de tallafoc de VPC** es van substituint a la pràctica per **polítiques de Cloud NGFW** (jeràrquiques, de xarxa globals/regionals). Firewall Insights continua sent l'eina per detectar **regles ombrejades** i massa permissives. Network Analyzer passa a descriure's com a detecció contínua d'errors de configuració amb causa arrel i recomanacions.

### Monitoratge de xarxa i resolució d'errors

Segons **DORA** (_DevOps Research and Assessment_; la font ho desenvolupa com a «DevOps Resource and Assessment»), el monitoratge és «el procés de recollir, analitzar i fer servir informació per al seguiment d'aplicacions i infraestructura per guiar les decisions de negoci». És una **capacitat clau** perquè dona perspectiva sobre els sistemes i el treball.

#### Flux de troubleshooting per capes ampliació

Ordena el diagnòstic de baix a dalt i descarta capes amb l'eina adequada. Les eines de NIC són les de la font; l'ordre per capes és una guia pràctica d'examen.

**1 · És Google Cloud o és extern?**Connectivity Test cap a/des de la IP externa. Si la ruta simulada a GCP és correcta, la fallada és fora (on-prem / un altre núvol).

**2 · Capa física / enllaç híbrid**Estat de túnels VPN, adjunts VLAN i Interconnect; sessions BGP del Cloud Router (alertes a Cloud Monitoring). Performance Dashboard per a latència/pèrdua entre zones.

**3 · Adreçament i rutes**Subxarxa correcta, rangs que no se superposen, taula de rutes i _next hop_ (Network Analyzer i Connectivity Test assenyalen la ruta aplicada).

**4 · Tallafoc**Regla d'entrada/sortida que bloqueja (Connectivity Test indica la regla). Firewall Insights + logs de regles per veure l'ús real i regles ombrejades o laxes.

**5 · Serveis de xarxa: DNS, NAT, balancejador**Resolució de noms, Cloud NAT, estat dels _health checks_ i backends; logs del balancejador.

**6 · Aplicació i VM**Servei escoltant al port, SO/tallafoc de l'hoste, mètriques i logs de la VM.

#### Símptoma → eina

| Símptoma / necessitat | Eina | Per què |
| --- | --- | --- |
| No puc iniciar sessió (SSH) en una VM Linux | **Connectivity Test** | Mostra si la ruta o una regla de tallafoc talla el paquet. |
| La fallada és de Google Cloud o d'on-premises? | **Connectivity Test** | Aïlla a quin costat és la incidència. |
| Vull veure com es connecten els meus recursos i quant trànsit hi circula | **Network Topology** | Graf amb línies de comunicació i ample de banda. |
| Pèrdua de paquets o latència entre zones | **Performance Dashboard** | Sondejos als hosts físics; indica si és problema de xarxa. |
| Regles de tallafoc sense ús o massa àmplies | **Firewall Insights** | Mètriques d'ús i _overly permissive rule insights_. |
| Detectar errors de configuració i la seva causa arrel de manera contínua | **Network Analyzer** | Anàlisi contínua disparada per canvis de config. |
| Avisar-me quan alguna cosa falli | **Cloud Monitoring** (mètriques i alertes) | Notificació automàtica. |

**Regles d'examen.** «Problemes per connectar / aïllar si és GCP o extern» → **Connectivity Test**. «Pèrdua de paquets / latència entre zones» → **Performance Dashboard**. «Regles de tallafoc no usades o massa permissives» → **Firewall Insights** (amb el logging actiu!). «Configuració errònia detectada automàticament amb recomanació» → **Network Analyzer**. «El trànsit de Cloud SQL, Memorystore o Filestore no apareix» → és una **limitació de Network Topology**, no una fallada de xarxa.

### Quan usar què

| Necessito… | Fes servir | Tingues en compte |
| --- | --- | --- |
| Prova puntual i sota demanda d'una ruta | Connectivity Tests | Simulació; també cobreix destinacions externes. |
| Vigilància permanent de la configuració | Network Analyzer | S'executa sol i suggereix la solució. |
| Qualitat del transport (latència/pèrdua) | Performance Dashboard | Entre zones amb VM; no fa servir recursos de la VM. |
| Higiene del tallafoc | Firewall Insights | Requereix logs i habilitar overly permissive. |
| Visió global i ample de banda | Network Topology | No mostra alguns serveis gestionats. |
| Alertar l'equip | Cloud Monitoring | Mètriques + polítiques d'alerta. |

### Autoavaluació

**Els administradors no poden iniciar sessió per SSH en una VM Linux de Compute Engine i no saps si ho bloqueja una regla, una ruta o la xarxa corporativa. Què fas primer?**

Executar un **Connectivity Test** (origen: IP de l'administrador o VM; destinació: la VM; TCP/22). Indica en quin salt o regla es descarta el paquet i ajuda a aïllar si el problema és a Google Cloud o fora (és l'exemple de la pròpia font).
**Has activat Firewall Insights i no apareix cap resultat sobre regles permissives. Enumera les tres causes més probables.**

(1) Les regles no tenen el **registre** habilitat; (2) no està habilitada l'opció **Overly permissive rule insights** (desactivada per defecte); (3) estàs revisant trànsit **ICMP**, que no s'inclou a les anàlisis.
**Els usuaris noten lentitud entre dues VM en zones diferents. Necessites saber si la causa és la xarxa de Google o la teva aplicació. Quin mòdul fas servir?**

**Performance Dashboard**: mostra latència i pèrdua de paquets entre zones mesurades amb sondejos als hosts físics, a la mateixa xarxa que el trànsit real. Si les mètriques són normals, el problema probablement és a l'aplicació o a la VM.
**Vols que algú t'avisi quan un canvi de configuració deixi sense connectivitat un servei, indicant la causa i com solucionar-ho. Quina eina?**

**Network Analyzer**: s'executa de manera contínua, reacciona a canvis de configuració en temps real, identifica la causa principal i recomana una solució. Les alertes per mètriques (p. ex., túnel caigut) es creen amb Cloud Monitoring.
**A Network Topology no veus trànsit entre el teu clúster i Cloud SQL. És una fallada de la xarxa?**

No necessàriament: Network Topology **no mostra el trànsit cap a o des d'alguns serveis gestionats** (Memcache d'App Engine, Filestore, Memorystore, Cloud SQL i solucions de socis/marketplace). Verifica la connectivitat amb un Connectivity Test.

08

## Xarxes a GKE

Com assigna GKE les IP a nodes, pods i serveis, com es protegeix el pla de control i què falla quan s'esgoten les adreces. Pregunta habitual de l'examen PNE.

Correccions a la font: l'apartat «Crear un clúster en el que se usa una subred personalizada» apareix **buit**; es completa més avall marcat com a ampliació (no verificat en aquesta revisió amb la documentació oficial). Es corregeix «pro nodo» → «por nodo», «alías» → «alias» i s'unifica el format dels flags de gcloud. A la font «--create-subnetwork name=my-subnet-1» és vàlid tal qual.

### Clúster natiu de la VPC vs. basat en rutes

Es diferencien per **com s'encamina el trànsit d'un pod a un altre**: amb **IP d'àlies** → **natiu de la VPC** (VPC-native); amb **rutes de Google Cloud** → **basat en rutes** (route-based).

*Natiu de la VPC (rangs secundaris + IP d'àlies) davant de basat en rutes (/24 per node i una ruta per node).*

| Aspecte | Natiu de la VPC IP d'àlies | Basat en rutes route-based |
| --- | --- | --- |
| Encaminament pod ↔ pod | IP d'àlies | Rutes de Google Cloud |
| Rangs | Un rang per a pods i **un altre** per a serveis (secundaris de la subxarxa) | **Un sol** rang per a pods i serveis |
| IP de pods per node | Configurable (_pods màxims per node_) | A cada node se li assigna un **/24** per als pods |
| Configuració | Més **manipulable** i flexible | Més rígida |
| Com reconèixer-ho | Rangs d'IP d'àlies a la subxarxa | `next hop` de les rutes = nom d'un node del clúster |

**Regla d'examen.** «Rangs secundaris / IP d'àlies / pods màxims per node configurables» → **VPC-native**. «El _next hop_ de la ruta és un node del clúster» → **basat en rutes**. Per configurar «pods màxims per node» cal **VPC-native**. ampliació Els clústers nous es creen VPC-native per defecte i és el model recomanat.

### Rangs d'IP amb accés al pla de control

S'aplica a dos casos diferents: crear un clúster amb subxarxa **automàtica** o amb una subxarxa **personalitzada**.

#### Cas 1 · GKE crea la subxarxa automàticament

🌐

#### Subxarxa de nodes

Amb **accés privat a Google** habilitat.

🧩

#### Dos rangs secundaris

Un per a **pods** i un altre per a **serveis**.

🎛️

#### Rang del pla de control

Un rang d'IP internes (_opcional a Autopilot_). És **permanent** i ha de ser **únic a la VPC**.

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

`--enable-master-authorized-networks` restringeix l'accés a l'**extrem públic** als rangs autoritzats. Només tindran accés al pla de control:

**Rang principal**de la nova subxarxa (nodes)

**Rang secundari**usat per als pods

**Rangs autoritzats**(p. ex. 203.0.113.0/29)

#### Cas 2 · Subxarxa personalitzada ampliació

La font deixa aquest apartat buit. Idea general (no verificat en aquesta revisió): crees abans la subxarxa amb els seus **rangs secundaris** (pods i serveis) i els indiques en crear el clúster; continua sent necessari el rang `--master-ipv4-cidr` per al pla de control, únic a la VPC, i activar l'accés privat a Google a la subxarxa si els nodes són privats.

\# Ampliación (no verificada): clúster VPC-native en subred existente
gcloud container clusters create my-cluster \\
  --enable-ip-alias \\
  --network my-vpc --subnetwork my-subnet \\
  --cluster-secondary-range-name pods-range \\
  --services-secondary-range-name services-range \\
  --enable-private-nodes --master-ipv4-cidr 172.16.0.16/28

### GKE i Cloud Armor

Per protegir una aplicació desplegada a GKE amb Cloud Armor, en triar el **target** cal indicar que és un **Ingress de GKE**. Després es crea un objecte **BackendConfig** que referencia la política:

apiVersion: cloud.google.com/v1
kind: BackendConfig
metadata:
  name: my-backendconfig
spec:
  securityPolicy:
    name: "cloud-armor-policy-name"

ampliació El BackendConfig s'associa al Service mitjançant l'anotació `cloud.google.com/backend-config`; l'Ingress extern de GKE crea un Application Load Balancer, que és on s'aplica Cloud Armor.

upd Cloud Armor té avui dos nivells: **Standard** i **Enterprise** (abans «Managed Protection Plus»; modalitats Annual i Paygo).

### Pods màxims per node (GKE estàndard)

Aquest valor determina la **mida dels rangs d'adreces IP assignats als nodes**. Els pods d'un node reben adreces del rang CIDR d'aquest node. GKE fa servir aquesta quantitat per decidir si hi ha capacitat per programar un pod, i només compta els pods assignats al node que encara no han finalitzat.

#### Només VPC-native

Només es poden configurar els pods màxims per node en clústers natius de VPC.

#### Límit per adreces

La creació de nodes està limitada pel nombre d'adreces disponibles al rang de pods.

#### Pods del sistema

En reduir el màxim, compta els pods de la càrrega de treball **i els del sistema**.

-   Es configura en **crear el clúster** o un **grup de nodes**; **no es pot canviar** després.
-   Si et quedes sense IP de pods, pots afegir rangs addicionals amb **CIDR de diversos pods no contigus**.
-   A `gcloud`: `--default-max-pods-per-node`. **Màxim 256**; si s'omet, el valor per defecte és **110**.

| Màx. pods per node | CIDR de pods reservat per node ampliació |
| --- | --- |
| 8 | /28 |
| 16 | /27 |
| 32 | /26 |
| 64 | /25 |
| 110 (per defecte) | /24 |
| 256 | /23 |

Regla pràctica no verificada en aquesta revisió: GKE reserva aproximadament el **doble** d'adreces que el màxim de pods per facilitar la rotació de pods. Referència de la font: documentació «flexible-pod-cidr» (rangs CIDR per a clústers) a cloud.google.com/kubernetes-engine.

Dimensionament: nodes màxims ≈ mida del rang de pods ÷ CIDR per node. Reduir pods per node permet **més nodes** amb el mateix rang, però deixa menys pods per node (recorda els pods del sistema).

### Resolució d'errors a GKE

⏳

#### Clúster VPC-native encallat en «aprovisionant»

Si el clúster triga molt de temps en l'estat d'aprovisionament, la causa és que **no hi ha adreces IP suficients al rang de pods**.

-   Revisa la mida del rang secundari de pods i els pods màx. per node
-   Amplia amb CIDR de pods addicionals no contigus

🛡️

#### Bretxa de seguretat: limitar la comunicació entre pods

Cal configurar una **política de xarxa (NetworkPolicy)** al clúster de GKE.

-   ampliació Requereix tenir habilitada l'aplicació de polítiques de xarxa (Calico) o Dataplane V2

### Quan usar què

| Necessitat | Tria |
| --- | --- |
| Rangs separats per a pods i serveis, i pods per node ajustables | Clúster **VPC-native** (IP d'àlies) |
| Restringir qui arriba a l'extrem públic del pla de control | `--enable-master-authorized-networks` + `--master-authorized-networks` |
| Nodes sense IP pública, pla de control amb rang intern | `--enable-private-nodes` + `--master-ipv4-cidr` |
| Aplicar Cloud Armor a un servei de GKE | **Ingress** + **BackendConfig** (`securityPolicy`) |
| Aïllar pods després d'un incident de seguretat | **NetworkPolicy** |
| Més nodes amb el mateix rang de pods | Reduir `--default-max-pods-per-node` (en crear) o afegir CIDR de pods no contigus |

**Paranys.** (1) Pods màx. per node: **no es canvia** després de crear el clúster/grup de nodes; per defecte **110**, màx. **256**. (2) El rang del pla de control és **permanent i únic** a la VPC. (3) Clúster encallat en aprovisionament = **falten IP de pods**. (4) Basat en rutes: **/24 per node** i un sol rang per a pods+serveis.

### Autoavaluació

**En crear un clúster VPC-native, queda molt de temps en «aprovisionant». Quina és la causa més probable i com la mitigues?**

No hi ha **IP suficients al rang d'adreces de pods**. Mitigació: fer servir un rang de pods més gran, reduir els pods màxims per node en crear o afegir rangs de pods addicionals mitjançant CIDR de diversos pods no contigus.
**Un grup de nodes es va crear amb el màxim per defecte de pods per node i ara el vols reduir. El pots modificar?**

No: el valor **no es pot canviar** després de crear el clúster o el grup de nodes. Caldria crear un nou grup de nodes amb el valor desitjat (`--default-max-pods-per-node`; per defecte 110, màxim 256). A més, només és configurable en clústers VPC-native.
**Has de protegir amb Cloud Armor una aplicació a GKE. Quins recursos crees?**

La política de Cloud Armor amb el target de tipus **Ingress de GKE** i un objecte **BackendConfig** amb `spec.securityPolicy.name` apuntant a la política.
**Per una bretxa de seguretat has d'impedir que els pods es comuniquin lliurement entre ells. Què configures?**

Una **política de xarxa (NetworkPolicy)** al clúster de GKE per limitar la comunicació entre pods.
**En llistar les rutes de la VPC veus rutes amb next hop el nom de diversos nodes d'un clúster GKE. Quin tipus de clúster és i què implica per als pods?**

En llistar les rutes de la VPC veus rutes amb _next hop_ el nom de diversos nodes d'un clúster GKE. Quin tipus de clúster és i què implica per als pods?

És un clúster **basat en rutes**: cada node rep un rang **/24** per als seus pods i el clúster fa servir un únic rang per a pods i serveis. Un clúster natiu de la VPC faria servir IP d'àlies, amb un rang de pods i un altre de serveis.
**El teu clúster privat ha de ser administrable des de l'oficina (203.0.113.0/29) però no des d'internet. Què fas?**

Habilitar **xarxes autoritzades del pla de control**: `gcloud container clusters update … --enable-master-authorized-networks --master-authorized-networks 203.0.113.0/29`. Només el rang principal de la subxarxa, el rang secundari de pods i els rangs autoritzats accediran al pla de control.

09

## Annex: xarxes heretades, observabilitat i vocabulari

Peces soltes que l'examen fa servir com a distractors o com a detall de troubleshooting: legacy networks, IP forwarding, logs, rangs de health checks, URL signades, Golden Signals i el glossari de sigles.

**Correccions a la font:** «PerKit» → **PerfKit** Benchmarker, «Jija2» → **Jinja2**, «dónd ey» → «dónde y», «par ayudar» → «para ayudar», «habilita» → «habilitar», i l'espai sobrant a «los backends». Les definicions buides del vocabulari (MTU, WAN, SD-WAN, BGP, TLS, PoP) es completen a sota i es marquen com a ampliació.

### Xarxes heretades (Legacy Network)

**Obsoletes:** ja no es poden crear i moltes funcions noves de Google Cloud no les suporten. Bona pràctica: fer servir **xarxes de VPC**. (Dada no verificada amb documentació oficial en aquesta guia: tractar-la com a coneixement general, «no crear xarxes noves d'aquest tipus».)

| Aspecte | Xarxa heretada ❌ | Xarxa de VPC ✅ |
| --- | --- | --- |
| Creació | Ja no es poden crear | Es poden crear |
| Rang d'IP | Un únic rang global, no divisible en subxarxes | Es divideix en subxarxes |
| Subxarxes | No existeixen subxarxes regionals | Zero o més subxarxes a cada regió |
| Eines de xarxa | Certes funcions no disponibles | Totes les eines de xarxa de Google Cloud |

Si l'enunciat parla d'una xarxa amb **un sol rang global sense subxarxes** i demana fer servir funcions modernes → **migrar a una VPC** (no hi ha opció de «crear una altra legacy»).

### IP forwarding (reenviament d'IP)

🔀

#### Per defecte: deshabilitat

La VM descarta paquets l'origen/destinació dels quals no sigui la seva pròpia IP.

⚙️

#### Nivell d'instància

Es configura per VM; segons la font es pot habilitar després de crear-la editant-ne les propietats.

🧭

#### Ús típic

ampliació Appliances de xarxa (NVA, tallafoc, router) que actuen com a següent salt d'una ruta.

\# ampliación: habilitar al crear la VM
gcloud compute instances create nva-1 --zone=europe-west1-b --can-ip-forward

**No verificat:** la documentació oficial indica que `canIpForward` normalment es fixa en la **creació**; la font diu que es pot editar després. Comprova el comportament actual abans de donar-ho per vàlid en un examen o en producció.

### Cloud Audit Logs i Cloud Logging

**Cloud Audit Logs**: visibilitat de **qui va fer què, quan i on** per a tota l'activitat d'usuaris a GCP. S'integra amb eines SIEM populars.

#### Categories de registres de Cloud Logging

☁️

#### Platform Logs

Registres de plataforma: els escriuen els serveis de Google Cloud.

🧱

#### Component Logs

Com els de plataforma, però els generen components de programari de Google que s'executen als teus sistemes.

🔐

#### Security Logs

Responen «qui va fer què, on i quan?».

-   Cloud Audit Logs
-   Access Transparency

✍️

#### User-written Logs

Els escriuen les teves aplicacions i serveis.

-   Ops Agent / Agent Log
-   Cloud Logging API
-   Cloud Logging i biblioteques de client

🌍

#### Multicloud & Hybrid-cloud logs

Registres d'altres proveïdors de núvol i de núvols híbrids.

### Health checks (verificacions d'estat)

Perquè funcionin cal crear una regla de tallafoc d'**entrada (allow)** que permeti al trànsit dels sistemes de sondeig de Google arribar als backends. Sense ella els backends es marquen **unhealthy**.

| Rangs d'origen dels sondejos |
| --- |
| `35.191.0.0/16` |
| `130.211.0.0/22` |
| `209.85.152.0/22` |
| `209.85.204.0/22` |

*Sense la regla d'entrada, els backends apareixen com a no saludables encara que l'aplicació funcioni.*

**No verificat:** la llista de la font agrupa els 4 rangs. Segons el tipus de balancejador, Google documenta subconjunts diferents (p. ex. `35.191.0.0/16` i `130.211.0.0/22` a la majoria; els rangs `209.85.*` per al passthrough extern). Confirma el rang exacte del teu balancejador a la documentació vigent.

### Crear una URL signada per a un bucket

**1 · Crear clau de sol·licitud signada**El bucket necessita tenir habilitat l'accés a Cloud CDN (backend bucket).

**2 · Afegir la clau**Associar la clau creada al bucket.

**3 · Donar permisos al compte de servei de Cloud CDN\***Rol: `objectViewer`.

**4 · Generar la URL signada**Només amb gcloud (no existeix a la consola): `gcloud compute sign-url`.

\# ampliación: ejemplo orientativo de los 4 pasos (sustituye valores)
head -c 16 /dev/urandom | base64 | tr +/ -\_ | tr -d '\\n' > key.txt
gcloud compute backend-buckets add-signed-url-key BACKEND\_BUCKET --key-name=KEY --key-file=key.txt
gcloud storage buckets add-iam-policy-binding gs://BUCKET \\
  --member=serviceAccount:service-PROJECT\_NUMBER@cloud-cdn-fill.iam.gserviceaccount.com \\
  --role=roles/storage.objectViewer
gcloud compute sign-url "https://DOMINIO/objeto" --key-name=KEY --key-file=key.txt --expires-in=30m

\*El compte de servei de Cloud CDN **no apareix** a la llista de comptes de servei del projecte: és propietat de Cloud CDN, no del projecte. Referència: [cloud.google.com/cdn/docs/using-signed-urls](https://cloud.google.com/cdn/docs/using-signed-urls). L'exemple de comandes és ampliació i no està verificat amb la versió actual de la CLI.

### PerfKit Benchmarker

📊

#### PerfKit Benchmarker

Eina **open-source creada per Google** que facilita i accelera les tasques de rendiment de xarxa i les proves (benchmarks). Consulta'n la documentació i la de **millors pràctiques en el disseny de xarxes VPC**.

### Senyals d'observabilitat: Four Golden Signals

Quatre senyals que mesuren el **rendiment i la fiabilitat** dels sistemes.

⏱️

#### Latència (latency)

Quant triga una part del sistema a retornar un resultat. Afecta directament l'experiència de l'usuari; un canvi pot indicar problemes emergents o mesurar millores.

**Com es mesura:**

-   Pàgina de càrrega de latència
-   Nre. de sol·licituds esperant un fil
-   Durada de la consulta (query duration)
-   Temps fins a la primera resposta
-   Temps fins a completar el retorn de dades

🚦

#### Trànsit (traffic)

Quantes peticions arriben al sistema. La tendència històrica serveix per **planificar la capacitat** i calcular la despesa en infraestructura.

**Com es mesura:**

-   Peticions HTTP/s
-   Estàtic vs dinàmic
-   I/Os de xarxa
-   Sessions concurrents
-   Transaccions i reintents per segon
-   Peticions i connexions actives
-   IOPS escrits/llegits

📈

#### Saturació (saturation)

Demanda actual: com de ple està el servei, centrant-se en els **recursos més limitats**.

**Com es mesura:**

-   % de memòria, de grup de subprocessos, de memòria cau, de disc i de CPU
-   Quota de disc i de memòria
-   Connexions disponibles
-   Nre. d'usuaris al sistema

❌

#### Errors (errors)

Esdeveniments que mesuren fallades o altres incidències: resultats incorrectes o comportament no desitjat. Poden indicar problemes de configuració, capacitat o **violacions d'SLO**.

**Com es mesuren:**

-   Respostes o contingut incorrectes
-   Codis HTTP 400/500
-   Peticions fallides, excepcions, stack traces
-   Servidors que fallen health checks
-   Connexions caigudes

| Símptoma a l'enunciat | Senyal | Exemple de mètrica de xarxa |
| --- | --- | --- |
| «Les pàgines triguen més a carregar» | Latència | Temps fins a primera resposta |
| «Planificar capacitat / cost» | Trànsit | Peticions/s, connexions actives |
| «Gairebé sense recursos / quota» | Saturació | % CPU, connexions disponibles |
| «Augmenten els 5xx / fallen els health checks» | Errors | Codis 500, peticions fallides |

Memoritza **L-T-S-E**: Latency, Traffic, Saturation, Errors. Els health checks fallits compten com a **errors**; el % d'ús d'un recurs limitat és **saturació**.

### Vocabulari (glossari visual)

📏

#### MTU

**Maximum Transmission Unit** (Unitat Màxima de Transmissió).

ampliació Mida màxima de paquet sense fragmentar; a VPC el valor per defecte és 1460 bytes i és configurable.

📄

#### TFTP

**Trivial File Transfer Protocol**: versió bàsica de FTP per transferir fitxers petits. Fa servir **UDP port 69**. A Google Cloud s'utilitza darrere d'un **network load balancer**.

🌐

#### WAN

**Wide Area Network**.

ampliació Xarxa que connecta seus geogràficament llunyanes (p. ex. on-prem ↔ núvol).

🛰️

#### SD-WAN

**Software-Defined Wide Area Network**.

ampliació WAN gestionada per programari que tria el millor enllaç; a GCP s'integra, p. ex., amb router appliances de NCC.

🧭

#### BGP

**Border Gateway Protocol**.

ampliació Protocol d'encaminament dinàmic que fa servir Cloud Router per intercanviar rutes amb Interconnect i VPN.

🔒

#### TLS

**Transport Layer Security**.

ampliació Xifratge de transport; els balancejadors proxy el poden terminar (SSL offload).

📍

#### PoP

**Point of Presence**.

ampliació Punt de presència de Google a la vora on es connecta amb proveïdors i ISP (peering, Interconnect, CDN).

🧩

#### Deployment Manager

Servei de GCP per automatitzar, mitjançant codi, el desplegament d'infraestructura. Plantilles amb **Jinja2** i **Python**.

actualitzat Suport discontinuat l'1-abr-2026; substituït per **Infrastructure Manager** (Terraform).

Deployment Manager: dada de la guia germana (PCA), verificada allà; no s'ha tornat a verificar per a aquesta guia PNE. En exercicis nous d'IaC de xarxa, fes servir **Terraform / Infrastructure Manager**.

### Quan usar què

| Necessitat | Tria |
| --- | --- |
| Qui va fer què, quan i on | Cloud Audit Logs (Security Logs) |
| Logs de la teva app en una VM | Ops Agent (User-written Logs) |
| Backends «unhealthy» després de crear el balancejador | Regla de tallafoc ingress allow per a rangs de sondeig |
| Accés temporal a contingut privat via CDN | URL signada (`gcloud compute sign-url`) |
| Mesurar el rendiment de xarxa de manera repetible | PerfKit Benchmarker |
| Una VM ha d'encaminar trànsit aliè (appliance) | IP forwarding a la instància |
| Xarxa sense subxarxes, un rang global | Legacy: migrar a VPC |

### Autoavaluació

**Acabes de crear un balancejador i tots els backends surten com a unhealthy, però l'app respon bé per IP interna. Què comproves primer?**

Que existeixi una regla de tallafoc d'**entrada (allow)** per als rangs de sondeig de Google (`35.191.0.0/16`, `130.211.0.0/22`; i els `209.85.*` segons el tipus de balancejador) cap al port del health check. Sense ella els sondejos no arriben.
**Una VM actua com a appliance de tallafoc i és next hop d'una ruta, però descarta el trànsit de pas. Què falta?**

Habilitar **IP forwarding** a la instància (deshabilitat per defecte; es configura a nivell de VM). Sense ell la VM descarta paquets que no són per a la seva pròpia IP.
**Un client té una xarxa heretada amb un únic rang global i vol segmentar per regió. És possible?**

No: les xarxes heretades no admeten subxarxes regionals i ja no es poden crear. Cal migrar a una **xarxa de VPC**, que admet zero o més subxarxes per regió.
**En generar una URL signada per a un backend bucket obtens 403 encara que la signatura és correcta. Quin pas del procediment probablement falta?**

Donar al **compte de servei de Cloud CDN** el rol `objectViewer` sobre el bucket. Aquest compte és propietat de Cloud CDN i no apareix a la llista de comptes de servei del projecte, per la qual cosa cal concedir-lo pel seu identificador.
**Els usuaris reporten lentitud i veus que els health checks de diversos servidors fallen i pugen els 5xx. Quins Golden Signals indiquen això?**

**Errors** (5xx, servidors que fallen health checks) i, com a conseqüència, probablement **latència**. Comprova també la **saturació** (CPU, connexions disponibles) com a causa arrel.
**Necessites generar una URL signada des de la consola de Google Cloud. Com?**

No es pot: només amb `gcloud compute sign-url` (o biblioteques/signatura pròpia). La consola no ofereix aquesta opció.

10

## Xuleta final: decisions de xarxa ràpides

Repàs d'última hora: paraules clau de l'enunciat → decisió de xarxa.

### Paraules clau → servei

| Si l'enunciat diu… | Pensa en… | Cap. |
| --- | --- | --- |
| Resoldre noms on-prem des de la VPC | Zona de reenviament de Cloud DNS | 02 |
| Resoldre noms de la VPC des d'on-prem | Política de servidor DNS entrant | 02 |
| Diverses VPC han de consultar els mateixos servidors on-prem | Zona de peering de DNS (no hi ha reenviament transitiu) | 02 |
| Mateix nom, resposta diferent dins i fora | Split horizon DNS | 02 |
| HTTP/S global amb una sola IP anycast i URL map | Application Load Balancer global extern | 03 |
| TCP amb terminació a la vora i SSL offload | Proxy Network Load Balancer | 03 |
| Conservar la IP d'origen, UDP o protocols no TCP | Passthrough Network Load Balancer | 03 |
| La mateixa sessió sempre al mateix backend | Afinitat de sessió (cookie / IP de client) | 03 |
| Ample de banda alt i latència predictible cap a on-prem | Dedicated Interconnect | 04 |
| Sense presència en una colocation de Google | Partner Interconnect (L2 o L3) | 04 |
| Xifratge per IPsec sobre Internet amb SLA 99,99 % | HA VPN (2 túnels/interfície) | 04 |
| Rutes dinàmiques entre VPC i on-prem | Cloud Router (BGP) | 04 |
| Filtratge per FQDN, geolocalització o amenaces | Cloud NGFW Standard | 05 |
| Prevenció d'intrusions, filtratge d'URL, inspecció TLS | Cloud NGFW Enterprise | 05 |
| Només detectar amenaces (sense bloquejar) | Cloud IDS | 01 |
| Evitar l'exfiltració des de serveis gestionats | VPC Service Controls | 05 |
| WAF i mitigació DDoS a la vora | Cloud Armor (Enterprise per a protecció avançada) | 05 |
| VM sense IP pública amb sortida a Internet | Cloud NAT | 06 |
| Connectar moltes VPC i seus en hub-and-spoke | Network Connectivity Center | 06 |
| Cachejar contingut estàtic prop de l'usuari | Cloud CDN | 06 |
| Verificar si A arriba a B i per què no | Connectivity Tests (Network Intelligence Center) | 07 |
| Regles de tallafoc sense ús o massa permissives | Firewall Insights | 07 |
| Pods amb IP enrutables de la VPC | Clúster GKE natiu de VPC (àlies d'IP) | 08 |

### Arbre de diagnòstic per capes

**1 · Hi ha ruta?**Connectivity Tests, taula de rutes, Cloud Router i anuncis BGP

**2 · Ho permet el tallafoc?**Polítiques, regles implícites, Firewall Insights, registre de regles

**3 · Resol el nom?**Zones, reenviament, peering, metadades 169.254.169.254

**4 · Està sa el backend?**Health checks, logs del balancejador, afinitat i capacitat

**5 · És la xarxa o l'aplicació?**Performance Dashboard, Monitoring, Trace, Golden Signals

### Regles d'or

#### 🛡️ Seguretat

-   Prefereix polítiques de tallafoc a regles de VPC.
-   Etiquetes segures en lloc d'IP fixes.
-   Prova VPC-SC en mode dry run abans d'aplicar-lo.

#### 🧱 Disponibilitat

-   Dos túnels per interfície a HA VPN.
-   Quatre connexions per al 99,99 % d'Interconnect.
-   Balancejadors globals davant de fallades regionals.

#### 💰 Costos i rendiment

-   Premium Tier per al millor rendiment global.
-   Cloud CDN per reduir sortida i latència.
-   Dimensiona amb folgança els rangs IP de subxarxa, pods i NAT.

### Canvis respecte als apunts originals

| Apunts | Avui |
| --- | --- |
| Cloud Armor Managed Protection Plus | Cloud Armor Enterprise (Annual o Paygo) |
| Traffic Director / Anthos Service Mesh | Cloud Service Mesh |
| Regles de tallafoc de VPC | Cloud NGFW (Essentials, Standard, Enterprise) amb polítiques jeràrquiques i de xarxa |
| HTTP(S) LB, TCP/SSL proxy, LB intern | Application, Proxy Network i Passthrough Network Load Balancer |
| NCC amb dos tipus de radis | Radis VPC, VPC de productor, NCC Gateway i híbrids |
| Afinitat: IP de client, cookie generada… | S'afegeix STRONG\_COOKIE\_AFFINITY; el balancejador clàssic només admet tres opcions |
| Deployment Manager | Infrastructure Manager (Terraform) |

### Autoavaluació final

**Dues VPC necessiten resoldre els noms d'un DNS on-prem connectat només a la primera. Com?**

Zona de **reenviament** autoritzada a la VPC que té la connexió i una zona de **peering** a la segona que apunta a la primera: Cloud DNS no enruta de manera transitiva cap a destinacions de reenviament.
**Necessites un 99,99 % de disponibilitat amb Dedicated Interconnect en una regió. Quin mínim desplegues?**

**Quatre connexions** repartides en dues combinacions d'instal·lació i domini de disponibilitat de vora dins d'un mateix metro, amb quatre adjunts VLAN.
**El proveïdor de Partner Interconnect gestiona BGP per tu. Quin tipus és i quina limitació té?**

**Capa 3**. Pots preactivar l'adjunt, però no es passen valors MED, així que no prioritzes rutes amb ells.
**Vols bloquejar programari maliciós i filtrar URL completes en el trànsit de sortida de les VM.**

**Cloud NGFW Enterprise** (IDPS, sandbox antimalware, filtratge d'URL amb inspecció TLS). Cloud IDS per si sol només detecta.
**Una app darrere d'un balancejador clàssic necessita afinitat per capçalera. És possible?**

No: l'Application LB clàssic només admet **NONE, CLIENT\_IP i GENERATED\_COOKIE**. L'afinitat per capçalera exigeix un Application LB global o regional modern.

### Fonts i propers passos

-   [Guia oficial de l'examen PCNE](https://cloud.google.com/learn/certification/guides/cloud-network-engineer)
-   [Triar un balancejador de càrrega](https://docs.cloud.google.com/load-balancing/docs/choosing-load-balancer) · [Cloud NGFW](https://docs.cloud.google.com/firewall/docs/about-firewalls)
-   [Network Intelligence Center](https://docs.cloud.google.com/network-intelligence-center/docs/overview) · [SLA de Cloud Interconnect](https://docs.cloud.google.com/network-connectivity/docs/interconnect/sla)
