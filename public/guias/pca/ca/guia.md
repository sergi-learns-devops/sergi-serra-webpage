# Guia visual · Google Cloud Professional Cloud Architect

PROFESSIONAL CLOUD ARCHITECT

# Guia visual · Google Cloud Professional Cloud Architect

Resum visual i actualitzat del temari, construït a partir dels teus apunts i contrastat amb la documentació oficial de Google Cloud. Cada capítol acaba amb preguntes d'escenari a l'estil de l'examen.

**2 h**durada

**50–60**preguntes test / multiselecció

**2 casos**d'estudi (20–30 % de l'examen)

**200 USD**taxa d'inscripció

00

## L'examen i com utilitzar la guia

Què avalua el PCA avui, quins casos d'estudi hi ha i com es reparteix aquesta guia.

Dades de l'examen contrastades amb la [pàgina oficial de la certificació](https://cloud.google.com/learn/certification/guides/professional-cloud-architect) (durada, format, taxa, casos d'estudi i marc Well-Architected). Els apunts originals no incloïen aquesta secció.

### Què avalua l'examen

El Professional Cloud Architect dissenya, desenvolupa i gestiona solucions segures, escalables, eficients, rendibles i d'alta disponibilitat que compleixen objectius de negoci. Cal conèixer estratègia cloud, disseny de solucions, migració de càrregues, desplegament i orquestració, optimització i tecnologies open source, en entorns heretats, multicloud o híbrids.

📐

#### 1\. Dissenyar i planificar l'arquitectura

Requisits de negoci i tècnics, xarxa, emmagatzematge i còmput, migració. ~30 % de l'examen

🧰

#### 2\. Gestionar i aprovisionar la infraestructura

Xarxa, emmagatzematge, còmput, IaC.

🛡️

#### 3\. Dissenyar per a la seguretat i el compliment

IAM, protecció de dades, perímetres, normativa.

📊

#### 4\. Analitzar i optimitzar processos

Processos tècnics i de negoci, costos, resiliència.

🚀

#### 5\. Gestionar implementacions

CI/CD, estratègies de desplegament, assessorament a desenvolupadors.

🔭

#### 6\. Excel·lència operativa i de la solució

Observabilitat, fiabilitat, SRE, resposta a incidents.

Només el pes de la secció 1 (~30 %) està confirmat a la guia de renovació oficial; no s'han verificat els pesos de les altres cinc seccions, per això no es mostren.

### Marc de referència: Well-Architected Framework

Google exigeix familiaritat amb el seu **Well-Architected Framework**; els seus pilars impregnen les preguntes. Quan dubtis entre dues respostes, tria la que millor equilibri aquests sis pilars amb el requisit de l'enunciat.

**⚙️ Excel·lència operativa**automatitzar, observar

**🔒 Seguretat**mínim privilegi, xifratge

**🧱 Fiabilitat**HA, DR, SLOs

**⚡ Rendiment**escala, latència

**💰 Costos**FinOps, ús adequat

**🌱 Sostenibilitat**eficiència de recursos

### Casos d'estudi

Cada examen inclou **2 casos** (20–30 % de les preguntes), mostrats en pantalla dividida. Es prenen d'aquests quatre:

#### EHR Healthcare

Sanitat: història clínica electrònica, compliment i dades sensibles.

#### Altostrat Media

Mitjans amb IA generativa.

#### Cymbal Retail

Comerç en línia en creixement, catàleg massiu, IA generativa.

#### KnightMotives Automotive

Sector automoció amb integració d'IA.

Llegeix els casos d'estudi oficials abans de l'examen i extreu per a cadascun: requisits de negoci, requisits tècnics, restriccions (regulació, pressupost, on-prem existent) i quins serveis d'aquesta guia hi encaixen.

### Mapa de la guia

| Capítols | Tema | Àrees de l'examen |
| --- | --- | --- |
| 01–02 | Jerarquia de recursos, facturació, IAM, comptes de servei, auditoria | 1, 3 |
| 03–04 | Emmagatzematge i bases de dades | 1, 2, 4 |
| 05 | Xarxa i connectivitat híbrida | 1, 2, 3 |
| 06–08 | Còmput, GKE, serverless i operacions | 1, 2, 6 |
| 09–13 | Dades, CI/CD, IA, API, desplegaments, SRE | 4, 5, 6 |
| 14 | Xuleta final: arbres de decisió i glossari | totes |

### Com llegir els avisos

Regla o trampa típica de l'examen.

El que ha canviat respecte als apunts originals (verificat amb documentació oficial).

Drecera per recordar o decidir.

Error comú o limitació important.

upd marca contingut ampliat o corregit respecte al document original. El que està marcat com a «ampliació» prové de coneixement general de l'examen i no sempre s'ha verificat amb el MCP; confirma'l a la documentació oficial.

01

## Fonaments de GCP, jerarquia de recursos i facturació

Com s'organitza tot a Google Cloud (Organització → Carpetes → Projectes → Recursos), com s'hereta la política i com es paga. Base de gairebé totes les preguntes d'IAM i govern de l'examen PCA.

### Sobre Google Cloud Platform (GCP)

Són serveis de computació al núvol que el mateix Google utilitza per als seus serveis (Gmail, Maps, entre d'altres).

Tots els serveis de GCP proporcionen eines que compleixen la normativa **PCI DSS** sobre la protecció de la informació de les targetes de pagament dels clients.

🌍

#### 34 regions

Ubicacions geogràfiques

🏢

#### 101 zones

Dins de les regions

📡

#### 147 ubicacions de xarxa perimetral

Edge locations

🗺️

#### +200 països i territoris

Disponibilitat

Font de les xifres: 14 de juny de 2022.

Les xifres de regions, zones i edge locations són les del document original (juny 2022) i creixen amb el temps; no s'han reverificat. Per a l'examen importa el concepte (regió > zona > edge), no el nombre exacte.

### Configura un entorn de solució al núvol: la jerarquia de recursos

Dins de GCP existeix una **jerarquia de recursos** per organitzar i administrar les entitats de forma jeràrquica. Està dividida així:

-   Organització
-   Carpetes
-   Projectes
-   Recursos

Aquesta organització jeràrquica permet establir **polítiques de control d'accés** i l'administració d'identitats i accessos (**IAM**).

*La política vigent en un recurs = política del propi recurs ∪ política heretada dels seus recursos principals.*

#### Arbre amb herència de polítiques

🏢 Organització Política X

⬇ hereta X

📁 Carpeta X (heretada) \+ Y (pròpia)

⬇ hereta X + Y

📦 Projecte X Y \+ Z (pròpia)

⬇ hereta X + Y + Z

🖥️ Compute Engine (VM)

📨 Tema de Pub/Sub

🪣 Dipòsit de Cloud Storage

🎯

#### Propòsit de la jerarquia

-   Proporciona una **jerarquia de propietat**: el cicle de vida d'un recurs es vincula al seu superior immediat.
-   Proporciona **punts de connexió i herència** per al control d'accés i les polítiques de l'organització.
-   Tots els recursos, excepte el node organització, tenen un element superior.

➕

#### Política vigent

És la **unió** de la política establerta al recurs i la política heretada dels seus recursos principals. L'herència és **transitiva**.

Les polítiques d'organització s'apliquen pel que fa a recursos.

**Herència = unió, només cap avall.** Un permís concedit en un nivell superior no es pot treure en un d'inferior amb IAM «allow» (la unió només suma). Per això s'assigna al nivell més baix possible (mínim privilegi).

**Ampliació (coneixement general, no és al document original):** **Organization Policy** (restriccions com `constraints/compute.requireOsLogin` o restringir ubicacions de recursos) defineix _què es pot fer_ (baranes de seguretat), mentre que IAM defineix _qui ho pot fer_. Totes dues s'hereten per la jerarquia. Existeixen també polítiques IAM «deny» i etiquetes (tags) com a complement modern.

### Què és una organització?

És el **node arrel** de la jerarquia de recursos de GCP. És el recurs principal de les carpetes i els projectes. Està estretament associat a un compte de **Google Workspace** o **Cloud Identity**. Quan un usuari amb compte de Google Workspace o Cloud Identity crea un projecte, se li aprovisiona automàticament un recurs d'organització.

👑

#### Rols de l'organització

-   **Administrador de l'organització**: control sobre tots els recursos del núvol; útil per auditar.
-   **Creador de projectes**: controla la creació del projecte; control sobre qui pot crear projectes.

🛠️

#### Rols d'administrador de recursos

-   **Administrador**: control total sobre tots els recursos.
-   **Visor**: veure l'accés a tots els recursos.

### Què és un recurs de carpeta?

Constitueixen un mecanisme d'agrupació addicional i suposen **límits d'aïllament entre projectes**. Es consideren _sub-organitzacions_ dins de l'organització. S'usen per diferenciar entitats legals, departaments i equips dins d'una empresa.

-   Les carpetes permeten la **delegació de drets d'administració**.
-   Actuen com a **punt d'herència** de polítiques d'IAM i de l'organització.

🔧

#### Administrador

Control total sobre les carpetes.

➕

#### Creador

Explora la jerarquia i crea carpetes.

👁️

#### Visor

Veu carpetes i projectes sota un recurs.

### Què és un projecte a GCP?

Es pot considerar l'**entitat organitzadora bàsica**. Està compost per la configuració, els permisos i altres metadades. Els recursos d'un mateix projecte poden treballar conjuntament, subjectes a les regles de regions i zones. **Un projecte no pot accedir als recursos d'un altre**, tret que s'utilitzi una **VPC compartida** o l'**intercanvi de trànsit entre xarxes de VPC (VPC peering)**. Els projectes es poden **migrar a una altra organització**.

#### Tots els projectes consisteixen en:

🆔

#### Dos identificadors

-   **ID de projecte**: identificador global únic assignat per GCP.
-   **Número de projecte**: s'assigna automàticament en crear-lo; de només lectura.

✏️

#### Nom per mostrar

Mutable (es pot canviar).

🔄

#### Estat del cicle de vida

-   `ACTIVE`
-   `LIFECYCLE_STATE_UNSPECIFIED`
-   `DELETE_REQUESTED`
-   `DELETE_IN_PROGRESS`

🏷️

#### Etiquetes

Per filtrar projectes.

🕒

#### Hora de creació

Marca temporal del projecte.

| Identificador | Qui l'assigna | Canvia? | Únic? |
| --- | --- | --- | --- |
| **ID de projecte** | GCP (global) | No | Sí, globalment |
| **Número de projecte** | Automàtic en crear | No (només lectura) | Sí |
| **Nom per mostrar** | L'usuari | Sí (mutable) | No necessàriament |

#### Crear, esborrar i recuperar un projecte

**Crear**Menú principal → IAM → Manage Resources

**Esborrar**El projecte passa a DELETE\_REQUESTED

**Recuperar (≤ 30 dies)**IAM → Manage Resources → Resources Pending Deletion

-   En un projecte hi ha d'haver **un mínim d'un usuari**. Es poden afegir tants usuaris com es vulgui i assignar-los diversos permisos.
-   Per gestionar correctament els permisos es pot utilitzar **Cloud Identity** (cal ser propietari d'un domini): producte d'Identitat com a Servei (IDaaS) i gestió de la mobilitat empresarial.

🧰

#### Rols d'administrador de recursos (projecte)

-   **Creador**: crea nous projectes (propietari automàtic) i migra nous projectes a l'organització.
-   **Eliminador**: elimina projectes.

🔑

#### Rols bàsics dins de projectes

-   **Owner / Propietari**: accés complet a tots els recursos.
-   **Editor**: edita l'accés a la majoria dels recursos.
-   **Viewer**: accés de lectura a la majoria dels recursos.
-   **Browser / Navegador**: lectura per navegar per la jerarquia del projecte (carpeta, organització i política IAM). **No** permet veure els recursos del projecte.

#### Comparativa de rols bàsics

| Rol bàsic | Abast | Veure recursos | Editar recursos | Accés total |
| --- | --- | --- | --- | --- |
| **Owner** (Propietari) | Tots els recursos | ✅ | ✅ | ✅ accés complet |
| **Editor** | La majoria dels recursos | ✅ | ✅ (edita l'accés a la majoria) | ❌ |
| **Viewer** | La majoria dels recursos | ✅ (lectura) | ❌ | ❌ |
| **Browser** (Navegador) | Jerarquia del projecte (carpeta, organització, política IAM) | ❌ no veu els recursos | ❌ | ❌ |

**Mínim privilegi:** els rols bàsics (Owner/Editor/Viewer) són molt amplis i afecten tots els serveis del projecte. A l'examen, si l'enunciat demana «accés granular» o «només el necessari» → **rols predefinits** (o personalitzats), no bàsics. I evita assignar-los a comptes de servei per defecte amb `roles/editor`.

### Les API als projectes

En els projectes podem habilitar les **API**: interfícies programàtiques per als serveis de GCP que permeten automatitzar els fluxos de treball mitjançant un llenguatge de programació.

\# Eliminar un proyecto de GCP
gcloud projects delete <project\_id>

\# Listar las API habilitadas en un proyecto
\# 1) conocer el Project ID
gcloud projects list
\# 2) listar los servicios habilitados
gcloud services list --project <project\_id>

El document original escriu `gcloud project list`; l'ordre correcta de la CLI és `gcloud projects list` (en plural), com es mostra a dalt.

### Què és un recurs?

Són els components fonamentals que conformen tots els serveis de Google Cloud. Un recurs pot ser: **màquines virtuals de Compute Engine**, **temes de Pub/Sub** o **dipòsits (buckets) de Cloud Storage**.

### Compte de facturació (Cloud Billing)

Defineix **qui paga** per un conjunt determinat de recursos de Google Cloud. Per utilitzar els serveis cal tenir un compte de facturació vàlid i **vincular-lo als projectes**. També cal un compte de facturació per pagar l'ús de les API de **Google Maps Platform**.

💳 Compte de facturació

⬇ es vincula a

📦 Projecte 1

📦 Projecte 2

📦 Projecte N

#### Flux: crear i vincular un compte de facturació

**1\. Crear**Menú principal → Billing → Manage Billing Accounts

**2\. Seleccionar projecte**Triar el projecte a vincular

**3\. Vincular**Menú principal → Billing → «Vincular un compte de facturació»

**4\. Triar compte**Al desplegable, el compte nou creat per a aquest projecte

⏸️

#### Deshabilitar la facturació

Facturació → «Administració de comptes» → tres punts a la dreta del projecte → **«Inhabilitar la facturació»** → confirmar de nou.

🔒

#### Tancar un compte de facturació

Botó homònim a la pantalla anterior, al marge superior. Les despeses en serveis associats s'aturaran i passaran al compte principal.

### Com crear un pressupost

Primer, el compte de facturació ha de tenir els permisos: `billing.budgets.create`, `billing.budgets.get` i `billing.budgets.list`.

**1\. Permisos**billing.budgets.create / get / list

**2\. Consola → Facturació**Obrir la secció de facturació

**3\. «Pressupostos i alertes»**Crear un nou pressupost

**4\. (Opcional) Exportació**«Exportació de la facturació» → BigQuery

També es pot exportar la facturació a una base de dades de **BigQuery**, on les dades es recopilen, ordenen i filtren per a la seva anàlisi posterior. S'habilita a «Exportació de la facturació» dins de la secció de facturació.

«Analitzar el cost per projecte/etiqueta amb SQL» → **exportació de facturació a BigQuery**. «Avisar quan la despesa arribi a un llindar» → **pressupost + alertes** (les alertes no aturen la despesa per si soles).

### Rols relacionats amb la facturació

Assignar el rol a l'usuari/grup a nivell d'organització: `roles/billing.admin`.

| Rol | Descripció | Nivell d'operació |
| --- | --- | --- |
| `roles/billing.creator` | Creador de comptes de facturació | Organització / compte de facturació |
| `roles/billing.admin` | Administrador de comptes de facturació (**no pot crear** comptes) | Organització / compte de facturació |
| `roles/billing.costsManager` | Administrador de costos del compte de facturació | Organització / compte de facturació |
| `roles/billing.viewer` | Visor de comptes de facturació | Organització / compte de facturació |
| `roles/billing.user` | Usuari del compte de facturació | Organització / compte de facturació |
| `roles/billing.projectManager` | Administrador del compte de facturació | Organització, carpeta **o projecte** |

Els **5 primers** rols operen a nivell d'organització o compte de facturació. L'**últim** pot operar a nivell d'organització, carpeta o projecte.

**Rol vs permís.** No confondre: **Rol** → `roles/billing.admin`; **Permís** → `billing.accounts.get`. Els permisos es defineixen usant el plural (`billing.accounts…`); el rol ve definit pel prefix `roles/`.

### Quan utilitzar què

| Si l'enunciat diu… | Tria… |
| --- | --- |
| Agrupar per departament/entitat legal i delegar l'administració | **Carpetes** |
| Aplicar una política a tota l'empresa | **Organització** (node arrel) |
| Controlar qui pot crear projectes | Rol **Creador de projectes** (organització) |
| Comunicar recursos de projectes diferents | **VPC compartida** o **VPC peering** |
| Analitzar la despesa amb SQL | **Exportació de facturació a BigQuery** |
| Qui pot crear comptes de facturació | `roles/billing.creator` (el `billing.admin` no pot) |
| Recuperar un projecte esborrat | En **≤ 30 dies** des de «Resources Pending Deletion» |

### Autoavaluació

**Es concedeix una política IAM en una carpeta i una altra de diferent al projecte fill. Quina és la política efectiva sobre una VM del projecte?**

La **unió** de la política del recurs, la del projecte i l'heretada de la carpeta i l'organització. L'herència és transitiva i només baixa per la jerarquia.
**Un departament necessita autonomia per administrar els seus projectes, però l'empresa vol mantenir polítiques comunes. Quin recurs utilitzes?**

Una **carpeta** per departament: permet delegar drets d'administració i serveix de punt d'herència d'IAM i de polítiques de l'organització.
**S'ha esborrat un projecte per error fa 10 dies. Es pot recuperar?**

Sí, fins a **30 dies** des d'IAM → Manage Resources → Resources Pending Deletion. Passat aquest termini, no.
**Quin rol necessita un usuari que ha de crear comptes de facturació i quin NO ho pot fer?**

`roles/billing.creator` crea comptes; `roles/billing.admin` els administra però **no pot crear-los**.
**Un auditor ha de poder navegar per la jerarquia i veure la política IAM, però no veure els recursos del projecte. Quin rol bàsic encaixa?**

**Browser (Navegador)**: lectura per navegar per la jerarquia (incloses carpeta, organització i política IAM), sense veure els recursos.

02

## Cloud IAM, SSO, Audit Logs i comptes de servei

Qui pot fer què sobre quin recurs: tipus de rols i membres, sincronització amb el directori corporatiu, auditoria i gestió d'identitats d'aplicacions. Tema recurrent a l'examen PCA.

### Cloud IAM: administració d'accés i identitat

Permet crear i administrar permisos per als recursos de Google Cloud. **Unifica el control d'accés** dels serveis de GCP en un sol sistema i presenta un conjunt d'operacions coherent. Permet als administradors decidir qui tindrà autorització per utilitzar determinats recursos, amb control i visibilitat absoluts per gestionar-los de forma centralitzada.

*Una política IAM enllaça membres amb rols en un recurs concret de la jerarquia.*

**Principi del mínim privilegi:** bona pràctica a Cloud IAM → assignar els permisos **necessaris i suficients** per exercir les activitats dins de l'empresa. Si l'enunciat diu «només l'imprescindible» o «evitar accés no desitjat» → rols predefinits/personalitzats al nivell més baix possible, i a **grups**, no a usuaris solts.

### Funcions o rols de Cloud IAM

Hi ha **tres tipus** de rols:

🧱

#### Rols bàsics

S'apliquen a **tots els serveis** de Google Cloud en un projecte i afecten tots els recursos del projecte. Nivells d'accés fixos: **propietari, editor i visor**.

També existeix l'**Administrador de Facturació**: administra la facturació i afegeix/elimina administradors sense permisos per administrar recursos del projecte.

Cada projecte pot tenir diversos propietaris, editors, visors i administradors de facturació.

📋

#### Rols predefinits

Permeten especificar **on es poden aplicar**. Donen als membres accés granular a recursos específics i eviten l'accés no desitjat a altres.

Són una **col·lecció de permisos** amb més detall sobre serveis particulars.

🧩

#### Rols personalitzats

Defineixen un **conjunt precís de permisos**.

Exemple: limitar que un operador de Compute Engine pugui **engegar i aturar** instàncies però **no modificar-les**.

| Tipus de rol | Granularitat | Qui el manté | Quan utilitzar-lo |
| --- | --- | --- | --- |
| **Bàsic** | Gruixuda (tot el projecte) | Google | Proves/entorns petits; evitar en producció |
| **Predefinit** | Fina, per servei | Google | Opció per defecte per al mínim privilegi |
| **Personalitzat** | Exacta (tu tries els permisos) | Tu | Quan cap predefinit encaixa |

### Membres d'IAM

Qui pot fer què als recursos de GCP. Hi ha **5 tipus** de membres:

👤

#### Compte de Google

Qualsevol persona que interactua amb GCP. Pot ser qualsevol adreça de correu associada a Google (gmail.com o altres dominis).

👥

#### Grups de Google

Col·lecció amb noms de comptes de Google i comptes de servei; cada grup té una adreça de correu única. Útils per aplicar una política a una col·lecció d'usuaris. **Bona pràctica de Google** i de mínim privilegi.

🌐

#### Dominis de Google Workspace

Representen el nom de domini a Internet de l'organització. En crear un nou usuari s'associa un compte a aquest domini.

🪪

#### Dominis de Cloud Identity

Permet administrar usuaris en grups mitjançant la consola d'administració de Google, però no paguen ni reben els productes col·laboratius de Google Workspace.

🤖

#### Comptes de servei

Pertany a l'**aplicació**, no a un individu. En executar codi s'especifica aquest compte. Se'n poden crear tants com calguin per representar els components lògics de l'aplicació.

**Nota:** no es pot utilitzar Cloud IAM per **crear o administrar** els seus usuaris o grups (això es fa amb Cloud Identity / Google Workspace).

**Grups:** «molts usuaris amb els mateixos permisos» o «rotació freqüent de personal» → concedeix el rol a un **grup de Google** i gestiona la pertinença al grup.

#### Ordres gcloud per a IAM

\# Copiar un rol de IAM a un proyecto diferente
gcloud iam roles copy --source <rol-existente> --destination=<role-id> --dest-project=<dest-project-id>

\# Actualizar un rol de IAM
gcloud iam roles update <roles/role> --project=<project-id> --permissions=permission1,permission2

\# Crear un rol personalizado de IAM
gcloud iam roles create <custom-role> --project=<project\_id> --title=<role-name> --description=<role description> --permissions=permission1,permission2

**Ampliació (coneixement general, no és al document original):** **Workload Identity Federation** permet que càrregues de treball externes (AWS, Azure, GitHub Actions, OIDC/SAML) accedeixin a GCP amb credencials de curta durada **sense crear ni descarregar claus de compte de servei**. Per a l'examen: «evitar claus de SA descarregables» → Workload Identity Federation (fora de GCP) o el compte de servei adjuntat al recurs / Workload Identity a GKE (dins de GCP).

### Directori corporatiu diferent? Google Cloud Directory Sync (GCDS)

Per sincronitzar el directori d'usuaris amb GCP s'utilitza **Google Cloud Directory Sync**, mantenint les mateixes dades d'inici. Ofereix una **sincronització unidireccional programada**: els canvis fets a GCP **no afecten** l'arbre d'Active Directory o LDAP.

### Single Sign-On (SSO)

GCP ofereix inici de sessió únic. Si l'usuari que intenta iniciar sessió a Google està registrat al sistema, Google li dona accés; en cas contrari, li demana les claus d'accés. Això permet **revocar l'accés a GCP**.

-   L'SSO equival a fer una autenticació per **federació via SAML 2.0**: el mètode més efectiu i segur per aprovisionar usuaris cap a Cloud Identity.
-   Es pot utilitzar **Cloud Identity** per configurar SAML SSO.
-   Si SAML2 no és compatible, es recomana una solució de tercers (**ADFS, Ping o Okta**).

*A dalt: aprovisionament amb GCDS. A baix: autenticació federada (SSO) via SAML 2.0.*

| Necessitat | Solució |
| --- | --- |
| Copiar usuaris/grups d'AD o LDAP a Google | **GCDS** (unidireccional, programada) |
| Que els usuaris utilitzin les seves credencials corporatives | **SSO per federació SAML 2.0** amb Cloud Identity |
| L'IdP no suporta SAML 2.0 | Solució de tercers: **ADFS, Ping o Okta** |
| Revocar l'accés a GCP en donar de baixa un empleat | Treure l'usuari de l'IdP/directori (l'SSO ho propaga) |

«L'empresa ja té AD i no vol gestionar usuaris dues vegades» → **GCDS** (sync) + **SAML SSO** (autenticació). GCDS **no** sincronitza de tornada a AD.

### Google Cloud Audit Logs (registres d'auditoria)

Responen a «**qui ha fet què, on i quan?**» als recursos de Google Cloud. Ajuden els equips de seguretat, auditoria i compliment. Donen la mateixa transparència en activitats administratives i accés a dades que en entorns locals, i ajuden l'equip d'Assistència de Google Cloud a solucionar problemes del teu compte.

#### Tipus de registres d'auditoria

| Tipus | Què conté | Exemple / notes |
| --- | --- | --- |
| **Activitat de l'administrador** | Crides a l'API i altres accions que **modifiquen la configuració o les metadades** dels recursos. | Quan els usuaris creen instàncies de VM o permisos d'IAM. |
| **Accés a les dades** | Crides a l'API que **llegeixen la configuració o metadades**, i crides controlades per l'usuari que creen, modifiquen o llegeixen dades proporcionades per l'usuari. | Lectures de dades i metadades. |
| **Esdeveniments del sistema** | Accions de GCP que **modifiquen la configuració** dels recursos. | Els generen els **sistemes de Google**; no els impulsa una acció directa de l'usuari. |
| **Política denegada** | Es registra quan un servei de GCP **rebutja l'accés** a un usuari o compte de servei per incomplir una política de seguretat. | Les polítiques les determinen els **Controls del servei de VPC (VPC Service Controls)**, que envien aquests registres a Cloud Logging. Es generen per defecte i se'n **cobra l'emmagatzematge**. **No es poden inhabilitar**, però es poden utilitzar **filtres d'exclusió** per evitar que es transfereixin i s'emmagatzemin. |

🔎

#### On veure'ls

Consola de GCP → apartat «Operacions» → **Logging**.

📊

#### Tauler simplificat

Pestanya **«Activitat»** a la pàgina de GCP.

«Qui ha esborrat la VM / canviat un permís IAM» → **Admin Activity**. «Qui ha llegit dades d'un bucket/taula» → **Data Access**. «Accés denegat per VPC Service Controls» → **Policy Denied** (no es pot desactivar; excloure amb filtres).

### Gestió de comptes de servei (Service Account)

Proporcionen una **identitat per a interaccions de servidor a servidor**. S'identifiquen mitjançant una adreça de correu electrònic.

#### Tipus de comptes de servei

🛠️

#### Creats per l'usuari

Se'n creen tants com calguin i s'assignen a qualsevol instància de VM.

Rols predefinits

⚙️

#### Predeterminats

Creats automàticament per projecte, amb nom i correu generats automàticament i el **rol d'editor**. Ex.: compte de servei de Compute Engine o App Engine.

Bàsics i predefinits (roles/editor)

🏭

#### Administrats per Google

Executen processos interns de Google en nom seu. Ex.: executar un contenidor de Cloud Run amb accés a qualsevol tema de Pub/Sub. **No s'enumeren** a la pàgina «Comptes de servei».

Bàsics (roles/editor)

Els rols dels comptes de servei es poden assignar a grups o usuaris.

| Tipus de compte de servei | Permisos | Visible a la pàgina? |
| --- | --- | --- |
| Creat per l'usuari | Rols predefinits | Sí |
| Predeterminat | Rols bàsics i predefinits (roles/editor) | Sí |
| Administrat per Google | Rols bàsics (roles/editor) | No |

Els comptes predeterminats reben `roles/editor`, un rol molt ampli. Per a producció, crea comptes de servei propis amb rols predefinits mínims.

#### Com s'autentiquen? Amb claus

☁️

#### Claus administrades per GCP

-   **No es poden descarregar**.
-   Roten automàticament amb un màxim de **2 setmanes**.

📥

#### Claus administrades per l'usuari

-   L'usuari crea i rota les claus.
-   **Sí que es poden descarregar**.
-   L'usuari és l'**únic responsable** de la seva gestió i seguretat.

Si l'enunciat destaca «seguretat de credencials» → prefereix claus **administrades per GCP** (no descarregables, rotació automàtica) o, millor, **Workload Identity Federation** (ampliació) sense claus. Les claus descarregables són el risc.

#### Recuperar un compte de servei esborrat

Es poden esborrar i recuperar en cas d'esborrat accidental, si compleixen **tots dos** criteris:

⏳

#### Menys de 30 dies

Es va esborrar fa menys de 30 dies. Passat aquest termini, s'elimina de forma permanent.

🔤

#### Sense homònim

No existeix un altre compte de servei amb el mateix nom. Si coincideix amb el nou, no es pot recuperar l'original.

Per recuperar-lo cal indicar el seu **ID numèric** (21 dígits, identifica de forma única el compte). Exemple: si s'esborra un compte i se'n crea un altre amb el mateix nom, el segon tindrà un ID numèric totalment diferent.

**1\. Explorador de registres**Cloud Logging → Logs Explorer

**2\. Consulta**`resource.type="service_account" resource.labels.email_id="SERVICE_ACCOUNT_EMAIL" "DeleteServiceAccount"`

**3\. Localitzar l'ID numèric**Buscar l'ID de 21 dígits a l'entrada del registre

**4\. Executar gcloud**`gcloud beta iam service-accounts undelete <ACCOUNT_ID>`

\# Consulta del Explorador de registros
resource.type="service\_account" resource.labels.email\_id="SERVICE\_ACCOUNT\_EMAIL" "DeleteServiceAccount"

\# Recuperar la cuenta de servicio (ID numérico de 21 dígitos)
gcloud beta iam service-accounts undelete <ACCOUNT\_ID>

### Organization Policy i govern Ampliació

**Ampliació (coneixement general de l'examen, no és al document original):** **Organization Policy Service** aplica _restriccions_ (constraints) heretables a la jerarquia, p. ex. restringir regions permeses, prohibir la creació de claus de compte de servei o IP externes a VM. Complementa IAM: IAM = qui; Organization Policy = què està permès a tothom, fins i tot als propietaris.

### Quan utilitzar què

| Si l'enunciat diu… | Tria… |
| --- | --- |
| Permisos mínims per a un servei concret | Rol **predefinit** |
| Cap rol predefinit encaixa (p. ex. només engegar/aturar VM) | Rol **personalitzat** |
| Aplicar permisos a moltes persones | **Grup de Google** |
| Identitat per a una aplicació/VM | **Compte de servei** |
| Sincronitzar AD/LDAP amb Google | **GCDS** |
| Login amb credencials corporatives | **SSO SAML 2.0** |
| Auditar qui ha modificat la configuració | Audit Logs **Admin Activity** |
| Seguretat de claus de compte de servei | Claus **administrades per GCP** / Workload Identity Federation |

### Autoavaluació

**Un equip d'operacions ha de poder engegar i aturar VM de Compute Engine però no modificar-les. Cap rol predefinit ho permet exactament. Què fas?**

Crear un **rol personalitzat** amb només els permisos d'engegar/aturar (`gcloud iam roles create …`) i assignar-lo a un **grup** de Google.
**L'empresa té Active Directory on-premises i vol que els empleats utilitzin les seves credencials actuals a GCP sense que els canvis a Google modifiquin AD. Solució?**

**GCDS** (sincronització unidireccional programada des d'AD/LDAP) més **SSO amb federació SAML 2.0** a Cloud Identity. Si l'IdP no suporta SAML2: ADFS, Ping o Okta.
**Necessites saber qui va crear una instància de VM i qui va canviar un permís IAM la setmana passada. Quin log consultes?**

**Registres d'auditoria d'activitat de l'administrador** (Admin Activity), a Logging dins d'«Operacions».
**Es va esborrar per error un compte de servei fa 12 dies i després se'n va crear un altre amb el mateix nom. Pots recuperar l'original?**

**No**: tot i que és dins dels 30 dies, existeix un altre compte amb el mateix nom. Recuperar exigeix < 30 dies **i** que no existeixi un homònim; a més, cal l'ID numèric (21 dígits).
**Una aplicació fora de GCP necessita accedir a Cloud Storage. L'equip de seguretat prohibeix descarregar claus de comptes de servei. Què recomanes?**

**Workload Identity Federation** (ampliació): credencials de curta durada mitjançant federació amb el proveïdor d'identitat extern, sense claus descarregables gestionades per l'usuari.

03

## Recursos d'emmagatzematge

Bloc (discos), fitxer (Filestore) i objecte (Cloud Storage): saber quin triar, i com moure-hi dades, és una pregunta gairebé segura a l'examen.

Les **bases de dades** també emmagatzemen dades, però la seva clau és el programari d'accés (capítol 04). Aquí parlem d'emmagatzematge "simple", sense preocupar-nos de l'estructura d'una BBDD.

🧱

#### Bloc

Persistent Disk, Hyperdisk, SSD local.

-   Va enganxat a una VM / GKE
-   Alt rendiment

📁

#### Fitxer

Filestore (NAS).

-   Sistema de fitxers compartit per xarxa

🪣

#### Objecte

Cloud Storage (buckets).

-   Qualsevol quantitat de dades
-   Accés global per API

### Disc persistent (Persistent Disk)

Emmagatzematge en **blocs**, d'alt rendiment, connectat directament a instàncies individuals de **Compute Engine** o **GKE**. Discos HDD o SSD amb capacitat màxima de fins a **64 TB**.

📈

#### Escala sense aturada

Afegeix emmagatzematge sense temps d'inactivitat.

🔒

#### Xifratge automàtic

Seguretat de les dades per defecte.

👥

#### Multilector

Comparteix dades entre diverses instàncies sense afectar el cost ni el rendiment grupal.

🔌

#### Volums independents

No són al mateix lloc que la instància: pots desconnectar-los o moure'ls i conservar les dades encara que esborris la VM.

El rendiment del disc persistent **escala automàticament amb la mida**: pots redimensionar discos existents o afegir més discos a una instància per complir requisits de rendiment i espai.

#### Tipus de disc

| Tipus | Suport | Per a què |
| --- | --- | --- |
| `pd-standard` | HDD estàndard | Macrodades i grans càrregues de treball seqüencials. |
| `pd-balanced` | SSD | Equilibra rendiment i cost. Aplicacions empresarials estàndard. **Millor preu per GB**. |
| `pd-ssd` | SSD | Estadístiques d'escalament horitzontal, BBDD i memòria cau persistent. Càrregues sensibles al rendiment. |
| `pd-extreme` | SSD | Rendiment sistemàticament alt, accés aleatori i processament massiu. BBDD de gamma alta (SAP HANA, Oracle). Permet **aprovisionar les IOPS** desitjades. |

Escala de rendiment/cost: **standard (HDD) → balanced → ssd → extreme**. "Millor preu per GB / apps empresarials estàndard" → `pd-balanced`. "SAP HANA / Oracle, IOPS aprovisionades" → `pd-extreme` (o Hyperdisk Extreme, vegeu avall).

#### Compatibilitat amb tipus de màquina

#### Zonals: tipus "estàndard"

Els primers tipus de la llista (la font diu "els 4 primers"; standard, balanced i ssd) s'admeten a **tots** els tipus de màquina.

#### pd-extreme (zonal)

-   n2-standard amb 64 o més vCPU
-   n2-highmem-64 i n2-highmem-80
-   m1-megamem-06
-   m2-ultramem-208 i m2-ultramem-416

#### Discos regionals

Tipus de màquina admesos: **N1, N2, N2D, E2**.

#### Redimensionament

-   Es pot redimensionar el disc **un cop la VM està apagada** (segons la font).
-   Es pot redimensionar tant **adjunt** a una VM com **no adjunt**.
-   Només es pot **incrementar** la mida (mai reduir-la).

#### Snapshots (instantànies)

**Disc en ús**pot estar connectat a una VM en execució

**Snapshot incremental**copia només els canvis

**Emmagatzemat**diverses còpies, diverses ubicacions, sumes de verificació automàtiques

**Restaurar**a un disc nou

**Hyperdisk** (ampliació; no apareix al document original): és la família de discos de **nova generació**. `pd-*` continua existint, però el rendiment (IOPS/throughput) d'Hyperdisk es configura **independentment de la mida**.

| Hyperdisk actualització | Idea clau |
| --- | --- |
| **Balanced** | La recomanada per a la majoria: apps empresarials, discos d'arrencada, Postgres/MySQL. Fins a 160 000 IOPS / 2 400 MiB/s. |
| **Balanced High Availability** | Replica en **2 zones**, RPO 0. |
| **Extreme** | Fins a 350 000 IOPS. SAP HANA, SQL Server/Oracle exigents. |
| **Throughput** | Analítica scale-out, Hadoop/Spark/Kafka, dades "fredes". IOPS derivades del throughput. |
| **ML** | HPC/IA: lectura massiva d'un mateix volum per fins a 2 500 instàncies. |

### SSD local (emmagatzematge efímer d'alt rendiment)

Discos connectats **físicament al servidor** que allotja la instància: rendiment superior, IOPS molt alts i baixa latència davant d'altres opcions de bloc. Dades xifrades amb una **clau de xifratge efímera**. Les dades només persisteixen fins que s'atura o s'esborra la instància.

💽

#### 375 GB

Mida de cada disc SSD local.

🗃️

#### Fins a 24 particions

Total de **9 TB** per instància.

🧩

#### Volum lògic

Es poden formatar diversos SSD locals i muntar-los com un únic volum lògic.

#### ✅ Les dades SÍ persisteixen

-   Reinici del SO convidat.
-   Instància amb migració en viu que passa per manteniment de l'amfitrió.
-   Error d'amfitrió (segons la llista de la font, "si el sistema d'allotjament experimenta un error d'amfitrió").

#### ❌ Les dades NO persisteixen

-   Tancament del SO convidat o forçar l'aturada de la instància.
-   Instància **preemptible** que pateix la interrupció.
-   Instància configurada per **aturar-se** en esdeveniments de manteniment de l'amfitrió.
-   Error del sistema amfitrió (la font el llista també aquí).
-   SSD local mal configurat que queda inabastable.
-   S'inhabilita la facturació del projecte.

La font enumera "error d'amfitrió" a **totes dues** llistes (persisteix / no persisteix). A l'examen, raona amb la regla segura: SSD local = **efímer**, no hi guardis res que no puguis regenerar.

**Usos:** emmagatzematge temporal per a _media rendering_, anàlisi de dades, memòria cau i espai de processament.

"Màxim IOPS / mínima latència, dades temporals o memòria cau" → **SSD local**. "Les dades han de sobreviure a la VM" → disc persistent.

### Cloud Storage (emmagatzematge d'objectes)

Objectes en **cistelles o buckets**, per a empreses de totes les mides. Emmagatzema qualsevol quantitat de dades i les recupera quan vulguis. La seva **API ve habilitada per defecte**.

#### Noms de bucket

#### 🌍 Únic global

Nom únic a tot Google Cloud.

#### 🔤 Caràcters

Només minúscules, números i caràcters especials.

#### 🔚 Inici i final

Han de començar i acabar amb una lletra o un número.

#### Tipus d'ubicació

*Més cobertura geogràfica = més redundància/disponibilitat; una sola regió = menor latència local.*

#### Control d'accés

#### 🎯 Uniforme (uniform bucket-level access)

Accés uniforme a tots els objectes mitjançant **només permisos a nivell de bucket (IAM)**.

#### 🔬 Precís (fine-grained)

Accés per objecte individual amb **ACL** (la font escriu "LCA") **a més** d'IAM a nivell de bucket.

"Simplificar i auditar permisos de forma consistent" → accés **uniforme** (IAM). "Permisos diferents per objecte" → **precís** (ACL).

#### Ordres de Cloud Shell

La font usa `gsutil`. Avui es recomana **`gcloud storage`**; `gsutil` és llegat i, passat el març de 2027, deixarà de venir inclòs a la gcloud CLI (només via PyPI).

| Operació | Font (`gsutil`, llegat) | Actual (`gcloud storage`) |
| --- | --- | --- |
| Crear bucket (valors per defecte) | `gsutil mb gs://nombre-bucket` | `gcloud storage buckets create gs://nombre-bucket` |
| Llistar objectes | `gsutil ls` | `gcloud storage ls` |
| Mida del bucket | `gsutil du gs://nombre-bucket` | `gcloud storage du gs://nombre-bucket` |
| Esborrar bucket i contingut | `gsutil rm -r gs://nombre-bucket` | `gcloud storage rm -r gs://nombre-bucket` |
| Copiar (pujar/baixar) | `gsutil cp` | `gcloud storage cp` |

\# Crear bucket con valores personalizados (fuente, gsutil)
gsutil mb -p <id-proyecto> -c <clase-storage> -l <localizacion> -b on gs://nombre-bucket
\# -b on = tipo de control de acceso (uniforme)

\# Equivalente actual (ampliación: nombres de flags de gcloud storage)
gcloud storage buckets create gs://nombre-bucket \\
  --project=<id-proyecto> --default-storage-class=<clase-storage> \\
  --location=<localizacion> --uniform-bucket-level-access

#### Cloud Storage FUSE (gcsfuse)

**FUSE**FileSystem in Userspace

**Adaptador open source**munta buckets com a sistema de fitxers a Linux o macOS

**Semàntica de fitxers**les apps pugen/baixen objectes amb operacions estàndard

**On**a qualsevol lloc amb connectivitat a Cloud Storage

Cloud Storage FUSE **no** és un sistema de fitxers NFS o CIFS al backend. Si necessites un NAS real amb semàntica POSIX/NFS → Filestore.

### Classes d'emmagatzematge

De "calent" a "fred": com més fred, menor cost d'emmagatzematge però **més durada mínima** (eliminar abans = càrrec per eliminació primerenca).

**Standard**0 dies · dades actives

**Nearline**30 dies · ~1 cop/mes

**Coldline**90 dies · ~1 cop/trimestre

**Archive**365 dies · ≤1 cop/any

| Classe | Durada mínima | Accés típic | Usos |
| --- | --- | --- | --- |
| **Standard** | — | Freqüent ("actius") o períodes breus; accés mundial | Contingut web, streaming de vídeo, càrregues interactives, dades per a apps mòbils i videojocs, binaris/object data, dades no estructurades. |
| **Nearline** | 30 dies | Poc freqüent, de mitjana un cop al mes | Còpies de seguretat, contingut multimèdia, arxiu de dades, Disaster Recovery. Disponibilitat lleugerament menor que Standard. |
| **Coldline** | 90 dies | Com a màxim un cop al trimestre | Llegir o modificar dades un cop per trimestre, còpies de seguretat. |
| **Archive** | 365 dies | Almenys un cop a l'any | Més durador i de menor cost: dades fredes o backups, Disaster Recovery. |

#### Trets comuns a totes les classes

-   Emmagatzematge il·limitat, **sense mida mínima d'objecte**
-   Accés mundial i ubicacions arreu del món

-   Baixa latència
-   Durabilitat anual del **99,999999999 %** (11 nous)

-   Redundància geogràfica si les dades són en dual-regió o multiregió

#### Canviar la classe

-   Canviar la classe per defecte del bucket **només afecta el bucket i els objectes nous**; els ja emmagatzemats conserven la seva classe.
-   Per canviar els existents: reescriure'ls des de Cloud Shell.

\# Fuente (gsutil)
gsutil rewrite -s <clase-storage> gs://nombre-bucket/objeto
gsutil rewrite -s <clase-storage> gs://nombre-bucket/\*\*   \# todos los objetos del bucket

\# Equivalente actual (ampliación)
gcloud storage objects update --storage-class=<clase-storage> gs://nombre-bucket/\*\*

**Classes addicionals (heretades, no configurables des de la consola):** Multi-Regional Storage (= Standard, només per a multiregió o dual-regió), Regional Storage (= Standard, només per a regions) i Durable Reduced Availability (DRA).

### Autoclass

Mou automàticament cada objecte a la classe adequada segons el seu **patró d'accés**: les dades sense accés passen a classes fredes (estalvi) i les dades a les quals s'accedeix tornen a Standard (optimitza accessos futurs). Amb Autoclass activat **no hi ha càrrecs per eliminació primerenca, recuperació ni transaccions de canvi de classe**.

**Objecte nou / reescrit**sempre comença a **Standard**, encara que la petició indiqui una altra classe

**Sense accés**baixa a classes més fredes

**Lectura (GET)**torna a **Standard**

Detall de les transicions (verificat): Standard → **Nearline** als 30 dies sense accés → **Coldline** als 90 → **Archive** als 365. La classe terminal és configurable (Nearline per defecte, o Archive). Hi ha **tarifa de gestió per objecte**. Els objectes de **menys de 128 KiB no es gestionen** (la font indica 128 KB i data del 6-mar-2023).

"Patrons d'accés impredictibles/desconeguts i vull estalviar sense regles manuals" → **Autoclass**. "Patró conegut i estable (p. ex. esborrar després de 90 dies)" → **Lifecycle**.

### Cicle de vida, versionat, xifratge, retenció i soft delete

#### Lifecycle (cicle de vida)

-   Es configura a la pestanya **"cicle de vida (lifecycle)"** del bucket creant una regla. Els canvis poden trigar **24 hores** a aplicar-se.
-   Cada configuració conté un conjunt de regles amb aquestes accions:

#### Delete

Esborra l'objecte quan compleix totes les condicions. **Els objectes eliminats no es poden recuperar.**

#### SetStorageClass

Canvia la classe de l'objecte quan compleix les condicions.

#### AbortIncompleteMultipartUpload

Anul·la càrregues multipart incompletes i esborra les seves parts.

Prioritat entre regles: l'acció **Delete** té prioritat sobre qualsevol **SetStorageClass**; entre canvis de classe guanya el que passa a la classe de **preu més baix**.

\# Fuente: solo admite ficheros JSON
gsutil lifecycle set <path-json-file.json> gs://mybucket

\# Equivalente actual (ampliación)
gcloud storage buckets update gs://mybucket --lifecycle-file=<path-json-file.json>

Per **monitoritzar** l'efecte del lifecycle sobre objectes concrets: **logs d'accés** i la **metadada de temps d'expiració** (_Expiration time_).

#### Control de versions (Object Versioning)

-   S'activa per bucket per conservar versions anteriors d'un objecte.
-   **No protegeix** les dades si s'esborra el bucket sencer.
-   **Augmenta els costos** d'emmagatzematge: es mitiga amb lifecycle (canviar de classe objectes amb més de X dies, esborrar objectes anteriors a una data, conservar només les X versions més recents).

#### Xifratge

#### CMEK

**Customer-Managed Encryption Keys**: crees i administres les teves claus mitjançant **Cloud KMS**.

#### CSEK

**Customer-Supplied Encryption Keys**: crees i administres tu mateix les teves claus; es defineix a la configuració **boto**.

#### Codis d'estat HTTP

**2xx**peticions correctes

**3xx**requereixen redirecció

**4xx / 5xx**peticions fallides o amb error

#### Polítiques de retenció i bloqueig (emmagatzematge immutable)

**Política de retenció**els objectes només s'esborren/reemplacen quan la seva edat supera el període

**Retroactiva**s'aplica als objectes existents i als nous

**Bloqueig (lock)**ja no es pot esborrar la política ni reduir-ne el període

"Compliment normatiu / WORM / ningú, ni tan sols un admin, pot esborrar abans de X anys" → **política de retenció + bloqueig**. El bloqueig és **irreversible**.

#### Soft delete (esborrat no definitiu)

Introduït el **març de 2024**, s'aplica a buckets nous i existents amb una protecció per defecte de **7 dies**. Es pot configurar de **7 a 90 dies** o inhabilitar del tot.

**Esborres l'objecte**

**Estat "soft deleted"**invisible al bucket tret en enumerar/restaurar

**Retenció**no es pot modificar; es protegeixen les metadades de la versió més recent

**Final del període**esborrat permanent

### Filestore (emmagatzematge de fitxers)

Emmagatzematge de fitxers **totalment gestionat i d'alt rendiment**, de tipus **NAS** (connectat a la xarxa).

| Nivell | Capacitat | Notes |
| --- | --- | --- |
| **Estàndard / BASIC\_HDD** (HDD) | 1 a 64 TB |  |
| **Premium / BASIC\_SSD** (SSD) | 2,5 a 64 TB |  |
| **ENTERPRISE** | 1 a 10 TB | Aplicacions fonamentals (SAP). Disponibilitat **regional**. Requereix sol·licitar i obtenir aprovació d'augment de quota Enterprise (quota inicial 0). |
| **HIGH\_SCALE\_SSD** | 10 a 100 TB | Major rendiment (SSD d'escala massiva). |

"Lift-and-shift d'una app que necessita un sistema de fitxers NFS compartit per diverses VM" → **Filestore**. No confondre amb Cloud Storage FUSE.

### Cloud Storage per a Firebase

📸

#### Emmagatzematge d'objectes potent, simple i rendible

Construït per a l'escalament de Google, pensat per a **desenvolupadors d'apps** que emmagatzemen i lliuren **contingut generat per usuaris** (fotos, vídeos).

### Com portar dades a Cloud Storage

*El volum i l'amplada de banda disponible decideixen el mètode.*

#### Eines de transferència (consola, JSON API, línia d'ordres)

Pugen dades directament des d'un ordinador a Cloud Storage; s'utilitzen per a transferències petites, fins a uns pocs terabytes. Màxim **5 TB per fitxer**; si és més gran, una altra opció. Segons la documentació citada per la font, la CLI és recomanable per a transferències de **menys d'1 TB** des de les instal·lacions o des d'una altra regió de Cloud Storage.

| Operació | Font (`gsutil`) | Actual (`gcloud storage`, ampliació) |
| --- | --- | --- |
| Sincronitzar un directori | `gsutil rsync <dir-local> gs://mybucket/folder` | `gcloud storage rsync <dir-local> gs://mybucket/folder` |
| Pujar | `gsutil cp <dir-local> gs://mybucket/folder` | `gcloud storage cp ...` |
| No sobreescriure existents | `gsutil cp -n gs://my-bucket/*.txt .` | `gcloud storage cp --no-clobber ...` |
| Còpia en paral·lel (multi-thread/multi-process) | `gsutil -m cp -r <directory> gs://mybucket` | `gcloud storage cp -r ...` (paral·lelitza per defecte) |
| Moure | `gsutil mv <dir-local> gs://mybucket` (o a la inversa) | `gcloud storage mv ...` |
| Reanomenar prefix | `gsutil mv gs://mybucket/oldprefix gs://mybucket/newprefix` | `gcloud storage mv ...` |

#### Càrregues compostes paral·leles (parallel composite uploads)

Estratègia per a fitxers grans: es divideix el fitxer **fins a en 32 fragments**. Ideal si la velocitat de la xarxa i del disc són els factors limitants.

#### Consideracions

-   Utilitzar **Standard**: altres classes tenen tarifes d'eliminació primerenca (els fragments temporals s'esborren).
-   **No** utilitzar en buckets amb **política de retenció**.
-   Vénen **deshabilitades** per defecte.

#### Paràmetres de `gsutil cp`

-   `parallel_composite_upload_threshold`: mida mínima total del fitxer per fer càrrega composta.
-   `parallel_composite_upload_component_size`: mida màxima de cada objecte temporal.

Diagnòstic de rendiment: `gsutil perfdiag`.

#### Storage Transfer Service (servei de transferència d'emmagatzematge)

Transferències segures i de baix cost des d'**on-premises** o altres núvols (**AWS S3 i Azure**). Restriccions:

#### < 1000 milions

de fitxers per transferència ("menys de mil milions").

#### ≤ 100 agents

per projecte de transferència.

#### \> 1 Mbps

límit d'amplada de banda superior a 1 Mbps.

#### Transfer Appliance

Caixa **física** per migrar grans volums quan **no hi ha molta amplada de banda**: transferència segura i ràpida. Dues versions: **TA40 (40 TB)** i **TA300 (300 TB)**. Recomanada amb càrregues de **10 TB o més**.

La font indica que `gsutil` i Storage Transfer Service són bones opcions per copiar des d'on-premises o d'un altre proveïdor cloud.

#### BigQuery Data Transfer Service

Automatitza el moviment de dades **cap a BigQuery** de forma programada i gestionada: un cop configurada la transferència, carrega les dades automàticament i amb la freqüència definida.

### Quin emmagatzematge trio?

Què necessites emmagatzemar?

⬇

🧱 Disc per a una VM? → **BLOC**

📁 Sistema de fitxers compartit (NFS)? → **FITXER**

🪣 Objectes/blobs via API, escala il·limitada? → **OBJECTE**

⬇

Les dades han de persistir → **PD / Hyperdisk**  
Temporal, màx. IOPS → **SSD local**

**Filestore**  
(BASIC, ENTERPRISE, HIGH\_SCALE)

**Cloud Storage**  
\+ classe / Autoclass

| Escenari | Tria | Per què |
| --- | --- | --- |
| Disc d'arrencada / BBDD en una VM | Persistent Disk (`pd-balanced` / `pd-ssd`) o Hyperdisk Balanced | Bloc, persistent, redimensionable. |
| SAP HANA / Oracle amb IOPS aprovisionades | `pd-extreme` / Hyperdisk Extreme | IOPS configurables. |
| Memòria cau, rendering, espai de processament temporal | SSD local (375 GB × fins a 24 = 9 TB) | Latència mínima; efímer. |
| Diverses VM llegint un mateix disc | Disc persistent en mode multilector | Sense impacte en cost/rendiment. |
| Carpeta compartida NFS (NAS) | Filestore | Sistema de fitxers gestionat. |
| Contingut web, vídeo, backups, dades no estructurades, fotos d'usuaris | Cloud Storage (o Firebase Storage per a apps) | Objectes, escala il·limitada, accés global. |
| Backups mensuals / trimestrals / anuals | Nearline / Coldline / Archive | Segons freqüència d'accés i durada mínima. |
| Accés impredictible | Autoclass | Canvia de classe automàticament. |
| Immutabilitat regulatòria | Retenció + bloqueig | No es pot reduir ni esborrar. |
| Muntar un bucket com a carpeta a Linux/macOS | Cloud Storage FUSE | Semàntica de fitxers sobre objectes (no és NFS). |

**Regles ràpides:** (1) Bloc ≠ objecte: un PD només s'adjunta a VM/GKE; a Cloud Storage s'hi accedeix per API. (2) Dades que han de sobreviure al final de la VM → mai SSD local. (3) ≥ 10 TB i poca amplada de banda → Transfer Appliance. (4) Des d'AWS S3/Azure → Storage Transfer Service. (5) Càrrega programada a BigQuery → BigQuery Data Transfer Service. (6) Backups/DR → Nearline o més fredes segons la freqüència.

### Autoavaluació

**Una app de renderitzat de vídeo necessita la menor latència possible per a fitxers intermedis que es regeneren a cada treball. Quin emmagatzematge?**

**SSD local**: IOPS molt alts i baixa latència, físicament a l'amfitrió (375 GB per disc, fins a 24 = 9 TB). És efímer, però els intermedis es poden regenerar. Un disc persistent seria més lent i innecessari.
**Una empresa puja 400 TB des del seu CPD amb un enllaç de 100 Mbps i necessita migrar-los aviat. Opció recomanada?**

**Transfer Appliance** (TA300, 300 TB; es recomana a partir de 10 TB i amb poca amplada de banda). Gsutil o Storage Transfer Service trigarien massa per l'amplada de banda. Amb més d'una unitat segons el volum.
**Una normativa exigeix que els registres no es puguin esborrar durant 7 anys, ni tan sols per un administrador. Què configures al bucket?**

Una **política de retenció** de 7 anys i **bloquejar-la** (lock). Un cop bloquejada no es pot eliminar ni reduir el període. S'aplica retroactivament als objectes existents i als nous.
**Els objectes d'un bucket tenen patrons d'accés impredictibles i no vols gestionar regles ni pagar eliminació primerenca. Què fas?**

Activar **Autoclass**: els objectes comencen a Standard, baixen a classes fredes si no s'hi accedeix i tornen a Standard en llegir-se. No hi ha càrrecs per eliminació primerenca ni recuperació (sí tarifa de gestió per objecte; els objectes < 128 KiB no es gestionen).
**Diverses VM Linux han de compartir un sistema de fitxers NFS gestionat per a una app heretada. Servei?**

**Filestore** (NAS). Cloud Storage FUSE munta buckets però **no** és NFS/CIFS al backend; un disc persistent és de bloc, no sistema de fitxers de xarxa compartit (llevat del mode multilector de només lectura).

04

## Bases de dades a Google Cloud

Serveis gestionats per a dades que no van en buckets: triar bé entre Cloud SQL, Spanner, Bigtable, Firestore, Memorystore i BigQuery és una de les decisions més freqüents de l'examen PCA.

Les bases de dades s'utilitzen com a estructura per a les dades que no s'emmagatzemen en buckets (cistelles). GCP ofereix un servei **gestionat** per a cada tipus de càrrega.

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

Documents, clau-valor.

FirestoreCloud Bigtable

### Solució Bare Metal per a Oracle

Base de dades de tipus **relacional** per migrar càrregues de treball d'Oracle a GCP mitjançant **lift-and-shift**. Infraestructura fiable, certificada, segura, d'alt rendiment i totalment gestionada en una xarxa de baixa latència.

#### S'utilitza per a

-   Aplicacions antigues (legacy).
-   Retirada de centres de dades.

#### Idea clau

Oracle no es redissenya: es trasllada tal qual, sense refactoritzar.

### Cloud SQL

Servei de bases de dades **completament administrat** per configurar, mantenir i administrar bases de dades relacionals a GCP. Bona opció per a bases de dades que s'executen en **un sol servidor**; l'usuari tria el tipus de màquina i de disc.

🐬

#### MySQL

Versions 5.6, **5.7 (predeterminada)** i 8.0.

🐘

#### PostgreSQL

Versions 9.6, 10, 11, 12, **13 (predeterminada)** i 14.

🪟

#### SQL Server

Versions 2017 i 2019 (Web, Express, Enterprise i Standard).

#### Capacitats i límits (escalat vertical)

#### 96

nuclis de CPU

#### 624+ GB

de RAM

#### 40 000

IOPS

#### 30 TB

d'emmagatzematge

-   Xifratge automàtic de dades.
-   Escalabilitat **vertical** perfecta a mesura que augmenten les dades.
-   Rèpliques de lectura i compatibilitat entre regions.

**S'utilitza per a:** ERPCRMComerç electrònic i WebAplicacions SaaS

Connexió a una base de dades:

\# Conectar a una instancia de Cloud SQL
gcloud sql connect <mi\_instancia> --user=root

#### Què és una instància de Cloud SQL?

Cada instància de Cloud SQL funciona amb una instància (VM) de Google Cloud. La base de dades s'emmagatzema en un **disc persistent** i es disposa d'una **adreça IP estàtica** per garantir una connexió persistent entre l'aplicació i la instància.

*HA: VM en espera en una altra zona, mateixa regió i configuració idèntica. Les rèpliques de lectura escalen lectures.*

#### Alta disponibilitat (HA)

L'opció d'**HA** proporciona una VM en espera en **una altra zona** amb una configuració idèntica a l'original. En configurar-la pots seleccionar una zona principal i una de secundària.

-   Zones predeterminades: `ANY` a la zona principal i `ANY` (diferent de la primària) per a la secundària.
-   Si s'especifiquen zones principal i secundària, han de ser **diferents**.
-   En habilitar HA cal una segona instància configurada com a **failover replica** a la **mateixa regió**, però en una **zona diferent**.

#### Còpies de seguretat i recuperació

Cloud SQL permet còpies de seguretat automatitzades i **recuperació en un moment donat** (Point-in-time recovery, PITR). Per a PITR cal activar a la instància:

**1\. Backups automàtics**automatic backup

**2\. Registre binari**binary log (binary registry)

**3\. PITR**recuperació en un moment donat

#### SQL Server en diverses zones

Dins de Cloud SQL es poden crear instàncies de MS SQL Server. Per a una solució d'alta disponibilitat en diverses zones s'ha d'utilitzar:

-   Windows Server Failover Clustering.
-   SQL Server AlwaysOn Availability Groups.

Si l'enunciat diu «base de dades relacional en **una sola regió**, MySQL/PostgreSQL/SQL Server, mínim canvi» → **Cloud SQL**. HA = failover replica en **una altra zona de la mateixa regió**; protecció davant d'una fallada de regió = rèplica entre regions. PITR exigeix backups automàtics + registre binari.

### Cloud Spanner

Base de dades **relacional** completament administrada amb **escalament il·limitat**, **coherència sòlida** i disponibilitat de fins al **99,999 %**. Suporta escalabilitat **horitzontal** a través de regions.

#### Rendiment

-   Fins a **2000 QPS** per node.
-   Fragmenta (sharding) automàticament segons el nombre de sol·licituds i la mida de les dades.

#### Seguretat

-   Dades xifrades en repòs i en trànsit.
-   Integrat amb Cloud Identity per a comptes d'usuari en aplicacions.
-   Cloud Identity + IAM controlen les autoritzacions sobre recursos de Spanner.

#### S'utilitza per a

-   Videojocs.
-   Registre financer global.
-   Cadena de subministrament / inventaris.
-   Aplicacions logístiques que necessiten informació precisa.

«Transaccions globals», «coherència forta multiregió», «escala horitzontal relacional», «99,999 %» → **Cloud Spanner**. Cloud SQL escala només en vertical.

### Cloud Bigtable

Base de dades **NoSQL** escalable i totalment gestionada, de tipus **clau-valor**, per a grans càrregues analítiques i operatives, amb disponibilitat de fins a **99,999 %**.

-   Escala fins a **milers de milions de files** i **milers de columnes**: terabytes o fins i tot petabytes.
-   Ideal per a grans quantitats de dades amb una sola clau i latència molt baixa.
-   Alt rendiment de lectura i escriptura amb latència **inferior a 10 ms**.
-   S'integra amb eines de Big Data: **Hadoop, Dataflow i Dataproc**.
-   Interacció per línia d'ordres amb `cbt`.

\# Herramienta de línea de comandos de Bigtable
cbt ls

**S'utilitza per a:** Anàlisi de dades financeresIoTDades de màrquetingDades de grafsSèries temporals

#### Tipus de dades admesos

Tracta **totes les dades com a cadenes de bytes sense processar**. Només intenta determinar el tipus quan vol augmentar (incrementar) operacions: ha de ser un **enter de 64 bits** codificat com a valor **big-endian de 8 bytes**.

#### Visualització i operació

Bigtable **no** es pot utilitzar directament amb Data Studio; l'única via és mitjançant BigQuery:

**Bigtable → Data Studio**❌ no directe

**Bigtable → BigQuery → Data Studio**✅ correcte

Per **minimitzar la càrrega operacional**, crear un **clúster múltiple** a la instància de Bigtable i utilitzar la **replicació de Bigtable** per sincronitzar els clústers.

«Milions d'esdeveniments IoT / sèries temporals / latència < 10 ms / clau única» → **Bigtable**. «Alta disponibilitat amb poc manteniment» → instància amb diversos clústers i replicació.

### Firestore

Anteriorment conegut com a **Cloud Datastore**. Base de dades de **documents NoSQL**, **serverless** i totalment gestionada, amb ajust d'escala automàtic, alt rendiment i facilitat per al desenvolupament d'aplicacions.

**S'utilitza per a:** Apps mòbils, web i IoTSincronització en temps realSincronització sense connexió

-   Disposa d'un **emulador** per emular localment l'entorn de producció, útil per desenvolupar i provar en local.
-   Si falten índexs, cal tornar-los a crear:

\# Crear índices a partir de un fichero YAML
gcloud datastore indexes create <index-file.yaml>

Best practice de Firestore: utilitza **operacions per lots** (batch) en lloc d'individuals per a lectures, escriptures i eliminacions: realitzen diverses operacions amb la mateixa sobrecàrrega que una de sola.

### Memorystore

Servei administrat per a **Redis** i **Memcached**: dades en **memòria** en nodes personalitzables. Alta disponibilitat, **SLA del 99,9 %** i solució de base de dades segura.

#### Capacitat

-   Escalat d'instàncies fins a **300 GB**.
-   Fins a **12 Gbps** de capacitat de processament de xarxa.

#### S'utilitza per a

-   Emmagatzematge en memòria cau.
-   Videojocs i marcadors de jocs.
-   Xats de xarxes socials o feeds de notícies.

#### Memorystore per a Memcached: nivells de servei

| Nivell | Cost | Capacitat |
| --- | --- | --- |
| **Compartit** (per defecte) | Gratuït | Memòria cau «millor esforç» (best effort) |
| **Dedicat** | Per GB per hora de mida de memòria cau | Capacitat fixa assignada exclusivament a l'aplicació |

Patró de memòria cau: desar el resultat en una **sola clau** perquè les consultes se serveixin de la memòria cau i no de la BBDD directament. Es recomana el **nivell dedicat** i crear la clau a partir del **hash de la consulta**.

«Reduir la càrrega de lectura de la BBDD», «memòria cau», «latència sub-mil·lisegon», «marcadors de joc» → **Memorystore**.

### Firebase

Base de dades **NoSQL** de sincronització en **temps real** que emmagatzema dades com a **documents JSON**. Permet emmagatzemar, sincronitzar i cercar dades de l'app a escala global. Arquitectura **serverless**.

**S'utilitza per a:** Apps de xat i missatgeriaOptimització d'anuncis segons el comportament de l'usuariInicis de sessió mòbils

#### Altres bases NoSQL disponibles a GCP

#### MongoDB Atlas

Servei de bases de dades mundials al núvol per a aplicacions modernes.

#### Google Cloud Partners

Solucions gestionades de partners de codi obert: MongoDB, Datastax, Redis Labs i Neo4j.

### BigQuery

**Magatzem de dades empresarial** completament administrat, **serverless** i amb aprenentatge automàtic integrat. Permet consultes SQL sobre grans volums sense administrar infraestructura: **terabytes en segons i petabytes en minuts**. Separa el motor de processament de l'emmagatzematge (més flexibilitat). Durabilitat anual dissenyada del **99,999999999 % (11 nous)**.

\# BigQuery usa su propia CLI: bq (no gcloud)
bq head <dataset.tabla>
bq query --dry-run 'SELECT ...'

#### Rols IAM predefinits

| Rol | Permet |
| --- | --- |
| `dataViewer` | Llistar projectes i taules; obtenir dades de taula i metadades. Permet fer query. |
| `dataEditor` | El mateix que dataViewer + crear i modificar taules i conjunts de dades (datasets). |
| `dataOwner` | Similar a dataEditor, però també crear, modificar i eliminar conjunts de dades. |
| `metadataViewer` | Llistar taules, projectes i conjunts de dades. |
| `user` | Llistar projectes i taules, veure metadades, crear conjunts de dades i crear treballs (jobs). |
| `jobUser` | Llistar projectes i crear treballs (jobs) i consultes (queries). |
| `admin` | Totes les operacions en recursos de BigQuery. |

#### Costos i bones pràctiques

-   Es factura per **informació emmagatzemada** i per **dades escanejades** en respondre consultes.
-   Per evitar sobrecostos, optimitza les consultes perquè retornin només la informació necessària.
-   Per veure l'estructura o un exemple de dades: **vista prèvia** (Preview) o `bq head` (sense cost de consulta).
-   `--dry-run` retorna una estimació del nombre de bytes llegits si la consulta s'executés.

Mai no utilitzis `SELECT *` per «mirar» una taula: utilitza Preview, `bq head` o `--dry-run`.

#### Càrrega de dades, vistes i particions

-   Formats de càrrega: **CSV, JSON, Avro, ORC i Parquet**.
-   Càrrega de fitxers locals: límit de **10 MB** o **16 000 files**; per superar-lo, utilitzar la línia d'ordres.
-   Crear una vista requereix el permís `bigquery.datasets.create`.
-   Crear taules particionades requereix: `bigquery.tables.create`, `bigquery.tables.updateData` i `bigquery.tables.getData` (per accedir a les dades que escrius a la taula).
-   **Expiració de dades**: crear una taula particionada per data/temps amb valor d'expiració; en expirar la partició, les dades s'eliminen.

#### Auditoria sense exposar PII

Els auditors no poden veure dades PII als registres d'activitat de l'administrador. Hi ha un tauler amb accés als registres històrics de BigQuery i, a petició, als registres d'activitat de l'administrador de Cloud Logging. Solució: **habilitar l'exportació de Logging a BigQuery** i utilitzar **ACL i vistes** per acotar les dades compartides amb l'auditor.

#### Flux de treball per a real-time analytics

**Cloud Pub/Sub**recull la informació dels sensors

**Dataflow**anàlisi de dades

**BigQuery**desa els resultats

#### BigQuery Data Transfer Service

Servei especialitzat per carregar informació des d'altres serveis al núvol, com **Google Ads** i **Google Ads Managers**; també des d'altres serveis d'emmagatzematge cloud com **AWS S3**. Permet programar l'automatització i l'administració de càrregues recurrents d'AWS S3 a BigQuery. Permisos necessaris:

-   `bigquery.transfers.update`
-   `bigquery.datasets.update`

«Anàlisi SQL de petabytes, serverless, data warehouse, BI» → **BigQuery**. «Càrregues recurrents des de SaaS/AWS S3 sense codi» → **Data Transfer Service**. «Streaming de sensors a analítica» → Pub/Sub → Dataflow → BigQuery.

### Quin tipus de BBDD hauria d'utilitzar?

*Arbre de decisió simplificat: segueix les preguntes de dalt a baix.*

#### OLTP

On-Line Transaction Processing: **Cloud SQL** i **Cloud Spanner**.

#### OLAP

On-Line Analytical Processing: **BigQuery**.

#### NoSQL

**Firestore** i **Cloud Bigtable**.

#### Taula comparativa

| Servei | Tipus | Escala | Consistència / disponibilitat | Casos d'ús |
| --- | --- | --- | --- | --- |
| **Bare Metal (Oracle)** | Relacional | Maquinari dedicat | Gestionat, xarxa de baixa latència | Apps antigues, retirada de CPD |
| **Cloud SQL** | Relacional (OLTP) | Vertical: 96 vCPU, 624+ GB RAM, 30 TB, 40 000 IOPS; rèpliques de lectura | HA amb failover replica en una altra zona | ERP, CRM, e-commerce/Web, SaaS |
| **Cloud Spanner** | Relacional (OLTP) | Horitzontal il·limitada, multiregió; 2000 QPS/node | Coherència sòlida; 99,999 % | Videojocs, registre financer global, inventaris, logística |
| **Cloud Bigtable** | NoSQL clau-valor | Milers de milions de files; TB–PB | < 10 ms; 99,999 % | Financer, IoT, màrqueting, grafs, sèries temporals |
| **Firestore** | NoSQL documents | Autoescala, serverless | Sincronització en temps real i offline | Apps mòbils, web, IoT |
| **Firebase** | NoSQL JSON en temps real | Global, serverless | Sincronització en temps real | Xat, anuncis, login mòbil |
| **Memorystore** | Memòria cau en memòria (Redis/Memcached) | Fins a 300 GB; 12 Gbps | SLA 99,9 % | Memòria cau, marcadors, feeds, xats |
| **BigQuery** | Analítica (OLAP, data warehouse) | TB en segons, PB en minuts; serverless | Durabilitat 11 nous | BI, analítica, ML, real-time analytics |

### Ampliacions Nou

Aquests serveis no apareixen al document original; són coneixement general de l'examen PCA (no verificats amb el MCP en aquesta guia).

Ampliació

#### AlloyDB for PostgreSQL

Base de dades compatible amb PostgreSQL, gestionada i d'alt rendiment per a càrregues transaccionals i analítiques exigents. Alternativa a Cloud SQL per a PostgreSQL quan es necessita més rendiment i disponibilitat.

Ampliació

#### Datastream

Servei serverless de **CDC** (change data capture) i replicació gairebé en temps real des de bases de dades operatives (p. ex. Oracle, MySQL, PostgreSQL) cap a BigQuery o Cloud Storage.

Ampliació

#### Database Migration Service (DMS)

Migració de bases de dades a Cloud SQL o AlloyDB amb el mínim temps d'inactivitat (migració contínua). Ideal per a «migrar MySQL/PostgreSQL on-premises amb el mínim d'aturada».

**Origen**BD on-premises / un altre núvol

**DMS**migració contínua

**Cloud SQL / AlloyDB**destinació gestionada

**Datastream**CDC → BigQuery

### Quan utilitzar què (regles d'examen)

| Si l'enunciat diu… | Tria |
| --- | --- |
| Transaccions globals, coherència forta, escala horitzontal relacional | Cloud Spanner |
| Aplicació existent MySQL/PostgreSQL/SQL Server, un sol servidor, mínim canvi | Cloud SQL |
| Migrar Oracle tal qual, retirar CPD | Bare Metal Solution |
| IoT, sèries temporals, baixa latència < 10 ms, petabytes per clau | Bigtable |
| App mòbil/web, documents, sincronització offline/temps real | Firestore / Firebase |
| Memòria cau, reduir càrrega de BBDD, marcadors de joc | Memorystore |
| Data warehouse, SQL analític sobre PB, serverless | BigQuery |
| Migrar BD amb el mínim d'aturada / replicar canvis a BigQuery | DMS / Datastream |

Trampa típica: triar Cloud SQL per a «escala global amb coherència». Cloud SQL escala en vertical i viu en una regió; per a això és Spanner. I Bigtable **no** és transaccional relacional ni es connecta directament a Data Studio.

### Autoavaluació

**Una empresa financera necessita un registre de transaccions relacional consistent en diverses regions amb disponibilitat del 99,999 %. Quin servei?**

**Cloud Spanner**: relacional, coherència sòlida, escalat horitzontal entre regions i fins a 99,999 %. Cloud SQL només escala en vertical.
**Milions de sensors IoT envien sèries temporals amb latència < 10 ms i els analistes volen veure-les a Data Studio. Quina arquitectura?**

Emmagatzemar a **Bigtable** i connectar **Bigtable → BigQuery → Data Studio**, perquè Data Studio no connecta directament amb Bigtable.
**Vols habilitar la recuperació a un moment donat en una instància de Cloud SQL. Què has d'activar?**

**Còpies de seguretat automàtiques** i **registre binari**. Sense totes dues no hi ha PITR.
**Necessites reduir el cost de BigQuery i saber quantes dades escanejarà una consulta abans d'executar-la.**

Utilitzar `bq query --dry-run` (estima bytes llegits) i consultar només les columnes necessàries; per veure dades de mostra, Preview o `bq head`.
**Una app web fa contínuament les mateixes consultes pesades a la BBDD. Com reduir la càrrega?**

Utilitzar **Memorystore** (Memcached nivell dedicat o Redis) com a memòria cau, amb una clau generada del **hash de la consulta**.

05

## Recursos de xarxa

VPC, firewall, balanceig, DNS, CDN, connectivitat híbrida i seguretat perimetral: els recursos més importants perquè la resta funcioni, i un bloc molt preguntat a l'examen PCA.

És un tema complex, però de fàcil desplegament dins de GCP. Mapa del capítol:

🧱

#### Base

VPC, subxarxes, firewall, Shared VPC, VPC Peering, IAP.

⚖️

#### Lliurament

Cloud Load Balancing, Cloud CDN, Cloud DNS, Traffic Director.

🔗

#### Híbrida

Peering, Interconnect, Cloud VPN, Cloud Router, NCC.

🛡️

#### Seguretat

Cloud IDS, Cloud Armor, VPC Service Controls, Cloud NAT.

### Cloud IDS — Intrusion Detection System

🕵️

#### Sistema de detecció d'intrusos del núvol

Servei administrat que ajuda a detectar cert **programari maliciós, spyware, atacs d'ordres i control** i altres amenaces basades en la xarxa.

Funciona mitjançant la creació d'una **xarxa interconnectada amb VM duplicades** (trànsit emmirallat).

### Cloud DNS

Servei de sistema de noms de domini (DNS) **global, resilient i d'alt rendiment** que publica els teus noms de domini al DNS global de manera rendible. És una BBDD distribuïda i jeràrquica que permet emmagatzemar adreces IP i altres dades i cercar-les per nom. Publiques zones i registres **sense la càrrega d'administrar els teus propis servidors i programari DNS**.

🌍

#### Zona pública

Visible per a la **Internet pública**.

🔒

#### Zona privada (administrada)

Visible només des d'**una o més xarxes VPC** que especifiquis.

"Resoldre noms interns només dins de la VPC" → **zona privada**. "Publicar el domini del web a Internet" → **zona pública**.

### Cloud Load Balancing

Servei gestionat i **definit per programari** que et permet ubicar recursos de GCP darrere d'**una sola adreça IP** accessible de forma externa o interna per a la xarxa VPC. Distribueix el trànsit entre múltiples instàncies de la teva aplicació, reduint el risc de problemes de rendiment. Lliura contingut el més a prop possible dels usuaris i pot respondre a **més d'un milió de consultes per segon**.

*Balanceig global: una sola IP anycast, backends en diverses regions i un mapa d'URL que encamina les sol·licituds HTTPS a serveis de backend o buckets.*

#### Tipus de balancejador de càrrega

| Àmbit | Tipus | Què fa / quan |
| --- | --- | --- |
| Global | HTTP(S) extern | Per a trànsit HTTP(S). Balancejador més comú per a una aplicació web típica. |
| Proxy SSL | Proxy invers que distribueix trànsit SSL d'Internet a VM de la teva VPC. Dissenyat per a trànsit que **no és HTTP(S)**. |
| TCP Proxy | Proxy invers que distribueix trànsit TCP d'Internet a VM de la VPC. Per a TCP en ports coneguts específics, com SMTP (25). |
| Regional | TCP/UDP regional (extern) | Balancejador regional de **transferència** (pass-through). Distribueix trànsit extern entre VM de la mateixa regió. |
| HTTP(S) intern | Capa 7 basat en proxy; executa i escala serveis darrere d'una **IP interna**. Distribueix HTTP/HTTPS a backends a GCE i GKE. |
| TCP/UDP intern | Regional, construït sobre la pila de virtualització de xarxa **Andromeda**. Distribueix trànsit entre VM internes de la mateixa regió en una VPC. |

🌐

#### Global vs regional

-   **Global**: backends en diverses regions, els usuaris accedeixen a les mateixes aplicacions i contingut mitjançant una sola IP **anycast**; IPv4 i IPv6.
-   **Regional**: backends en una regió; només **IPv4**; utilitza el nivell de servei de xarxa **Estàndard**.

↔️

#### Intern vs extern

-   **Intern**: distribueix el trànsit a instàncies dins de GCP.
-   **Extern**: distribueix trànsit d'Internet a la VPC; requereix el nivell **Premium** dels nivells de servei de xarxa.

#### Més detalls

-   **IPv6** en balancejadors de proxy: Global External HTTPS LB, External SSL Proxy LB i External TCP Proxy LB.
-   **Mapes d'URL** (en LB externs —globals, regionals i clàssics— i interns): conjunt de regles que encaminen sol·licituds HTTPS entrants a serveis de backend o buckets específics. Un mapa d'URL mínim coincideix amb totes les rutes de sol·licituds entrants.

#### Arbre de decisió: quin balancejador?

Trànsit d'Internet (extern) o intern a la VPC?

⬇

Extern (Premium)

⬇

HTTP(S)?

⬇

Sí → HTTP(S) extern (global)

No → SSL o TCP amb backends en diverses regions? → Proxy SSL / TCP Proxy (global)

No, una regió, pass-through → TCP/UDP regional

Intern

⬇

Capa 7 (HTTP/HTTPS)?

⬇

Sí → HTTP(S) intern

No (TCP/UDP) → TCP/UDP intern

"Una sola IP, usuaris a tot el món, web" → **HTTP(S) extern global** (anycast, Premium). "Trànsit no HTTP xifrat amb SSL" → **Proxy SSL**. "SMTP o un altre TCP concret" → **TCP Proxy**. "Només en una regió / tarifa barata" → regional + nivell **Estàndard**. "Microserveis amb IP interna" → **intern**.

ampliació Google ha reorganitzat la gamma (balancejadors d'aplicació i de xarxa, externs/interns, regionals/globals/clàssics i de pass-through enfront de proxy). La classificació del document continua sent vàlida per al raonament de l'examen; tracta els noms exactes com "Application Load Balancer" (capa 7) i "Network Load Balancer" (capa 4) com a equivalents moderns.

### Serveis d'emparellament de xarxa de GCP (peering)

També conegut com a _peering_: procediment d'interconnectar dues xarxes separades perquè intercanviïn trànsit (p. ex., recursos de GCP amb la xarxa privada d'una empresa o un centre de dades). Dues solucions principals:

🔌

#### Direct Peering — intercanvi de trànsit directe

Crea una **connexió dedicada** entre una xarxa privada i la **xarxa perimetral de Google**.

Només Google Workspace No s'utilitza per accedir als recursos de còmput de GCP.

🏢

#### Carrier Peering — per proveïdors

A través d'un proveïdor de serveis (p. ex., **Verizon**). Accedeix a les aplicacions de Google per a serveis de xarxa empresarial que connecten la teva infraestructura amb Google.

-   Més disponibilitat i menys latència.
-   Se sol utilitzar per seguretat, per exposar només una part de la xarxa a la Internet pública en accedir a recursos de GCP.

Direct/Carrier Peering **no** és el mateix que **VPC Peering** (entre dues VPC, vegeu més avall) ni que Interconnect.

### Connectivitat híbrida de Google Cloud

*Tres camins de la xarxa local a la VPC: Dedicated Interconnect (físic), Partner Interconnect (via proveïdor) i Cloud VPN (IPsec per Internet). Cloud Router intercanvia rutes per BGP.*

#### Cloud Interconnect

Ofereix connexions de **nivell empresarial** a GCP mitjançant serveis de Google.

🧵

#### Dedicated Interconnect — interconnexió dedicada

-   **Connexió física específica** entre Google i la teva xarxa local.
-   Transfereix **grans quantitats de dades**; pot ser més rendible que pagar més ample de banda a la Internet pública.
-   **SLA 99,99 %** de disponibilitat.
-   Capacitat d'adjunts per defecte **10 Gbps**; màxim **20 Gbps o 50 Gbps**. S'utilitza per solucionar problemes de latència.
-   **Disaster Recovery**: utilitzar Dedicated Interconnect amb **Cloud VPN HA** de reserva per si falla la primera.

🤝

#### Partner Interconnect — Google Partner Interconnect

-   Connectivitat entre la teva xarxa local i la teva VPC a través d'un **proveïdor de serveis compatible**.
-   Els proveïdors ja tenen connexions físiques a la xarxa de Google que ofereixen als seus clients.
-   Després d'establir connectivitat amb el proveïdor, li sol·licites una interconnexió de partner; en aprovisionar-la, passes trànsit entre les teves xarxes a través de la xarxa del proveïdor.

#### Cloud VPN

Servei de xarxa que protegeix el trànsit entre GCP (VPC) i un altre punt de connexió mitjançant una connexió **IPsec**. Una passarel·la VPN **encripta** el trànsit entre les dues xarxes i l'altra el **desencripta**; garanteix que les dades que vénen de la Internet pública estiguin segures abans d'arribar a GCP. També permet connectar dues instàncies de Cloud VPN entre elles. Permet utilitzar **ECMP** sempre que el túnel estigui disponible.

🧓

#### VPN clàssica 99,9 %

-   Una única interfície i una única IP externa.
-   Túnels amb encaminament dinàmic (BGP) o estàtic (basat en rutes o polítiques).
-   SLA del **99,9 %**.

dada de l'original Nota: certes funcions deixaran d'estar disponibles a partir del **31 de març de 2022**.

🚀

#### VPN amb alta disponibilitat (HA) 99,99 %

-   Connecta de forma segura la teva xarxa local amb una VPC mitjançant IPsec **en una sola regió**.
-   SLA del **99,99 %** (amb dues interfícies i dues IP externes).

**Components bàsics per desplegar una VPN:** Cloud VPN Gateway · Cloud Router · Peer Gateway.

#### Taula de comparació: HA VPN vs VPN clàssica

| Funció | VPN amb alta disponibilitat | VPN clàssica |
| --- | --- | --- |
| SLA | Del **99,99 %** quan es configura amb dues interfícies i dues adreces IP externes. | Del **99,9 %**. |
| Creació d'IP externes i regles de reenviament | Adreces IP externes creades a partir d'un grup; **no requereix regles de reenviament**. | S'han de crear adreces IP externes i regles de reenviament. |
| Opcions d'encaminament | Encaminament dinàmic (BGP). | Encaminament estàtic. Encaminament dinàmic (BGP). |
| Dos túnels des d'una passarel·la Cloud VPN a la mateixa passarel·la d'intercanvi de trànsit | Compatible | No compatible |
| Recursos API | Recurs `vpn-gateway` | Recurs `target-vpn-gateway` |

#### Quan utilitzar què (connectivitat híbrida)

| Si l'enunciat diu… | Tria | Per què |
| --- | --- | --- |
| Grans volums de dades, baixa latència, 99,99 %, connexió física pròpia | Dedicated Interconnect | Connexió física Google↔xarxa local; adjunts de 10 Gbps per defecte. |
| Interconnexió sense arribar a un punt de presència de Google | Partner Interconnect | Es fa a través d'un proveïdor amb connexió existent a Google. |
| Xifratge IPsec ràpid, baix cost, trànsit moderat | Cloud VPN (HA) | Túnel IPsec per Internet; HA ofereix 99,99 %. |
| Còpia de reserva (DR) d'una Interconnect | Cloud VPN HA | El document ho recomana si falla la primera. |
| Només apps de Google Workspace | Direct Peering | No serveix per a recursos de còmput de GCP. |

**VPN vs Interconnect:** VPN = xifrada (IPsec) per la **Internet pública**, ràpida de muntar i barata; Interconnect = connexió **dedicada/privada**, més ample de banda i menys latència. Si exigeix **SLA 99,99 %** amb VPN → **HA VPN** (dues interfícies i dues IP externes), no la clàssica (99,9 %). Per a DR d'una Dedicated Interconnect → **Cloud VPN HA**.

ampliació La disponibilitat de 99,99 % a Interconnect requereix topologia redundant (diverses connexions en diferents zones de disponibilitat a la vora / metros), no una única connexió: dissenya sempre amb redundància. Dada no recollida al document original.

### Cloud Router

Servei de GCP **completament distribuït i administrat** que utilitza el **Protocol de Passarel·la Frontera (BGP)**; programa rutes dinàmiques personalitzades i escala amb el teu trànsit. Serveix per a xarxes heretades i VPC. Intercanvia rutes dinàmicament entre la teva VPC i la teva xarxa local: els canvis de prefix i següent salt es propaguen automàticament, **sense rutes estàtiques**.

**Dedicated Interconnect**BGP

**Partner Interconnect**BGP

**HA VPN**BGP

**Dispositiu Router**part de Network Connectivity Center

Cloud Router pot **bloquejar inundacions SYN**. \*Atac mig obert: tipus de DDoS que intenta que un servidor no estigui disponible per al trànsit legítim consumint tots els seus recursos de xarxa.

### Cloud VPC — Virtual Private Cloud

Versió virtual d'una xarxa física, implementada dins de la xarxa de producció de Google mitjançant **Andromeda**. Els projectes poden contenir diverses xarxes VPC. Els projectes nous comencen amb una xarxa **default** amb una subxarxa a cada regió. Dona connectivitat de xarxa a GCE, GKE, entre d'altres.

🌍

#### VPC = recurs global

Una VPC abasta totes les regions.

📍

#### Subxarxa = recurs regional

Només es pot crear una subxarxa en una regió (cada subxarxa pertany a una regió). Les subxarxes de la mateixa VPC tenen interconnexió entre elles.

🧮

#### Rang IP

Cada subxarxa controla el rang d'IP de les seves instàncies. Mínim per a un rang principal o secundari: **8 IP (/29)**.

#### Mode automàtic vs personalitzat

🤖

#### VPC mode automàtic

Crea subxarxes a **cada regió** de forma automàtica.

🛠️

#### VPC mode personalitzat (custom)

Comença **sense subxarxes**: control total. Es pot crear més d'una subxarxa per regió.

"Control total de l'adreçament / evitar solapaments amb on-prem" → **mode custom**. La xarxa _default_ (automàtica) no és recomanable per a producció.

#### Subxarxes

-   **Private Google Access** (Accés Privat a Google): permet a VM amb **només IP privada** arribar a la IP pública dels serveis i API de Google; el trànsit surt per la ruta per defecte (`0.0.0.0/0`).
-   Rangs IPv4 privats vàlids (RFC 1918): `10.0.0.0/8` · `172.16.0.0/12` · `192.168.0.0/16`.
-   És possible **expandir** el rang d'una subxarxa; el prefix de la nova longitud ha de ser **més petit** que l'original.

\# Expandir el rango IP de una subred
gcloud compute networks subnets expand-ip-range <my-subnet> --region=region --prefix-length=X

El document escriu `gcloud compute network subnets …` amb un guió llarg; la sintaxi real de la subordre és `networks subnets` amb `--region`.

#### Shared VPC (VPC compartida)

Projecte host (allotja la xarxa VPC comuna)

⬇ IP internes

Projecte de servei 1

Projecte de servei 2

Projecte de servei N

-   Connecta recursos de diversos projectes a una xarxa VPC comuna per comunicar-se de forma segura i eficient amb IP internes.
-   Connecta projectes **dins de la mateixa organització** (mateixa carpeta o diferents).
-   Has d'assignar un **projecte host** i connectar-li un o més **projectes de servei**.
-   Útil per **aïllar permisos i accés** als recursos.

#### VPC Peering

Connectivitat per **IP internes** entre dues xarxes VPC, sense importar si són al mateix projecte o organització. El trànsit roman dins de la xarxa de Google i **no es desvia a Internet**.

Mateixa organització, diversos projectes, administració centralitzada de xarxa → **Shared VPC**. Dues VPC independents (fins i tot d'organitzacions diferents) que han de parlar per IP interna → **VPC Peering**.

ampliació El peering de VPC **no és transitiu**: si A↔B i B↔C, A no arriba a C. I les subxarxes amb rangs IP solapats no es poden emparellar. Dada general de l'examen, no inclosa al document.

#### Cloud Firewall — regles de firewall de VPC

S'apliquen a un projecte i a una xarxa determinada. Permeten o rebutgen connexions cap a les VM o des d'aquestes segons la teva configuració. Les regles habilitades s'apliquen sempre, protegeixen les instàncies sense importar configuració ni sistema operatiu, **fins i tot si no s'han iniciat**.

-   Cada regla s'aplica a la connexió **entrant o sortint**, però no a totes dues.
-   Admeten IPv4; IPv6 també en VPC amb el protocol habilitat. S'especifiquen en notació CIDR (p. ex. `192.168.1.0/24`).
-   Cada regla conté rangs IPv4 **o** IPv6, no ambdós.
-   Acció: **allow** o **deny**; afecten sempre que s'apliquin.
-   En crear la regla has de seleccionar una xarxa VPC (la configuració hi està associada), encara que s'apliqui a nivell d'instància.
-   No tornen a ensamblar paquets TCP fragmentats: només s'aplica al **primer fragment**, que conté la capçalera TCP.
-   Es poden utilitzar **etiquetes de xarxa (network tags)** i regles de firewall per segmentar el trànsit.

#### Màxim de connexions amb estat

| Tipus de màquina de la instància | Quantitat màxima de connexions amb estat |
| --- | --- |
| Màquines de nucli compartit | 130.000 |
| Instàncies amb 1 a 8 CPU virtuals | 130.000 connexions per vCPU |
| Instàncies de més de 8 CPU virtuals | 1.040.000 connexions en total |

#### Regles predeterminades

| Nom | Direcció | Prioritat | Rangs d'origen | Acció | Protocol i ports | Descripció |
| --- | --- | --- | --- | --- | --- | --- |
| `default-allow-internal` | ingress | 65534 | 10.128.0.0/9 | allow | tcp: 0-65535  
udp: 0-65535 | Permet connexions entrants a VM des d'altres VM de la mateixa VPC. |
| `default-allow-ssh` | ingress | 65534 | 0.0.0.0/0 | allow | tcp: 22 | Permet connexions SSH, SCP o SFTP. |
| `default-allow-rdp` | ingress | 65534 | 0.0.0.0/0 | allow | tcp: 3389 | Permet connexions RDP de Microsoft. |
| `default-allow-icmp` | ingress | 65535 | 0.0.0.0/0 | allow | icmp | Permet utilitzar l'eina ping. |

Menor nombre de prioritat = **més prioritat** (0 és la màxima). Les regles per defecte (65534/65535) són les de menor prioritat, així que qualsevol regla teva les anul·la. Tot l'ingrés està denegat de forma implícita tret que una regla el permeti.

#### Identity-Aware Proxy — IAP

🪪

#### IAP — servei global

-   Capa d'**autorització central** per a operacions a les quals s'accedeix mitjançant HTTPS.
-   Serveix per a la **redirecció de TCP**: túnel xifrat per reenviar trànsit **SSH, RDP** i altres a VM.
-   Permet connectar-te a instàncies Linux/Windows **sense IP externa** (SSH/RDP per IAP).
-   Els proxies d'IAP es connecten a la **IP interna principal de nic0** de la VM.

"Administrar VM sense IP externa ni bastió ni VPN" → **IAP TCP forwarding**.

### Serverless VPC Access — Accés a VPC sense servidors

Connecta directament a la VPC des d'entorns sense servidors: **Cloud Run, App Engine i Cloud Functions**. L'entorn envia sol·licituds a la VPC amb **DNS intern i IP internes**.

🙈

#### Benefici 1

Les sol·licituds a la VPC **mai no s'exposen a Internet**.

⚡

#### Benefici 2

Pot tenir **menys latència** que Internet.

### VPC Service Controls

*El perímetre de VPC Service Controls protegeix serveis gestionats: s'hi accedeix només des de dins de la xarxa corporativa/perímetre autoritzat.*

-   Mitiguen el risc de **robatori de dades (exfiltració)** en serveis de GCP com **Cloud Storage i BigQuery**.
-   Creen **perímetres** que protegeixen recursos i dades dels serveis que especifiquis explícitament.
-   Els clients dins d'un perímetre amb accés privat als recursos no tenen accés a recursos no autoritzats fora del perímetre.
-   Només s'accedeix als recursos sempre que s'estigui dins de la xarxa corporativa.

"Evitar exfiltració de dades de BigQuery/Cloud Storage fins i tot amb credencials vàlides" → **VPC Service Controls** (IAM per si sol no n'hi ha prou).

### Cloud CDN — Content Delivery Network

També conegut com a Xarxa de Distribució de Continguts. Utilitza la **xarxa perimetral global de Google** per lliurar contingut més a prop dels usuaris i accelerar llocs i aplicacions. Funciona amb el **balanceig de càrregues HTTP(S) extern**, que aporta ports i IP de frontend i els backends que responen. Els backends també es denominen **servidors d'origen**.

#### Grup d'instàncies

#### NEG zonals

Grups d'extrems de xarxa.

#### NEG sense servidors

Serveis d'App Engine, Cloud Run o Cloud Functions.

#### NEG d'Internet

Per a backends externs.

#### Buckets de Cloud Storage

#### Bones pràctiques per optimitzar la taxa d'encerts de memòria cau (cache hit ratio)

-   Emmagatzemar a la memòria cau el contingut **estàtic** amb la capçalera de control de memòria cau (`Cache-Control`).
-   **No** emmagatzemar a la memòria cau el contingut específic de l'usuari.
-   Utilitzar **claus de memòria cau personalitzades** perquè Cloud CDN no fragmenti la memòria cau innecessàriament: permeten ometre o incloure qualsevol combinació de protocol, host i string de consulta.

### Traffic Director

Pla de control **administrat** per a xarxes d'aplicacions. Permet serveis globals i d'alta disponibilitat amb capacitats avançades de xarxa d'aplicacions, com **administració del trànsit i observabilitat**. Admet la **malla de serveis** i altres patrons; per exemple, executar microserveis en una malla de serveis global.

ampliació Traffic Director forma part avui de **Cloud Service Mesh** (nom vigent d'Anthos Service Mesh), que ofereix el pla de control gestionat de malla de serveis basat en Istio/Envoy. En preguntes modernes, "malla de serveis gestionada" → **Cloud Service Mesh**.

### Cloud Armor

Protegeix la teva infraestructura i aplicacions d'atacs **DDoS de capa 3 o capa 4**, atacs volumètrics de **capa 7** i altres dirigits a aplicacions. Aprofita la xarxa global de Google per **detectar i absorbir** atacs i filtrar trànsit amb **polítiques de seguretat** configurables per l'usuari.

🛡️

#### Cloud Armor Managed Protection Plus

Subscripció de protecció d'aplicacions administrades que combina **Cloud Armor WAF** i **DDoS Protection** amb serveis i capacitats addicionals.

"DDoS / WAF / bloquejar IP o països al balancejador" → **Cloud Armor** (s'associa a serveis de backend del LB extern).

### Cloud NAT

Servei de traducció d'adreces de xarxa **administrat, distribuït i definit per programari**. Permet que recursos **sense IP externa** creïn connexions **sortints** a Internet.

-   Instàncies de GCE sense adreces IP externes.
-   Clústers privats de GKE.
-   Instàncies de Cloud Run mitjançant Serverless VPC Access.
-   Instàncies de Cloud Functions mitjançant Serverless VPC Access.
-   Instàncies de l'entorn estàndard d'App Engine mitjançant Serverless VPC Access.

"VM privades que necessiten sortir a Internet (actualitzacions) sense IP pública i sense permetre connexions entrants" → **Cloud NAT**.

### Network Connectivity Center

Producte de connectivitat amb arquitectura **concentrador i radi** (hub-and-spoke) per administrar la connectivitat híbrida. Cada recurs de connectivitat és un **radi** (spoke) adjunt a un recurs central, el **concentrador** (hub).

Concentrador (hub)

⬇ ⬆

Radi: VPN

Radi: Interconnect

Radi: dispositiu router (SD-WAN)

Radi: VPC

Inclou el **dispositiu router**: instal·la un dispositiu virtual de xarxa de tercers a GCP i intercanvia rutes amb Cloud Router. Permet:

-   Connectar una xarxa externa de GCP amb un router SD-WAN de tercers o un altre dispositiu virtual.
-   Utilitzar la xarxa de Google com a **WAN** per connectar llocs fora de GCP.
-   Supervisar el trànsit d'un projecte amb un firewall de tercers.
-   Utilitzar un router virtual de tercers per connectar xarxes VPC entre elles.

### Network Intelligence Center

Una sola consola per gestionar visibilitat, supervisió i solució de problemes de la xarxa de GCP. **4 funcions**:

🗺️

#### Topologia de xarxa

🧪

#### Proves de connectivitat

🔥

#### Firewall Insights

Recomanacions de firewall\*

📈

#### Dashboard de rendiment

\*Per veure detalls cal habilitar el **registre (logs)** de les regles de firewall. Per no incórrer en costos d'emmagatzematge, es poden deshabilitar els camps de metadades expandint els detalls dels registres.

### Network Service Tiers

Permeten seleccionar diferents xarxes de qualitat (nivells) per al **trànsit sortint a Internet**.

⭐

#### Premium

Requerit pels balancejadors **externs globals**; IP anycast; el trànsit circula per la xarxa global de Google.

💲

#### Estàndard

Utilitzat pel balanceig **regional** (només IPv4).

### Service Directory — Directori de serveis

Lloc únic per **publicar, descobrir i connectar-se** a serveis de forma consistent i fiable, independentment de l'entorn. Admet serveis a **GCP, multinúvol i locals** i escala fins a **milers de serveis i terminals** per a un sol projecte.

### Ampliacions per a l'examen

ampliació **Private Service Connect (PSC)**: exposa serveis (de Google, de tercers o propis) com un **endpoint amb IP interna** dins de la teva VPC, sense VPC Peering ni IP públiques, i sense problemes de solapament de rangs. És la forma moderna de consumir/publicar serveis de forma privada, i reemplaça molts usos de Private Service Access/peering de serveis. Contingut general de l'examen, no inclòs al document original.

ampliació **Cloud Service Mesh** (abans Anthos Service Mesh, que utilitzava Traffic Director com a pla de control): malla de serveis gestionada amb mTLS, gestió de trànsit i observabilitat entre microserveis.

### Resum: quan utilitzar què

| Necessitat | Servei |
| --- | --- |
| Detectar programari maliciós / amenaces de xarxa per trànsit emmirallat | Cloud IDS |
| DNS públic o intern (zona privada) | Cloud DNS |
| Una IP global per a un web | HTTP(S) LB extern + Cloud CDN + Cloud Armor |
| Unir projectes d'una organització en una xarxa comuna | Shared VPC |
| Unir dues VPC per IP interna | VPC Peering |
| Accedir a VM sense IP externa per SSH/RDP | IAP |
| Serverless → recursos interns de VPC | Serverless VPC Access |
| Evitar exfiltració de BigQuery / Cloud Storage | VPC Service Controls |
| Sortida a Internet sense IP externa | Cloud NAT |
| Híbrid hub-and-spoke / SD-WAN | Network Connectivity Center |
| Diagnòstic i topologia de xarxa | Network Intelligence Center |
| Registre i descobriment de serveis multi-entorn | Service Directory |
| Malla de serveis global | Traffic Director → Cloud Service Mesh |

### Autoavaluació

**La teva empresa necessita connectar el seu centre de dades amb GCP amb un SLA del 99,99 % utilitzant túnels IPsec per Internet. Quina opció tries?**

**HA VPN** configurada amb dues interfícies i dues adreces IP externes (99,99 %). La VPN clàssica només ofereix 99,9 %.
**Tens una Dedicated Interconnect i vols un pla de recuperació davant de desastres si falla. Què afegeixes?**

**Cloud VPN HA** com a reserva, tal com recomana el document. Cloud Router amb BGP intercanvia les rutes dinàmicament.
**Una aplicació web global té backends en diverses regions i els usuaris han d'accedir-hi amb una sola IP. Quin balancejador i quin nivell de xarxa?**

**HTTP(S) extern global** amb IP anycast, que requereix el nivell de servei de xarxa **Premium**. El balanceig regional utilitzaria Estàndard i només IPv4.
**Diversos equips d'una mateixa organització, cadascun amb el seu projecte, han de compartir una xarxa amb IP internes i permisos separats. Shared VPC o VPC Peering?**

**Shared VPC**: un projecte host i diversos projectes de servei dins de la mateixa organització; aïlla permisos i accessos. VPC Peering connecta dues VPC independents.
**Vols impedir que dades de BigQuery i Cloud Storage surtin fora de la xarxa corporativa encara que algú tingui credencials vàlides. Què utilitzes?**

**VPC Service Controls**: perímetres de servei que mitiguen l'exfiltració de dades de serveis gestionats.

06

## Recursos de processament: Compute Engine i plataformes de còmput

VM, grups d'instàncies, plantilles, VM de baix cost, IaC i solucions híbrides (VMware, Bare Metal, Distributed Cloud). És la base de gairebé totes les preguntes de "tria el tipus de còmput i optimitza el cost".

### Panorama del còmput a GCP

🖥️

#### Compute Engine (GCE)

VM a la infraestructura de Google (IaaS).

☸️

#### GKE

Contenidors orquestrats amb Kubernetes (cap. 07).

🧩

#### App Engine

PaaS serverless per a apps web (cap. 08).

🚀

#### Cloud Run / Functions

Serverless de contenidors i funcions (cap. 08).

🧮

#### Calculadora de preus

[cloud.google.com/products/calculator](https://cloud.google.com/products/calculator?hl=es) per estimar costos abans de desplegar.

🤖

#### Recommender

Recomanacions i estadístiques per producte, generades amb heurístiques, aprenentatge automàtic i ús actual. Utilitza les mètriques de **Cloud Monitoring dels últims 8 dies**.

-   Exemple: detecta una VM infrautilitzada i recomana **canviar la mida de la màquina** per estalviar.

### Google Compute Engine (GCE)

Servei de còmput segur i personalitzable per crear i executar VM. Sense inversió inicial; milers de vCPU amb rendiment ràpid i coherent.

🔌

#### NIC màximes

**8 NIC per instància**. A més depèn del **tipus de màquina** i del **nombre de vCPU**.

🖼️

#### Imatges

Imatges públiques de Linux i Windows de Google, imatges personalitzades (creades o importades) i **Container-Optimized OS** per desplegar contenidors Docker.

🧱

#### Tipus de màquina

Predefinits o **personalitzats**: tries vCPU, RAM i emmagatzematge.

-   **Facturació per segon** (mínim 1 minut).
-   Descomptes per temps d'encesa de la VM (poden ser del **25-30 %**).
-   El disc es pot **ampliar en calent**.
-   Sense IP externa + necessites Internet (p. ex. pedaços de seguretat) → habilita **Private Google Access** a la **subxarxa** de la instància.

#### Ampliar el sistema de fitxers després d'engrandir el disc

| Sistema de fitxers | Ordre |
| --- | --- |
| `ext4` | `sudo resize2fs /dev/device_name` |
| `xfs` | `sudo xfs_growfs mount_dir` |

#### Scripts d'inici i d'apagada

#### ▶ Startup script

-   Copia les ordres a la VM.
-   Configura els permisos d'execució.
-   S'executa com a **root** (Linux) o compte **System** (Windows).

#### ⏹ Shutdown script

-   S'executa just abans que la instància s'aturi o es reiniciï.
-   Corre durant el **període d'apagada limitat** previ a aturar la VM.
-   Mateix usuari que el d'inici (root / System).

#### Consola en sèrie (serial connection)

Serveix per depurar problemes d'**inici**, **xarxa** i funcionament. Per habilitar-la:

**1**Anar a la pàgina de **Metadades**

**2**Editar entrades de metadades

**3**Nova entrada: clau `serial-port` = `TRUE`

**4**Desar canvis

**5**Editar la instància: Accés remot → casella "Habilitar la connexió als ports sèrie"

### Cicle de vida d'una VM

*Estats d'una VM. REPAIRING: error intern o màquina subjacent no disponible; si la reparació acaba bé, la VM torna a un dels estats anteriors.*

| Estat | Significat |
| --- | --- |
| **PROVISIONING** | S'assignen recursos a la VM. Encara no està en execució. |
| **STAGING** | S'adquireixen recursos i la VM es prepara per al primer inici. |
| **RUNNING** | La instància s'està iniciant o executant. |
| **STOPPING** | S'està aturant (sol·licitud o error). Estat temporal; després entra en TERMINATED. |
| **REPAIRING** | Es repara per error intern o perquè la màquina subjacent no està disponible (manteniment). No es pot utilitzar. |
| **TERMINATED** | VM aturada (per parada o fallada). Es pot reiniciar o esborrar. |
| **SUSPENDING** | VM en procés de suspensió. |
| **SUSPENDED** | VM suspesa. Es pot reprendre o esborrar. |

### Aturar, suspendre o restablir una VM

Suspesa o aturada: **no es generen costos de la VM**, però **sí que pagues** els recursos connectats (IP estàtiques, dades de disc persistent). Les IP externes **efímeres s'alliberen** (en reiniciar s'assignen de noves); les IP externes **estàtiques es conserven**.

⏹

#### Aturar

Senyal de tancament **ACPI**; espera el tancament del SO convidat → **TERMINATED**.

-   No necessites la VM però sí els seus recursos: IP internes, adreça MAC i discos persistents.
-   No conserva memòria del SO, estat del dispositiu ni de l'aplicació.
-   Per canviar propietats que exigeixen aturar el servei.
-   Es pot reiniciar quan calgui.

⏸

#### Suspendre

Senyal de suspensió **ACPI S3** → **SUSPENDED**.

-   Deixes de pagar costos principals i de memòria; pagues només emmagatzematge (més barat) per conservar l'estat.
-   Reactives ràpidament el SO i l'estat de l'aplicació.
-   Es pot reprendre quan es necessiti.

🔄

#### Restablir (reset)

Reinici **forçat**: neteja la memòria i retorna la VM al seu estat inicial.

-   Conserva totes les dades dels discos persistents.
-   No canvia propietats de la VM.
-   Roman en **RUNNING** durant el restabliment.

### Instantànies (snapshots)

#### Què són

-   Còpia **incremental** de discos persistents zonals o regionals.
-   Compressió automàtica; serveixen per restaurar en un disc nou.
-   GCE desa diverses còpies en diverses ubicacions amb sumes de verificació.
-   Es creen amb la VM en execució; cicle de vida independent de la VM.

#### Abast

-   Recursos **globals**: accessibles per qualsevol recurs del projecte.
-   Es poden **compartir entre projectes** (via Cloud Shell).

#### Restriccions

-   No es pot canviar la ubicació d'emmagatzematge d'una existent.
-   Màx. **una vegada cada 10 minuts** per disc; ampliable demanant augment de màx. **6 sol·licituds en 60 minuts**.
-   No es poden editar les dades d'una instantània.

**Snapshot 1**Completa: totes les dades del disc

**Snapshot 2**Només dades noves o modificades des de la 1

**Snapshot 3**Només canvis des de la 2 (sense dades sense canvis de la 1 o 2)

En **eliminar** una instantània es marca immediatament com a `DELETED`; les dades necessàries per restaurar-ne una altra passen a la instantània següent, **augmentant-ne la mida**.

#### Compartir una instantània entre projectes

\# 1) Crear la instantánea indicando el proyecto de destino
gcloud compute snapshots create <snapshot\_name> --source-disk <param> --project <project-id-dest>

\# 2) Tras completarla, crear el disco zonal/regional a partir de la instantánea
gcloud compute disks create <disk-name> --source-snapshot <snapshot\_name> --project <project-id-dest>

### OS Patch Management (administració de pedaços del SO)

Aplica pedaços de SO a un conjunt de VM (Windows i Linux).

📊

#### Informe de compliment de pedaços

Estadístiques de l'estat de pedaços en instàncies Windows i Linux, amb recomanacions per instància.

🗓️

#### Implementació de pedaços

Automatitza l'actualització de pedaços de programari i SO; programa treballs d'aplicació.

-   Crear **aprovacions** de pedaços (quins aplicar).
-   **Programació flexible** de quan executar.
-   Configuració avançada de pedaços.
-   Gestió dels treballs des d'una ubicació personalitzada.

### Imatges, plantilles i grups d'instàncies

#### Imatges

Entorn operatiu base de la instància. Un cop registrada, crea rèpliques exactes del disc original.

#### Públiques

Les mantenen Google, comunitats open source i tercers. Accessibles des de tots els projectes. **Sense cost addicional**, tret d'algunes imatges **premium**.

#### Personalitzades

Només disponibles al teu projecte; es creen des de discos d'arrencada o altres imatges. Sense cost a nivell d'instància, però **càrrec per emmagatzematge d'imatges**.

**Procés** de creació d'una imatge per a un grup d'instàncies (administrat o no):

**1**Crear snapshot del disc

**2**Crear imatge des de snapshot/disc/una altra imatge

**3**Plantilla d'instància amb la imatge personalitzada

**4**Crear el MIG (o grup no administrat)

**Opcional**Autoescalat al MIG (best practice)

#### Plantilles d'instàncies (instance templates)

-   Recurs per crear VM i **MIG**; **necessària per crear un MIG**.
-   Defineix tipus de màquina, imatge d'arrencada o contenidor, etiquetes, script d'inici i altres propietats.
-   Suporta **versionat**: si hi ha un problema, tries una plantilla prèvia i la desplegues.
-   **Recurs global**, no lligat a zona/regió; però si inclou recursos zonals, queda restringida a aquesta zona.
-   **Sense càrrec** per la plantilla; només pels recursos que crea.

\# Plantilla con script de inicio
gcloud compute instance-templates create app-template --metadata-from-file startup-script=<script-path>

A la font el nom apareix com a "app template" (amb espai); a la CLI el nom ha de ser un únic identificador, per això s'escriu `app-template`.

#### MIG vs grup no administrat

| Característica | Grup administrat (MIG) | Grup no administrat |
| --- | --- | --- |
| Definició | VM tractades com una entitat, basades en una **plantilla** | Conjunt de VM en **una sola zona, VPC i subxarxa** |
| Autoscaler | ✅ Sí (puja/baixa segons la demanda) | ❌ No; sense escalat horitzontal |
| Autoreparació | ✅ Basada en l'aplicació (health check) | ❌ |
| Cobertura | Zonal o **regional** (diverses zones d'una regió) | Una zona |
| Actualitzacions | Rolling update automatitzat | Manual |
| Ús típic | Frontends, batch, apps amb estat (BBDD, DNS, legacy) | Agrupar VM amb configuració individual i aplicar balanceig de càrrega a una flota gestionada per tu |
| Recomanació | **✅ Preferit** | Es recomana **no utilitzar-lo** en favor de MIG |

#### Serveis automatitzats d'un MIG

🛡️

#### Alta disponibilitat

-   Manté les VM en execució
-   Autoreparació basada en l'app
-   Cobertura regional o zonal\*
-   Balanceig de càrrega

📈

#### Autoescalat

Augmenta instàncies amb la demanda i redueix per baixar costos.

🔁

#### Actualitzacions automatitzades

Desplegament segur de noves versions.

💾

#### Càrregues amb estat

BBDD, servidors DNS, apps monolítiques heretades o batch de llarga durada amb checkpoints.

\*Els MIG **regionals** ofereixen més disponibilitat que els zonals: distribueixen les instàncies entre diverses zones d'una regió.

#### Rolling update: maxSurge i maxUnavailable

#### maxSurge

Màx. d'instàncies **sobreaprovisionades**: quantes instàncies noves pot crear el MIG per sobre del seu `targetSize` durant l'actualització.

Exemple de la font: targetSize = 5 i maxSurge = 1 → màxim **6 instàncies** durant l'actualització.

#### maxUnavailable

Quantes instàncies poden estar **no disponibles** alhora durant l'actualització (quantes es desconnecten per actualitzar-se al mateix temps).

#### Actualització automàtica / proactiva

Aplica els canvis per si sola.

#### Selectiva / oportunista (opportunistic)

S'aplica en iniciar-la manualment en instàncies triades o en crear instàncies noves.

Els MIG **no admeten fitxers de configuració** per desplegar VM. Per desplegar per fitxer de configuració s'utilitza **Deployment Manager** (avui discontinuat, vegeu més avall).

**Troubleshooting:** si un MIG amb autoescalat acaba/apaga instàncies repetidament, **deshabilita els health checks** i **afegeix claus SSH al projecte** per entrar a la instància i resoldre la incidència.

### VM interrompibles (Preemptible VM)

Còmput assequible per a **batch i càrregues tolerants a fallades**. Descompte 60 %–91 % Compute Engine pot aturar-les per reclamar capacitat. Si s'atura durant un treball, aquest es ralenteix però no s'atura del tot.

#### Limitacions

-   Poden aturar-se en qualsevol moment per esdeveniments del sistema (probabilitat baixa, variable per dia i zona).
-   S'aturen després de **24 hores** d'execució.
-   Recursos finits: no sempre disponibles.
-   No es migren en viu a VM normal ni es reinicien automàticament.
-   **Sense SLA**.
-   Els crèdits de la capa gratuïta de Compute Engine no s'apliquen.

#### Procés d'interrupció

**1**Avís: senyal ACPI **G2 Soft Off**

**2**Si no s'atura en **30 s**: ACPI **G3 Mechanical Off**

**3**Estat de la instància → **TERMINATED**

\# Crear una VM interrumpible
gcloud compute instances create <nombre\_vm> --preemptible

\# Mantener el boot disk al interrumpirse (que no se elimine automáticamente)
gcloud compute instances create <instance-name> --preemptible --no-boot-disk-auto-delete

La font escriu la segona ordre com a `gcloud compute instances <instance-name> –preemptible –no-boot-disk-auto-delete` (omet el verb). Aquí es mostra amb `create`, que és la forma sintàcticament vàlida; les banderes són les de la font.

**Ampliació:** les **Spot VM** són el model actual que substitueix les preemptible: mateix concepte de capacitat sobrant amb descompte, però **sense el límit de 24 h**. Continuen sense SLA i poden ser reclamades. Per a l'examen, "tolerant a fallades + cost mínim" → Spot/preemptible.

### Shielded VM (VM protegida)

🔒

#### Secure Boot

Executa només programari verificat per signatura digital de tots els components amb firmware UEFI.

🔑

#### Measured Boot + vTPM

Mòdul de plataforma segura **virtual** per emmagatzemar claus i altres secrets.

🧪

#### Monitorització d'integritat

Compara les mesures d'arrencada amb una referència de confiança; retorna cert si coincideix, fals si no.

### Deployment Manager

**Discontinuat.** Suport finalitzat l'**1-abr-2026**; nous usuaris bloquejats des del **30-jun-2026**; deixarà de funcionar després del **30-jun-2027**. Reemplaçament: **Infrastructure Manager (Infra Manager)**, basat en **Terraform** (estat a Cloud Storage; l'eina `DM Convert` ajuda a migrar). En projectes nous i a l'examen actual pensa en **Terraform / Infra Manager**.

Servei d'implementació d'infraestructura que automatitza la creació i administració de recursos amb plantilles i arxius de configuració. Les plantilles són **YAML** i han de contenir tres components:

#### `name`

Cadena que identifica el recurs a GCP.

#### `type`

Tipus de recurs a implementar.

#### `properties`

Paràmetres del tipus (p. ex. zona o tipus de disc).

\# Estructura genérica (ejemplo ilustrativo; el fuente muestra uno para un bucket de Cloud Storage)
resources:
- name: <nombre-del-recurso>
  type: <tipo-de-recurso>
  properties:
    <parametro>: <valor>

#### Ordres: `gcloud deployment-manager <comando>`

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

### Descomptes per ús continuat i CUD

**Descomptes per ús continuat (sustained use):** automàtics en executar recursos durant una part significativa del mes. S'apliquen a:

#### vCPU i memòria

-   Tipus predefinits i personalitzats d'ús general
-   Optimitzades per a processament
-   Optimitzades per a memòria
-   Nodes d'instància única

#### Premium del 10 %

El cost premium del **10 %** dels nodes d'instància única, encara que vCPU i memòria ja estiguin cobertes per descomptes.

#### GPU

Dispositius GPU.

**Ampliació (CUD):** els **Committed Use Discounts** són descomptes **per compromís** d'1 o 3 anys en recursos (vCPU/memòria) o despesa, a canvi de pagar el compromís encara que no s'utilitzi. Apareixen a l'examen enfront dels descomptes per ús continuat (automàtics, sense compromís). Els percentatges concrets varien per tipus de màquina i no es detallen a la font.

### Solucions híbrides i especialitzades

#### VMware Engine

Servei totalment administrat per executar la plataforma **VMware** a GCP: continuïtat operativa, menor TCO, aprovisionament a demanda, pagament per ús i optimització de capacitat. S'executa de forma nativa sobre infraestructura física de GCP; Google administra infraestructura, xarxa i serveis de gestió. Inclou **vSphere, vCenter, vSAN, NSX-T, HCX** i altres eines.

#### Beneficis

-   Agilitat de la infraestructura
-   Solució de problemes, assistència i supervisió
-   Seguretat
-   Plataforma híbrida
-   Supervisió convenient
-   Cost menor
-   Continuïtat operativa i compatibilitat de polítiques

#### Casos d'ús

-   Retirada o migració de centres de dades al núvol
-   Escalabilitat de capacitat a demanda
-   Recuperació davant de desastres i escriptoris virtuals
-   Potenciar aplicacions i BBDD d'alt rendiment
-   Unificar DevOps a VMware i Google Cloud

#### Bare Metal

Entorn segur per a càrregues especialitzades en **servidors físics d'alt rendiment**: programari de virtualització de tercers o aplicacions que requereixen **accés directe i de baix nivell** al servidor. Solució administrada amb servidors preparats per a **HPE o Atos**.

#### Responsabilitat de Google

Infraestructura central, xarxa, seguretat física i de xarxa, monitorització de maquinari; connexió de **Cloud Interconnect de baixa latència** a l'entorn del client.

#### Responsabilitat del client

Programari, aplicacions i dades que s'utilitzen i emmagatzemen a l'entorn Bare Metal.

| Servidor | Nuclis CPU | vCPU | Sockets | Memòria | Plataforma CPU | Ethernet |
| --- | --- | --- | --- | --- | --- | --- |
| **Ús general** |
| `o2-standard-16-metal` | 8 | 16 | 2 | 192 GB | Intel Xeon Gold, sèrie 5200, 3,8 GHz | 4 × 25 GbE |
| `o2-standard-32-metal` | 16 | 32 | 2 | 384 GB | Intel Xeon Gold, sèrie 6200, 3,2 GHz | 4 × 25 GbE |
| `o2-standard-48-metal` | 24 | 48 | 2 | 768 GB | Intel Xeon Gold, sèrie 6200, 3,0 GHz | 4 × 25 GbE |
| `o2-standard-112-metal` | 56 | 112 | 2 | 1,5 TB | Intel Xeon Platinum, sèrie 8200, 2,7 GHz | 4 × 25 GbE |
| **Ús general amb alta capacitat de memòria** |
| `o2-highmem-224-metal` | 112 | 224 | 4 | 3 TB | Intel Xeon Platinum, sèrie 8200, 2,7 GHz | 4 × 25 GbE |
| **Optimització de memòria** |
| `o2-ultramem-672-metal` | 336 | 672 | 12 | 18 TB | Intel Xeon Platinum, sèrie 8200, 2,7 GHz | 6 × 25 GbE |
| `o2-ultramem-896-metal` | 448 | 896 | 16 | 24 TB | Intel Xeon Platinum, sèrie 8200, 2,7 GHz | 6 × 25 GbE |

**Disponibilitat regional de Bare Metal (segons la font)**

| Regió | Ubicació |
| --- | --- |
| `asia-northeast1` | Tòquio, Japó, APAC |
| `asia-northeast3` | Seül, Corea del Sud, APAC |
| `asia-southeast1` | Jurong West, Singapur, APAC |
| `australia-southeast1` | Sydney, Austràlia, APAC |
| `europe-west2` | Londres, Anglaterra, Europa |
| `europe-west3` | Frankfurt, Alemanya, Europa |
| `europe-west4` | Eemshaven, Països Baixos, Europa |
| `europe-west6` | Zuric, Suïssa, Europa |
| `northamerica-northeast1` | Montreal, Quebec, Canadà, Amèrica del Nord |
| `northamerica-northeast2` | Toronto, Ontario, Canadà, Amèrica del Nord |
| `southamerica-east1` | Osasco, São Paulo, Brasil, Amèrica del Sud |
| `us-central1` | Council Bluffs, Iowa, EUA, Amèrica del Nord |
| `us-east4` | Ashburn, Virgínia, EUA, Amèrica del Nord |
| `us-west2` | Los Angeles, Califòrnia, EUA, Amèrica del Nord |

#### Google Distributed Cloud

Cartera de solucions de maquinari i programari totalment administrades que estén la infraestructura i els serveis de Google Cloud **al perímetre i als teus centres de dades**. Ideal per a processament de dades local, processament perimetral, modernització local, **sobirania**, seguretat de dades estricta i requisits de privacitat. Permet migrar/modernitzar apps i processar dades localment amb serveis de GCP (BBDD, ML, anàlisi de dades, gestió de contenidors i de tercers).

#### Xarxa perimetral de Google

#### Operador perimetral

#### Client perimetral

#### Centre de dades del client

📡

#### Distributed Cloud Edge

Totalment administrat; apropa infraestructura i serveis de GCP a on es generen i consumeixen les dades. Permet a proveïdors de telecomunicacions (CSP) executar **5G Core** i **RAN** al perímetre.

🏛️

#### Distributed Cloud Hosted

**No requereix connectivitat a GCP** per administrar infraestructura, serveis, API o eines; utilitza un pla de control local administrat per Anthos. Per a càrregues **sensibles** i **sobirania digital**.

**Anthos → GKE Enterprise.** La font diu que Anthos habilita Distributed Cloud; Anthos es va reanomenar **GKE Enterprise** i les seves capacitats es van integrar a GKE o en productes separats (Config Sync, Policy Controller, **Cloud Service Mesh**, Google Distributed Cloud). Vegeu el cap. 07.

### Quan utilitzar què? (còmput)

| Necessitat | GCE | GKE | Cloud Run | App Engine |
| --- | --- | --- | --- | --- |
| Model | IaaS (VM) | Contenidors orquestrats | Serverless (contenidors) | PaaS serverless |
| Control del SO / programari a mida / llicències | ✅ Màxim | Mitjà (nodes Standard) | ❌ | Limitat (flexible > estàndard) |
| Lift & shift d'apps existents | ✅ | Si ja són en contenidors | Si ja són en contenidors | ❌ |
| Microserveis en contenidors a escala | Possible, més feina | ✅ | ✅ (sense gestionar clúster) | Possible |
| Escala a zero / sense operar infraestructura | ❌ | Autopilot: parcial | ✅ | ✅ |
| Apps amb estat, BBDD en VM, heretades | ✅ (MIG amb estat) | StatefulSet | ❌ | ❌ |

**Ampliació (coneixement general de l'examen):** el criteri habitual és "el més administrat que compleixi els requisits": Cloud Run / App Engine → GKE Autopilot → GKE Standard → GCE. Taula de suport per a altres necessitats:

| Si l'enunciat diu… | Tria |
| --- | --- |
| Migrar VMware sense refactoritzar | VMware Engine |
| Servidors físics, accés directe al maquinari (p. ex. Oracle, HPE/Atos) | Bare Metal |
| Núvol al perímetre / on-prem, sobirania, sense connexió a GCP | Distributed Cloud (Edge / Hosted) |
| Batch tolerant a errors, cost mínim | Preemptible / Spot VM |
| Ús 24x7 previsible a 1-3 anys | CUD (compromís) |
| Ús alt no planificat durant el mes | Descompte per ús continuat (automàtic) |

**Regles ràpides:**

• "Sense SLA / màx. 24 h / 60-91 % dte." → **Preemptible** (Spot sense límit de 24 h).

• "Autoescalat, autoreparació, rolling update" → **MIG**; un grup no administrat **no** s'autoescala.

• "Més disponibilitat" → MIG **regional** (diverses zones).

• "Aturada" → pagues IP estàtiques i discos; "suspesa" → pagues l'emmagatzematge de l'estat.

• "Compartir snapshot entre projectes" → `gcloud compute snapshots create … --project` + `disks create --source-snapshot`.

• "Plantilla d'instància" = recurs **global**, versionable, gratuït.

• "Arrencada segura / vTPM / integritat" → **Shielded VM**.

• "IaC" → **Terraform / Infra Manager** (Deployment Manager està discontinuat).

### Autoavaluació

**Un treball batch de renderitzat tolera interrupcions i ha de costar el mínim. Quina VM tries i què has de saber del seu cicle de vida?**

VM **preemptible** (o Spot): descompte del 60-91 %. S'atura com a màxim a les 24 h (preemptible), sense SLA, sense migració en viu ni reinici automàtic. En ser interrompuda: ACPI G2 Soft Off, als 30 s G3 Mechanical Off i passa a TERMINATED. Per conservar el disc d'arrencada s'usa `--no-boot-disk-auto-delete`.
**Un MIG amb autoescalat acaba i recrea instàncies en bucle. Com ho investigues?**

Deshabilita els **health checks** (que provoquen la reparació contínua) i afegeix **claus SSH al projecte** per entrar a la instància i diagnosticar. També pots habilitar la consola en sèrie (`serial-port=TRUE`) per veure problemes d'arrencada.
**Has d'actualitzar l'aplicació d'un MIG sense caiguda del servei. Quins paràmetres uses?**

Rolling update amb **maxSurge** (instàncies addicionals sobre targetSize; amb targetSize 5 i maxSurge 1 arriba a 6) i **maxUnavailable** (instàncies fora de servei alhora). Mode **proactiu** per aplicar-ho automàticament o **oportunista** per aplicar-ho només en crear/seleccionar instàncies.
**Una VM sense IP externa necessita descarregar pedaços d'Internet. Què configures?**

**Private Google Access** a la **subxarxa** de la instància (per a APIs/serveis de Google). Per a Internet general caldria a més Cloud NAT (vegeu el cap. de xarxa).
**Una empresa vol moure el seu vSphere on-prem a GCP sense reescriure les VM, i una altra necessita servidors físics HPE per a una app que requereix accés de baix nivell. Quins serveis?**

La primera: **VMware Engine** (vSphere, vCenter, vSAN, NSX-T, HCX en infraestructura de Google). La segona: **Bare Metal** (servidors HPE/Atos a l'entorn de la solució, amb Cloud Interconnect de baixa latència; el client gestiona programari, apps i dades).

07

## Google Kubernetes Engine (GKE)

Kubernetes administrat de Google: modes Autopilot i Standard, objectes bàsics, comandes i observabilitat. Peça clau de les preguntes d'arquitectura de contenidors i microserveis.

### Què és GKE

Entorn administrat per **implementar, administrar i escalar aplicacions en contenidors** sobre la infraestructura de Google. Un clúster GKE agrupa diverses màquines (instàncies de Compute Engine) i funciona amb **Kubernetes** de codi obert, que proporciona els mecanismes per interactuar amb el clúster.

⚖️

#### Balanceig de càrrega

Per a instàncies de GCE.

🗂️

#### Grups de nodes

Subconjunts de nodes dins del clúster (node pools).

📈

#### Autoescalat

Del recompte d'instàncies de nodes del clúster.

⬆️

#### Actualitzacions automàtiques

Del programari dels nodes.

🩹

#### Reparació automàtica

Manté els nodes disponibles i en bon estat.

📊

#### Logging i monitoring

Amb Google Cloud Operations Suite.

### Modes d'operació

El nivell de flexibilitat, responsabilitat i control del clúster determina el mode.

🛠️

#### Standard

-   Flexibilitat de configuració de nodes i **control total** sobre l'administració del clúster i la infraestructura de nodes.
-   Tu defineixes la configuració per a producció.
-   Pagues pels **nodes** que uses.

🤖

#### Autopilot

-   Infraestructura de clúster i nodes **administrada per Google**.
-   Et centres en les càrregues de treball; pagues només pels **recursos necessaris** per executar les apps.
-   Preconfigurat amb una configuració optimitzada per a producció.
-   Es pot considerar una opció **serverless**.

| Criteri | Standard | Autopilot |
| --- | --- | --- |
| Qui gestiona els nodes | Tu | Google |
| Control / flexibilitat | Total | Menor, amb bones pràctiques ja aplicades |
| Facturació | Per nodes | Per recursos que demanen les càrregues de treball |
| Esforç operatiu | Major | Menor |

### Arquitectura d'un clúster

*El control plane gestiona el clúster; els nodes (VM de GCE) agrupats en node pools executen pods. Els components interns del control plane són coneixement general de Kubernetes (la font només parla de clúster, nodes i pods).*

### Definicions de Kubernetes

📦

#### Pod

Unitat més petita de Kubernetes. Conté **un o més contenidors**.

🚢

#### Deployment

Controlador que fa coincidir l'estat actual (_current_) amb el desitjat (_desired_, fitxer YAML). Per a apps **sense estat** (stateless); l'estat es pot guardar adjuntant un **Persistent Volume (PV)** per fer-lo persistent (stateful).

💽

#### StatefulSet

Recurs per gestionar aplicacions **persistents (stateful)**.

👾

#### DaemonSet

Garanteix que el pod s'executi a **tots els nodes**. Si s'afegeix/treu un node, afegeix/elimina el pod automàticament.

🔐

#### Secret

Objectes segurs per a dades sensibles: contrasenyes, tokens OAuth, claus SSH.

⚙️

#### ConfigMap

Dades **no confidencials**: fitxers de configuració, arguments de línia d'ordres, variables d'entorn.

**Pods**nivell més baix

**Deployments**nivell intermedi

**Services**nivell més alt

**Abstracció de més baix a més alt a GKE:** Pods → Deployments → Services.

#### Usos comuns d'un DaemonSet

-   Dimoni de **monitoratge** a cada node.
-   Dimoni de **recollida de logs** a cada node.
-   Dimoni d'**emmagatzematge** del clúster (cluster storage daemon) a cada node.

### Característiques i comandes

| Acció | Ordre |
| --- | --- |
| Habilitar l'autoescalat al clúster | `gcloud container clusters update <cluster-name> --enable-autoscaling` |
| Actualitzar paràmetres d'un clúster existent | `gcloud container clusters update` |
| Canviar la mida dels nodes | `gcloud container clusters resize <cluster-name> --num-nodes=X` |
| Llistar pods de tots els namespaces | `kubectl get pods --all-namespaces` |
| Informació d'un pod | `kubectl describe pods <pod-name>` |
| Llistar contextos i clústers que els usen | `kubectl config get-contexts` |
| Habilitar monitoring i logging en un clúster existent | `gcloud container clusters update <cluster-name> --zone=<zone> --monitoring=<parameters> --logging=<parameters> --enable-managed-prometheus` |

\# Autoescalado, redimensionado y observabilidad
gcloud container clusters update <cluster-name> --enable-autoscaling
gcloud container clusters resize <cluster-name> --num-nodes=X
gcloud container clusters update <cluster-name> --zone=<zone> --monitoring=<parameters> --logging=<parameters> --enable-managed-prometheus

\# kubectl
kubectl get pods --all-namespaces
kubectl describe pods <pod-name>
kubectl config get-contexts

#### Regles i limitacions

#### Pod no desplegat

Si un pod no s'ha desplegat **no hi ha logs**. Revisa els **detalls del pod** (`kubectl describe pods`) per veure els missatges d'advertència.

#### GPU

Pots afegir GPU a node pools **nous**. **No** es poden afegir a node pools **existents**.

### Logging i Monitoring a GKE

**Per defecte**Cloud Monitoring i Cloud Logging s'habiliten en crear el clúster

**Resultat**Tauler de monitorització i logs enviats a Cloud Logging

**Si no s'habilita**Els logs queden al node worker i es perden en eliminar el pod → troubleshooting difícil

-   Per modificar quines mètriques i logs s'envien: editar el clúster a la secció de **Cloud Logging, Cloud Monitoring o Managed Service for Prometheus**.
-   Recomanat: **habilitar Logging durant la creació** del clúster.
-   Recomanat: exportació de Logging amb un **sink a GCS** i una feina de **Dataflow** per importar els logs de GCS a **BigQuery**.

**Anthos → GKE Enterprise.** Anthos es va reanomenar **GKE Enterprise**; les seves capacitats avui estan integrades a GKE o en productes/funcions separades: **Config Sync, Policy Controller, Cloud Service Mesh** (abans Anthos Service Mesh) i Google Distributed Cloud. Usa "Cloud Service Mesh" per al que el document original anomena Anthos Service Mesh. Les mètriques de Cloud Operations s'anomenen avui **Google Cloud Observability**.

**Ampliació:** el registre d'imatges per a GKE ha de ser **Artifact Registry** (Container Registry és obsolet). Desplegament progressiu: **Cloud Build + Cloud Deploy**. Accés dels pods a APIs de Google: **Workload Identity Federation for GKE** (millor pràctica davant de claus de service accounts).

### Quan utilitzar què? GCE vs GKE vs Cloud Run vs App Engine

**Ampliació** (coneixement general de l'examen; la font només descriu cada servei per separat).

| Si necessites… | Tria | Per què |
| --- | --- | --- |
| Control total del SO, programari amb llicències, lift & shift de VM, BBDD en VM | Compute Engine | IaaS; tu gestiones el SO i els pedaços (OS Patch Management) |
| Molts microserveis en contenidors, portabilitat, ecosistema Kubernetes, sidecars/DaemonSet, GPU | GKE | Orquestració completa; Autopilot redueix l'operació |
| Contenidor sense estat HTTP/esdeveniments, escalar a zero, pagar per ús, mínima operació | Cloud Run | Serverless de contenidors; opció preferent si no cal Kubernetes |
| App web amb runtimes suportats, desplegament senzill, escalat automàtic | App Engine | PaaS; entorn estàndard o flexible |
| Kubernetes sense gestionar nodes | GKE Autopilot | Google gestiona els nodes; pagues pels recursos dels pods |
| Kubernetes amb configuració de nodes a mida | GKE Standard | Control total; pagues per nodes |

**Regles ràpides:**

• "Sense gestionar nodes / serverless Kubernetes" → **Autopilot**. "Control total de nodes" → **Standard**.

• "Un pod a cada node (agent de logs/monitoring)" → **DaemonSet**.

• "App amb estat" → **StatefulSet** (+ Persistent Volume); "sense estat" → **Deployment**.

• "Contrasenyes/tokens" → **Secret**; "configuració no sensible" → **ConfigMap**.

• "GPU en un node pool existent" → **no es pot**; crea un node pool nou.

• "El pod no arrenca i no hi ha logs" → `kubectl describe pods`.

• "Logs de GKE a BigQuery" → sink a GCS + Dataflow → BigQuery (segons la font).

### Autoavaluació

**Un equip petit vol executar contenidors a Kubernetes pagant només pel que usen els seus pods i sense administrar nodes. Quin mode de GKE?**

**Autopilot**: Google administra la infraestructura del clúster i els nodes, amb configuració optimitzada per a producció; es paga pels recursos necessaris per a les apps. Standard exigeix gestionar i pagar els nodes.
**Has d'executar un agent de recollida de logs a cada node del clúster, també als nodes que s'afegeixin per autoescalat. Quin objecte uses?**

Un **DaemonSet**: garanteix un pod per node i l'afegeix/elimina automàticament quan s'afegeix/treu un node.
**Un pod no s'ha desplegat i kubectl logs no retorna res. Com ho diagnostiques?**

Un pod no s'ha desplegat i `kubectl logs` no retorna res. Com ho diagnostiques?

Si el pod no es va desplegar no hi ha logs; usa `kubectl describe pods <pod-name>` i revisa els missatges d'advertència (esdeveniments). A més, comprova que el Logging estigui habilitat al clúster: si no, els logs queden només al node worker i es perden en esborrar el pod.
**Vols afegir GPU a les càrregues d'un clúster GKE existent. Com?**

Crea un **node pool nou** amb GPU; no es poden afegir GPU a node pools existents.
**Tens una BBDD que ha de mantenir dades després de reinicis de pods. Deployment o StatefulSet?**

**StatefulSet** per a aplicacions persistents (stateful), amb Persistent Volumes. El Deployment s'usa per a apps sense estat, tot i que es pot fer persistent adjuntant un PV.

08

## Recursos Serverless

App Engine, Cloud Run i Cloud Functions: tu poses el codi, Google posa els servidors. A l'examen toca triar quin encaixa segons timeout, contenidors, esdeveniments i escalat.

### Panorama serverless

🌐

#### App Engine

PaaS per a apps web a gran escala. Entorns **standard** i **flexible** (es poden combinar).

Timeout 60 s

📦

#### Cloud Run

Executa **contenidors** invocats per peticions o esdeveniments. API Knative.

Timeout 60 min

🧩

#### Cloud Functions

FaaS: funcions simples d'un sol propòsit, activades per esdeveniments. Escala a zero.

Timeout màx. 10 min

**Cloud Functions**funció · esdeveniment · 10 min

**App Engine**app web · codi/Docker · 60 s

**Cloud Run**contenidor · petició/esdeveniment · 60 min

### App Engine

Plataforma sense servidors i completament administrada per desenvolupar i allotjar aplicacions web a gran escala. Permet triar entre diversos llenguatges, biblioteques i frameworks populars. App Engine s'encarrega de l'aprovisionament de servidors i de l'escalat de les instàncies de la teva aplicació sota demanda.

Permet executar aplicacions mitjançant un entorn flexible o estàndard, i fins i tot tots dos alhora perquè cada servei aprofiti els avantatges de cada entorn. És molt adequat per a aplicacions amb **arquitectura de microserveis**, especialment si s'usen tots dos entorns.

1️⃣

#### Una app per projecte

-   Cada projecte de Google Cloud només pot contenir **una** aplicació d'App Engine.
-   Un cop creada, **no se'n pot canviar la regió**.
-   Per a una altra regió cal crear un **nou projecte**.

🔀

#### Versions i divisió de trànsit

-   Timeout de **60 segons**.
-   Divisió de trànsit en percentatge entre 2 o més versions → **proves A/B**.
-   Control de versions: es pot **tornar a una versió anterior** si hi ha error/fallada.

#### Com dividir el trànsit

#### Cloud Shell

\# Dividir tráfico entre versiones
gcloud app services set-traffic <my-app> --split=<version-number>=weight
\# Ejemplo del fuente
--split=v2=1

#### Consola GCP

**1**Pàgina “Versions” d'App Engine

**2**Seleccionar una o més versions → clic a “Dividir”

**3**Triar el mètode de divisió i el % de trànsit de cada versió

A la font l'exemple `--split=v2=1` es comenta com “envia tot el trànsit a la V1”; per la sintaxi `versión=peso`, el pes 1 (100 %) va a la versió indicada (v2).

App Engine **no està disponible a les regions noves** (p. ex. Madrid) i s'espera que sigui un servei que quedi discontinuat. Google recomana, si es vol usar, triar regions antigues on sí que existeixi; una altra recomanació és **refactoritzar l'aplicació a GKE o Cloud Run**.

### Standard vs. Flexible

| Aspecte | Entorn estàndard | Entorn flexible |
| --- | --- | --- |
| **On s'executa** | Instàncies en una zona de proves (**Sandbox**) amb el runtime d'un llenguatge compatible | Contenidors **Docker** en VM de GCE |
| **Trànsit ideal** | Escalat ràpid; pics sobtats que requereixen escalat immediat | Trànsit coherent, fluctuacions regulars o que escala gradualment |
| **Llenguatges** | Versions concretes: Python 2.7, 3.7 a 3.10 · Java 8, 11 i 17 · Node.js 10, 12, 14 i 16 · PHP 5.5, 7.2, 7.3 i 7.4 · Ruby 2.5, 2.6, 2.7 i 3.0 · Go 1.11 a 1.16 | Python, Java, Node.js, Go, Ruby, PHP o .NET; runtime personalitzat en Docker o codi en altres llenguatges |
| **Cost** | Dissenyat per executar-se gratis o a cost molt baix; la facturació pot baixar a zero si està inactiva | — |
| **Escalat** | Granularitat fina (_fine-grained_) | Gradual |
| **Runtimes** | Google proporciona i manté els binaris del runtime | Pots instal·lar **binaris de tercers**; usa frameworks amb codi natiu |
| **Accés** | — | Pots fer **SSH**; l'app pot **escriure a disc local**; accedeix a recursos del projecte a la xarxa de GCE |
| **Connectivitat on-prem** | — | **Recomanat** per connectar amb una BBDD on-premises via **Cloud VPN** |

#### ✅ Avantatges de Standard vs. Flexible

-   _Scaling is fine-grained._
-   _Google provides and maintains runtime binaries._
-   _Billing can drop to zero if your application is idle._

#### ✅ Avantatges de Flexible vs. Standard

-   _You can install third-party binaries._
-   _You can SSH in to your application._
-   _Your application can write to local disk._

#### Comandes d'App Engine

\# Administrar despliegues de App Engine
gcloud app

\# Crear una aplicación de App Engine en el proyecto actual
gcloud app create --region=<region>

\# Desplegar código y/o configuración de una aplicación de App Engine
gcloud app deploy

\# Listar las versiones que reciben tráfico (con su porcentaje)
gcloud app versions list --hide-no-traffic

### Cloud Run

Plataforma de processament administrada que et permet executar **contenidors** que s'invoquen mitjançant sol·licituds o esdeveniments. És una plataforma sense servidors. Timeout 60 minuts

-   Implementa l'**API de servei de Knative**, que permet executar càrregues serverless sobre Kubernetes → **Cloud Run on GKE**.
-   Permet crear una nova versió (revisió) i configurar un **percentatge de trànsit entre revisions**.
-   **Cloud Run for Anthos**: experiència sense servidors sobre una plataforma d'Anthos; si ja uses Anthos, desplega fàcilment càrregues en entorns híbrids i multinúvol.
-   **Què és Anthos?** Plataforma d'administració d'aplicacions que ofereix una experiència de desenvolupament i operacions per a entorns locals i al núvol.

Anthos es va reanomenar **GKE Enterprise**; les seves capacitats avui estan integrades a GKE estàndard o com a productes separats (Config Sync, Policy Controller, **Cloud Service Mesh**, Google Distributed Cloud). Usa “Cloud Service Mesh” per a Anthos Service Mesh.

#### Casos d'ús de Cloud Run

🌍

#### Serveis web

-   **Llocs web**: pila tecnològica avançada que després accedeix a una BBDD a Cloud SQL.
-   **Backend d'API REST**.
-   **Administració interna**: documents, fulls de càlcul i altres integracions personalitzades.

🔄

#### Processament de dades

-   Transformació de dades **lleugeres**.

🤖

#### Automatització

-   Generació programada de documents amb **Cloud Scheduler**.
-   Flux de treball empresarial amb **webhooks**: connecta operacions amb estratègia basada en esdeveniments.

### Cloud Functions FaaS

Function as a Service. Entorn d'execució sense servidors per compilar i connectar serveis al núvol: funcions simples, d'un sol propòsit, vinculades a esdeveniments emesos des de la teva infraestructura i serveis. S'activen en un entorn totalment administrat, sense aprovisionar infraestructura. **Pot escalar a zero.** Timeout màxim 10 minuts

Cloud Functions es va reanomenar el **21-ago-2024** a **Cloud Run functions** (2.ª gen = Cloud Run functions; 1.ª gen = “Cloud Run functions (1st gen)”). Des de febr-2025 es despleguen des de Cloud Run (GA). Les versions de runtime i els 5 tipus d'esdeveniment de la font corresponen al document original; usa'ls com a referència conceptual.

#### Tres components: esdeveniments → triggers → funcions

**Esdeveniment**Acció que ocorre a GCP

**Trigger**Especificació de com respondre a l'esdeveniment (té una funció associada)

**Funció**El teu codi, en un entorn totalment administrat

Cloud Functions no treballa amb tots els esdeveniments possibles: està dissenyat per respondre a **5 tipus d'esdeveniments**.

| Tipus d'esdeveniment | Accions / detall |
| --- | --- |
| **Cloud Storage** | Esdeveniments de càrrega, esborrat i arxivat |
| **Cloud Pub/Sub** | Esdeveniments de publicació de missatges |
| **HTTP** | 5 accions: GET, POST, PUT, DELETE i OPTIONS |
| **Firebase** | Plataforma de desenvolupament d'apps mòbils: triggers de BBDD, de configuració remota i d'autenticació |
| **Cloud Monitoring i Logging** | Quan s'escriu un missatge a Stackdriver Logging es pot reenviar a Cloud Pub/Sub i des d'allà cridar una Cloud Function |

💳

#### Facturació: pagament per ús

-   Nombre d'esdeveniments.
-   Temps de còmput.
-   Entrada/sortida (ingress/egress) de xarxa.

⌨️

#### Llenguatges

Funcions escrites amb runtimes de **JavaScript, Python 3, Go i Java**.

Es pot executar en qualsevol entorn estàndard de: Node.js (10 o 12) · Python (3.7 o 3.8) · Go (1.11 o 1.13) · Java (11).

Cloud Functions treu la càrrega d'administrar servidors, configurar programari, actualitzar frameworks i apedaçar el SO. Google administra programari i infraestructura; l'aprovisionament és automàtic en resposta a esdeveniments. **L'usuari només afegeix el codi.**

#### Casos d'ús de Cloud Functions

🔄

#### Processament de dades / ETL

🪝

#### Webhooks

🔌

#### APIs bàsiques

📱

#### Backend mòbil via Firebase

📡

#### IoT

### Arbre de decisió serverless

*Elecció serverless: funció (esdeveniment) → Cloud Functions; contenidor → Cloud Run; app web amb runtimes gestionats → App Engine.*

### Quan utilitzar què?

| Si l'enunciat diu… | Tria | Per què |
| --- | --- | --- |
| Reaccionar a un arxiu pujat a Cloud Storage / missatge Pub/Sub, ETL lleuger, webhook | **Cloud Functions** | FaaS orientat a esdeveniments, escala a zero, pagament per ús |
| Contenidor Docker propi, API REST, tasques de fins a 60 min, sense gestionar clúster | **Cloud Run** | Contenidors serverless, timeout 60 min, divisió de trànsit per revisió |
| Aplicació web amb pics sobtats i cost mínim, llenguatges suportats | **App Engine Standard** | Sandbox, escalat fi, pot facturar zero |
| Runtime personalitzat, binaris de tercers, disc local, SSH, BBDD on-prem per Cloud VPN | **App Engine Flexible** | Docker en VM de GCE dins de la xarxa de GCE |
| Control total de Kubernetes / app cap a regions noves sense App Engine | **GKE** o **Cloud Run** | Recomanació de Google per refactoritzar |

**Timeouts**: App Engine **60 s** · Cloud Functions **10 min** (màx.) · Cloud Run **60 min**.

“Una BBDD on-premises via Cloud VPN” + App Engine → **Flexible**. “Una sola app d'App Engine per projecte i regió immutable” → nou projecte per a una altra regió.

“Proves A/B / rollback” → divisió de trànsit entre versions (App Engine) o revisions (Cloud Run).

### Autoavaluació

**Una aplicació App Engine s'ha de connectar a una BBDD on-premises a través de Cloud VPN. Quin entorn tries?**

L'**entorn flexible**: s'executa en contenidors Docker sobre VM de GCE i accedeix a recursos de la xarxa de GCE; és el recomanat per connectar amb on-premises via Cloud VPN.
**Vols desplegar l'app d'App Engine d'un projecte en una altra regió. Què fas?**

Crear un **nou projecte**: cada projecte només admet una aplicació d'App Engine i la seva regió no es pot canviar un cop creada.
**Una tasca sobre contenidor triga 40 minuts per petició i no vols gestionar servidors. Cloud Functions, App Engine o Cloud Run?**

**Cloud Run** (timeout 60 min). Cloud Functions es queda en 10 min i App Engine en 60 s.
**Vols llançar una nova versió d'una app d'App Engine només al 10 % del trànsit. Com?**

Dividir el trànsit entre versions amb `gcloud app services set-traffic <servicio> --split=v1=0.9,v2=0.1` o des de “Versions” → “Dividir” a la consola. Permet proves A/B i tornar enrere.
**Quan es puja un objecte a un bucket vols generar una miniatura sense servidors permanents. Què uses?**

**Cloud Functions** (avui Cloud Run functions) amb trigger de Cloud Storage: esdeveniment de càrrega, escala a zero i pagament per ús.

08b

## Cloud Operations: monitoratge, registres i mètriques

Monitoring, Logging, Error Reporting, Trace i Profiler responen preguntes diferents sobre el teu sistema; l'examen demana saber quin usar i com es retenen i s'exporten les dades.

La marca Stackdriver → Cloud Operations és avui **Google Cloud Observability**: Cloud Monitoring, Cloud Logging (amb **Log Analytics**), Cloud Trace, Error Reporting, Cloud Profiler, **Managed Service for Prometheus** i Ops Agent amb receptor OTLP/OpenTelemetry.

### Pila d'observabilitat: quina eina respon quina pregunta

*Cada eina de Cloud Operations respon una pregunta diferent. Cloud Debugger (inspecció en viu) ja no existeix: apagat el 2023.*

| Eina | Pregunta | Dada clau |
| --- | --- | --- |
| **Cloud Monitoring** | Rendiment, uptime i estat? | Mètriques, sèries de temps, alertes, abast de mètriques |
| **Cloud Logging** | Quins esdeveniments/registres hi ha? | Buckets \_Required (400 d) i \_Default (30 d), sinks |
| **Error Reporting** | Quins errors crítics hi ha? | Agrupació automàtica i notificació immediata |
| **Cloud Trace** | On és la latència? | Rol Cloud Trace Agent; OpenTelemetry recomanat |
| **Cloud Profiler** | Què consumeix CPU/memòria? | Dades 30 dies; compatible amb VPC Service Controls |

### Cloud Monitoring

Segons **DORA** (DevOps Resource and Assessment), el monitoratge és “el procés de recollir, analitzar i usar informació per al seguiment d'aplicacions i infraestructura per guiar les decisions de negoci. El monitoratge és una capacitat clau perquè dona una perspectiva dins dels sistemes i la feina”.

Recopila mesuraments del teu servei i dels recursos de Google Cloud, **Amazon Web Services (AWS)**, instrumentació d'aplicacions i sondejos d'uptime allotjats. Dona visibilitat del rendiment, uptime i estat general de les aplicacions al núvol.

-   **BindPlane**: recopila dades de més de **150 components** d'aplicacions comunes, sistemes locals i núvols híbrids (mètriques, esdeveniments i metadades de projectes, logs, serveis, sistemes, agents, codi personalitzat, Cassandra, Nginx, Apache Web Server, ElasticSearch…). S'inclou al projecte de GCP **sense cost addicional**.
-   Genera perspectives via **panells (dashboards)**, gràfiques de l'**explorador de mètriques** i **alertes automàtiques**.

🆓

#### Automàtic

Ingesta gratuïta en més de **100 recursos monitoritzats**; més de **1500 mètriques** disponibles sense cost.

🔓

#### Estàndard open-source

**Prometheus** i **OpenTelemetry** per recollir mètriques en càrregues de còmput.

🛠️

#### Personalització

Servei administrat per a Prometheus a **GKE** i **agent de Cloud Ops** a Compute Engine.

🔎

#### Visualització en context

Visualitzacions i alertes al costat de les càrregues de treball a Google Cloud.

-   Per monitoritzar **instàncies de Compute Engine** cal **instal·lar un agent**. Es pot instal·lar durant la creació de la instància. **Ops Agent** està basat en l'estàndard **OpenTelemetry**.
-   Per a **GKE**: bona pràctica = **Google Managed Prometheus (GMP)**, part de Cloud Monitoring; les mètriques de càrregues i clústers queden disponibles com a dades de Prometheus.

#### Arquitectura típica: 3 capes

**1 · Recollida**GKE, GCE, App Engine, etc.

**2 · Emmagatzematge**Guarda i encamina dades; l'API de Cloud Monitoring ajuda a triar mètriques per a una anàlisi detallada

**3 · Anàlisi i visualització**Dashboards · uptime checks · polítiques d'alerta

#### Mètriques

Els mesuraments s'anomenen **mètriques**. Segueixen un patró: propietats d'una entitat, rangs de temps i un valor numèric. Es poden associar **etiquetes** (útils per consultar o filtrar).

#### Sèries de temps (Time Series)

Conjunt de mètriques registrades amb marca de temps, recollides a intervals (cada segon, cada minut…). Cada sèrie s'associa amb una entitat de monitoratge. Inclou **4 peces** d'informació:

#### 1 · metric

-   **Metric-label**: combinació de valors d'etiquetes.
-   **Metric type**: etiquetes disponibles i què representen els punts.

#### 2 · resource

Resource-label i informació del recurs on es recullen les mètriques.

#### 3 · metricKind i valueType

Com interpretar els valors; `valueType` és el tipus de dades de la mesura.

#### 4 · points

Matriu de valors amb marques de temps.

#### Mètriques de diversos projectes: abast de mètriques

Per defecte un projecte només veu les mètriques que emmagatzema. L'**abast de mètriques** defineix el conjunt de projectes de GCP als quals pot accedir el projecte actual.

**1**Seleccionar un projecte principal

**2**Crear un nou abast de mètriques

**3**Monitoring → “Configuració”

**4**“Afegir projectes de GCP” i triar-los

### Cloud Logging

Servei completament administrat per **emmagatzemar\*, cercar, analitzar, supervisar i alertar** sobre dades i esdeveniments de registre de GCP i AWS. Registres automàtics integrats a App Engine, Cloud Run, instàncies de Compute Engine amb l'agent de logging i GKE.

\*Es poden emmagatzemar i exportar a: **Cloud Pub/Sub, Cloud Storage i BigQuery**.

#### 📥 Recollir

-   Esdeveniments al núvol, canvis de configuració i dades de serveis de client.
-   Registres a diversos nivells de la jerarquia de recursos.

#### 🔍 Analitzar

-   Dades en temps real amb **Logs Explorer**.
-   Registres exportats a Cloud Storage o BigQuery.

#### 📤 Exportar

-   Cloud Storage; Pub/Sub per a anàlisi en temps real; BigQuery per a consultes **SQL**.

Inclou emmagatzematge (**log buckets**), l'**Explorador de registres** i una API per llegir/escriure entrades, consultar-les i controlar com s'encaminen i s'usen.

-   Agent de Cloud Logging: des de la pàgina de Monitoring (només Linux); a **Windows**, instal·lació manual. També en crear la instància de Compute Engine, **sense importar el SO**.
-   A **GKE** està habilitat per defecte en clústers nous (CLI o consola); la marca `--enable-cloud-logging` el configura automàticament.

#### Retenció per defecte

**Data access logs**30 dies (configurable fins a 3650 dies = 10 anys)

**Admin logs**400 dies

**Exportar (log sink)**Cloud Storage o BigQuery per estendre la retenció

#### Arquitectura de Cloud Logging

*Collection → Router (filtres) → buckets per defecte o sinks → eines d'anàlisi.*

-   **Log Collection**: origen dels registres (serveis Google Cloud com GCE, App Engine, GKE o aplicacions pròpies).
-   **Log Router**: encamina els registres al seu destí amb combinació de filtres d'**inclusió o exclusió**. Optimitzat per a dades en streaming i buffering fiable; envia a qualsevol combinació de _sink locations_.
-   Per defecte les entrades van a un dels dipòsits predeterminats. Els **filtres d'exclusió** poden evitar-ho parcial o totalment; inclusió + exclusió controlen quines entrades acaben a cada destinació i quines s'ignoren.

#### Buckets predeterminats

Per cada projecte Cloud Logging crea automàticament **dos buckets**, `_Required` i `_Default`, i els seus sinks amb els mateixos noms.

|  | \_Required | \_Default |
| --- | --- | --- |
| **Contingut** | Registres d'auditoria d'**Admin Activity, System Event** i **Transparency Access** | Tots els altres registres ingerits, excepte els del bucket \_Required |
| **Retenció** | **400 dies**, no modificable | **30 dies**, tret de regla de retenció personalitzada |
| **Cost** | No es cobra | Preus estàndard de Cloud Logging |
| **Esborrat** | No es pot esborrar | No es pot esborrar, però es pot **deshabilitar el log sink** que hi encamina |

#### Log Sinks (receptors)

Destinacions on es guarden els registres quan no són les ubicacions per defecte. Casos d'ús: emmagatzematge de registres per períodes extensos, consulta amb SQL i control d'accés. Es poden crear en **projectes, organitzacions, carpetes i comptes de facturació**.

#### Log buckets

Dipòsits dissenyats per emmagatzemar registres.

#### Pub/Sub topics

Encaminar a altres serveis: solucions de tercers o sistemes amb codi propi.

#### BigQuery

Emmagatzemar i analitzar; els registres es bolquen en un dataset.

#### Cloud Storage

Emmagatzematge de registres en un bucket.

#### Splunk

Integrar amb un sistema existent basat en Splunk.

#### Altres projectes

Control d'accés a un subconjunt d'entrades.

#### Anàlisi de registres

-   **Logs Explorer**: optimitzat per a la resolució d'incidències (p. ex. _log streaming_). S'usa per construir consultes; es poden crear **exclusions** per filtrar entrades no desitjades, amb **efecte immediat**.
-   **Error Reporting**: reacciona a errors crítics amb notificacions i agrupació automàtica.
-   **Log Analytics**: amplia les eines amb anàlisi de registres _ad hoc_.

#### Tipus de registres disponibles

| Tipus | Què és |
| --- | --- |
| **Platform logs** | Escrits per serveis de Google Cloud; ajuden a depurar i entendre els serveis usats |
| **Component logs** | Com els de plataforma, però generats per components de programari de Google que corren als teus sistemes |
| **Security logs** | Responen “qui ha fet què, quan i on?” |
| **Cloud Audit Logs** | Activitats administratives i accessos a recursos de Google Cloud. Requereix rol **Logging/Logs Viewer** o **Project/Viewer**. Retenció **400 dies**, sense cost |
| **Access Transparency** | Accions del **personal de Google** en accedir al teu contingut |
| **User-written logs** | Escrits per apps i serveis propis, via **Ops Agent**, **API de Cloud Logging** o biblioteques client |

#### Nivells d'agregació (Aggregation Levels)

Organization-level sink  
agrega a nivell d'organització (subcarpetes i projectes fills)

⬇

Folder-level sink  
a nivell de carpeta (subcarpetes o projectes fills)

⬇

Project-level sink  
tots els registres d'un projecte específic

### Error Reporting

Agrega i mostra errors generats als serveis al núvol. Des d'una interfície centralitzada es troben els errors nous o més importants. Es poden crear **alertes** per a nous errors.

⚡

#### Temps real

Errors processats i mostrats en **segons**.

🔎

#### Vista ràpida

Pàgina amb detalls dels errors.

🔔

#### Notificació instantània

Avisa a l'instant quan un nou error **no es pot agrupar** amb els existents.

#### Com habilitar-lo

-   Habilitar l'**API d'Error Reporting**.
-   Al teu codi: instal·lar les **biblioteques client** i el rol **Error Reporting Writer**.
-   **App Engine (Flexible i Standard), Cloud Run, Cloud Functions i Apps Script**: habilitat automàticament.
-   **GKE**: afegir l'abast `cloud-platform` (cloud-platform access scope) en crear el clúster.
-   **Compute Engine**: la service account ha de tenir el rol Error Reporting Writer.
-   **Fora de Google Cloud**: proporcionar ID de projecte i credencials de service account.

### Cloud Debugger Apagat

Permetia inspeccionar l'estat d'una aplicació en qualsevol ubicació de codi, sense aturar-la ni alentir-la i sense afegir instruccions de registre. Servia en proves, desenvolupament i producció, i afegia **menys de 10 ms** de latència a la petició només en capturar l'estat.

**Cloud Debugger es va apagar el 31-maig-2023.** Alternativa: Snapshot Debugger open-source (arxivat el 7-set-2023). Ja no entra a l'examen.

### Cloud Trace

Sistema de **seguiment distribuït** que recopila dades de latència d'aplicacions i les mostra a la consola gairebé en temps real. Recopila d'App Engine, instàncies de Compute Engine i GKE. Analitza automàticament totes les traces per generar informes de latència detallats, mostrar degradacions i detectar contínuament canvis recents en el rendiment.

#### Seguiment automàtic

-   **App Engine estàndard**: apps de Java 8, Python 2.5 i PHP 5 no necessiten biblioteques client per a sol·licituds URI.
-   **Cloud Functions i Cloud Run**: latència de sol·licituds HTTP entrants i sortints recollida automàticament.

#### Instrumentar l'app recomanat

Amb les biblioteques client de Google o **OpenTelemetry**.

Rol necessari: **Cloud Trace Agent**, que s'atorga a sistemes externs o a entorns de Compute Engine i GKE que **no usin la service account per defecte**. Accés per defecte: App Engine, Cloud Run, Cloud Functions, GKE\* i Compute Engine\*.

_\*Sempre que usin la service account per defecte._

### Cloud Profiler

Generador de perfils **estadístic i de baixa sobrecàrrega** que recopila contínuament de les teves apps de producció l'**assignació de memòria i l'ús de CPU**, i ho assigna al codi font per identificar les parts que més recursos consumeixen.

#### Agent de perfils

S'instal·la a les VM que executen l'aplicació i recopila dades mentre corre.

#### Interfície de Profiler

Mostra com les estadístiques de CPU i memòria es correlacionen amb àrees de l'aplicació.

#### Retenció i seguretat

-   Perfils conservats **30 dies** (descarregables per a emmagatzematge a llarg termini).
-   Compatible amb **VPC Service Controls**.

### Quan utilitzar què?

| Si l'enunciat diu… | Tria |
| --- | --- |
| Alertar per uptime/CPU/latència o veure dashboards de mètriques | **Cloud Monitoring** |
| Conservar registres > 30 dies / consultar amb SQL | **Log sink** a Cloud Storage o BigQuery |
| Enviar logs a Splunk o a un sistema de tercers | **Log sink** a Pub/Sub |
| Centralitzar logs de tota l'organització | **Sink a nivell d'organització** (o carpeta) |
| Notificar errors nous agrupats de l'aplicació | **Error Reporting** |
| Un microservei és lent; en quina crida? | **Cloud Trace** |
| Quina funció gasta CPU/memòria en producció? | **Cloud Profiler** |
| Qui ha fet què al projecte? | **Cloud Audit Logs** |
| Monitoritzar un clúster GKE amb Prometheus | **Google Managed Prometheus** |

**Retencions**: \_Required **400 d** (no modificable, gratis, no esborrable) · \_Default **30 d** · Data access **30 d** (fins a 3650 d) · Admin logs **400 d** · Profiler **30 d**.

Per veure mètriques de diversos projectes → **abast de mètriques** (projecte principal). Per estendre la retenció o consultar amb SQL → **sink a Cloud Storage/BigQuery**.

Trampa: les instàncies de Compute Engine **necessiten agent** (Ops Agent); a GKE, Logging ve habilitat per defecte en clústers nous.

### Autoavaluació

**Una auditoria exigeix conservar els logs d'accés a dades 5 anys i consultar-los amb SQL. Què fas?**

Crear un **log sink** a **BigQuery** (consulta SQL); alternativament Cloud Storage per a arxiu barat. Per defecte els data access logs es guarden 30 dies i es poden configurar fins a 3650 dies.
**Vols centralitzar en un projecte els logs de tots els projectes d'una carpeta. Quina configuració?**

Un **log sink a nivell de carpeta** (agrega els registres de subcarpetes i projectes fills) cap a la destinació central; a nivell d'organització si abasta tota l'empresa.
**Pots reduir la retenció de 400 dies del bucket _Required o esborrar-lo?**

Pots reduir la retenció de 400 dies del bucket \_Required o esborrar-lo?

No: la seva retenció no es pot modificar ni es pot esborrar (no es cobra). Del **\_Default** (30 d) sí que pots personalitzar la retenció o deshabilitar-ne el sink, però tampoc esborrar-lo.
**Un projecte de monitoratge ha de mostrar mètriques de 10 projectes de producció. Com?**

Triar un projecte principal i crear un **abast de mètriques**; a Monitoring → Configuració → “Afegir projectes de GCP”.
**Una API és lenta i sospites que depèn de diversos microserveis. Quina eina localitza on es perd el temps i quina identifica la funció que gasta CPU?**

**Cloud Trace** (seguiment distribuït de latència) per localitzar la crida lenta i **Cloud Profiler** (CPU i memòria per codi) per a la funció costosa.

09

## Anàlisi de dades

Pub/Sub, Cloud Tasks, Dataproc, Dataflow, Dataprep, Datalab i Composer: com es mou, es transforma i s'orquestra la dada. A l'examen, quasi sempre toca triar l'eina correcta.

### Pipeline de dades: streaming i batch

*Streaming: Apps → Pub/Sub → Dataflow → BigQuery/Bigtable. Batch: Cloud Storage → Dataflow o Dataproc → destinació. Composer l'orquestra.*

### 📨 Pub/Sub

Recurs **global**. Permet que els serveis es comuniquin de forma **asíncrona**, amb latències d'al voltant de **100 mil·lisegons**. S'usa en canalitzacions d'integració de dades i estadístiques de transmissió (streaming) per transferir i distribuir dades.

Crea sistemes de productors d'esdeveniments i consumidors, anomenats **publicadors** i **subscriptors**. Es comuniquen de forma asíncrona mitjançant transmissió d'esdeveniments, en lloc de crides de procediment remot (RPC) síncrones.

**Publicador**publica un esdeveniment

**Tema (topic)**distribueix

**Subscripció**1 per consumidor

**Subscriptor**processa l'esdeveniment

#### Casos d'ús

👆

Transferència de la interacció de l'usuari i esdeveniments del servidor

⚡

Distribució d'esdeveniments en temps real

🔁

Replicar dades entre bases de dades

🧵

Processament i fluxos de treball paral·lels

🚌

Bus d'esdeveniments empresarials

📡

Transmissió de dades des d'aplicacions, serveis o dispositius d'IoT

🗃️

Actualització de cachés distribuïdes

⚖️

Balanceig de càrregues per a la fiabilitat

S'usa per executar **triggers de Cloud Functions** (avui Cloud Run functions). Admet **invocació implícita**.

#### Tipus de serveis de Pub/Sub

| Servei | Quan | Característiques |
| --- | --- | --- |
| **Pub/Sub** | Opció predeterminada per a la majoria d'usuaris i aplicacions | Fiabilitat i el conjunt d'integracions més ampli. Garanteix **replicació síncrona de les dades a dues zones, com a mínim**. |
| **Pub/Sub Lite** | Servei de missatgeria independent creat per a un **cost inferior** | Menys fiabilitat. Temes **zonals** (una sola zona) o **regionals** (repliquen les dades en una segona zona de manera **asíncrona**). |

ampliació · no verificat al MCP Google ha anunciat que Pub/Sub Lite queda obsolet (tancament programat el 2026): per a exàmens i dissenys nous, utilitza Pub/Sub estàndard. El document original el presenta com una opció vigent.

#### Ordres de Pub/Sub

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

El document font escriu aquestes dues ordres com a `gcloud pubsub topics list subscriptions` i `gcloud pubsub topics detach-subscriptions`; la sintaxi habitual de la CLI utilitza guions (`list-subscriptions`, `detach-subscription`), que és la que es mostra a dalt.

### ✅ Cloud Tasks

Servei completament administrat per gestionar l'**execució, el lliurament i la tramesa** d'una gran quantitat de tasques distribuïdes. Les tasques es poden executar a **App Engine** o en qualsevol **extrem HTTP arbitrari**.

#### Cloud Tasks

-   **Invocació explícita**: el publicador té el control total de l'execució
-   Disponibilitat **regional**

#### Pub/Sub

-   **Invocació implícita**: el publicador no sap qui consumeix
-   Recurs **global**

### ⚙️ Dataproc

Servei administrat de **Spark i Hadoop** per a processaments per lots, cerques, transmissions i aprenentatge automàtic. Automatitzant Dataproc es poden crear clústers, administrar-los fàcilment i **estalviar diners desactivant-los quan no calguin**.

Avantatges únics davant la competència per a clústers de **3 a 100 nodes**:

💰

#### Baix cost

Preu de només 1 cèntim per vCPU al clúster per hora. Poden incloure instàncies interrompibles.

⏱️

#### Rapidesa

Inici, escalat i tancament de clústers en **90 segons o menys** de mitjana.

🔌

#### Integrat

BigQuery, Cloud Storage, Cloud Bigtable, Cloud Logging i Monitoring.

🧰

#### Administrat

Sense assistència d'un administrador ni programari especial.

🚚

#### Simple i conegut

És fàcil traslladar projectes existents sense tornar-los a desenvolupar.

#### Ordres de Dataproc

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

Servei administrat que executa una àmplia varietat de patrons de processament de dades. Basat en **Apache Beam** (codi obert; llenguatges **Python i Java**). Serveix per transformar i enriquir dades de **flux / stream** (temps real) i **lots / batch** (històric) amb la mateixa fiabilitat i expressivitat. Permet desenvolupar **ETL des de zero** en pipelines.

📈

Analítiques de streaming

🧠

Intel·ligència artificial en temps real

🌡️

Processament de dades de sensors i de registres

#### Ordres de Dataflow

\# Administrar recursos de Dataflow
gcloud dataflow
\# Listar todos los jobs de Dataflow
gcloud dataflow jobs list
\# Ejecutar un job de Dataflow desde una ruta específica
gcloud dataflow jobs run

### 🧹 Dataprep

Servei integrat de dades intel·ligent **operat per Trifacta**: examina, neteja i prepara dades estructurades o no estructurades **de manera visual** per a anàlisi, informes i aprenentatge automàtic. És **serverless** i funciona a qualsevol escala (sense gestionar infraestructura).

-   Les dades a examinar han d'estar en un **bucket de Cloud Storage**.
-   S'integra amb **BigTable** i **BigQuery**.

### 📓 Datalab

Explora, visualitza, analitza i transforma dades de manera interactiva amb **Python i SQL**. Treballa amb **notebooks**.

Segons la documentació citada a l'original, Datalab va deixar d'estar disponible l'**11 d'agost de 2022**; se substitueix per **Vertex AI Workbench** (i Colab Enterprise). Dataprep continua documentat; per a una preparació moderna: BigQuery data preparation amb Gemini i Dataform ampliació.

### 🎼 Cloud Composer

Servei **totalment gestionat d'orquestració de fluxos de treball** integrat a **Apache Airflow** (codi obert, opera amb **Python**). Evita la sobrecàrrega d'instal·lar i administrar una instància local d'Airflow.

### Quan utilitzar què

| Servei | Utilitza'l quan… | Paraules clau de l'enunciat |
| --- | --- | --- |
| **Pub/Sub** | Necessites missatgeria asíncrona desacoblada, ingesta d'esdeveniments | esdeveniments, IoT, publicador/subscriptor, desacoblar, ~100 ms, global |
| **Cloud Tasks** | Vols controlar explícitament l'execució de tasques cap a un endpoint HTTP/App Engine | cua de tasques, rate limiting, invocació explícita, regional |
| **Dataproc** | Ja tens treballs **Spark/Hadoop** i vols migrar-los sense reescriure'ls | Hadoop, Spark, migrar clúster existent, instàncies interrompibles, 90 s |
| **Dataflow** | Pipeline nou, **stream i batch** amb el mateix codi, serverless | Apache Beam, streaming, ETL, temps real, sense gestionar clústers |
| **Dataprep** | Netejar dades **visualment** sense codi | Trifacta, preparar, netejar, wrangling |
| **Composer** | Orquestrar fluxos amb dependències entre serveis | Airflow, DAG, workflow, programar pipelines |
| **Datalab / Workbench** | Exploració interactiva amb notebooks | notebook, Python, SQL |

«Migrar Hadoop/Spark on-premise amb el mínim canvi» → **Dataproc**. «Processar streaming i batch amb un únic model, sense gestionar infraestructura» → **Dataflow**. «Orquestrar diversos jobs amb dependències» → **Composer**. «Desacoblar productors i consumidors» → **Pub/Sub**; «jo decideixo quan i com s'executa cada tasca» → **Cloud Tasks**.

### Autoavaluació

**Tens centenars de jobs Spark en un clúster Hadoop on-premise i vols migrar amb el mínim esforç i estalviar apagant clústers inactius. Quin servei tries?**

**Dataproc**: Spark/Hadoop administrat, sense reescriure projectes, clústers que arrenquen en ~90 s i es poden apagar quan no s'utilitzen; admet instàncies interrompibles.
**Necessites un pipeline que processi esdeveniments de sensors IoT en temps real i que també reprocessi dades històriques amb la mateixa lògica. Quina arquitectura?**

Dispositius → **Pub/Sub** → **Dataflow** (Apache Beam permet el mateix codi per a stream i batch) → BigQuery/Bigtable.
**Una aplicació ha d'enviar tasques a un endpoint HTTP controlant la cadència i els reintents des de l'emissor. Pub/Sub o Cloud Tasks?**

**Cloud Tasks**: invocació explícita; el publicador té el control total de l'execució. Pub/Sub és d'invocació implícita.
**Un equip d'analistes sense coneixements de programació ha de netejar fitxers CSV de Cloud Storage abans de carregar-los a BigQuery. Què faries servir?**

**Dataprep** (Trifacta): preparació visual, serverless; requereix les dades en un bucket de Cloud Storage i s'integra amb BigQuery.

10

## Repositoris i CI/CD

Del commit al contenidor desplegat: Source Repositories, Cloud Build, Artifact Registry i Container Registry (més Cloud Deploy com a ampliació).

### Flux CI/CD a Google Cloud

**1\. Repositori**push / canvi de codi

**2\. Trigger**Cloud Build detecta l'esdeveniment

**3\. Cloud Build**test + build del contenidor

**4\. Artifact Registry**emmagatzema la imatge

**5\. Desplegament**GKE / Cloud Run / GCE / GAE (Cloud Deploy)

*Pipeline típic: canvi de codi → trigger → build/test → imatge a Artifact Registry → política Binary Authorization → entorn d'execució.*

### 📁 Cloud Source Repositories

Repositoris **privats complets de Git** allotjats a GCP, per al desenvolupament col·laboratiu amb control de versions. Utilitza les **mateixes ordres de Git** i els **permisos de Cloud Storage**. Pots crear diversos repositoris en un mateix projecte i **connectar un repositori existent de GitHub o BitBucket**.

**Cloud Source Repositories està en End of Sale**: no està disponible per a nous clients (tancament futur anunciat amb almenys 1 any d'avís). Alternatives: **Secure Source Manager**, o GitHub/GitLab/Bitbucket mitjançant Developer Connect / Cloud Build repositories.

### 🏗️ Cloud Build

Plataforma **sense servidors** de CI/CD. Executa compilacions a Google Cloud: importa codi font des de diversos repositoris o espais de Cloud Storage, executa la compilació segons especificacions i produeix artefactes com **contenidors Docker o fitxers Java**.

#### Cicle de vida d'una compilació

**Preparar**codi de l'aplicació i tot el que cal

**Configurar**fitxer de configuració en YAML o JSON amb instruccions per a Cloud Build

**Enviar**la compilació a Cloud Build

**Executar**Cloud Build executa segons la configuració

**Publicar**si escau, els artefactes s'envien a Artifact Registry

#### Cloud Build Triggers (activadors)

Habiliten l'**automatització de CI/CD**. Escolten esdeveniments entrants (p. ex. un nou commit en un repositori) i executen automàticament una compilació; també si hi ha canvis al repositori o al codi font.

**Trigger**: canvi en codi/repositori → activa accions → **testejar el codi, construir el contenidor i emmagatzemar-lo** al registre (a la font, Container Registry; avui Artifact Registry).

### 📦 Artifact Registry

Una única ubicació per emmagatzemar i administrar **paquets i imatges de contenidor Docker**.

#### Integració

-   Serveis CI/CD de Google Cloud o eines existents
-   Emmagatzema artefactes de Cloud Build
-   Desplega a GKE, Cloud Run, GCE i App Engine Flexible

#### Seguretat

-   IAM: credencials i control d'accés coherents
-   Protegeix la cadena de subministrament de programari
-   Container Analysis: metadades i vulnerabilitats
-   Autorització binària: polítiques d'implementació
-   Perímetre de seguretat amb VPC Service Controls

#### Organització

-   Diversos repositoris regionals en un únic projecte de GCP
-   Emmagatzema també les dependències de confiança utilitzades en desplegaments i compilacions

S'integra amb Cloud Build i altres sistemes de CI/CD. **Amplia les capacitats de Container Registry i és el registre de contenidors recomanat** per a Google Cloud.

### 🗂️ Container Registry

Registre privat d'imatges de contenidor que admet els formats **Docker Image Manifest V2 i OCI**. Ofereix un **subconjunt** de característiques d'Artifact Registry.

Nota de l'original (21/2/2023): el servei encara estava disponible i era compatible amb l'API de Google Enterprise; les noves funcions només a Artifact Registry i només rebria correccions de seguretat crítiques. Es recomana consultar la documentació de transició.

**Container Registry està obsolet**: deprecat el 15-maig-2023 i tancament d'escriptura des del **18-mar-2025**. Reemplaçament: **Artifact Registry**. A l'examen actual, qualsevol resposta amb registre d'imatges → Artifact Registry.

### 🚀 Ampliació: Cloud Deploy

ampliació **Cloud Deploy** és el servei gestionat de **lliurament continu (CD)** cap a GKE, Cloud Run i altres destinacions: defineix una _pipeline de lliurament_ amb etapes (dev → test → producció), promocions i aprovacions, i admet estratègies com canary. Cloud Build fa la **C**I; Cloud Deploy fa la **C**D. Binary Authorization pot exigir polítiques en el desplegament (vegeu el capítol 13).

### Quan utilitzar què

| Necessitat | Servei |
| --- | --- |
| Repositori Git privat a GCP (històric; End of Sale) | Cloud Source Repositories → alternativa Secure Source Manager / GitHub |
| Compilar, testejar i construir imatges automàticament en fer commit | Cloud Build + Triggers |
| Emmagatzemar imatges Docker i paquets (Maven, npm…) amb IAM i escaneig | Artifact Registry |
| Promoure releases entre entorns amb aprovacions | Cloud Deploy ampliació |
| Bloquejar imatges no signades/no aprovades | Binary Authorization |

«Automatitzar tests i build en fer push» → **Cloud Build trigger**. «Registre de contenidors recomanat» → **Artifact Registry** (no Container Registry). «Només desplegar imatges verificades» → **Binary Authorization**. «Servei serverless de CI/CD» → Cloud Build.

### Autoavaluació

**Vols que cada commit a la branca principal llanci tests, construeixi la imatge i la desi. Què configures?**

Un **Cloud Build trigger** sobre el repositori amb un fitxer de configuració YAML/JSON; la imatge resultant es publica a **Artifact Registry**.
**La teva empresa feia servir Container Registry i ha de complir la recomanació actual de Google. Què fas?**

Migrar a **Artifact Registry**: és el registre recomanat, amplia Container Registry i admet IAM, Container Analysis, Binary Authorization i VPC Service Controls.
**Ja tens el codi a GitHub. Necessites migrar-lo a Cloud Source Repositories per utilitzar Cloud Build?**

No: Cloud Build pot importar codi des de diversos repositoris i Cloud Source Repositories permet connectar GitHub/BitBucket. A més, CSR està en End of Sale.
**Quin servei permet impedir que es desplegui a GKE una imatge que no ha passat pel pipeline de CI?**

**Binary Authorization**: aplica una política que permet o bloqueja la implementació segons atestacions/política.

11

## IA/ML i APIs

Productes d'IA per a científics de dades i desenvolupadors, i gestió d'APIs amb Cloud Endpoints. Es complementa amb Vertex AI, Gemini i Apigee com a ampliació.

### Productes d'IA disponibles a Google Cloud

🔬

#### IA per a científics de dades

-   **Vertex AI** / **Explainable AI**
-   **Vertex AI Workbench**

🧑‍💻

#### IA per a desenvolupadors

-   AutoML
-   API de Cloud (Reference)
-   Cloud Natural Language
-   Dialogflow
-   Vision AI

### 🔍 Explainable AI

Eina i frameworks per **interpretar i comprendre models d'aprenentatge automàtic**. Ajuda a entendre els resultats del model en tasques de **regressió i classificació**.

### 👁️ Vision AI

Extreu informació valuosa d'imatges amb **AutoML Vision** o utilitza **models preentrenats de l'API de Vision** per detectar emocions, interpretar text i més.

### 🔌 API a Google Cloud

-   Les API de Google utilitzen un **esquema de control de versions** per evitar canvis incompatibles (breaking changes).
-   Les interfícies han de proporcionar un **número de versió principal**. Si una API incorpora un canvi incompatible, ha d'**augmentar la seva versió** perquè el codi no falli de sobte.
-   Una nova versió principal **no ha de dependre d'una versió principal anterior** de la mateixa API. Una API pot dependre d'altres API; una versió **estable** ha de dependre només de versions **estables** d'altres API.

### 🛡️ Cloud Endpoints

Sistema d'administració d'API que ajuda a **protegir, supervisar, analitzar i establir quotes** a les API utilitzant la mateixa infraestructura que Google fa servir per a les seves. Un cop implementada una API, es pot fer servir el **Portal de Cloud Endpoints** per crear un portal per a desenvolupadors.

**Client**app / desenvolupador

**Cloud Endpoints**autenticació · quotes · monitoratge

**La teva API**backend allotjat

Tres opcions segons on estigui allotjada l'API i el protocol de comunicacions:

#### Cloud Endpoints per a OpenAPI

APIs REST descrites amb OpenAPI (l'original ho escriu «OpenAI»; és un error tipogràfic).

#### Cloud Endpoints per a gRPC

APIs amb protocol gRPC.

#### Cloud Endpoints per a l'entorn estàndard d'App Engine

APIs allotjades a App Engine standard.

### ✨ Ampliació: Vertex AI, Gemini i Apigee

ampliació

#### Vertex AI

Plataforma unificada de ML/IA: entrenament, AutoML, desplegament de models, Workbench, Explainable AI i Model Garden.

ampliació

#### Gemini

Família de models generatius de Google, accessibles des de Vertex AI per a text, imatge i multimodal (IA generativa).

ampliació

#### Apigee

Gestió d'API de nivell empresarial (portal, monetització, polítiques avançades, anàlisi). Cloud Endpoints és l'opció lleugera per protegir i mesurar APIs pròpies.

ampliació Coneixement general de l'examen, no extret del document original: si l'enunciat parla d'**IA generativa gestionada** → Vertex AI/Gemini; de **gestió d'APIs amb monetització i portal empresarial** → Apigee.

### Quan utilitzar què

| Necessitat | Producte |
| --- | --- |
| Entendre per què un model dona una certa predicció | Explainable AI |
| Detectar objectes, text o emocions en imatges | Vision AI (API de Vision preentrenada o AutoML Vision amb dades pròpies) |
| Chatbots/agents conversacionals | Dialogflow |
| Anàlisi de text, sentiment, entitats | Cloud Natural Language |
| Entrenar models sense experiència en ML | AutoML |
| Autenticar, aplicar quotes i monitorar la teva API (OpenAPI/gRPC/GAE) | Cloud Endpoints |
| Programa d'APIs empresarial amb portal, monetització i anàlisi avançats | Apigee ampliació |

«Model de caixa negra, el regulador demana justificar les decisions» → **Explainable AI**. «Protegir i limitar l'ús d'una API pròpia a GKE/GAE» → **Cloud Endpoints**. «Evitar trencar clients en canviar una API» → **versió principal nova** sense dependre de l'anterior.

### Autoavaluació

**Una asseguradora ha de justificar als reguladors per què el seu model de classificació rebutja certes sol·licituds. Quina eina fas servir?**

**Explainable AI**: ajuda a interpretar i comprendre els resultats de models de regressió i classificació.
**Vols detectar text i emocions en fotos sense entrenar cap model. Què tries?**

Els **models preentrenats de l'API de Vision** (Vision AI). AutoML Vision només si necessites un model entrenat amb les teves pròpies imatges.
**Vols protegir, supervisar i posar quotes a una API gRPC allotjada a GKE. Quin servei?**

**Cloud Endpoints per a gRPC**; permet a més un portal de desenvolupadors.
**Introduiràs un canvi incompatible en una API pública. Com evites que els clients fallin?**

Publica una **nova versió principal** (la versió antiga continua activa). La nova no ha de dependre de l'antiga, i una versió estable només ha de dependre de versions estables d'altres API.

12

## Estratègies de desplegament i proves

Com llançar una versió nova amb el mínim risc (recreate, rolling, blue/green) i com provar-la amb usuaris reals (canary, A/B, shadow).

### Estratègies d'implementació de programari

♻️

#### Recreate (recreació)

Finalitzes la versió actual de l'aplicació i llances la nova.

🔄

#### Rolling update (actualització contínua)

Substitueixes la versió actual llançant de manera **gradual** la nova.

🔵🟢

#### Blue-Green (blau-verd)

Llances la versió nova **al costat de** l'actual. Després de les proves necessàries, **es canvia el trànsit** a la nova.

*Recreate = aturada; Rolling = gradual; Blue/Green = dos entorns i commutació de trànsit.*

### Estratègies de prova d'aplicacions

🐤

#### Canary

Llançament **parcial** de la nova versió a un **subconjunt d'usuaris** per avaluar-ne el rendiment davant la implementació de referència.

🧪

#### A/B

Llances la nova versió a un subconjunt d'usuaris **definits per condicions específiques** (p. ex. geolocalització) per provar una teoria o hipòtesi.

👥

#### Shadow (paral·lela)

Proves la versió nova **duplicant el trànsit** de l'actual, **sense afectar** les sol·licituds de l'usuari.

*Canary exposa usuaris reals a un % petit. Shadow no n'exposa cap: només copia el trànsit.*

### Comparativa

| Estratègia | Tipus | Risc per a l'usuari | Rollback | Cost de recursos |
| --- | --- | --- | --- | --- |
| Recreate | Desplegament | Alt (hi ha aturada) | Redesplegar l'anterior | Baix |
| Rolling update | Desplegament | Mitjà (conviuen versions) | Gradual/lent | Baix-mitjà |
| Blue-Green | Desplegament | Baix | Immediat (commutar trànsit) | Alt (doble entorn) |
| Canary | Prova | Baix (subconjunt) | Retirar el canary | Mitjà |
| A/B | Prova | Controlat per condició | Retirar la variant | Mitjà |
| Shadow | Prova | Cap (no respon) | No aplica | Mitjà-alt (duplica càrrega) |

ampliació A GCP les pots implementar amb: **MIG** (actualització contínua), **App Engine/Cloud Run** (divisió de trànsit per versió/revisió), **GKE** (Deployments) i **Cloud Deploy** (canary/blue-green gestionats).

«Zero temps d'inactivitat i rollback instantani» → **blue/green**. «Provar amb un petit percentatge d'usuaris reals» → **canary**. «Provar amb càrrega real sense impactar els usuaris» → **shadow**. «Contrastar una hipòtesi per segment (geolocalització)» → **A/B**. «És acceptable aturar l'aplicació» → recreate.

### Autoavaluació

**Una empresa vol validar una nova versió amb càrrega real de producció sense que cap usuari en rebi la resposta. Quina estratègia?**

**Shadow test**: es duplica el trànsit de la versió actual cap a la nova sense afectar les sol·licituds de l'usuari.
**Necessites poder tornar enrere a l'instant si la nova versió falla, i s'accepta duplicar temporalment el cost d'infraestructura. Què tries?**

**Blue-Green**: ambdues versions conviuen i el canvi és una commutació de trànsit (el rollback és tornar a l'entorn anterior).
**Vols llançar la versió a un 5 % d'usuaris i comparar-ne el rendiment amb l'actual abans d'ampliar. Com es diu?**

**Canary test**: llançament parcial a un subconjunt d'usuaris davant d'una implementació de referència.
**Màrqueting vol provar una hipòtesi només amb usuaris d'un país concret. Quina prova?**

**A/B test**: subconjunt d'usuaris definit per condicions específiques, com la geolocalització.

13

## Annex, SRE i bones pràctiques

Glossari, ordres de Cloud Shell, URLs signades, Filestore, Cloud Service Mesh, Binary Authorization, Recommender, Golden Signals i SLI/SLO/SLA.

### Conceptes i sigles

| Terme | Significat |
| --- | --- |
| **PCI DSS** | Payment Card Industry Data Security Standard: estàndard de seguretat de dades per a la indústria de targetes de pagament, desenvolupat per un comitè de les companyies de targetes més importants. |
| **HIPAA** | Sèrie d'estàndards normatius federals que esbossen l'ús i la divulgació de la informació mèdica protegida als EUA. |
| **OAuth 2.0** | Protocol estàndard de la indústria per a l'autorització delegada, perquè tercers puguin invocar API o altres serveis. |
| **DLP** | Data Loss Prevention: neteja/sanejament de dades (data sanitization) → _de-identify the data with Cloud Data Loss Prevention API_. |
| **Sustained Use Discounts** | Descomptes per ús sostingut. |
| **Committed Use Discounts** | Descompte per ús compromès. |
| **Post Mortem** | Anàlisi per entendre què ha fallat o què ha pogut anar malament. Sempre inclou una anàlisi de logs (registres). |
| **COTS** | Commercial Off-The-Shelf: investigació per decidir entre **construir o comprar** una solució. |
| **ETL** | Extract, Transform and Load: integració de dades que barreja dades de múltiples fonts, sovint per construir un magatzem de dades: s'extreuen de l'origen, es transformen a un format emmagatzemable i es carreguen en un data warehouse o altre sistema. |
| **ACPI** | Advanced Configuration and Power Interface: estàndard que controla el funcionament de la BIOS i ofereix gestió avançada i estalvi d'energia. |
| **CSP** | Cloud Services Platform: empreses que instal·len núvols públics, privats o ofereixen elements de Cloud Computing sota demanda, ajudant a reduir costos. |
| **BGP** | Border Gateway Protocol (Protocol de Passarel·la Frontera). |
| **Mapa d'URL** | \= URL Map. |
| **NEG** | Network Endpoint Group (grup d'extrems de xarxa): objecte de configuració que especifica un grup d'extrems o serveis de backend. Cas pràctic: implementació de serveis de contenidors; distribuir trànsit de manera detallada a apps en instàncies de backend; backends d'alguns balancejadors de càrrega i de **Traffic Director**. Més informació: [cloud.google.com/load-balancing/docs/negs](https://cloud.google.com/load-balancing/docs/negs). |

### Escalament vertical vs horitzontal

⬆️

#### Vertical (cap amunt)

Augmentar el maquinari per un de més potent: més emmagatzematge, memòria, processador, etc.

↔️

#### Horitzontal

Unir diversos servidors o nodes perquè treballin com un de sol (clúster); la càrrega es reparteix. Quan el rendiment es veu afectat s'afegeixen nodes. Requereix un servidor primari/master que administri el clúster; la resta són esclaus o workers.

### 🧯 Resiliència: enginyeria del caos

Per posar a prova la resiliència de l'arquitectura, **valida i documenta el comportament de cada etapa** quan:

Presenta **errors intermitents**

**Bloqueja l'accés** a les dependències del servei

**Bloqueja totes les comunicacions** de xarxa

**Finalitza els hosts**

En resum: introduir **«caos»** al sistema per provocar una finalització aleatòria dels recursos.

### 🖥️ Ordres de Cloud Shell

Per instal·lar una eina a Cloud Shell i que estigui disponible en totes les sessions, instal·la-la a `~/bin`.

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

### 🔏 Signar URL a Cloud Storage des de Cloud Shell

Per dotar de seguretat els objectes d'un bucket es pot **signar la URL**:

**1**Crear un service account i generar una clau en format JSON

**2**Assignar-li el rol de **Viewer** dins de Cloud Storage

**3**Executar l'ordre des de Cloud Shell

\# Comando del documento original; -d indica cuánto tiempo estará disponible la URL firmada
gsutil signurl -d <duración> <ubicación\_fichero\_json> gs://<nombre\_bucket>/<objeto>
\# Equivalente con gcloud storage
gcloud storage sign-url --duration=<duración> --private-key-file=<ubicación\_fichero\_json> gs://<nombre\_bucket>/<objeto>

`gsutil` és llegat: es recomana **gcloud storage**, i després del març de 2027 gsutil deixarà de venir inclòs a la gcloud CLI (només PyPI). L'equivalent de `signurl` és `gcloud storage sign-url` (opcions de durada i clau segons la versió de gcloud; comprova `--help`).

### 🗄️ Muntar una instància de Filestore en una instància de GCE

Amb una instància de Filestore es pot donar accés al servidor de fitxers a servidors Linux. Abans cal tenir la utilitat de NFS:

\# Instalar el cliente NFS
sudo apt-get install nfs-common
\# Montar la instancia de Filestore
sudo mount <punto\_activación> <directorio\_montaje>

### 🕸️ Anthos Service Mesh → Cloud Service Mesh

Malla de serveis **totalment gestionada basada en Istio**. Les seves pàgines a Google Cloud ofereixen mètriques, diagrames i gràfiques per observar-ne el comportament: supervisar l'estat general dels serveis, o desglossar un servei per establir un **SLO** o solucionar problemes.

Anthos es va reanomenar **GKE Enterprise**; les seves capacitats s'han integrat a GKE estàndard o com a productes separats (Config Sync, Policy Controller, Cloud Service Mesh, Google Distributed Cloud). Utilitza el terme **Cloud Service Mesh** per a «Anthos Service Mesh».

### 🔐 Autorització binària (Binary Authorization)

Seguretat de la **cadena de subministrament de programari** per a aplicacions basades en contenidors. Permet configurar una **política** que s'aplica en intentar implementar una imatge a les plataformes compatibles; **permet o bloqueja** el desplegament segons la política. Integracions citades:

-   Artifact Registry / Container Registry
-   Container Analysis
-   Google Cloud Deploy

**Proves**clúster de test

**Etapes de prova**staging

**Producció**només imatges que compleixen la política

En desenvolupament basat en contenidors les imatges es poden implementar en una **successió de clústers** (proves, etapes de prova, actualització).

### 💡 Recommender (Recomanador)

Servei que proporciona **recomanacions i estadístiques** per utilitzar els recursos de Google Cloud. Són **per producte o servei** i es generen amb **mètodes heurístics, aprenentatge automàtic i l'ús actual** de recursos. Exemple: el recomanador de **redimensionament d'instàncies de VM**, les recomanacions del qual apareixen **24 hores després de la creació**.

### 🌟 Senyals d'observabilitat: Four Golden Signals

⏳

#### Latència (latency)

Quant triga una part del sistema a retornar un resultat. Afecta directament l'experiència de l'usuari; un canvi pot indicar problemes o mesurar millores.

**Com es mesura:** pàgina de càrrega, nombre de sol·licituds en espera d'un fil, durada de la consulta (query duration), temps fins a la primera resposta i fins a completar el retorn de dades.

🚗

#### Trànsit (traffic)

Quantes peticions arriben al sistema. La tendència històrica serveix per planificar capacitat; clau en calcular la despesa en infraestructura.

**Com es mesura:** HTTP req/s, estàtic vs dinàmic, I/O de xarxa, sessions concurrents, transaccions/s, reintents/s, peticions actives, IOPS escrits/llegits i connexions actives.

🧪

#### Saturació (saturation)

Demanda actual: com de ple està el servei. Se centra en els recursos més limitats.

**Com es mesura:** % de memòria, de grup de fils, de memòria cau, de disc i de CPU; quota de disc i de memòria; connexions disponibles; nombre d'usuaris al sistema.

🚨

#### Errors (errors)

Esdeveniments que mesuren fallades del sistema o altres incidències que causen un resultat incorrecte o inesperat. Poden indicar problemes de configuració o capacitat, o violacions de SLO.

**Com es mesura:** respostes o contingut incorrectes, codis HTTP 400/500, peticions fallides, excepcions, stack traces, servidors amb health checks fallits i connexions caigudes.

Marca vigent d'observabilitat: **Google Cloud Observability** (Cloud Monitoring, Cloud Logging amb Log Analytics, Cloud Trace, Error Reporting, Cloud Profiler, Managed Service for Prometheus, Ops Agent amb receptor OTLP/OpenTelemetry).

### 📏 Nivells de servei: SLI, SLO, SLA

**SLI**Service Level Indicator: mètrica de monitoratge acuradament triada que mesura un aspecte de la fiabilitat

**SLO**Service Level Objective: SLI + objectiu de fiabilitat. Preferiblement **S.M.A.R.T.**

**SLA**Service Level Agreement: compromís amb clients sobre el temps màxim de caiguda, i què passa si s'incompleix

-   **S.M.A.R.T.** = Specific, Measurable, Achievable, Relevant, Time-Bound. Els SLO han de ser específics i basats en indicadors mesurables i realitzables.
-   **SLA**: descriu el nivell mínim de servei promès i les conseqüències de trencar la promesa.

ampliació **Pressupost d'errors (error budget)** = 100 % − SLO. Per exemple, un SLO del 99,9 % deixa un 0,1 % d'indisponibilitat «permesa». Mentre quedi pressupost es poden llançar canvis; si s'esgota, es prioritza la fiabilitat per sobre de les funcionalitats noves. L'SLO intern ha de ser més estricte que l'SLA contractual.

### Quan utilitzar què

| Escenari | Eina / concepte |
| --- | --- |
| Compartir un objecte privat temporalment | URL signada (service account amb JSON + rol Viewer) |
| Compartir sistema de fitxers entre VMs Linux | Filestore + `nfs-common` + `mount` |
| Observar, assegurar i gestionar trànsit entre microserveis | Cloud Service Mesh (abans Anthos Service Mesh; basat en Istio) |
| Impedir imatges no autoritzades | Binary Authorization |
| Reduir costos de VMs sobredimensionades | Recommender (redimensionament) |
| Anonimitzar dades sensibles | Cloud DLP API (de-identify) |
| Validar resiliència | Enginyeria del caos: fallades intermitents, bloquejos, finalitzar hosts |
| Mesurar la salut del servei | Golden Signals; SLI → SLO → SLA |

«Objectiu mesurable de fiabilitat intern» → **SLO**. «Compromís contractual amb penalització» → **SLA**. «Mètrica que mesura l'aspecte» → **SLI**. Els quatre Golden Signals: **latència, trànsit, errors, saturació**. «Permetre o bloquejar desplegament d'imatges segons política» → **Binary Authorization**. Les recomanacions de redimensionament de VM apareixen 24 h després de la creació.

### Autoavaluació

**Un client extern ha de descarregar un fitxer privat durant 1 hora sense compte de Google. Com?**

Amb una **URL signada**: service account amb clau JSON i rol Viewer a Cloud Storage, i el paràmetre de durada (`-d` a `gsutil signurl`; avui `gcloud storage sign-url`).
**Què distingeix un SLO d'un SLA i, quan s'esgota el pressupost d'errors, què es fa?**

L'SLO és l'objectiu intern (SLI + objectiu, S.M.A.R.T.); l'SLA és el compromís amb el client i les seves conseqüències. Si s'esgota el pressupost d'errors (SLO %, ampliació), s'aturen els canvis i es prioritza la fiabilitat.
**L'equip de seguretat exigeix que només es desplegui a GKE imatges que hagin passat pel pipeline. Quin servei fas servir?**

**Binary Authorization**, amb política aplicada en desplegar i atestacions; integrat amb Artifact Registry, Container Analysis i Cloud Deploy.
**Quines són les quatre senyals daurades i quina faries servir per planificar capacitat?**

Latència, trànsit, saturació i errors. Per planificar capacitat s'utilitza la tendència històrica del **trànsit** (i la saturació dels recursos més limitats).
**Vols muntar una unitat Filestore en una VM Linux de Compute Engine. Quins passos?**

Instal·lar el client NFS (`sudo apt-get install nfs-common`) i executar `sudo mount <punto_activación> <directorio_montaje>`.

14

## Xuleta final: decisions ràpides

Repàs d'última hora: paraules clau de l'enunciat → servei recomanat.

### Paraules clau → servei

| Si l'enunciat diu… | Pensa en… | Capítol |
| --- | --- | --- |
| Transaccions relacionals globals, consistència forta multiregió | Cloud Spanner | 04 |
| Relacional gestionat MySQL/PostgreSQL/SQL Server, una regió | Cloud SQL | 04 |
| Sèries temporals / IoT, milers de milions de files, baixa latència | Bigtable | 04 |
| Analítica SQL sobre petabytes | BigQuery | 04 |
| Memòria cau en memòria, sessions, leaderboards | Memorystore | 04 |
| Documents, mòbil/web en temps real | Firestore | 04 |
| Fitxers compartits NFS | Filestore | 03 |
| Backups poc accedits, 1 cop a l'any | Cloud Storage Archive | 03 |
| Patró d'accés desconegut / canviant | Cloud Storage amb Autoclass | 03 |
| Disc temporal de màxim rendiment, dades descartables | SSD local | 03 |
| Connexió privada, ample de banda alt i latència estable on-prem ↔ GCP | Cloud Interconnect (Dedicated/Partner) | 05 |
| Connexió xifrada ràpida per Internet, 99,99 % d'SLA | HA VPN | 05 |
| Regles de WAF, mitigació DDoS | Cloud Armor | 05 |
| Evitar l'exfiltració de dades de serveis gestionats | VPC Service Controls | 05 |
| VM sense IP pública que surt a Internet | Cloud NAT | 05 |
| Contenidors sense gestionar infraestructura, HTTP, escala a zero | Cloud Run | 08 |
| Control total de Kubernetes sense gestionar nodes | GKE Autopilot | 07 |
| Càrrega tolerant a fallades i barata | VM Spot / preemptible | 06 |
| Esdeveniments asíncrons desacoblats, ingestió de missatges | Pub/Sub | 09 |
| Pipeline batch/streaming gestionat (Apache Beam) | Dataflow | 09 |
| Migrar Hadoop/Spark existents | Dataproc | 09 |
| Orquestrar fluxos de treball (Airflow) | Cloud Composer | 09 |
| Imatges de contenidor i paquets | Artifact Registry | 10 |
| Qui ha fet què, on i quan | Cloud Audit Logs | 02 |
| Aplicació a aplicació sense claus d'usuari | Service account | 02 |

### Regles d'or

#### 🔐 Seguretat

-   Mínim privilegi, rols predefinits abans que bàsics.
-   Permisos a grups, no a usuaris.
-   Evita claus de service account descarregables.

#### 🧱 Fiabilitat

-   Multizona per defecte; multiregió si l'RTO/RPO ho demana.
-   Instàncies efímeres i sense estat darrere d'un MIG.
-   Defineix SLI/SLO abans d'alertar.

#### 💰 Costos

-   Tria la classe d'emmagatzematge per patró d'accés.
-   Spot per a càrregues tolerants.
-   Pressupostos, alertes i exportació de facturació a BigQuery.

### Canvis respecte dels apunts originals

| Apunts | Avui |
| --- | --- |
| `gsutil` | `gcloud storage` (gsutil surt de la gcloud CLI després del març de 2027) |
| Deployment Manager | Infrastructure Manager (Terraform); DM sense suport des de l'1-abr-2026 i tancat el 30-jun-2027 |
| Container Registry | Artifact Registry |
| Cloud Debugger | Tancat el 31-maig-2023 |
| Cloud Source Repositories | End of Sale; utilitzar Secure Source Manager o Git extern |
| Cloud Functions | Cloud Run functions (ago-2024) |
| Anthos | GKE Enterprise / Cloud Service Mesh |
| Stackdriver / Cloud Operations | Google Cloud Observability |
| pd-extreme, pd-ssd… | Hyperdisk (Balanced, Extreme, Throughput, ML, Balanced HA) |

### Glossari exprés

#### RTO

Temps màxim tolerable per recuperar el servei.

#### RPO

Pèrdua màxima de dades tolerable, mesurada en temps.

#### SLI / SLO / SLA

Indicador mesurat / objectiu intern / compromís contractual.

#### IOPS

Operacions de lectura/escriptura per segon.

#### IaC

Infraestructura com a codi (Terraform, Infra Manager).

#### CMEK

Clau de xifratge gestionada pel client (Cloud KMS).

### Autoavaluació final

**Una app necessita transaccions SQL consistents entre Europa i els EUA amb latència baixa de lectura. Quina base de dades?**

**Cloud Spanner** en configuració multiregió: és relacional, amb consistència forta global. Cloud SQL no escala en escriptura entre regions.
**Vols reduir costos de dades amb accés impredictible sense gestionar regles de cicle de vida.**

**Autoclass** al bucket: mou objectes entre classes segons l'accés i evita càrrecs de recuperació i eliminació primerenca en aquests objectes.
**Un auditor demana saber qui ha eliminat una VM. Què consultes?**

Els **Cloud Audit Logs d'activitat de l'administrador** (sempre actius) a Cloud Logging.
**La teva aplicació on-prem necessita 10 Gbps estables cap a GCP.**

**Dedicated Interconnect** (o Partner Interconnect si no ets en una colocation de Google). Una VPN no garanteix aquest ample de banda.
**Migres una canalització de desplegament que feia servir Container Registry i Deployment Manager. Amb què la substitueixes?**

**Artifact Registry** per a imatges i **Infrastructure Manager** (Terraform) per a la infraestructura com a codi.

### Fonts i propers passos

-   [Guia oficial de l'examen PCA](https://cloud.google.com/learn/certification/guides/professional-cloud-architect)
-   [Google Cloud Well-Architected Framework](https://cloud.google.com/architecture/framework)
-   [Avís de retirada de Deployment Manager](https://docs.cloud.google.com/deployment-manager/docs/deprecations)
-   [Autoclass](https://docs.cloud.google.com/storage/docs/autoclass) · [Hyperdisk](https://docs.cloud.google.com/compute/docs/disks/hyperdisks) · [gsutil → gcloud storage](https://docs.cloud.google.com/storage/docs/gsutil-transition-to-gcloud)
