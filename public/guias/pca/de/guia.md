# Visueller Leitfaden · Google Cloud Professional Cloud Architect

PROFESSIONAL CLOUD ARCHITECT

# Visueller Leitfaden · Google Cloud Professional Cloud Architect

Visuelle, aktualisierte Zusammenfassung des Lernstoffs, erstellt aus Ihren Notizen und mit der offiziellen Google-Cloud-Dokumentation abgeglichen. Jedes Kapitel endet mit Szenariofragen im Stil der Prüfung.

**2 h**Dauer

**50–60**Test-/Multiple-Choice-Fragen

**2 Fallstudien** (20–30 % der Prüfung)

**200 USD**Anmeldegebühr

00

## Die Prüfung und die Nutzung des Leitfadens

Was der PCA heute prüft, welche Fallstudien es gibt und wie dieser Leitfaden aufgebaut ist.

Prüfungsdaten abgeglichen mit der [offiziellen Seite der Zertifizierung](https://cloud.google.com/learn/certification/guides/professional-cloud-architect) (Dauer, Format, Gebühr, Fallstudien und Well-Architected Framework). Die ursprünglichen Notizen enthielten diesen Abschnitt nicht.

### Was die Prüfung abfragt

Der Professional Cloud Architect entwirft, entwickelt und verwaltet sichere, skalierbare, effiziente, kostengünstige und hochverfügbare Lösungen, die Geschäftsziele erfüllen. Erwartet werden Kenntnisse in Cloud-Strategie, Lösungsdesign, Migration von Workloads, Bereitstellung und Orchestrierung, Optimierung sowie Open-Source-Technologien, in Legacy-, Multicloud- oder Hybridumgebungen.

📐

#### 1\. Architektur entwerfen und planen

Geschäftliche und technische Anforderungen, Netzwerk, Speicher und Compute, Migration. ~30 % der Prüfung

🧰

#### 2\. Infrastruktur verwalten und bereitstellen

Netzwerk, Speicher, Compute, IaC.

🛡️

#### 3\. Für Sicherheit und Compliance entwerfen

IAM, Datenschutz, Perimeter, Vorschriften.

📊

#### 4\. Prozesse analysieren und optimieren

Technische und geschäftliche Prozesse, Kosten, Resilienz.

🚀

#### 5\. Implementierungen verwalten

CI/CD, Bereitstellungsstrategien, Beratung von Entwicklern.

🔭

#### 6\. Betriebs- und Lösungsexzellenz

Observability, Zuverlässigkeit, SRE, Incident Response.

Nur die Gewichtung von Abschnitt 1 (~30 %) ist im offiziellen Leitfaden zur Rezertifizierung bestätigt; die Gewichtungen der anderen fünf Abschnitte wurden nicht verifiziert und werden daher nicht angezeigt.

### Referenzrahmen: Well-Architected Framework

Google setzt Vertrautheit mit seinem **Well-Architected Framework** voraus; dessen Säulen prägen die Fragen. Wenn Sie zwischen zwei Antworten schwanken, wählen Sie die, die diese sechs Säulen am besten mit der Anforderung der Aufgabe in Einklang bringt.

**⚙️ Betriebsexzellenz**automatisieren, beobachten

**🔒 Sicherheit**Least Privilege, Verschlüsselung

**🧱 Zuverlässigkeit**HA, DR, SLOs

**⚡ Leistung**Skalierung, Latenz

**💰 Kosten**FinOps, passende Nutzung

**🌱 Nachhaltigkeit**Ressourceneffizienz

### Fallstudien

Jede Prüfung enthält **2 Fallstudien** (20–30 % der Fragen), die im geteilten Bildschirm angezeigt werden. Sie stammen aus diesen vier:

#### EHR Healthcare

Gesundheitswesen: elektronische Patientenakte, Compliance und sensible Daten.

#### Altostrat Media

Medien mit generativer KI.

#### Cymbal Retail

Wachsender Online-Handel, riesiger Katalog, generative KI.

#### KnightMotives Automotive

Automobilbranche mit KI-Integration.

Lesen Sie die offiziellen Fallstudien vor der Prüfung und halten Sie für jede fest: Geschäftsanforderungen, technische Anforderungen, Einschränkungen (Regulierung, Budget, vorhandene On-Prem-Systeme) und welche Dienste dieses Leitfadens passen.

### Übersicht des Leitfadens

| Kapitel | Thema | Prüfungsbereiche |
| --- | --- | --- |
| 01–02 | Ressourcenhierarchie, Abrechnung, IAM, Dienstkonten, Audit | 1, 3 |
| 03–04 | Speicher und Datenbanken | 1, 2, 4 |
| 05 | Netzwerk und Hybridkonnektivität | 1, 2, 3 |
| 06–08 | Compute, GKE, Serverless und Betrieb | 1, 2, 6 |
| 09–13 | Daten, CI/CD, KI, APIs, Bereitstellungen, SRE | 4, 5, 6 |
| 14 | Abschließende Spickzettel: Entscheidungsbäume und Glossar | alle |

### So lesen Sie die Hinweise

Typische Prüfungsregel oder -falle.

Was sich gegenüber den ursprünglichen Notizen geändert hat (mit offizieller Dokumentation verifiziert).

Merkhilfe oder Entscheidungsabkürzung.

Häufiger Fehler oder wichtige Einschränkung.

upd kennzeichnet gegenüber dem Originaldokument erweiterte oder korrigierte Inhalte. Was als «Erweiterung» markiert ist, stammt aus allgemeinem Prüfungswissen und wurde nicht immer mit dem MCP verifiziert; bestätigen Sie es in der offiziellen Dokumentation.

01

## GCP-Grundlagen, Ressourcenhierarchie und Abrechnung

Wie in Google Cloud alles organisiert ist (Organisation → Ordner → Projekte → Ressourcen), wie Richtlinien vererbt werden und wie bezahlt wird. Grundlage fast aller IAM- und Governance-Fragen der PCA-Prüfung.

### Über Google Cloud Platform (GCP)

Es sind Cloud-Computing-Dienste, die Google selbst für seine eigenen Dienste nutzt (Gmail, Maps, unter anderem).

Alle GCP-Dienste bieten Tools, die den Standard **PCI DSS** zum Schutz der Zahlungskarteninformationen von Kunden erfüllen.

🌍

#### 34 Regionen

Geografische Standorte

🏢

#### 101 Zonen

Innerhalb der Regionen

📡

#### 147 Edge-Standorte

Edge locations

🗺️

#### +200 Länder und Gebiete

Verfügbarkeit

Quelle der Zahlen: 14. Juni 2022.

Die Zahlen zu Regionen, Zonen und Edge Locations stammen aus dem Originaldokument (Juni 2022) und wachsen mit der Zeit; sie wurden nicht neu verifiziert. Für die Prüfung zählt das Konzept (Region > Zone > Edge), nicht die genaue Zahl.

### Eine Cloud-Lösungsumgebung einrichten: die Ressourcenhierarchie

In GCP gibt es eine **Ressourcenhierarchie**, um Entitäten hierarchisch zu organisieren und zu verwalten. Sie ist wie folgt gegliedert:

-   Organisation
-   Ordner
-   Projekte
-   Ressourcen

Diese hierarchische Organisation ermöglicht **Zugriffssteuerungsrichtlinien** und die Verwaltung von Identitäten und Zugriffen (**IAM**).

*Die auf eine Ressource wirksame Richtlinie = Richtlinie der Ressource selbst ∪ von ihren übergeordneten Ressourcen geerbte Richtlinie.*

#### Baum mit Richtlinienvererbung

🏢 Organisation Richtlinie X

⬇ erbt X

📁 Ordner X (geerbt) \+ Y (eigene)

⬇ erbt X + Y

📦 Projekt X Y \+ Z (eigene)

⬇ erbt X + Y + Z

🖥️ Compute Engine (VM)

📨 Pub/Sub-Thema

🪣 Cloud-Storage-Bucket

🎯

#### Zweck der Hierarchie

-   Bietet eine **Eigentumshierarchie**: Der Lebenszyklus einer Ressource ist an ihre unmittelbar übergeordnete Ebene gebunden.
-   Bietet **Anknüpfungspunkte und Vererbung** für Zugriffssteuerung und Organisationsrichtlinien.
-   Alle Ressourcen außer dem Organisationsknoten haben ein übergeordnetes Element.

➕

#### Wirksame Richtlinie

Sie ist die **Vereinigung** der an der Ressource festgelegten Richtlinie und der von ihren übergeordneten Ressourcen geerbten Richtlinie. Die Vererbung ist **transitiv**.

Organisationsrichtlinien werden auf Ressourcen angewendet.

**Vererbung = Vereinigung, nur nach unten.** Eine auf höherer Ebene erteilte Berechtigung kann auf einer niedrigeren Ebene mit IAM «allow» nicht entzogen werden (die Vereinigung addiert nur). Deshalb wird sie auf der niedrigstmöglichen Ebene vergeben (Least Privilege).

**Erweiterung (allgemeines Wissen, nicht im Originaldokument):** **Organization Policy** (Einschränkungen wie `constraints/compute.requireOsLogin` oder die Beschränkung von Ressourcenstandorten) legt fest, _was getan werden darf_ (Leitplanken), während IAM festlegt, _wer es tun darf_. Beide werden über die Hierarchie vererbt. Außerdem gibt es IAM-«deny»-Richtlinien und Tags (Schlagwörter) als moderne Ergänzung.

### Was ist eine Organisation?

Sie ist der **Stammknoten** der GCP-Ressourcenhierarchie. Sie ist die übergeordnete Ressource von Ordnern und Projekten. Sie ist eng mit einem **Google-Workspace**\- oder **Cloud-Identity**\-Konto verbunden. Wenn ein Nutzer mit einem Google-Workspace- oder Cloud-Identity-Konto ein Projekt erstellt, wird automatisch eine Organisationsressource bereitgestellt.

👑

#### Rollen der Organisation

-   **Organisationsadministrator**: Kontrolle über alle Cloud-Ressourcen; nützlich für Audits.
-   **Projektersteller**: steuert die Projekterstellung; Kontrolle darüber, wer Projekte erstellen darf.

🛠️

#### Rollen für Ressourcenadministratoren

-   **Administrator**: volle Kontrolle über alle Ressourcen.
-   **Betrachter**: Lesezugriff auf alle Ressourcen.

### Was ist eine Ordnerressource?

Sie bilden einen zusätzlichen Gruppierungsmechanismus und stellen **Isolationsgrenzen zwischen Projekten** dar. Sie gelten als _Unterorganisationen_ innerhalb der Organisation. Sie dienen dazu, Rechtseinheiten, Abteilungen und Teams innerhalb eines Unternehmens zu unterscheiden.

-   Ordner ermöglichen die **Delegation von Verwaltungsrechten**.
-   Sie fungieren als **Vererbungspunkt** für IAM- und Organisationsrichtlinien.

🔧

#### Administrator

Volle Kontrolle über die Ordner.

➕

#### Ersteller

Durchsucht die Hierarchie und erstellt Ordner.

👁️

#### Betrachter

Sieht Ordner und Projekte unterhalb einer Ressource.

### Was ist ein Projekt in GCP?

Es gilt als **grundlegende Organisationseinheit**. Es besteht aus Konfiguration, Berechtigungen und weiteren Metadaten. Ressourcen desselben Projekts können zusammenarbeiten, vorbehaltlich der Regeln für Regionen und Zonen. **Ein Projekt kann nicht auf die Ressourcen eines anderen zugreifen**, es sei denn, es wird eine **Shared VPC** oder **VPC-Peering** verwendet. Projekte können in **eine andere Organisation migriert** werden.

#### Jedes Projekt besteht aus:

🆔

#### Zwei Kennungen

-   **Projekt-ID**: global eindeutige, von GCP vergebene Kennung.
-   **Projektnummer**: wird bei der Erstellung automatisch vergeben; schreibgeschützt.

✏️

#### Anzeigename

Veränderbar (kann geändert werden).

🔄

#### Lebenszyklusstatus

-   `ACTIVE`
-   `LIFECYCLE_STATE_UNSPECIFIED`
-   `DELETE_REQUESTED`
-   `DELETE_IN_PROGRESS`

🏷️

#### Labels

Zum Filtern von Projekten.

🕒

#### Erstellungszeit

Zeitstempel des Projekts.

| Kennung | Wer vergibt sie | Änderbar? | Eindeutig? |
| --- | --- | --- | --- |
| **Projekt-ID** | GCP (global) | Nein | Ja, global |
| **Projektnummer** | Automatisch bei Erstellung | Nein (schreibgeschützt) | Ja |
| **Anzeigename** | Der Nutzer | Ja (veränderbar) | Nicht unbedingt |

#### Ein Projekt erstellen, löschen und wiederherstellen

**Erstellen**Hauptmenü → IAM → Manage Resources

**Löschen**Das Projekt wechselt zu DELETE\_REQUESTED

**Wiederherstellen (≤ 30 Tage)**IAM → Manage Resources → Resources Pending Deletion

-   In einem Projekt muss es **mindestens einen Nutzer** geben. Es können beliebig viele Nutzer hinzugefügt und ihnen mehrere Berechtigungen zugewiesen werden.
-   Zur korrekten Verwaltung von Berechtigungen kann **Cloud Identity** verwendet werden (man muss Inhaber einer Domain sein): ein Produkt für Identity as a Service (IDaaS) und Enterprise Mobility Management.

🧰

#### Rollen für Ressourcenadministratoren (Projekt)

-   **Ersteller**: erstellt neue Projekte (automatisch als Inhaber) und migriert neue Projekte in die Organisation.
-   **Löscher**: löscht Projekte.

🔑

#### Einfache Rollen in Projekten

-   **Owner / Inhaber**: voller Zugriff auf alle Ressourcen.
-   **Editor**: bearbeitet den Zugriff auf die meisten Ressourcen.
-   **Viewer**: Lesezugriff auf die meisten Ressourcen.
-   **Browser**: Lesezugriff zum Navigieren in der Projekthierarchie (Ordner, Organisation und IAM-Richtlinie). Erlaubt **nicht**, die Projektressourcen zu sehen.

#### Vergleich der einfachen Rollen

| Einfache Rolle | Geltungsbereich | Ressourcen ansehen | Ressourcen bearbeiten | Vollzugriff |
| --- | --- | --- | --- | --- |
| **Owner** (Inhaber) | Alle Ressourcen | ✅ | ✅ | ✅ voller Zugriff |
| **Editor** | Die meisten Ressourcen | ✅ | ✅ (bearbeitet den Zugriff auf die meisten) | ❌ |
| **Viewer** | Die meisten Ressourcen | ✅ (Lesen) | ❌ | ❌ |
| **Browser** | Projekthierarchie (Ordner, Organisation, IAM-Richtlinie) | ❌ sieht die Ressourcen nicht | ❌ | ❌ |

**Least Privilege:** Die einfachen Rollen (Owner/Editor/Viewer) sind sehr weit gefasst und betreffen alle Dienste des Projekts. Verlangt die Aufgabe «granularen Zugriff» oder «nur das Nötigste» → **vordefinierte Rollen** (oder benutzerdefinierte), keine einfachen. Und vermeiden Sie es, Standard-Dienstkonten `roles/editor` zuzuweisen.

### Die APIs in Projekten

In Projekten können wir **APIs** aktivieren: programmatische Schnittstellen zu den GCP-Diensten, mit denen sich Workflows über eine Programmiersprache automatisieren lassen.

\# Eliminar un proyecto de GCP
gcloud projects delete <project\_id>

\# Listar las API habilitadas en un proyecto
\# 1) conocer el Project ID
gcloud projects list
\# 2) listar los servicios habilitados
gcloud services list --project <project\_id>

Das Originaldokument schreibt `gcloud project list`; der korrekte CLI-Befehl lautet `gcloud projects list` (Plural), wie oben gezeigt.

### Was ist eine Ressource?

Sie sind die grundlegenden Komponenten aller Google-Cloud-Dienste. Eine Ressource kann sein: **virtuelle Maschinen von Compute Engine**, **Pub/Sub-Themen** oder **Buckets von Cloud Storage**.

### Rechnungskonto (Cloud Billing)

Legt fest, **wer zahlt** für eine bestimmte Menge an Google-Cloud-Ressourcen. Zur Nutzung der Dienste ist ein gültiges Rechnungskonto erforderlich, das **mit den Projekten verknüpft** wird. Auch für die Nutzung der APIs der **Google Maps Platform** ist ein Rechnungskonto nötig.

💳 Rechnungskonto

⬇ wird verknüpft mit

📦 Projekt 1

📦 Projekt 2

📦 Projekt N

#### Ablauf: Rechnungskonto erstellen und verknüpfen

**1\. Erstellen**Hauptmenü → Billing → Manage Billing Accounts

**2\. Projekt auswählen**Das zu verknüpfende Projekt wählen

**3\. Verknüpfen**Hauptmenü → Billing → «Rechnungskonto verknüpfen»

**4\. Konto wählen**In der Dropdown-Liste das neu erstellte Konto für dieses Projekt

⏸️

#### Abrechnung deaktivieren

Abrechnung → «Kontoverwaltung» → drei Punkte rechts neben dem Projekt → **«Abrechnung deaktivieren»** → erneut bestätigen.

🔒

#### Ein Rechnungskonto schließen

Gleichnamige Schaltfläche auf dem vorherigen Bildschirm, am oberen Rand. Die Kosten für verknüpfte Dienste werden gestoppt und auf das übergeordnete Konto übertragen.

### So erstellen Sie ein Budget

Zunächst muss das Rechnungskonto über die Berechtigungen verfügen: `billing.budgets.create`, `billing.budgets.get` und `billing.budgets.list`.

**1\. Berechtigungen**billing.budgets.create / get / list

**2\. Console → Abrechnung**Den Abrechnungsbereich öffnen

**3\. «Budgets und Benachrichtigungen»**Ein neues Budget erstellen

**4\. (Optional) Export**«Abrechnungsexport» → BigQuery

Die Abrechnung kann auch in eine **BigQuery**\-Datenbank exportiert werden, in der die Daten für die spätere Analyse gesammelt, sortiert und gefiltert werden. Er wird unter «Abrechnungsexport» im Abrechnungsbereich aktiviert.

«Kosten pro Projekt/Label mit SQL analysieren» → **Abrechnungsexport nach BigQuery**. «Benachrichtigen, wenn die Ausgaben einen Schwellenwert erreichen» → **Budget + Benachrichtigungen** (Benachrichtigungen stoppen die Ausgaben nicht von selbst).

### Rollen im Zusammenhang mit der Abrechnung

Die Rolle dem Nutzer/der Gruppe auf Organisationsebene zuweisen: `roles/billing.admin`.

| Rolle | Beschreibung | Ebene |
| --- | --- | --- |
| `roles/billing.creator` | Ersteller von Rechnungskonten | Organisation / Rechnungskonto |
| `roles/billing.admin` | Administrator von Rechnungskonten (**kann keine** Konten erstellen) | Organisation / Rechnungskonto |
| `roles/billing.costsManager` | Kostenmanager des Rechnungskontos | Organisation / Rechnungskonto |
| `roles/billing.viewer` | Betrachter von Rechnungskonten | Organisation / Rechnungskonto |
| `roles/billing.user` | Nutzer des Rechnungskontos | Organisation / Rechnungskonto |
| `roles/billing.projectManager` | Administrator des Rechnungskontos | Organisation, Ordner **oder Projekt** |

Die **ersten 5** Rollen gelten auf Organisations- oder Rechnungskontoebene. Die **letzte** kann auf Organisations-, Ordner- oder Projektebene gelten.

**Rolle vs. Berechtigung.** Nicht verwechseln: **Rolle** → `roles/billing.admin`; **Berechtigung** → `billing.accounts.get`. Berechtigungen werden im Plural definiert (`billing.accounts…`); die Rolle erkennt man am Präfix `roles/`.

### Wann was verwenden

| Wenn in der Aufgabe steht… | Wählen Sie… |
| --- | --- |
| Nach Abteilung/Rechtseinheit gruppieren und Verwaltung delegieren | **Ordner** |
| Eine Richtlinie für das gesamte Unternehmen durchsetzen | **Organisation** (Stammknoten) |
| Steuern, wer Projekte erstellen darf | Rolle **Projektersteller** (Organisation) |
| Ressourcen verschiedener Projekte miteinander verbinden | **Shared VPC** oder **VPC-Peering** |
| Ausgaben mit SQL analysieren | **Abrechnungsexport nach BigQuery** |
| Wer Rechnungskonten erstellen darf | `roles/billing.creator` (`billing.admin` kann es nicht) |
| Ein gelöschtes Projekt wiederherstellen | Innerhalb von **≤ 30 Tagen** über «Resources Pending Deletion» |

### Selbsttest

**Eine IAM-Richtlinie wird auf einen Ordner und eine andere auf das untergeordnete Projekt vergeben. Welche Richtlinie gilt effektiv für eine VM des Projekts?**

Die **Vereinigung** der Richtlinie der Ressource, der des Projekts und der vom Ordner und der Organisation geerbten. Die Vererbung ist transitiv und verläuft nur abwärts durch die Hierarchie.
**Eine Abteilung braucht Autonomie bei der Verwaltung ihrer Projekte, aber das Unternehmen will gemeinsame Richtlinien beibehalten. Welche Ressource verwenden Sie?**

Einen **Ordner** pro Abteilung: Er erlaubt die Delegation von Verwaltungsrechten und dient als Vererbungspunkt für IAM- und Organisationsrichtlinien.
**Ein Projekt wurde vor 10 Tagen versehentlich gelöscht. Kann es wiederhergestellt werden?**

Ja, bis zu **30 Tage** über IAM → Manage Resources → Resources Pending Deletion. Danach nicht mehr.
**Welche Rolle braucht ein Nutzer, der Rechnungskonten erstellen muss, und welche kann das NICHT?**

`roles/billing.creator` erstellt Konten; `roles/billing.admin` verwaltet sie, **kann sie aber nicht erstellen**.
**Ein Prüfer muss die Hierarchie durchsuchen und die IAM-Richtlinie sehen können, aber nicht die Projektressourcen. Welche einfache Rolle passt?**

**Browser**: Lesezugriff zum Navigieren in der Hierarchie (einschließlich Ordner, Organisation und IAM-Richtlinie), ohne die Ressourcen zu sehen.

02

## Cloud IAM, SSO, Audit Logs und Dienstkonten

Wer was auf welcher Ressource tun darf: Rollen- und Mitgliedstypen, Synchronisierung mit dem Unternehmensverzeichnis, Audit und Verwaltung von Anwendungsidentitäten. Wiederkehrendes Thema in der PCA-Prüfung.

### Cloud IAM: Verwaltung von Zugriff und Identität

Ermöglicht das Erstellen und Verwalten von Berechtigungen für Google-Cloud-Ressourcen. **Vereinheitlicht die Zugriffssteuerung** für die GCP-Dienste in einem einzigen System und bietet einen konsistenten Satz von Operationen. Administratoren können festlegen, wer bestimmte Ressourcen nutzen darf, mit voller Kontrolle und Transparenz für eine zentrale Verwaltung.

*Eine IAM-Richtlinie bindet Mitglieder an Rollen für eine bestimmte Ressource der Hierarchie.*

**Least-Privilege-Prinzip:** bewährte Praxis in Cloud IAM → die **notwendigen und ausreichenden** Berechtigungen für die Aufgaben im Unternehmen vergeben. Heißt es «nur das Nötigste» oder «unerwünschten Zugriff vermeiden» → vordefinierte/benutzerdefinierte Rollen auf der niedrigstmöglichen Ebene und für **Gruppen**, nicht für einzelne Nutzer.

### Funktionen oder Rollen in Cloud IAM

Es gibt **drei Arten** von Rollen:

🧱

#### Einfache Rollen

Sie gelten für **alle Dienste** von Google Cloud in einem Projekt und betreffen alle Ressourcen des Projekts. Feste Zugriffsebenen: **Inhaber, Editor und Betrachter**.

Es gibt auch den **Rechnungsadministrator**: verwaltet die Abrechnung und fügt Administratoren hinzu/entfernt sie, ohne Berechtigungen zur Verwaltung der Projektressourcen.

Jedes Projekt kann mehrere Inhaber, Editoren, Betrachter und Rechnungsadministratoren haben.

📋

#### Vordefinierte Rollen

Sie erlauben festzulegen, **wo sie angewendet werden können**. Sie geben Mitgliedern granularen Zugriff auf bestimmte Ressourcen und verhindern unerwünschten Zugriff auf andere.

Sie sind eine **Sammlung von Berechtigungen** mit mehr Detail für bestimmte Dienste.

🧩

#### Benutzerdefinierte Rollen

Sie definieren einen **präzisen Satz von Berechtigungen**.

Beispiel: Einem Compute-Engine-Operator erlauben, Instanzen **ein- und auszuschalten**, aber **nicht zu ändern**.

| Rollentyp | Granularität | Wer pflegt sie | Wann verwenden |
| --- | --- | --- | --- |
| **Einfach** | Grob (ganzes Projekt) | Google | Tests/kleine Umgebungen; in Produktion vermeiden |
| **Vordefiniert** | Fein, pro Dienst | Google | Standardoption für Least Privilege |
| **Benutzerdefiniert** | Exakt (Sie wählen die Berechtigungen) | Sie | Wenn keine vordefinierte passt |

### IAM-Mitglieder

Wer was in den GCP-Ressourcen tun darf. Es gibt **5 Arten** von Mitgliedern:

👤

#### Google-Konto

Jede Person, die mit GCP interagiert. Es kann jede mit Google verknüpfte E-Mail-Adresse sein (gmail.com oder andere Domains).

👥

#### Google-Gruppen

Benannte Sammlung von Google-Konten und Dienstkonten (service accounts); jede Gruppe hat eine eindeutige E-Mail-Adresse. Nützlich, um eine Richtlinie auf eine Sammlung von Nutzern anzuwenden. **Bewährte Praxis von Google** und des Least Privilege.

🌐

#### Google-Workspace-Domains

Sie stehen für den Internet-Domainnamen der Organisation. Beim Anlegen eines neuen Nutzers wird ein Konto mit dieser Domain verknüpft.

🪪

#### Cloud-Identity-Domains

Ermöglicht die Verwaltung von Nutzern in Gruppen über die Google-Admin-Konsole, bezahlt oder erhält aber nicht die Collaboration-Produkte von Google Workspace.

🤖

#### Dienstkonten (service accounts)

Gehört der **Anwendung**, nicht einer Einzelperson. Beim Ausführen von Code wird dieses Konto angegeben. Es können beliebig viele erstellt werden, um die logischen Komponenten der Anwendung abzubilden.

**Hinweis:** Mit Cloud IAM können Nutzer oder Gruppen **nicht erstellt oder verwaltet** werden (das erfolgt mit Cloud Identity / Google Workspace).

**Gruppen:** «viele Nutzer mit denselben Berechtigungen» oder «häufiger Personalwechsel» → die Rolle einer **Google-Gruppe** zuweisen und die Gruppenmitgliedschaft verwalten.

#### gcloud-Befehle für IAM

\# Copiar un rol de IAM a un proyecto diferente
gcloud iam roles copy --source <rol-existente> --destination=<role-id> --dest-project=<dest-project-id>

\# Actualizar un rol de IAM
gcloud iam roles update <roles/role> --project=<project-id> --permissions=permission1,permission2

\# Crear un rol personalizado de IAM
gcloud iam roles create <custom-role> --project=<project\_id> --title=<role-name> --description=<role description> --permissions=permission1,permission2

**Erweiterung (allgemeines Wissen, nicht im Originaldokument):** **Workload Identity Federation** erlaubt externen Workloads (AWS, Azure, GitHub Actions, OIDC/SAML) den Zugriff auf GCP mit kurzlebigen Anmeldedaten, **ohne Dienstkontoschlüssel zu erstellen oder herunterzuladen**. Für die Prüfung: «herunterladbare SA-Schlüssel vermeiden» → Workload Identity Federation (außerhalb von GCP) oder das an die Ressource angehängte Dienstkonto / Workload Identity in GKE (innerhalb von GCP).

### Anderes Unternehmensverzeichnis? Google Cloud Directory Sync (GCDS)

Um das Nutzerverzeichnis mit GCP zu synchronisieren, wird **Google Cloud Directory Sync** verwendet, wobei dieselben Anmeldedaten beibehalten werden. Es bietet eine **geplante unidirektionale Synchronisierung**: In GCP vorgenommene Änderungen **wirken sich nicht** auf den Active-Directory- oder LDAP-Baum aus.

### Single Sign-On (SSO)

GCP bietet Single Sign-On. Ist der Nutzer, der sich bei Google anmelden will, im System registriert, gewährt Google ihm Zugriff; andernfalls fragt es nach den Zugangsdaten. Dadurch lässt sich der **Zugriff auf GCP widerrufen**.

-   SSO entspricht einer Authentifizierung per **Föderation über SAML 2.0**: die effektivste und sicherste Methode, Nutzer in Cloud Identity bereitzustellen.
-   Mit **Cloud Identity** kann SAML SSO eingerichtet werden.
-   Wird SAML2 nicht unterstützt, empfiehlt sich eine Drittanbieterlösung (**ADFS, Ping oder Okta**).

*Oben: Bereitstellung mit GCDS. Unten: föderierte Authentifizierung (SSO) über SAML 2.0.*

| Bedarf | Lösung |
| --- | --- |
| Nutzer/Gruppen aus AD oder LDAP nach Google kopieren | **GCDS** (unidirektional, geplant) |
| Nutzer sollen ihre Unternehmensanmeldedaten verwenden | **SSO per SAML-2.0-Föderation** mit Cloud Identity |
| Der IdP unterstützt SAML 2.0 nicht | Drittanbieterlösung: **ADFS, Ping oder Okta** |
| GCP-Zugriff beim Ausscheiden eines Mitarbeiters widerrufen | Den Nutzer im IdP/Verzeichnis entfernen (SSO gibt dies weiter) |

«Das Unternehmen hat bereits AD und will Nutzer nicht doppelt verwalten» → **GCDS** (Sync) + **SAML SSO** (Authentifizierung). GCDS synchronisiert **nicht** zurück nach AD.

### Google Cloud Audit Logs (Audit-Protokolle)

Sie beantworten «**Wer hat was, wo und wann getan?**» bei Google-Cloud-Ressourcen. Sie helfen Sicherheits-, Audit- und Compliance-Teams. Sie bieten dieselbe Transparenz über administrative Aktivitäten und Datenzugriffe wie in lokalen Umgebungen und helfen dem Google-Cloud-Support, Probleme Ihres Kontos zu beheben.

#### Arten von Audit-Protokollen

| Typ | Was sie enthalten | Beispiel / Hinweise |
| --- | --- | --- |
| **Administratoraktivität** | API-Aufrufe und andere Aktionen, die die **die Konfiguration oder Metadaten** von Ressourcen ändern. | Wenn Nutzer VM-Instanzen oder IAM-Berechtigungen erstellen. |
| **Datenzugriff** | API-Aufrufe, die **Konfiguration oder Metadaten lesen**, sowie nutzergesteuerte Aufrufe, die nutzereigene Daten erstellen, ändern oder lesen. | Lesezugriffe auf Daten und Metadaten. |
| **Systemereignisse** | GCP-Aktionen, die **die Konfiguration** von Ressourcen ändern. | Sie werden von **Google-Systemen** erzeugt; sie werden nicht durch eine direkte Nutzeraktion ausgelöst. |
| **Richtlinie verweigert** | Wird protokolliert, wenn ein GCP-Dienst einem Nutzer oder Dienstkonto den **Zugriff verweigert**, weil eine Sicherheitsrichtlinie verletzt wird. | Die Richtlinien werden durch **VPC Service Controls** bestimmt, die diese Protokolle an Cloud Logging senden. Sie werden standardmäßig erzeugt und der **Speicher wird berechnet**. Sie **können nicht deaktiviert werden**, aber mit **Ausschlussfiltern** lässt sich verhindern, dass sie übertragen und gespeichert werden. |

🔎

#### Wo man sie sieht

GCP-Console → Bereich «Operations» → **Logging**.

📊

#### Vereinfachte Ansicht

Tab **«Aktivität»** auf der GCP-Seite.

«Wer hat die VM gelöscht / eine IAM-Berechtigung geändert» → **Admin Activity**. «Wer hat Daten eines Buckets/einer Tabelle gelesen» → **Data Access**. «Zugriff durch VPC Service Controls verweigert» → **Policy Denied** (nicht deaktivierbar; mit Filtern ausschließen).

### Verwaltung von Dienstkonten (Service Account)

Sie stellen eine **Identität für Server-zu-Server-Interaktionen** bereit. Sie werden über eine E-Mail-Adresse identifiziert.

#### Arten von Dienstkonten

🛠️

#### Vom Nutzer erstellt

Es werden so viele erstellt wie nötig und beliebigen VM-Instanzen zugewiesen.

Vordefinierte Rollen

⚙️

#### Standard

Werden automatisch pro Projekt erstellt, mit automatisch generiertem Namen und E-Mail-Adresse und der **Editor-Rolle**. Z. B.: Dienstkonto von Compute Engine oder App Engine.

Einfache und vordefinierte (roles/editor)

🏭

#### Von Google verwaltet

Sie führen interne Google-Prozesse in Ihrem Namen aus. Z. B.: einen Cloud-Run-Container mit Zugriff auf beliebige Pub/Sub-Themen ausführen. Sie werden auf der Seite «Dienstkonten» **nicht aufgelistet**.

Einfache (roles/editor)

Die Rollen von Dienstkonten können Gruppen oder Nutzern zugewiesen werden.

| Art des Dienstkontos | Berechtigungen | Auf der Seite sichtbar? |
| --- | --- | --- |
| Vom Nutzer erstellt | Vordefinierte Rollen | Ja |
| Standard | Einfache und vordefinierte Rollen (roles/editor) | Ja |
| Von Google verwaltet | Einfache Rollen (roles/editor) | Nein |

Die Standardkonten erhalten `roles/editor`, eine sehr weit gefasste Rolle. Erstellen Sie für die Produktion eigene Dienstkonten mit minimalen vordefinierten Rollen.

#### Wie authentifizieren sie sich? Mit Schlüsseln

☁️

#### Von GCP verwaltete Schlüssel

-   **Können nicht heruntergeladen werden**.
-   Werden automatisch rotiert, spätestens nach **2 Wochen**.

📥

#### Vom Nutzer verwaltete Schlüssel

-   Der Nutzer erstellt und rotiert die Schlüssel.
-   **Können heruntergeladen werden**.
-   Der Nutzer ist **allein verantwortlich** für Verwaltung und Sicherheit.

Betont die Aufgabe «Sicherheit der Anmeldedaten» → bevorzugen Sie **von GCP verwaltete** Schlüssel (nicht herunterladbar, automatische Rotation) oder besser **Workload Identity Federation** (Erweiterung) ohne Schlüssel. Herunterladbare Schlüssel sind das Risiko.

#### Ein gelöschtes Dienstkonto wiederherstellen

Sie können bei versehentlichem Löschen gelöscht und wiederhergestellt werden, wenn sie **beide** Kriterien erfüllen:

⏳

#### Weniger als 30 Tage

Es wurde vor weniger als 30 Tagen gelöscht. Danach wird es endgültig entfernt.

🔤

#### Ohne gleichnamiges Konto

Es existiert kein anderes Dienstkonto mit demselben Namen. Stimmt es mit dem neuen überein, kann das ursprüngliche nicht wiederhergestellt werden.

Zur Wiederherstellung muss die **numerische ID** angegeben werden (21 Ziffern, identifiziert das Konto eindeutig). Beispiel: Wird ein Konto gelöscht und ein weiteres mit demselben Namen erstellt, hat das zweite eine völlig andere numerische ID.

**1\. Log-Explorer**Cloud Logging → Logs Explorer

**2\. Abfrage**`resource.type="service_account" resource.labels.email_id="SERVICE_ACCOUNT_EMAIL" "DeleteServiceAccount"`

**3\. Numerische ID finden**Die 21-stellige ID im Log-Eintrag suchen

**4\. gcloud ausführen**`gcloud beta iam service-accounts undelete <ACCOUNT_ID>`

\# Consulta del Explorador de registros
resource.type="service\_account" resource.labels.email\_id="SERVICE\_ACCOUNT\_EMAIL" "DeleteServiceAccount"

\# Recuperar la cuenta de servicio (ID numérico de 21 dígitos)
gcloud beta iam service-accounts undelete <ACCOUNT\_ID>

### Organization Policy und Governance Erweiterung

**Erweiterung (allgemeines Prüfungswissen, nicht im Originaldokument):** **Organization Policy Service** wendet vererbbare _Einschränkungen_ (constraints) in der Hierarchie an, z. B. erlaubte Regionen beschränken, die Erstellung von Dienstkontoschlüsseln oder externen IPs für VMs untersagen. Ergänzt IAM: IAM = wer; Organization Policy = was für alle erlaubt ist, selbst für Inhaber.

### Wann was verwenden

| Wenn in der Aufgabe steht… | Wählen Sie… |
| --- | --- |
| Minimale Berechtigungen für einen bestimmten Dienst | **Vordefinierte** Rolle |
| Keine vordefinierte Rolle passt (z. B. nur VMs ein-/ausschalten) | **Benutzerdefinierte** Rolle |
| Berechtigungen für viele Personen vergeben | **Google-Gruppe** |
| Identität für eine Anwendung/VM | **Dienstkonto** |
| AD/LDAP mit Google synchronisieren | **GCDS** |
| Login mit Unternehmensanmeldedaten | **SSO SAML 2.0** |
| Prüfen, wer die Konfiguration geändert hat | Audit Logs **Admin Activity** |
| Sicherheit von Dienstkontoschlüsseln | **Von GCP verwaltete** Schlüssel / Workload Identity Federation |

### Selbsttest

**Ein Betriebsteam soll Compute-Engine-VMs ein- und ausschalten, aber nicht ändern können. Keine vordefinierte Rolle erlaubt genau das. Was tun Sie?**

Eine **benutzerdefinierte Rolle** nur mit den Berechtigungen zum Ein-/Ausschalten erstellen (`gcloud iam roles create …`) und einer Google-**Gruppe** zuweisen.
**Das Unternehmen hat ein On-Premises-Active-Directory und möchte, dass Mitarbeiter ihre bestehenden Anmeldedaten in GCP nutzen, ohne dass Änderungen in Google das AD verändern. Lösung?**

**GCDS** (geplante unidirektionale Synchronisierung aus AD/LDAP) plus **SSO mit SAML-2.0-Föderation** in Cloud Identity. Unterstützt der IdP kein SAML2: ADFS, Ping oder Okta.
**Sie müssen wissen, wer letzte Woche eine VM-Instanz erstellt und wer eine IAM-Berechtigung geändert hat. Welches Log prüfen Sie?**

**Audit-Protokolle zur Administratoraktivität** (Admin Activity), in Logging unter «Operations».
**Ein Dienstkonto wurde vor 12 Tagen versehentlich gelöscht und danach ein weiteres mit demselben Namen erstellt. Können Sie das ursprüngliche wiederherstellen?**

**Nein**: Obwohl es innerhalb der 30 Tage liegt, existiert ein anderes Konto mit demselben Namen. Die Wiederherstellung erfordert < 30 Tage **und** kein gleichnamiges Konto; außerdem wird die numerische ID (21 Ziffern) benötigt.
**Eine Anwendung außerhalb von GCP muss auf Cloud Storage zugreifen. Das Sicherheitsteam verbietet das Herunterladen von Dienstkontoschlüsseln. Was empfehlen Sie?**

**Workload Identity Federation** (Erweiterung): kurzlebige Anmeldedaten per Föderation mit dem externen Identitätsanbieter, ohne herunterladbare, vom Nutzer verwaltete Schlüssel.

03

## Speicherressourcen

Block (Festplatten), Datei (Filestore) und Objekt (Cloud Storage): Zu wissen, was man wählt und wie man Daten dorthin bringt, ist fast sicher eine Prüfungsfrage.

**Datenbanken** speichern ebenfalls Daten, aber entscheidend ist hier die Zugriffssoftware (Kapitel 04). Hier geht es um "einfachen" Speicher, ohne Rücksicht auf die Struktur einer Datenbank.

🧱

#### Block

Persistent Disk, Hyperdisk, lokale SSD.

-   Direkt an eine VM / GKE angebunden
-   Hohe Leistung

📁

#### Datei

Filestore (NAS).

-   Über das Netzwerk geteiltes Dateisystem

🪣

#### Objekt

Cloud Storage (Buckets).

-   Beliebige Datenmengen
-   Globaler Zugriff per API

### Persistenter Datenträger (Persistent Disk)

**Block**speicher mit hoher Leistung, direkt an einzelne Instanzen von **Compute Engine** oder **GKE** angebunden. HDD- oder SSD-Datenträger mit einer maximalen Kapazität von bis zu **64 TB**.

📈

#### Skalierung ohne Ausfall

Speicher ohne Ausfallzeit hinzufügen.

🔒

#### Automatische Verschlüsselung

Datensicherheit standardmäßig.

👥

#### Multi-Reader

Teilt Daten zwischen mehreren Instanzen, ohne Kosten oder Gruppenleistung zu beeinträchtigen.

🔌

#### Unabhängige Volumes

Sie liegen nicht am selben Ort wie die Instanz: Sie können getrennt oder verschoben werden und die Daten bleiben erhalten, auch wenn die VM gelöscht wird.

Die Leistung des Persistent Disk **skaliert automatisch mit der Größe**: Sie können bestehende Datenträger vergrößern oder einer Instanz weitere Datenträger hinzufügen, um Leistungs- und Platzanforderungen zu erfüllen.

#### Datenträgertypen

| Typ | Medium | Wofür |
| --- | --- | --- |
| `pd-standard` | Standard-HDD | Big Data und große sequenzielle Workloads. |
| `pd-balanced` | SSD | Gleicht Leistung und Kosten aus. Standardmäßige Unternehmensanwendungen. **Bester Preis pro GB**. |
| `pd-ssd` | SSD | Scale-out-Analysen, Datenbanken und persistenter Cache. Leistungsempfindliche Workloads. |
| `pd-extreme` | SSD | Durchgängig hohe Leistung, wahlfreier Zugriff und Massenverarbeitung. High-End-Datenbanken (SAP HANA, Oracle). Erlaubt das **Bereitstellen der gewünschten IOPS**. |

Leistungs-/Kostenleiter: **standard (HDD) → balanced → ssd → extreme**. "Bester Preis pro GB / Standard-Unternehmensanwendungen" → `pd-balanced`. "SAP HANA / Oracle, bereitgestellte IOPS" → `pd-extreme` (oder Hyperdisk Extreme, siehe unten).

#### Kompatibilität mit Maschinentypen

#### Zonal: "Standard"-Typen

Die ersten Typen der Liste (die Quelle sagt "die ersten 4"; standard, balanced und ssd) werden von **allen** Maschinentypen unterstützt.

#### pd-extreme (zonal)

-   n2-standard mit 64 oder mehr vCPUs
-   n2-highmem-64 und n2-highmem-80
-   m1-megamem-06
-   m2-ultramem-208 und m2-ultramem-416

#### Regionale Datenträger

Unterstützte Maschinentypen: **N1, N2, N2D, E2**.

#### Größenänderung

-   Der Datenträger kann **vergrößert werden, sobald die VM ausgeschaltet ist** (laut Quelle).
-   Die Größe kann sowohl **angehängt** an eine VM als auch **nicht angehängt** geändert werden.
-   Die Größe kann nur **erhöht** werden (nie verringert).

#### Snapshots (Schnappschüsse)

**Datenträger in Benutzung**kann an eine laufende VM angehängt sein

**Inkrementeller Snapshot**kopiert nur die Änderungen

**Gespeichert**mehrere Kopien, mehrere Standorte, automatische Prüfsummen

**Wiederherstellen**auf einen neuen Datenträger

**Hyperdisk** (Erweiterung; nicht im Originaldokument): die Datenträgerfamilie der **neuen Generation**. `pd-*` gibt es weiterhin, aber die Leistung (IOPS/Durchsatz) von Hyperdisk wird **unabhängig von der Größe** konfiguriert.

| Hyperdisk Aktualisierung | Kernidee |
| --- | --- |
| **Balanced** | Für die meisten empfohlen: Unternehmensanwendungen, Boot-Datenträger, Postgres/MySQL. Bis zu 160 000 IOPS / 2 400 MiB/s. |
| **Balanced High Availability** | Repliziert in **2 Zonen**, RPO 0. |
| **Extreme** | Bis zu 350 000 IOPS. SAP HANA, anspruchsvolle SQL-Server-/Oracle-Systeme. |
| **Throughput** | Scale-out-Analytik, Hadoop/Spark/Kafka, "kalte" Daten. IOPS ergeben sich aus dem Durchsatz. |
| **ML** | HPC/KI: massives Lesen desselben Volumes durch bis zu 2 500 Instanzen. |

### Lokale SSD (flüchtiger Hochleistungsspeicher)

Datenträger, die **physisch an den Server** der Instanz angeschlossen sind: höhere Leistung, sehr hohe IOPS und niedrige Latenz im Vergleich zu anderen Blockoptionen. Daten werden mit einem **flüchtigen Verschlüsselungsschlüssel** verschlüsselt. Die Daten bleiben nur bestehen, bis die Instanz angehalten oder gelöscht wird.

💽

#### 375 GB

Größe jedes lokalen SSD-Datenträgers.

🗃️

#### Bis zu 24 Partitionen

Insgesamt **9 TB** pro Instanz.

🧩

#### Logisches Volume

Mehrere lokale SSDs können formatiert und als ein einziges logisches Volume eingebunden werden.

#### ✅ Die Daten bleiben JA erhalten

-   Neustart des Gast-Betriebssystems.
-   Instanz mit Live-Migration, die Host-Wartung durchläuft.
-   Hostfehler (laut Liste der Quelle, "wenn das Hostsystem einen Hostfehler erfährt").

#### ❌ Die Daten bleiben NICHT erhalten

-   Herunterfahren des Gast-Betriebssystems oder erzwungenes Anhalten der Instanz.
-   **Preemptible**\-Instanz, die unterbrochen wird.
-   Instanz, die so konfiguriert ist, dass sie bei Host-Wartungsereignissen **angehalten** wird.
-   Fehler des Hostsystems (die Quelle führt ihn auch hier auf).
-   Falsch konfigurierte lokale SSD, die nicht mehr erreichbar ist.
-   Die Abrechnung des Projekts wird deaktiviert.

Die Quelle nennt "Hostfehler" in **beiden** Listen (bleibt erhalten / bleibt nicht erhalten). Argumentieren Sie in der Prüfung mit der sicheren Regel: Lokale SSD = **flüchtig**, speichern Sie darauf nichts, was Sie nicht neu erzeugen können.

**Einsatzzwecke:** temporärer Speicher für _Media Rendering_, Datenanalyse, Cache und Verarbeitungsplatz.

"Maximale IOPS / minimale Latenz, temporäre Daten oder Cache" → **lokale SSD**. "Die Daten müssen die VM überleben" → Persistent Disk.

### Cloud Storage (Objektspeicher)

Objekte in **Buckets**, für Unternehmen jeder Größe. Speichert beliebige Datenmengen und ruft sie jederzeit ab. Die **API ist standardmäßig aktiviert**.

#### Bucket-Namen

#### 🌍 Global eindeutig

Eindeutiger Name in ganz Google Cloud.

#### 🔤 Zeichen

Nur Kleinbuchstaben, Zahlen und Sonderzeichen.

#### 🔚 Anfang und Ende

Müssen mit einem Buchstaben oder einer Zahl beginnen und enden.

#### Standorttypen

*Mehr geografische Abdeckung = mehr Redundanz/Verfügbarkeit; eine einzelne Region = geringere lokale Latenz.*

#### Zugriffssteuerung

#### 🎯 Einheitlich (uniform bucket-level access)

Einheitlicher Zugriff auf alle Objekte über **ausschließlich Berechtigungen auf Bucket-Ebene (IAM)**.

#### 🔬 Feingranular (fine-grained)

Zugriff pro einzelnem Objekt mit **ACL** (die Quelle schreibt "LCA") **zusätzlich** zu IAM auf Bucket-Ebene.

"Berechtigungen einfach und konsistent halten und prüfen" → **einheitlicher** Zugriff (IAM). "Unterschiedliche Berechtigungen pro Objekt" → **feingranular** (ACL).

#### Cloud-Shell-Befehle

Die Quelle verwendet `gsutil`. Heute wird **`gcloud storage`** empfohlen; `gsutil` ist Legacy und wird nach März 2027 nicht mehr in der gcloud CLI enthalten sein (nur noch über PyPI).

| Operation | Quelle (`gsutil`, Legacy) | Aktuell (`gcloud storage`) |
| --- | --- | --- |
| Bucket erstellen (Standardwerte) | `gsutil mb gs://nombre-bucket` | `gcloud storage buckets create gs://nombre-bucket` |
| Objekte auflisten | `gsutil ls` | `gcloud storage ls` |
| Größe des Buckets | `gsutil du gs://nombre-bucket` | `gcloud storage du gs://nombre-bucket` |
| Bucket samt Inhalt löschen | `gsutil rm -r gs://nombre-bucket` | `gcloud storage rm -r gs://nombre-bucket` |
| Kopieren (hoch-/herunterladen) | `gsutil cp` | `gcloud storage cp` |

\# Crear bucket con valores personalizados (fuente, gsutil)
gsutil mb -p <id-proyecto> -c <clase-storage> -l <localizacion> -b on gs://nombre-bucket
\# -b on = tipo de control de acceso (uniforme)

\# Equivalente actual (ampliación: nombres de flags de gcloud storage)
gcloud storage buckets create gs://nombre-bucket \\
  --project=<id-proyecto> --default-storage-class=<clase-storage> \\
  --location=<localizacion> --uniform-bucket-level-access

#### Cloud Storage FUSE (gcsfuse)

**FUSE**FileSystem in Userspace

**Open-Source-Adapter**bindet Buckets als Dateisystem unter Linux oder macOS ein

**Dateisemantik**Apps laden Objekte mit Standardoperationen hoch/herunter

**Wo**überall mit Konnektivität zu Cloud Storage

Cloud Storage FUSE ist im Backend **kein** NFS- oder CIFS-Dateisystem. Brauchen Sie ein echtes NAS mit POSIX/NFS-Semantik → Filestore.

### Speicherklassen

Von "heiß" bis "kalt": Je kälter, desto niedriger die Speicherkosten, aber desto **längere Mindestdauer** (früheres Löschen = Gebühr für vorzeitiges Löschen).

**Standard**0 Tage · aktive Daten

**Nearline**30 Tage · ~1×/Monat

**Coldline**90 Tage · ~1×/Quartal

**Archive**365 Tage · ≤1×/Jahr

| Klasse | Mindestdauer | Typischer Zugriff | Einsatzzwecke |
| --- | --- | --- | --- |
| **Standard** | — | Häufig ("aktive" Daten) oder kurze Zeiträume; weltweiter Zugriff | Webinhalte, Videostreaming, interaktive Workloads, Daten für mobile Apps und Videospiele, Binär-/Objektdaten, unstrukturierte Daten. |
| **Nearline** | 30 Tage | Selten, im Durchschnitt einmal pro Monat | Backups, Multimedia-Inhalte, Datenarchivierung, Disaster Recovery. Etwas geringere Verfügbarkeit als Standard. |
| **Coldline** | 90 Tage | Höchstens einmal pro Quartal | Daten einmal pro Quartal lesen oder ändern, Backups. |
| **Archive** | 365 Tage | Mindestens einmal pro Jahr | Am langlebigsten und günstigsten: kalte Daten oder Backups, Disaster Recovery. |

#### Gemeinsame Merkmale aller Klassen

-   Unbegrenzter Speicher, **keine Mindestobjektgröße**
-   Weltweiter Zugriff und Standorte auf der ganzen Welt

-   Niedrige Latenz
-   Jährliche Langlebigkeit von **99,999999999 %** (11 Neunen)

-   Geografische Redundanz, wenn die Daten in Dual-Region oder Multi-Region liegen

#### Die Klasse ändern

-   Das Ändern der Standardklasse des Buckets **betrifft nur den Bucket und neue Objekte**; bereits gespeicherte behalten ihre Klasse.
-   Um bestehende zu ändern: sie aus Cloud Shell neu schreiben.

\# Fuente (gsutil)
gsutil rewrite -s <clase-storage> gs://nombre-bucket/objeto
gsutil rewrite -s <clase-storage> gs://nombre-bucket/\*\*   \# todos los objetos del bucket

\# Equivalente actual (ampliación)
gcloud storage objects update --storage-class=<clase-storage> gs://nombre-bucket/\*\*

**Zusätzliche Klassen (Legacy, nicht über die Console konfigurierbar):** Multi-Regional Storage (= Standard, nur für Multi-Region oder Dual-Region), Regional Storage (= Standard, nur für Regionen) und Durable Reduced Availability (DRA).

### Autoclass

Verschiebt jedes Objekt automatisch in die passende Klasse gemäß seinem **Zugriffsmuster**: Daten ohne Zugriff wechseln in kalte Klassen (Einsparung), Daten, auf die zugegriffen wird, kehren zu Standard zurück (optimiert künftige Zugriffe). Bei aktiviertem Autoclass gibt es **keine Gebühren für vorzeitiges Löschen, Abruf oder Transaktionen beim Klassenwechsel**.

**Neues / neu geschriebenes Objekt**beginnt immer in **Standard**, auch wenn die Anfrage eine andere Klasse angibt

**Ohne Zugriff**wechselt in kältere Klassen

**Lesen (GET)**kehrt zu **Standard** zurück

Details der Übergänge (verifiziert): Standard → **Nearline** nach 30 Tagen ohne Zugriff → **Coldline** nach 90 → **Archive** nach 365. Die Endklasse ist konfigurierbar (standardmäßig Nearline oder Archive). Es gibt eine **Verwaltungsgebühr pro Objekt**. Objekte mit **weniger als 128 KiB werden nicht verwaltet** (die Quelle nennt 128 KB und das Datum 6. März 2023).

"Unvorhersehbare/unbekannte Zugriffsmuster und ich will ohne manuelle Regeln sparen" → **Autoclass**. "Bekanntes, stabiles Muster (z. B. nach 90 Tagen löschen)" → **Lifecycle**.

### Lebenszyklus, Versionierung, Verschlüsselung, Aufbewahrung und Soft Delete

#### Lifecycle (Lebenszyklus)

-   Wird im Tab **"Lebenszyklus (Lifecycle)"** des Buckets durch Erstellen einer Regel konfiguriert. Änderungen können **24 Stunden** bis zur Anwendung dauern.
-   Jede Konfiguration enthält einen Satz von Regeln mit diesen Aktionen:

#### Delete

Löscht das Objekt, wenn es alle Bedingungen erfüllt. **Gelöschte Objekte können nicht wiederhergestellt werden.**

#### SetStorageClass

Ändert die Klasse des Objekts, wenn es die Bedingungen erfüllt.

#### AbortIncompleteMultipartUpload

Bricht unvollständige Multipart-Uploads ab und löscht deren Teile.

Priorität zwischen Regeln: Die Aktion **Delete** hat Vorrang vor jeder **SetStorageClass**; bei Klassenwechseln gewinnt der in die Klasse mit dem **niedrigsten Preis**.

\# Fuente: solo admite ficheros JSON
gsutil lifecycle set <path-json-file.json> gs://mybucket

\# Equivalente actual (ampliación)
gcloud storage buckets update gs://mybucket --lifecycle-file=<path-json-file.json>

Um die Wirkung des Lifecycle auf einzelne Objekte zu **überwachen**: **Zugriffsprotokolle** und die **Metadaten zur Ablaufzeit** (_Expiration time_).

#### Versionierung (Object Versioning)

-   Wird pro Bucket aktiviert, um frühere Versionen eines Objekts aufzubewahren.
-   **Schützt nicht** die Daten, wenn der gesamte Bucket gelöscht wird.
-   **Erhöht die Speicherkosten**: wird mit Lifecycle abgemildert (die Klasse von Objekten ändern, die älter als X Tage sind, Objekte vor einem Datum löschen, nur die X neuesten Versionen behalten).

#### Verschlüsselung

#### CMEK

**Customer-Managed Encryption Keys**: Sie erstellen und verwalten Ihre Schlüssel über **Cloud KMS**.

#### CSEK

**Customer-Supplied Encryption Keys**: Sie erstellen und verwalten Ihre Schlüssel selbst; sie werden in der **boto**\-Konfiguration festgelegt.

#### HTTP-Statuscodes

**2xx**erfolgreiche Anfragen

**3xx**erfordern Weiterleitung

**4xx / 5xx**fehlgeschlagene oder fehlerhafte Anfragen

#### Aufbewahrungsrichtlinien und Sperre (unveränderlicher Speicher)

**Aufbewahrungsrichtlinie**Objekte werden nur gelöscht/ersetzt, wenn ihr Alter den Zeitraum überschreitet

**Rückwirkend**gilt für bestehende und neue Objekte

**Sperre (Lock)**die Richtlinie kann nicht mehr gelöscht und ihr Zeitraum nicht mehr verkürzt werden

"Regulatorische Compliance / WORM / niemand, nicht einmal ein Admin, darf vor X Jahren löschen" → **Aufbewahrungsrichtlinie + Sperre**. Die Sperre ist **unumkehrbar**.

#### Soft Delete (vorläufiges Löschen)

Im **März 2024** eingeführt, gilt für neue und bestehende Buckets mit einem Standardschutz von **7 Tagen**. Kann auf **7 bis 90 Tage** konfiguriert oder vollständig deaktiviert werden.

**Sie löschen das Objekt**

**Status "soft deleted"**im Bucket unsichtbar, außer beim Auflisten/Wiederherstellen

**Aufbewahrung**kann nicht geändert werden; die Metadaten der neuesten Version werden geschützt

**Ende des Zeitraums**endgültiges Löschen

### Filestore (Dateispeicher)

**Vollständig verwalteter, leistungsstarker** Dateispeicher vom Typ **NAS** (netzwerkgebunden).

| Stufe | Kapazität | Hinweise |
| --- | --- | --- |
| **Standard / BASIC\_HDD** (HDD) | 1 bis 64 TB |  |
| **Premium / BASIC\_SSD** (SSD) | 2,5 bis 64 TB |  |
| **ENTERPRISE** | 1 bis 10 TB | Geschäftskritische Anwendungen (SAP). **Regionale** Verfügbarkeit. Erfordert die Beantragung und Genehmigung einer Enterprise-Kontingenterhöhung (Anfangskontingent 0). |
| **HIGH\_SCALE\_SSD** | 10 bis 100 TB | Höchste Leistung (SSD für massive Skalierung). |

"Lift-and-Shift einer App, die ein von mehreren VMs gemeinsam genutztes NFS-Dateisystem braucht" → **Filestore**. Nicht mit Cloud Storage FUSE verwechseln.

### Cloud Storage for Firebase

📸

#### Leistungsstarker, einfacher und kostengünstiger Objektspeicher

Für die Skalierung von Google gebaut, gedacht für **App-Entwickler**, die **nutzergenerierte Inhalte** (Fotos, Videos) speichern und ausliefern.

### Wie Daten nach Cloud Storage kommen

*Volumen und verfügbare Bandbreite entscheiden über die Methode.*

#### Übertragungstools (Console, JSON API, Befehlszeile)

Sie laden Daten direkt von einem Rechner nach Cloud Storage hoch; sie dienen für kleine Übertragungen bis zu einigen Terabyte. Maximal **5 TB pro Datei**; bei größeren Dateien eine andere Option. Laut der in der Quelle zitierten Dokumentation ist die CLI für Übertragungen von **weniger als 1 TB** aus den eigenen Räumen oder aus einer anderen Cloud-Storage-Region empfehlenswert.

| Operation | Quelle (`gsutil`) | Aktuell (`gcloud storage`, Erweiterung) |
| --- | --- | --- |
| Ein Verzeichnis synchronisieren | `gsutil rsync <dir-local> gs://mybucket/folder` | `gcloud storage rsync <dir-local> gs://mybucket/folder` |
| Hochladen | `gsutil cp <dir-local> gs://mybucket/folder` | `gcloud storage cp ...` |
| Bestehende nicht überschreiben | `gsutil cp -n gs://my-bucket/*.txt .` | `gcloud storage cp --no-clobber ...` |
| Paralleles Kopieren (Multi-Thread/Multi-Process) | `gsutil -m cp -r <directory> gs://mybucket` | `gcloud storage cp -r ...` (parallelisiert standardmäßig) |
| Verschieben | `gsutil mv <dir-local> gs://mybucket` (oder umgekehrt) | `gcloud storage mv ...` |
| Präfix umbenennen | `gsutil mv gs://mybucket/oldprefix gs://mybucket/newprefix` | `gcloud storage mv ...` |

#### Parallele zusammengesetzte Uploads (parallel composite uploads)

Strategie für große Dateien: Die Datei wird in **bis zu 32 Fragmente** aufgeteilt. Ideal, wenn Netzwerk- und Datenträgergeschwindigkeit die begrenzenden Faktoren sind.

#### Hinweise

-   **Standard** verwenden: Andere Klassen haben Gebühren für vorzeitiges Löschen (die temporären Fragmente werden gelöscht).
-   **Nicht** in Buckets mit **Aufbewahrungsrichtlinie** verwenden.
-   Sind standardmäßig **deaktiviert**.

#### Parameter von `gsutil cp`

-   `parallel_composite_upload_threshold`: Mindestgesamtgröße der Datei für einen zusammengesetzten Upload.
-   `parallel_composite_upload_component_size`: maximale Größe jedes temporären Objekts.

Leistungsdiagnose: `gsutil perfdiag`.

#### Storage Transfer Service (Speicherübertragungsdienst)

Sichere, kostengünstige Übertragungen von **On-Premises** oder anderen Clouds (**AWS S3 und Azure**). Einschränkungen:

#### < 1000 Millionen

Dateien pro Übertragung ("weniger als eine Milliarde").

#### ≤ 100 Agents

pro Übertragungsprojekt.

#### \> 1 Mbps

Bandbreitenlimit über 1 Mbps.

#### Transfer Appliance

**Physisches** Gerät zur Migration großer Datenmengen, wenn **nicht viel Bandbreite** vorhanden ist: sichere und schnelle Übertragung. Zwei Versionen: **TA40 (40 TB)** und **TA300 (300 TB)**. Empfohlen ab Volumen von **10 TB oder mehr**.

Die Quelle gibt an, dass `gsutil` und Storage Transfer Service gute Optionen zum Kopieren von On-Premises oder von einem anderen Cloud-Anbieter sind.

#### BigQuery Data Transfer Service

Automatisiert die Datenübertragung **nach BigQuery** geplant und verwaltet: Nach der Konfiguration der Übertragung lädt er die Daten automatisch und in der festgelegten Häufigkeit.

### Welchen Speicher wähle ich?

Was müssen Sie speichern?

⬇

🧱 Datenträger für eine VM? → **BLOCK**

📁 Gemeinsames Dateisystem (NFS)? → **DATEI**

🪣 Objekte/Blobs per API, unbegrenzte Skalierung? → **OBJEKT**

⬇

Daten müssen erhalten bleiben → **PD / Hyperdisk**  
Temporär, max. IOPS → **lokale SSD**

**Filestore**  
(BASIC, ENTERPRISE, HIGH\_SCALE)

**Cloud Storage**  
\+ Klasse / Autoclass

| Szenario | Wählen Sie | Warum |
| --- | --- | --- |
| Boot-Datenträger / Datenbank auf einer VM | Persistent Disk (`pd-balanced` / `pd-ssd`) oder Hyperdisk Balanced | Block, persistent, vergrößerbar. |
| SAP HANA / Oracle mit bereitgestellten IOPS | `pd-extreme` / Hyperdisk Extreme | Konfigurierbare IOPS. |
| Cache, Rendering, temporärer Verarbeitungsplatz | Lokale SSD (375 GB × bis zu 24 = 9 TB) | Minimale Latenz; flüchtig. |
| Mehrere VMs lesen denselben Datenträger | Persistent Disk im Multi-Reader-Modus | Keine Auswirkung auf Kosten/Leistung. |
| Gemeinsamer NFS-Ordner (NAS) | Filestore | Verwaltetes Dateisystem. |
| Webinhalte, Video, Backups, unstrukturierte Daten, Nutzerfotos | Cloud Storage (oder Firebase Storage für Apps) | Objekte, unbegrenzte Skalierung, globaler Zugriff. |
| Monatliche / vierteljährliche / jährliche Backups | Nearline / Coldline / Archive | Je nach Zugriffshäufigkeit und Mindestdauer. |
| Unvorhersehbarer Zugriff | Autoclass | Wechselt die Klasse automatisch. |
| Regulatorische Unveränderlichkeit | Aufbewahrung + Sperre | Kann nicht verkürzt oder gelöscht werden. |
| Einen Bucket als Ordner unter Linux/macOS einbinden | Cloud Storage FUSE | Dateisemantik über Objekten (kein NFS). |

**Schnellregeln:** (1) Block ≠ Objekt: Ein PD wird nur an VM/GKE angehängt; auf Cloud Storage greift man per API zu. (2) Daten, die das Ende der VM überleben müssen → niemals lokale SSD. (3) ≥ 10 TB und wenig Bandbreite → Transfer Appliance. (4) Von AWS S3/Azure → Storage Transfer Service. (5) Geplantes Laden nach BigQuery → BigQuery Data Transfer Service. (6) Backups/DR → Nearline oder kältere Klassen je nach Häufigkeit.

### Selbsttest

**Eine Video-Rendering-App braucht die geringstmögliche Latenz für Zwischendateien, die bei jedem Job neu erzeugt werden. Welcher Speicher?**

**Lokale SSD**: sehr hohe IOPS und niedrige Latenz, physisch am Host (375 GB pro Datenträger, bis zu 24 = 9 TB). Sie ist flüchtig, aber die Zwischendateien lassen sich neu erzeugen. Ein Persistent Disk wäre langsamer und unnötig.
**Ein Unternehmen lädt 400 TB aus seinem Rechenzentrum über eine 100-Mbps-Leitung hoch und muss sie bald migrieren. Empfohlene Option?**

**Transfer Appliance** (TA300, 300 TB; empfohlen ab 10 TB und bei wenig Bandbreite). Gsutil oder Storage Transfer Service würden wegen der Bandbreite zu lange dauern. Je nach Volumen mit mehr als einer Einheit.
**Eine Vorschrift verlangt, dass Protokolle 7 Jahre lang nicht gelöscht werden können, auch nicht von einem Administrator. Was konfigurieren Sie am Bucket?**

Eine **Aufbewahrungsrichtlinie** von 7 Jahren und sie **sperren** (Lock). Einmal gesperrt, kann sie weder gelöscht noch ihr Zeitraum verkürzt werden. Sie gilt rückwirkend für bestehende und neue Objekte.
**Die Objekte eines Buckets haben unvorhersehbare Zugriffsmuster, und Sie wollen weder Regeln verwalten noch Gebühren für vorzeitiges Löschen zahlen. Was tun Sie?**

**Autoclass** aktivieren: Objekte beginnen in Standard, wechseln bei Nichtzugriff in kalte Klassen und kehren beim Lesen zu Standard zurück. Es gibt keine Gebühren für vorzeitiges Löschen oder Abruf (wohl aber eine Verwaltungsgebühr pro Objekt; Objekte < 128 KiB werden nicht verwaltet).
**Mehrere Linux-VMs müssen für eine Legacy-App ein verwaltetes NFS-Dateisystem teilen. Welcher Dienst?**

**Filestore** (NAS). Cloud Storage FUSE bindet Buckets ein, ist im Backend aber **kein** NFS/CIFS; ein Persistent Disk ist Blockspeicher, kein gemeinsames Netzwerkdateisystem (außer im schreibgeschützten Multi-Reader-Modus).

04

## Datenbanken in Google Cloud

Verwaltete Dienste für Daten, die nicht in Buckets liegen: die richtige Wahl zwischen Cloud SQL, Spanner, Bigtable, Firestore, Memorystore und BigQuery ist eine der häufigsten Entscheidungen der PCA-Prüfung.

Datenbanken dienen als Struktur für Daten, die nicht in Buckets gespeichert werden. GCP bietet für jeden Workload-Typ einen **verwalteten** Dienst.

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

Dokumente, Schlüssel-Wert.

FirestoreCloud Bigtable

### Bare-Metal-Lösung für Oracle

**Relationale** Datenbank zur Migration von Oracle-Workloads nach GCP per **Lift-and-Shift**. Zuverlässige, zertifizierte, sichere, leistungsstarke und vollständig verwaltete Infrastruktur in einem Netzwerk mit niedriger Latenz.

#### Wird verwendet für

-   Alte Anwendungen (Legacy).
-   Auflösung von Rechenzentren.

#### Kernidee

Oracle wird nicht neu entworfen: Es wird unverändert übernommen, ohne Refactoring.

### Cloud SQL

**Vollständig verwalteter** Datenbankdienst zum Einrichten, Warten und Verwalten relationaler Datenbanken in GCP. Gute Option für Datenbanken, die auf **einem einzelnen Server** laufen; der Nutzer wählt Maschinen- und Datenträgertyp.

🐬

#### MySQL

Versionen 5.6, **5.7 (Standard)** und 8.0.

🐘

#### PostgreSQL

Versionen 9.6, 10, 11, 12, **13 (Standard)** und 14.

🪟

#### SQL Server

Versionen 2017 und 2019 (Web, Express, Enterprise und Standard).

#### Fähigkeiten und Grenzen (vertikale Skalierung)

#### 96

CPU-Kerne

#### 624+ GB

RAM

#### 40 000

IOPS

#### 30 TB

Speicher

-   Automatische Datenverschlüsselung.
-   Nahtlose **vertikale** Skalierbarkeit bei wachsenden Daten.
-   Lesereplikate und regionsübergreifende Unterstützung.

**Wird verwendet für:** ERPCRME-Commerce und WebSaaS-Anwendungen

Verbindung zu einer Datenbank:

\# Conectar a una instancia de Cloud SQL
gcloud sql connect <mi\_instancia> --user=root

#### Was ist eine Cloud-SQL-Instanz?

Jede Cloud-SQL-Instanz läuft auf einer Google-Cloud-Instanz (VM). Die Datenbank wird auf einem **Persistent Disk** gespeichert, und eine **statische IP-Adresse** sorgt für eine dauerhafte Verbindung zwischen Anwendung und Instanz.

*HA: Standby-VM in einer anderen Zone, gleiche Region und identische Konfiguration. Lesereplikate skalieren Lesezugriffe.*

#### Hochverfügbarkeit (HA)

Die **HA**\-Option stellt eine Standby-VM in einer **anderen Zone** mit identischer Konfiguration wie das Original bereit. Bei der Konfiguration können Sie eine primäre und eine sekundäre Zone wählen.

-   Standardzonen: `ANY` bei der primären Zone und `ANY` (abweichend von der primären) bei der sekundären.
-   Werden primäre und sekundäre Zone angegeben, müssen sie **verschieden** sein.
-   Beim Aktivieren von HA wird eine zweite Instanz benötigt, die als **Failover replica** in der **gleichen Region**, aber in einer **anderen Zone** konfiguriert ist.

#### Backups und Wiederherstellung

Cloud SQL ermöglicht automatisierte Backups und die **Wiederherstellung zu einem bestimmten Zeitpunkt** (Point-in-time recovery, PITR). Für PITR müssen in der Instanz aktiviert sein:

**1\. Automatische Backups**automatic backup

**2\. Binärprotokoll**binary log (binary registry)

**3\. PITR**Wiederherstellung zu einem bestimmten Zeitpunkt

#### SQL Server über mehrere Zonen

In Cloud SQL lassen sich MS-SQL-Server-Instanzen erstellen. Für eine Hochverfügbarkeitslösung über mehrere Zonen muss verwendet werden:

-   Windows Server Failover Clustering.
-   SQL Server AlwaysOn Availability Groups.

Heißt es «relationale Datenbank in **nur einer Region**, MySQL/PostgreSQL/SQL Server, minimale Änderung» → **Cloud SQL**. HA = Failover replica in **einer anderen Zone derselben Region**; Schutz vor Regionsausfall = regionsübergreifende Replik. PITR erfordert automatische Backups + Binärprotokoll.

### Cloud Spanner

Vollständig verwaltete **relationale** Datenbank mit **unbegrenzter Skalierung**, **starker Konsistenz** und einer Verfügbarkeit von bis zu **99,999 %**. Unterstützt **horizontale** Skalierbarkeit über Regionen hinweg.

#### Leistung

-   Bis zu **2000 QPS** pro Knoten.
-   Shardet (Sharding) automatisch nach Anzahl der Anfragen und Datengröße.

#### Sicherheit

-   Daten werden im Ruhezustand und bei der Übertragung verschlüsselt.
-   In Cloud Identity für Nutzerkonten in Anwendungen integriert.
-   Cloud Identity + IAM steuern die Berechtigungen für Spanner-Ressourcen.

#### Wird verwendet für

-   Videospiele.
-   Globales Finanzregister.
-   Lieferkette / Bestände.
-   Logistikanwendungen, die präzise Informationen benötigen.

«Globale Transaktionen», «starke Multi-Region-Konsistenz», «relationale horizontale Skalierung», «99,999 %» → **Cloud Spanner**. Cloud SQL skaliert nur vertikal.

### Cloud Bigtable

Skalierbare, vollständig verwaltete **NoSQL**\-Datenbank vom Typ **Schlüssel-Wert** für große analytische und operative Workloads, mit einer Verfügbarkeit von bis zu **99,999 %**.

-   Skaliert auf **Milliarden von Zeilen** und **Tausende von Spalten**: Terabytes bis hin zu Petabytes.
-   Ideal für große Datenmengen mit einem einzigen Schlüssel und sehr niedriger Latenz.
-   Hoher Lese- und Schreibdurchsatz mit einer Latenz von **unter 10 ms**.
-   Lässt sich in Big-Data-Tools integrieren: **Hadoop, Dataflow und Dataproc**.
-   Interaktion über die Befehlszeile mit `cbt`.

\# Herramienta de línea de comandos de Bigtable
cbt ls

**Einsatzgebiete:** FinanzdatenanalyseIoTMarketingdatenGraphdatenZeitreihen

#### Unterstützte Datentypen

Behandelt **alle Daten als rohe Byte-Strings**. Versucht den Typ nur zu bestimmen, wenn Operationen inkrementiert werden sollen: Dann muss es eine **64-Bit-Ganzzahl** sein, codiert als **8-Byte-Big-Endian-Wert**.

#### Visualisierung und Betrieb

Bigtable kann **nicht** direkt mit Data Studio verwendet werden; der einzige Weg führt über BigQuery:

**Bigtable → Data Studio**❌ nicht direkt

**Bigtable → BigQuery → Data Studio**✅ richtig

Um den **Betriebsaufwand zu minimieren**, einen **Multi-Cluster** in der Bigtable-Instanz erstellen und die **Bigtable-Replikation** zur Synchronisierung der Cluster nutzen.

„Millionen IoT-Ereignisse / Zeitreihen / Latenz < 10 ms / einzelner Schlüssel“ → **Bigtable**. „Hohe Verfügbarkeit bei geringem Wartungsaufwand“ → Instanz mit mehreren Clustern und Replikation.

### Firestore

Früher bekannt als **Cloud Datastore**. **NoSQL-Dokumentdatenbank**, **serverless** und vollständig verwaltet, mit automatischer Skalierung, hoher Leistung und einfacher Anwendungsentwicklung.

**Einsatzgebiete:** Mobile, Web- und IoT-AppsEchtzeit-SynchronisierungOffline-Synchronisierung

-   Bietet einen **Emulator**, der die Produktionsumgebung lokal nachbildet. Nützlich zum lokalen Entwickeln und Testen.
-   Fehlende Indizes müssen neu erstellt werden:

\# Crear índices a partir de un fichero YAML
gcloud datastore indexes create <index-file.yaml>

Firestore Best Practice: Verwende **Batch-Operationen** statt einzelner Operationen für Lesen, Schreiben und Löschen: Sie führen mehrere Operationen mit demselben Overhead wie eine einzelne aus.

### Memorystore

Verwalteter Dienst für **Redis** und **Memcached**: Daten im **Arbeitsspeicher** auf anpassbaren Knoten. Hohe Verfügbarkeit, **SLA von 99,9 %** und sichere Datenbanklösung.

#### Kapazität

-   Instanzskalierung bis zu **300 GB**.
-   Bis zu **12 Gbps** Netzwerkdurchsatz.

#### Wird verwendet für

-   Caching.
-   Videospiele und Spiele-Bestenlisten.
-   Chats in sozialen Netzwerken oder News-Feeds.

#### Memorystore für Memcached: Dienstebenen

| Stufe | Kosten | Kapazität |
| --- | --- | --- |
| **Shared** (Standard) | Kostenlos | Cache nach „Best Effort“ |
| **Dedicated** | Pro GB und Stunde Cachegröße | Feste Kapazität, exklusiv der Anwendung zugewiesen |

Cache-Muster: das Ergebnis unter **einem einzigen Schlüssel** speichern, damit Abfragen aus dem Cache und nicht direkt aus der Datenbank bedient werden. Empfohlen werden die **Dedicated-Ebene** und ein Schlüssel, der aus dem **Hash der Abfrage** gebildet wird.

„Leselast der Datenbank reduzieren“, „Cache“, „Latenz im Submillisekundenbereich“, „Spiele-Bestenlisten“ → **Memorystore**.

### Firebase

**NoSQL**\-Datenbank mit **Echtzeit**\-Synchronisierung, die Daten als **JSON-Dokumente** speichert. Ermöglicht das Speichern, Synchronisieren und Abfragen von App-Daten im globalen Maßstab. **Serverless**\-Architektur.

**Einsatzgebiete:** Chat- und Messaging-AppsAnzeigenoptimierung nach NutzerverhaltenMobile Anmeldungen

#### Weitere NoSQL-Datenbanken in GCP

#### MongoDB Atlas

Globaler Cloud-Datenbankdienst für moderne Anwendungen.

#### Google Cloud Partners

Verwaltete Lösungen von Open-Source-Partnern: MongoDB, Datastax, Redis Labs und Neo4j.

### BigQuery

Vollständig verwaltetes, **serverless** **Enterprise Data Warehouse** mit integriertem maschinellem Lernen. Ermöglicht SQL-Abfragen über große Datenmengen ohne Infrastrukturverwaltung: **Terabytes in Sekunden und Petabytes in Minuten**. Trennt die Verarbeitungs-Engine vom Speicher (mehr Flexibilität). Ausgelegte jährliche Langlebigkeit von **99,999999999 % (11 Neunen)**.

\# BigQuery usa su propia CLI: bq (no gcloud)
bq head <dataset.tabla>
bq query --dry-run 'SELECT ...'

#### Vordefinierte IAM-Rollen

| Rolle | Erlaubt |
| --- | --- |
| `dataViewer` | Projekte und Tabellen auflisten; Tabellendaten und Metadaten abrufen. Erlaubt Abfragen (Query). |
| `dataEditor` | Wie dataViewer + Tabellen und Datasets erstellen und ändern. |
| `dataOwner` | Ähnlich wie dataEditor, aber zusätzlich Datasets erstellen, ändern und löschen. |
| `metadataViewer` | Tabellen, Projekte und Datasets auflisten. |
| `user` | Projekte und Tabellen auflisten, Metadaten ansehen, Datasets erstellen und Jobs erstellen. |
| `jobUser` | Projekte auflisten sowie Jobs und Abfragen (Queries) erstellen. |
| `admin` | Alle Operationen auf BigQuery-Ressourcen. |

#### Kosten und Best Practices

-   Abgerechnet werden die **gespeicherten Informationen** und die bei Abfragen **gescannten Daten**.
-   Um Mehrkosten zu vermeiden, Abfragen so optimieren, dass sie nur die benötigten Informationen zurückgeben.
-   Um die Struktur oder ein Datenbeispiel zu sehen: **Vorschau** (Preview) oder `bq head` (ohne Abfragekosten).
-   `--dry-run` liefert eine Schätzung der gelesenen Bytes, falls die Abfrage ausgeführt würde.

Nie `SELECT *` verwenden, um eine Tabelle „anzusehen“: Nutze Preview, `bq head` oder `--dry-run`.

#### Datenladen, Views und Partitionen

-   Ladeformate: **CSV, JSON, Avro, ORC und Parquet**.
-   Laden lokaler Dateien: Limit von **10 MB** oder **16.000 Zeilen**; um es zu überschreiten, die Befehlszeile verwenden.
-   Zum Erstellen einer View ist die Berechtigung `bigquery.datasets.create` erforderlich.
-   Zum Erstellen partitionierter Tabellen sind erforderlich: `bigquery.tables.create`, `bigquery.tables.updateData` und `bigquery.tables.getData` (um auf die Daten zuzugreifen, die du in die Tabelle schreibst).
-   **Datenablauf**: eine nach Datum/Zeit partitionierte Tabelle mit Ablaufwert erstellen; läuft die Partition ab, werden die Daten gelöscht.

#### Audit ohne Offenlegung von PII

Prüfer dürfen keine PII-Daten in den Admin-Aktivitätsprotokollen sehen. Es gibt ein Dashboard mit Zugriff auf die historischen BigQuery-Protokolle und auf Anfrage auf die Admin-Aktivitätsprotokolle von Cloud Logging. Lösung: den **Export von Logging nach BigQuery aktivieren** und **ACLs und Views** verwenden, um die mit dem Prüfer geteilten Daten einzugrenzen.

#### Workflow für Echtzeitanalysen

**Cloud Pub/Sub**erfasst die Sensordaten

**Dataflow**Datenanalyse

**BigQuery**speichert die Ergebnisse

#### BigQuery Data Transfer Service

Spezialisierter Dienst zum Laden von Daten aus anderen Cloud-Diensten wie **Google Ads** und **Google Ads Managers**, außerdem aus anderen Cloud-Speicherdiensten wie **AWS S3**. Ermöglicht die Planung der Automatisierung und Verwaltung wiederkehrender Ladevorgänge von AWS S3 nach BigQuery. Erforderliche Berechtigungen:

-   `bigquery.transfers.update`
-   `bigquery.datasets.update`

„SQL-Analyse über Petabytes, serverless, Data Warehouse, BI“ → **BigQuery**. „Wiederkehrende Ladevorgänge aus SaaS/AWS S3 ohne Code“ → **Data Transfer Service**. „Sensor-Streaming zur Analytik“ → Pub/Sub → Dataflow → BigQuery.

### Welchen Datenbanktyp sollte ich verwenden?

*Vereinfachter Entscheidungsbaum: den Fragen von oben nach unten folgen.*

#### OLTP

On-Line Transaction Processing: **Cloud SQL** und **Cloud Spanner**.

#### OLAP

On-Line Analytical Processing: **BigQuery**.

#### NoSQL

**Firestore** und **Cloud Bigtable**.

#### Vergleichstabelle

| Dienst | Typ | Skalierung | Konsistenz / Verfügbarkeit | Anwendungsfälle |
| --- | --- | --- | --- | --- |
| **Bare Metal (Oracle)** | Relational | Dedizierte Hardware | Verwaltet, Netzwerk mit niedriger Latenz | Legacy-Apps, Rechenzentrumsauflösung |
| **Cloud SQL** | Relational (OLTP) | Vertikal: 96 vCPU, 624+ GB RAM, 30 TB, 40.000 IOPS; Lesereplikate | HA mit Failover-Replikat in einer anderen Zone | ERP, CRM, E-Commerce/Web, SaaS |
| **Cloud Spanner** | Relational (OLTP) | Unbegrenzt horizontal, Multi-Region; 2000 QPS/Knoten | Starke Konsistenz; 99,999 % | Videospiele, globales Finanzregister, Inventare, Logistik |
| **Cloud Bigtable** | NoSQL Schlüssel-Wert | Milliarden von Zeilen; TB–PB | < 10 ms; 99,999 % | Finanzwesen, IoT, Marketing, Graphen, Zeitreihen |
| **Firestore** | NoSQL-Dokumente | Autoskalierung, serverless | Echtzeit- und Offline-Synchronisierung | Mobile Apps, Web, IoT |
| **Firebase** | NoSQL-JSON in Echtzeit | Global, serverless | Echtzeit-Synchronisierung | Chat, Anzeigen, mobiler Login |
| **Memorystore** | In-Memory-Cache (Redis/Memcached) | Bis 300 GB; 12 Gbps | SLA 99,9 % | Cache, Bestenlisten, Feeds, Chats |
| **BigQuery** | Analytik (OLAP, Data Warehouse) | TB in Sekunden, PB in Minuten; serverless | Langlebigkeit 11 Neunen | BI, Analytik, ML, Echtzeitanalysen |

### Erweiterungen Neu

Diese Dienste kommen im Originaldokument nicht vor; sie gehören zum allgemeinen PCA-Prüfungswissen (in diesem Leitfaden nicht per MCP verifiziert).

Erweiterung

#### AlloyDB for PostgreSQL

PostgreSQL-kompatible, verwaltete Hochleistungsdatenbank für anspruchsvolle transaktionale und analytische Workloads. Alternative zu Cloud SQL für PostgreSQL, wenn mehr Leistung und Verfügbarkeit benötigt werden.

Erweiterung

#### Datastream

Serverless-Dienst für **CDC** (Change Data Capture) und Replikation nahezu in Echtzeit aus operativen Datenbanken (z. B. Oracle, MySQL, PostgreSQL) nach BigQuery oder Cloud Storage.

Erweiterung

#### Database Migration Service (DMS)

Migration von Datenbanken zu Cloud SQL oder AlloyDB mit minimaler Ausfallzeit (kontinuierliche Migration). Ideal für „On-Premises-MySQL/PostgreSQL mit minimalem Ausfall migrieren“.

**Quelle**On-Premises-DB / andere Cloud

**DMS**kontinuierliche Migration

**Cloud SQL / AlloyDB**verwaltetes Ziel

**Datastream**CDC → BigQuery

### Wann was verwenden (Prüfungsregeln)

| Wenn in der Aufgabe steht… | Wählen Sie |
| --- | --- |
| Globale Transaktionen, starke Konsistenz, relationale horizontale Skalierung | Cloud Spanner |
| Bestehende MySQL/PostgreSQL/SQL-Server-Anwendung, ein einzelner Server, minimale Änderungen | Cloud SQL |
| Oracle unverändert migrieren, Rechenzentrum auflösen | Bare Metal Solution |
| IoT, Zeitreihen, niedrige Latenz < 10 ms, Petabytes pro Schlüssel | Bigtable |
| Mobile/Web-App, Dokumente, Offline-/Echtzeit-Synchronisierung | Firestore / Firebase |
| Cache, Datenbanklast reduzieren, Spiele-Bestenlisten | Memorystore |
| Data Warehouse, analytisches SQL über PB, serverless | BigQuery |
| DB mit minimalem Ausfall migrieren / Änderungen nach BigQuery replizieren | DMS / Datastream |

Typische Falle: Cloud SQL für „globale Skalierung mit Konsistenz“ wählen. Cloud SQL skaliert vertikal und lebt in einer Region; dafür ist Spanner da. Und Bigtable ist **nicht** relational-transaktional und verbindet sich auch nicht direkt mit Data Studio.

### Selbsttest

**Ein Finanzunternehmen benötigt ein konsistentes relationales Transaktionsregister über mehrere Regionen hinweg mit 99,999 % Verfügbarkeit. Welcher Dienst?**

**Cloud Spanner**: relational, starke Konsistenz, horizontale Skalierung über Regionen hinweg und bis zu 99,999 %. Cloud SQL skaliert nur vertikal.
**Millionen von IoT-Sensoren senden Zeitreihen mit einer Latenz < 10 ms, und die Analysten wollen sie in Data Studio sehen. Welche Architektur?**

In **Bigtable** speichern und **Bigtable → BigQuery → Data Studio** verbinden, da Data Studio nicht direkt mit Bigtable verbindet.
**Du möchtest die Wiederherstellung zu einem bestimmten Zeitpunkt für eine Cloud-SQL-Instanz aktivieren. Was musst du einschalten?**

**Automatische Sicherungen** und **Binärprotokollierung**. Ohne beides gibt es kein PITR.
**Du musst die BigQuery-Kosten senken und vor der Ausführung wissen, wie viele Daten eine Abfrage scannen wird.**

`bq query --dry-run` verwenden (schätzt die gelesenen Bytes) und nur die benötigten Spalten abfragen; für Beispieldaten Preview oder `bq head` nutzen.
**Eine Web-App führt ständig dieselben aufwendigen Abfragen an die Datenbank aus. Wie lässt sich die Last verringern?**

**Memorystore** (Memcached Dedicated-Ebene oder Redis) als Cache verwenden, mit einem Schlüssel, der aus dem **Hash der Abfrage** erzeugt wird.

05

## Netzwerkressourcen

VPC, Firewall, Load Balancing, DNS, CDN, Hybridkonnektivität und Perimetersicherheit: die wichtigsten Ressourcen, damit alles Übrige funktioniert, und ein in der PCA-Prüfung sehr häufig abgefragter Block.

Es ist ein komplexes Thema, aber innerhalb von GCP einfach bereitzustellen. Kapitelübersicht:

🧱

#### Basis

VPC, Subnetze, Firewall, Shared VPC, VPC Peering, IAP.

⚖️

#### Bereitstellung

Cloud Load Balancing, Cloud CDN, Cloud DNS, Traffic Director.

🔗

#### Hybrid

Peering, Interconnect, Cloud VPN, Cloud Router, NCC.

🛡️

#### Sicherheit

Cloud IDS, Cloud Armor, VPC Service Controls, Cloud NAT.

### Cloud IDS — Intrusion Detection System

🕵️

#### Cloud-Intrusion-Detection-System

Verwalteter Dienst, der hilft, bestimmte **Malware, Spyware, Command-and-Control-Angriffe** und andere netzwerkbasierte Bedrohungen zu erkennen.

Funktioniert durch den Aufbau eines **verbundenen Netzwerks mit duplizierten VMs** (gespiegelter Traffic).

### Cloud DNS

**Globaler, ausfallsicherer und leistungsstarker** DNS-Dienst (Domain Name System), der deine Domainnamen kosteneffizient im globalen DNS veröffentlicht. Es ist eine verteilte, hierarchische Datenbank, in der sich IP-Adressen und andere Daten speichern und per Name abrufen lassen. Du veröffentlichst Zonen und Einträge **ohne den Aufwand, eigene DNS-Server und -Software zu betreiben**.

🌍

#### Öffentliche Zone

Sichtbar für das **öffentliche Internet**.

🔒

#### Private Zone (verwaltet)

Nur sichtbar aus **einem oder mehreren VPC-Netzwerken**, die du angibst.

„Interne Namen nur innerhalb der VPC auflösen“ → **private Zone**. „Die Domain der Website im Internet veröffentlichen“ → **öffentliche Zone**.

### Cloud Load Balancing

Verwalteter, **softwaredefinierter** Dienst, mit dem du GCP-Ressourcen hinter **einer einzigen IP-Adresse** platzieren kannst, die für das VPC-Netzwerk extern oder intern erreichbar ist. Er verteilt den Traffic auf mehrere Instanzen deiner Anwendung und verringert so das Risiko von Leistungsproblemen. Er liefert Inhalte möglichst nah an den Nutzern aus und kann **mehr als eine Million Anfragen pro Sekunde** beantworten.

*Globales Load Balancing: eine einzige Anycast-IP, Backends in mehreren Regionen und eine URL-Zuordnung, die HTTPS-Anfragen an Backend-Dienste oder Buckets weiterleitet.*

#### Load-Balancer-Typen

| Geltungsbereich | Typ | Funktion / Einsatz |
| --- | --- | --- |
| Global | Externer HTTP(S) | Für HTTP(S)-Traffic. Gängigster Load Balancer für eine typische Webanwendung. |
| SSL-Proxy | Reverse-Proxy, der SSL-Traffic aus dem Internet auf VMs deiner VPC verteilt. Gedacht für Traffic, der **nicht HTTP(S)** ist. |
| TCP-Proxy | Reverse-Proxy, der TCP-Traffic aus dem Internet auf VMs der VPC verteilt. Für TCP auf bestimmten bekannten Ports, z. B. SMTP (25). |
| Regional | Regionaler TCP/UDP (extern) | Regionaler **Pass-through**\-Load-Balancer. Verteilt externen Traffic auf VMs derselben Region. |
| Interner HTTP(S) | Proxy-basiert auf Schicht 7; führt Dienste hinter einer **internen IP** aus und skaliert sie. Verteilt HTTP/HTTPS auf Backends in GCE und GKE. |
| Interner TCP/UDP | Regional, aufgebaut auf dem Netzwerkvirtualisierungs-Stack **Andromeda**. Verteilt Traffic auf interne VMs derselben Region in einer VPC. |

🌐

#### Global vs. regional

-   **Global**: Backends in mehreren Regionen, Nutzer greifen über eine einzige **Anycast**\-IP auf dieselben Anwendungen und Inhalte zu; IPv4 und IPv6.
-   **Regional**: Backends in einer Region; nur **IPv4**; nutzt die Netzwerkdienstebene **Standard**.

↔️

#### Intern vs. extern

-   **Intern**: verteilt den Traffic auf Instanzen innerhalb von GCP.
-   **Extern**: verteilt Internet-Traffic auf die VPC; erfordert die Ebene **Premium** der Netzwerkdienstebenen.

#### Weitere Details

-   **IPv6** bei Proxy-Load-Balancern: Global External HTTPS LB, External SSL Proxy LB und External TCP Proxy LB.
-   **URL-Zuordnungen** (bei externen LBs – global, regional und klassisch – und internen): Regelwerk, das eingehende HTTPS-Anfragen an bestimmte Backend-Dienste oder Buckets weiterleitet. Eine minimale URL-Zuordnung erfasst alle Pfade eingehender Anfragen.

#### Entscheidungsbaum: Welcher Load Balancer?

Internet-Traffic (extern) oder intern zur VPC?

⬇

Extern (Premium)

⬇

HTTP(S)?

⬇

Ja → Externer HTTP(S) (global)

Nein → SSL oder TCP mit Backends in mehreren Regionen? → SSL-Proxy / TCP-Proxy (global)

Nein, eine Region, Pass-through → Regionaler TCP/UDP

Intern

⬇

Schicht 7 (HTTP/HTTPS)?

⬇

Ja → Interner HTTP(S)

Nein (TCP/UDP) → Interner TCP/UDP

„Eine einzige IP, Nutzer weltweit, Web“ → **Globaler externer HTTP(S)** (Anycast, Premium). „Nicht-HTTP-Traffic mit SSL-Verschlüsselung“ → **SSL-Proxy**. „SMTP oder anderer bestimmter TCP-Traffic“ → **TCP-Proxy**. „Nur in einer Region / günstiger Tarif“ → regional + Ebene **Standard**. „Microservices mit interner IP“ → **intern**.

Erweiterung Google hat die Produktpalette neu geordnet (Application- und Network-Load-Balancer, extern/intern, regional/global/klassisch sowie Pass-through im Vergleich zu Proxy). Die Einteilung im Dokument bleibt für die Argumentation in der Prüfung gültig; betrachte die genauen Namen wie „Application Load Balancer“ (Schicht 7) und „Network Load Balancer“ (Schicht 4) als moderne Entsprechungen.

### GCP-Netzwerk-Peering-Dienste (Peering)

Auch als _Peering_ bekannt: Verfahren, zwei getrennte Netzwerke zu verbinden, damit sie Traffic austauschen (z. B. GCP-Ressourcen mit dem privaten Netzwerk eines Unternehmens oder Rechenzentrums). Zwei Hauptlösungen:

🔌

#### Direct Peering — direkter Traffic-Austausch

Stellt eine **dedizierte Verbindung** zwischen einem privaten Netzwerk und dem **Edge-Netzwerk von Google** her.

Nur Google Workspace Wird nicht für den Zugriff auf GCP-Compute-Ressourcen verwendet.

🏢

#### Carrier Peering — über Provider

Über einen Dienstanbieter (z. B. **Verizon**). Greift auf Google-Anwendungen für Unternehmensnetzwerkdienste zu, die deine Infrastruktur mit Google verbinden.

-   Höhere Verfügbarkeit und geringere Latenz.
-   Wird häufig aus Sicherheitsgründen eingesetzt, um beim Zugriff auf GCP-Ressourcen nur einen Teil des Netzwerks dem öffentlichen Internet auszusetzen.

Direct/Carrier Peering ist **nicht** dasselbe wie **VPC Peering** (zwischen zwei VPCs, siehe unten) und auch nicht dasselbe wie Interconnect.

### Hybridkonnektivität in Google Cloud

*Drei Wege vom lokalen Netzwerk zur VPC: Dedicated Interconnect (physisch), Partner Interconnect (über Provider) und Cloud VPN (IPsec über das Internet). Cloud Router tauscht Routen per BGP aus.*

#### Cloud Interconnect

Bietet Verbindungen auf **Enterprise-Niveau** zu GCP über Google-Dienste.

🧵

#### Dedicated Interconnect — dedizierte Verbindung

-   **Spezifische physische Verbindung** zwischen Google und deinem lokalen Netzwerk.
-   Überträgt **große Datenmengen**; kann wirtschaftlicher sein, als mehr Bandbreite im öffentlichen Internet zu bezahlen.
-   **SLA 99,99 %** Verfügbarkeit.
-   Standard-Anhangskapazität **10 Gbps**; Maximum **20 Gbps oder 50 Gbps**. Wird zur Lösung von Latenzproblemen eingesetzt.
-   **Disaster Recovery**: Dedicated Interconnect mit **Cloud VPN HA** als Backup verwenden, falls die erste Verbindung ausfällt.

🤝

#### Partner Interconnect — Google Partner Interconnect

-   Konnektivität zwischen deinem lokalen Netzwerk und deiner VPC über einen **unterstützten Dienstanbieter**.
-   Die Anbieter haben bereits physische Verbindungen zum Google-Netzwerk, die sie ihren Kunden anbieten.
-   Nach dem Herstellen der Konnektivität zum Anbieter forderst du dort eine Partner-Interconnect-Verbindung an; sobald sie bereitgestellt ist, leitest du Traffic zwischen deinen Netzwerken über das Netz des Anbieters.

#### Cloud VPN

Netzwerkdienst, der den Traffic zwischen GCP (VPC) und einem anderen Endpunkt über eine **IPsec**\-Verbindung schützt. Ein VPN-Gateway **verschlüsselt** den Traffic zwischen den beiden Netzwerken und das andere **entschlüsselt** ihn; so sind Daten aus dem öffentlichen Internet gesichert, bevor sie GCP erreichen. Außerdem lassen sich zwei Cloud-VPN-Instanzen miteinander verbinden. Erlaubt **ECMP**, solange der Tunnel verfügbar ist.

🧓

#### Klassisches VPN 99,9 %

-   Eine einzige Schnittstelle und eine einzige externe IP.
-   Tunnel mit dynamischem (BGP) oder statischem (routen- oder richtlinienbasiertem) Routing.
-   SLA von **99,9 %**.

Angabe aus dem Original Hinweis: Bestimmte Funktionen sind ab dem **31\. März 2022** nicht mehr verfügbar.

🚀

#### VPN mit Hochverfügbarkeit (HA) 99,99 %

-   Verbindet dein lokales Netzwerk per IPsec sicher mit einer VPC **innerhalb einer einzigen Region**.
-   SLA von **99,99 %** (mit zwei Schnittstellen und zwei externen IPs).

**Grundbausteine für die Bereitstellung eines VPN:** Cloud VPN Gateway · Cloud Router · Peer Gateway.

#### Vergleichstabelle: HA VPN vs. klassisches VPN

| Funktion | VPN mit Hochverfügbarkeit | Klassisches VPN |
| --- | --- | --- |
| SLA | **99,99 %**, wenn mit zwei Schnittstellen und zwei externen IP-Adressen konfiguriert. | **99,9 %**. |
| Erstellung externer IPs und Weiterleitungsregeln | Externe IP-Adressen werden aus einem Pool erstellt; **keine Weiterleitungsregeln erforderlich**. | Externe IP-Adressen und Weiterleitungsregeln müssen erstellt werden. |
| Routing-Optionen | Dynamisches Routing (BGP). | Statisches Routing. Dynamisches Routing (BGP). |
| Zwei Tunnel von einem Cloud-VPN-Gateway zum selben Peering-Gateway | Unterstützt | Nicht unterstützt |
| API-Ressourcen | Ressource `vpn-gateway` | Ressource `target-vpn-gateway` |

#### Wann was verwenden (Hybridkonnektivität)

| Wenn in der Aufgabe steht… | Wählen Sie | Warum |
| --- | --- | --- |
| Große Datenmengen, niedrige Latenz, 99,99 %, eigene physische Verbindung | Dedicated Interconnect | Physische Verbindung Google↔lokales Netzwerk; Anhänge standardmäßig mit 10 Gbps. |
| Verbindung, ohne einen Google-Präsenzpunkt zu erreichen | Partner Interconnect | Erfolgt über einen Anbieter mit bestehender Verbindung zu Google. |
| Schnelle IPsec-Verschlüsselung, geringe Kosten, moderater Traffic | Cloud VPN (HA) | IPsec-Tunnel über das Internet; HA bietet 99,99 %. |
| Backup (DR) für ein Interconnect | Cloud VPN HA | Das Dokument empfiehlt es für den Fall, dass die erste Verbindung ausfällt. |
| Nur Google-Workspace-Apps | Direct Peering | Nicht geeignet für GCP-Compute-Ressourcen. |

**VPN vs. Interconnect:** VPN = verschlüsselt (IPsec) über das **öffentliche Internet**, schnell einzurichten und günstig; Interconnect = **dedizierte/private** Verbindung, mehr Bandbreite und geringere Latenz. Wird mit VPN ein **SLA von 99,99 %** gefordert → **HA VPN** (zwei Schnittstellen und zwei externe IPs), nicht das klassische (99,9 %). Für DR einer Dedicated Interconnect → **Cloud VPN HA**.

Erweiterung Die Verfügbarkeit von 99,99 % bei Interconnect erfordert eine redundante Topologie (mehrere Verbindungen in verschiedenen Verfügbarkeitszonen am Edge / in verschiedenen Metros), keine einzelne Verbindung: Plane immer mit Redundanz. Angabe nicht im Originaldokument enthalten.

### Cloud Router

**Vollständig verteilter und verwalteter** GCP-Dienst, der das **Border Gateway Protocol (BGP)** verwendet; programmiert benutzerdefinierte dynamische Routen und skaliert mit deinem Traffic. Eignet sich für Legacy-Netzwerke und VPCs. Tauscht Routen dynamisch zwischen deiner VPC und deinem lokalen Netzwerk aus: Änderungen bei Präfix und Next Hop werden automatisch propagiert, **ohne statische Routen**.

**Dedicated Interconnect**BGP

**Partner Interconnect**BGP

**HA VPN**BGP

**Router-Appliance**Teil von Network Connectivity Center

Cloud Router kann **SYN-Floods blockieren**. \*Half-Open-Angriff: DDoS-Art, die versucht, einen Server für legitimen Traffic unerreichbar zu machen, indem alle seine Netzwerkressourcen verbraucht werden.

### Cloud VPC — Virtual Private Cloud

Virtuelle Version eines physischen Netzwerks, implementiert innerhalb des Produktionsnetzwerks von Google mittels **Andromeda**. Projekte können mehrere VPC-Netzwerke enthalten. Neue Projekte starten mit einem **default**\-Netzwerk mit je einem Subnetz pro Region. Stellt Netzwerkkonnektivität für GCE, GKE u. a. bereit.

🌍

#### VPC = globale Ressource

Eine VPC umfasst alle Regionen.

📍

#### Subnetz = regionale Ressource

Ein Subnetz kann nur in einer Region erstellt werden (jedes Subnetz gehört zu einer Region). Subnetze derselben VPC sind untereinander verbunden.

🧮

#### IP-Bereich

Jedes Subnetz steuert den IP-Bereich seiner Instanzen. Minimum für einen primären oder sekundären Bereich: **8 IPs (/29)**.

#### Automatischer vs. benutzerdefinierter Modus

🤖

#### VPC im automatischen Modus

Erstellt automatisch Subnetze in **jeder Region**.

🛠️

#### VPC im benutzerdefinierten Modus (custom)

Startet **ohne Subnetze**: volle Kontrolle. Pro Region kann mehr als ein Subnetz erstellt werden.

„Volle Kontrolle über die Adressierung / Überlappungen mit On-Prem vermeiden“ → **Custom-Modus**. Das (automatische) _default_\-Netzwerk ist für die Produktion nicht empfehlenswert.

#### Subnetze

-   **Private Google Access** (privater Zugriff auf Google): ermöglicht VMs mit **nur privater IP**, die öffentliche IP der Google-Dienste und -APIs zu erreichen; der Traffic verlässt das Netz über die Standardroute (`0.0.0.0/0`).
-   Gültige private IPv4-Bereiche (RFC 1918): `10.0.0.0/8` · `172.16.0.0/12` · `192.168.0.0/16`.
-   Der Bereich eines Subnetzes kann **erweitert** werden; das Präfix der neuen Länge muss **kleiner** sein als das ursprüngliche.

\# Expandir el rango IP de una subred
gcloud compute networks subnets expand-ip-range <my-subnet> --region=region --prefix-length=X

Das Dokument schreibt `gcloud compute network subnets …` mit einem Gedankenstrich; die tatsächliche Syntax des Unterbefehls lautet `networks subnets` mit `--region`.

#### Shared VPC (gemeinsame VPC)

Host-Projekt (hostet das gemeinsame VPC-Netzwerk)

⬇ Interne IPs

Dienstprojekt 1

Dienstprojekt 2

Dienstprojekt N

-   Verbindet Ressourcen mehrerer Projekte mit einem gemeinsamen VPC-Netzwerk, damit sie sicher und effizient über interne IPs kommunizieren.
-   Verbindet Projekte **innerhalb derselben Organisation** (im selben oder in verschiedenen Ordnern).
-   Du musst ein **Host-Projekt** festlegen und ihm eines oder mehrere **Dienstprojekte** zuordnen.
-   Nützlich, um **Berechtigungen und Zugriff** auf Ressourcen zu isolieren.

#### VPC Peering

Konnektivität über **interne IPs** zwischen zwei VPC-Netzwerken, unabhängig davon, ob sie im selben Projekt oder derselben Organisation liegen. Der Traffic bleibt im Google-Netzwerk und **wird nicht über das Internet geleitet**.

Dieselbe Organisation, mehrere Projekte, zentrale Netzwerkverwaltung → **Shared VPC**. Zwei unabhängige VPCs (auch aus verschiedenen Organisationen), die über interne IP kommunizieren müssen → **VPC Peering**.

Erweiterung VPC Peering ist **nicht transitiv**: Bei A↔B und B↔C erreicht A nicht C. Außerdem können Subnetze mit überlappenden IP-Bereichen nicht gepeert werden. Allgemeine Prüfungsangabe, nicht im Dokument enthalten.

#### Cloud Firewall — VPC-Firewallregeln

Gelten für ein Projekt und ein bestimmtes Netzwerk. Erlauben oder verweigern Verbindungen zu oder von den VMs entsprechend deiner Konfiguration. Aktivierte Regeln werden immer durchgesetzt und schützen die Instanzen unabhängig von Konfiguration und Betriebssystem, **auch wenn sie nicht gestartet wurden**.

-   Jede Regel gilt für die **eingehende oder ausgehende** Verbindung, aber nicht für beide.
-   Unterstützen IPv4; IPv6 auch in VPCs mit aktiviertem Protokoll. Sie werden in CIDR-Notation angegeben (z. B. `192.168.1.0/24`).
-   Jede Regel enthält IPv4- **oder** IPv6-Bereiche, nicht beides.
-   Aktion: **allow** oder **deny**; sie wirken immer, wenn sie zutreffen.
-   Beim Erstellen der Regel musst du ein VPC-Netzwerk auswählen (die Konfiguration ist daran gebunden), auch wenn sie auf Instanzebene gilt.
-   Fragmentierte TCP-Pakete werden nicht wieder zusammengesetzt: Die Regel gilt nur für das **erste Fragment**, das den TCP-Header enthält.
-   **Netzwerk-Tags (network tags)** und Firewallregeln können zur Segmentierung des Traffics verwendet werden.

#### Maximale Anzahl zustandsbehafteter Verbindungen

| Maschinentyp der Instanz | Maximale Anzahl zustandsbehafteter Verbindungen |
| --- | --- |
| Shared-Core-Maschinen | 130.000 |
| Instanzen mit 1 bis 8 virtuellen CPUs | 130.000 Verbindungen pro vCPU |
| Instanzen mit mehr als 8 virtuellen CPUs | 1.040.000 Verbindungen insgesamt |

#### Standardregeln

| Name | Richtung | Priorität | Quellbereiche | Aktion | Protokoll und Ports | Beschreibung |
| --- | --- | --- | --- | --- | --- | --- |
| `default-allow-internal` | ingress | 65534 | 10.128.0.0/9 | allow | tcp: 0-65535  
udp: 0-65535 | Erlaubt eingehende Verbindungen zu VMs von anderen VMs derselben VPC. |
| `default-allow-ssh` | ingress | 65534 | 0.0.0.0/0 | allow | tcp: 22 | Erlaubt SSH-, SCP- oder SFTP-Verbindungen. |
| `default-allow-rdp` | ingress | 65534 | 0.0.0.0/0 | allow | tcp: 3389 | Erlaubt Microsoft-RDP-Verbindungen. |
| `default-allow-icmp` | ingress | 65535 | 0.0.0.0/0 | allow | icmp | Erlaubt die Nutzung des Tools ping. |

Kleinere Prioritätszahl = **höhere Priorität** (0 ist die höchste). Die Standardregeln (65534/65535) haben die niedrigste Priorität, daher überschreibt jede eigene Regel sie. Jeglicher eingehende Traffic ist implizit verweigert, sofern keine Regel ihn erlaubt.

#### Identity-Aware Proxy — IAP

🪪

#### IAP — globaler Dienst

-   **Zentrale Autorisierungsebene** für Vorgänge, auf die über HTTPS zugegriffen wird.
-   Dient der **TCP-Weiterleitung**: verschlüsselter Tunnel zur Weiterleitung von **SSH-, RDP**\- und anderem Traffic an VMs.
-   Ermöglicht die Verbindung zu Linux-/Windows-Instanzen **ohne externe IP** (SSH/RDP über IAP).
-   Die IAP-Proxys verbinden sich mit der **primären internen IP von nic0** der VM.

„VMs ohne externe IP, ohne Bastion und ohne VPN verwalten“ → **IAP TCP forwarding**.

### Serverless VPC Access — VPC-Zugriff ohne Server

Verbindet Serverless-Umgebungen direkt mit der VPC: **Cloud Run, App Engine und Cloud Functions**. Die Umgebung sendet Anfragen an die VPC mit **internem DNS und internen IPs**.

🙈

#### Vorteil 1

Anfragen an die VPC werden **nie dem Internet ausgesetzt**.

⚡

#### Vorteil 2

Kann eine **geringere Latenz** als das Internet haben.

### VPC Service Controls

*Der VPC-Service-Controls-Perimeter schützt verwaltete Dienste: Der Zugriff erfolgt nur aus dem Unternehmensnetzwerk bzw. dem autorisierten Perimeter.*

-   Mindern das Risiko von **Datendiebstahl (Exfiltration)** bei GCP-Diensten wie **Cloud Storage und BigQuery**.
-   Erstellen **Perimeter**, die Ressourcen und Daten der von dir explizit angegebenen Dienste schützen.
-   Clients innerhalb eines Perimeters mit privatem Zugriff auf die Ressourcen haben keinen Zugriff auf nicht autorisierte Ressourcen außerhalb des Perimeters.
-   Auf die Ressourcen wird nur zugegriffen, solange man sich im Unternehmensnetzwerk befindet.

„Datenexfiltration aus BigQuery/Cloud Storage auch bei gültigen Anmeldedaten verhindern“ → **VPC Service Controls** (IAM allein genügt nicht).

### Cloud CDN — Content Delivery Network

Auch als Content-Delivery-Netzwerk bekannt. Nutzt das **globale Edge-Netzwerk von Google**, um Inhalte näher an den Nutzern auszuliefern und Websites und Anwendungen zu beschleunigen. Funktioniert mit dem **externen HTTP(S)-Load-Balancing**, das Frontend-Ports und -IPs sowie die antwortenden Backends bereitstellt. Die Backends werden auch als **Ursprungsserver** bezeichnet.

#### Instanzgruppe

#### Zonale NEGs

Netzwerk-Endpunktgruppen.

#### Serverless-NEGs

App-Engine-, Cloud-Run- oder Cloud-Functions-Dienste.

#### Internet-NEGs

Für externe Backends.

#### Cloud-Storage-Buckets

#### Best Practices zur Optimierung der Cache-Trefferquote (cache hit ratio)

-   **Statische** Inhalte mit dem Cache-Control-Header (`Cache-Control`) cachen.
-   Nutzerspezifische Inhalte **nicht** cachen.
-   **Benutzerdefinierte Cache-Schlüssel** verwenden, damit Cloud CDN den Cache nicht unnötig fragmentiert: Sie erlauben, beliebige Kombinationen aus Protokoll, Host und Query-String auszulassen oder einzubeziehen.

### Traffic Director

**Verwaltete** Steuerungsebene für Anwendungsnetzwerke. Ermöglicht globale, hochverfügbare Dienste mit erweiterten Anwendungsnetzwerkfunktionen wie **Traffic-Management und Observability**. Unterstützt das **Service Mesh** und andere Muster, z. B. den Betrieb von Microservices in einem globalen Service Mesh.

Erweiterung Traffic Director ist heute Teil von **Cloud Service Mesh** (aktueller Name von Anthos Service Mesh), das die verwaltete Service-Mesh-Steuerungsebene auf Basis von Istio/Envoy bietet. Bei modernen Fragen gilt: „verwaltetes Service Mesh“ → **Cloud Service Mesh**.

### Cloud Armor

Schützt deine Infrastruktur und Anwendungen vor **DDoS-Angriffen auf Schicht 3 oder 4**, volumetrischen Angriffen auf **Schicht 7** und anderen auf Anwendungen gerichteten Angriffen. Nutzt das globale Netzwerk von Google, um Angriffe zu **erkennen und abzufangen** und Traffic mit vom Nutzer konfigurierbaren **Sicherheitsrichtlinien** zu filtern.

🛡️

#### Cloud Armor Managed Protection Plus

Abonnement für verwalteten Anwendungsschutz, das **Cloud Armor WAF** und **DDoS Protection** mit zusätzlichen Diensten und Funktionen kombiniert.

„DDoS / WAF / IPs oder Länder am Load Balancer blockieren“ → **Cloud Armor** (wird den Backend-Diensten des externen LB zugeordnet).

### Cloud NAT

**Verwalteter, verteilter, softwaredefinierter** Dienst zur Netzwerkadressübersetzung. Ermöglicht Ressourcen **ohne externe IP**, **ausgehende** Verbindungen ins Internet aufzubauen.

-   GCE-Instanzen ohne externe IP-Adressen.
-   Private GKE-Cluster.
-   Cloud-Run-Instanzen über Serverless VPC Access.
-   Cloud-Functions-Instanzen über Serverless VPC Access.
-   Instanzen der App-Engine-Standardumgebung über Serverless VPC Access.

„Private VMs, die ohne öffentliche IP und ohne eingehende Verbindungen ins Internet gelangen müssen (Updates)“ → **Cloud NAT**.

### Network Connectivity Center

Konnektivitätsprodukt mit **Hub-and-Spoke**\-Architektur zur Verwaltung der Hybridkonnektivität. Jede Konnektivitätsressource ist ein **Spoke**, der an eine zentrale Ressource, den **Hub**, angebunden ist.

Hub

⬇ ⬆

Spoke: VPN

Spoke: Interconnect

Spoke: Router-Appliance (SD-WAN)

Spoke: VPC

Enthält die **Router-Appliance**: installiert eine virtuelle Netzwerk-Appliance eines Drittanbieters in GCP und tauscht Routen mit Cloud Router aus. Ermöglicht:

-   Ein externes Netzwerk von GCP mit einem SD-WAN-Router eines Drittanbieters oder einer anderen virtuellen Appliance zu verbinden.
-   Das Google-Netzwerk als **WAN** zur Verbindung von Standorten außerhalb von GCP zu nutzen.
-   Den Traffic eines Projekts mit einer Drittanbieter-Firewall zu überwachen.
-   Einen virtuellen Router eines Drittanbieters zu nutzen, um VPC-Netzwerke miteinander zu verbinden.

### Network Intelligence Center

Eine einzige Konsole für Sichtbarkeit, Überwachung und Fehlerbehebung des GCP-Netzwerks. **4 Funktionen**:

🗺️

#### Netzwerktopologie

🧪

#### Konnektivitätstests

🔥

#### Firewall Insights

Firewall-Empfehlungen\*

📈

#### Leistungs-Dashboard

\*Um Details zu sehen, muss die **Protokollierung (Logs)** der Firewallregeln aktiviert werden. Um keine Speicherkosten zu verursachen, können die Metadatenfelder durch Erweitern der Protokolldetails deaktiviert werden.

### Network Service Tiers

Ermöglichen die Auswahl unterschiedlicher Netzwerkqualitäten (Ebenen) für den **ausgehenden Traffic ins Internet**.

⭐

#### Premium

Von **globalen externen** Load Balancern gefordert; Anycast-IP; der Traffic läuft über das globale Netzwerk von Google.

💲

#### Standard

Wird beim **regionalen** Load Balancing verwendet (nur IPv4).

### Service Directory — Dienstverzeichnis

Zentraler Ort, um Dienste unabhängig von der Umgebung konsistent und zuverlässig zu **veröffentlichen, zu finden und anzubinden**. Unterstützt Dienste in **GCP, Multi-Cloud und On-Premises** und skaliert auf **Tausende von Diensten und Endpunkten** für ein einzelnes Projekt.

### Erweiterungen für die Prüfung

Erweiterung **Private Service Connect (PSC)**: stellt Dienste (von Google, Drittanbietern oder eigene) als **Endpunkt mit interner IP** in deiner VPC bereit, ohne VPC Peering und ohne öffentliche IPs und ohne Probleme mit überlappenden Bereichen. Es ist der moderne Weg, Dienste privat zu nutzen/zu veröffentlichen, und ersetzt viele Einsatzfälle von Private Service Access/Service-Peering. Allgemeiner Prüfungsinhalt, nicht im Originaldokument enthalten.

Erweiterung **Cloud Service Mesh** (früher Anthos Service Mesh, das Traffic Director als Steuerungsebene nutzte): verwaltetes Service Mesh mit mTLS, Traffic-Management und Observability zwischen Microservices.

### Zusammenfassung: Wann was verwenden

| Bedarf | Dienst |
| --- | --- |
| Malware / Netzwerkbedrohungen per gespiegeltem Traffic erkennen | Cloud IDS |
| Öffentliches oder internes DNS (private Zone) | Cloud DNS |
| Eine globale IP für eine Website | Externer HTTP(S)-LB + Cloud CDN + Cloud Armor |
| Projekte einer Organisation in einem gemeinsamen Netzwerk zusammenführen | Shared VPC |
| Zwei VPCs über interne IP verbinden | VPC Peering |
| Per SSH/RDP auf VMs ohne externe IP zugreifen | IAP |
| Serverless → interne VPC-Ressourcen | Serverless VPC Access |
| Exfiltration aus BigQuery / Cloud Storage verhindern | VPC Service Controls |
| Ausgehender Internetzugang ohne externe IP | Cloud NAT |
| Hybrid Hub-and-Spoke / SD-WAN | Network Connectivity Center |
| Netzwerkdiagnose und -topologie | Network Intelligence Center |
| Dienstregistrierung und -erkennung über mehrere Umgebungen | Service Directory |
| Globales Service Mesh | Traffic Director → Cloud Service Mesh |

### Selbsttest

**Dein Unternehmen muss sein Rechenzentrum mit GCP verbinden, mit einem SLA von 99,99 % und IPsec-Tunneln über das Internet. Welche Option wählst du?**

**HA VPN**, konfiguriert mit zwei Schnittstellen und zwei externen IP-Adressen (99,99 %). Das klassische VPN bietet nur 99,9 %.
**Du hast ein Dedicated Interconnect und willst einen Disaster-Recovery-Plan für den Fall eines Ausfalls. Was fügst du hinzu?**

**Cloud VPN HA** als Backup, wie vom Dokument empfohlen. Cloud Router mit BGP tauscht die Routen dynamisch aus.
**Eine globale Webanwendung hat Backends in mehreren Regionen, und die Nutzer sollen über eine einzige IP zugreifen. Welcher Load Balancer und welche Netzwerkebene?**

**Globaler externer HTTP(S)** mit Anycast-IP, der die Netzwerkdienstebene **Premium** erfordert. Regionales Load Balancing würde Standard und nur IPv4 nutzen.
**Mehrere Teams derselben Organisation, jedes mit eigenem Projekt, sollen ein Netzwerk mit internen IPs und getrennten Berechtigungen teilen. Shared VPC oder VPC Peering?**

**Shared VPC**: ein Host-Projekt und mehrere Dienstprojekte innerhalb derselben Organisation; isoliert Berechtigungen und Zugriffe. VPC Peering verbindet zwei unabhängige VPCs.
**Du willst verhindern, dass Daten aus BigQuery und Cloud Storage das Unternehmensnetzwerk verlassen, auch wenn jemand gültige Anmeldedaten hat. Was verwendest du?**

**VPC Service Controls**: Dienstperimeter, die die Datenexfiltration aus verwalteten Diensten mindern.

06

## Rechenressourcen: Compute Engine und Compute-Plattformen

VMs, Instanzgruppen, Vorlagen, kostengünstige VMs, IaC und Hybridlösungen (VMware, Bare Metal, Distributed Cloud). Die Grundlage fast aller Fragen vom Typ „Wähle den Compute-Typ und optimiere die Kosten“.

### Compute-Überblick in GCP

🖥️

#### Compute Engine (GCE)

VMs auf der Infrastruktur von Google (IaaS).

☸️

#### GKE

Mit Kubernetes orchestrierte Container (Kap. 07).

🧩

#### App Engine

Serverless-PaaS für Web-Apps (Kap. 08).

🚀

#### Cloud Run / Functions

Serverless für Container und Funktionen (Kap. 08).

🧮

#### Preisrechner

[cloud.google.com/products/calculator](https://cloud.google.com/products/calculator?hl=es), um Kosten vor der Bereitstellung abzuschätzen.

🤖

#### Recommender

Empfehlungen und Statistiken pro Produkt, erzeugt mit Heuristiken, maschinellem Lernen und aktueller Nutzung. Verwendet die Metriken von **Cloud Monitoring der letzten 8 Tage**.

-   Beispiel: erkennt eine unterausgelastete VM und empfiehlt, die **Maschinengröße zu ändern**, um zu sparen.

### Google Compute Engine (GCE)

Sicherer, anpassbarer Compute-Dienst zum Erstellen und Ausführen von VMs. Keine Anfangsinvestition; Tausende von vCPUs mit schneller, konsistenter Leistung.

🔌

#### Maximale NICs

**8 NICs pro Instanz**. Hängt zusätzlich vom **Maschinentyp** und von der **Anzahl der vCPUs** ab.

🖼️

#### Images

Öffentliche Linux- und Windows-Images von Google, benutzerdefinierte Images (erstellt oder importiert) und **Container-Optimized OS** zum Bereitstellen von Docker-Containern.

🧱

#### Maschinentypen

Vordefiniert oder **benutzerdefiniert**: Du wählst vCPU, RAM und Speicher.

-   **Sekundengenaue Abrechnung** (mindestens 1 Minute).
-   Rabatte je nach Laufzeit der VM (können **25–30 %** betragen).
-   Der Datenträger kann **im laufenden Betrieb vergrößert** werden.
-   Keine externe IP + Internetzugang nötig (z. B. Sicherheitspatches) → **Private Google Access** im **Subnetz** der Instanz aktivieren.

#### Dateisystem nach der Vergrößerung des Datenträgers erweitern

| Dateisystem | Befehl |
| --- | --- |
| `ext4` | `sudo resize2fs /dev/device_name` |
| `xfs` | `sudo xfs_growfs mount_dir` |

#### Start- und Shutdown-Skripte

#### ▶ Startup-Skript

-   Kopiert die Befehle auf die VM.
-   Setzt die Ausführungsberechtigungen.
-   Läuft als **root** (Linux) bzw. Konto **System** (Windows).

#### ⏹ Shutdown-Skript

-   Läuft unmittelbar bevor die Instanz angehalten oder neu gestartet wird.
-   Läuft im **begrenzten Shutdown-Zeitraum** vor dem Anhalten der VM.
-   Derselbe Benutzer wie beim Start (root / System).

#### Serielle Konsole (serial connection)

Dient zum Debuggen von Problemen bei **Start**, **Netzwerk** und Betrieb. So aktivierst du sie:

**1**Zur Seite **Metadaten** wechseln

**2**Metadateneinträge bearbeiten

**3**Neuer Eintrag: Schlüssel `serial-port` = `TRUE`

**4**Änderungen speichern

**5**Instanz bearbeiten: Remotezugriff → Kontrollkästchen „Verbindung zu seriellen Ports aktivieren“

### Lebenszyklus einer VM

*VM-Zustände. REPAIRING: interner Fehler oder zugrunde liegende Maschine nicht verfügbar; wenn die Reparatur erfolgreich ist, kehrt die VM in einen der vorherigen Zustände zurück.*

| Zustand | Bedeutung |
| --- | --- |
| **PROVISIONING** | Der VM werden Ressourcen zugewiesen. Sie läuft noch nicht. |
| **STAGING** | Ressourcen werden beschafft und die VM wird auf den ersten Start vorbereitet. |
| **RUNNING** | Die Instanz startet oder läuft. |
| **STOPPING** | Wird gerade angehalten (Anforderung oder Fehler). Übergangszustand; danach folgt TERMINATED. |
| **REPAIRING** | Wird repariert wegen eines internen Fehlers oder weil die zugrunde liegende Maschine nicht verfügbar ist (Wartung). Nicht nutzbar. |
| **TERMINATED** | VM angehalten (durch Stopp oder Ausfall). Kann neu gestartet oder gelöscht werden. |
| **SUSPENDING** | VM wird gerade suspendiert. |
| **SUSPENDED** | VM suspendiert. Kann fortgesetzt oder gelöscht werden. |

### Eine VM anhalten, suspendieren oder zurücksetzen

Suspendiert oder angehalten: Es fallen **keine Kosten für die VM** an, aber die angebundenen Ressourcen **werden weiter bezahlt** (statische IPs, Daten persistenter Datenträger). Ephemere externe IPs **werden freigegeben** (beim Neustart werden neue zugewiesen); statische externe IPs **bleiben erhalten**.

⏹

#### Anhalten

**ACPI**\-Shutdown-Signal; wartet auf das Herunterfahren des Gastbetriebssystems → **TERMINATED**.

-   Du brauchst die VM nicht, aber ihre Ressourcen: interne IPs, MAC-Adresse und persistente Datenträger.
-   Speichert weder den Arbeitsspeicher des Betriebssystems noch den Geräte- oder Anwendungszustand.
-   Zum Ändern von Eigenschaften, für die der Dienst gestoppt werden muss.
-   Kann bei Bedarf neu gestartet werden.

⏸

#### Suspendieren

**ACPI-S3**\-Suspend-Signal → **SUSPENDED**.

-   Die Kosten für Kerne und Arbeitsspeicher entfallen; du zahlst nur den (günstigeren) Speicher, um den Zustand zu erhalten.
-   Betriebssystem und Anwendungszustand sind schnell wieder aktiv.
-   Kann bei Bedarf fortgesetzt werden.

🔄

#### Zurücksetzen (reset)

**Erzwungener** Neustart: leert den Arbeitsspeicher und versetzt die VM in ihren Ausgangszustand zurück.

-   Behält alle Daten der persistenten Datenträger.
-   Ändert keine VM-Eigenschaften.
-   Bleibt während des Zurücksetzens in **RUNNING**.

### Snapshots (Momentaufnahmen)

#### Was sie sind

-   **Inkrementelle** Kopie zonaler oder regionaler persistenter Datenträger.
-   Automatische Komprimierung; dienen zur Wiederherstellung auf einem neuen Datenträger.
-   GCE speichert mehrere Kopien an mehreren Standorten mit Prüfsummen.
-   Werden bei laufender VM erstellt; Lebenszyklus unabhängig von der VM.

#### Geltungsbereich

-   **Globale** Ressourcen: von jeder Ressource des Projekts aus zugänglich.
-   Können **projektübergreifend geteilt** werden (über Cloud Shell).

#### Einschränkungen

-   Der Speicherort eines vorhandenen Snapshots kann nicht geändert werden.
-   Max. **einmal alle 10 Minuten** pro Datenträger; erweiterbar durch Beantragung einer Erhöhung auf max. **6 Anfragen in 60 Minuten**.
-   Die Daten eines Snapshots können nicht bearbeitet werden.

**Snapshot 1**Vollständig: alle Daten des Datenträgers

**Snapshot 2**Nur neue oder geänderte Daten seit Snapshot 1

**Snapshot 3**Nur Änderungen seit Snapshot 2 (ohne unveränderte Daten aus 1 oder 2)

Beim **Löschen** eines Snapshots wird er sofort als `DELETED` markiert; die zur Wiederherstellung eines anderen benötigten Daten wandern in den nächsten Snapshot und **vergrößern ihn**.

#### Einen Snapshot projektübergreifend teilen

\# 1) Crear la instantánea indicando el proyecto de destino
gcloud compute snapshots create <snapshot\_name> --source-disk <param> --project <project-id-dest>

\# 2) Tras completarla, crear el disco zonal/regional a partir de la instantánea
gcloud compute disks create <disk-name> --source-snapshot <snapshot\_name> --project <project-id-dest>

### OS Patch Management (Patch-Verwaltung des Betriebssystems)

Wendet OS-Patches auf eine Gruppe von VMs an (Windows und Linux).

📊

#### Patch-Compliance-Bericht

Statistiken zum Patch-Status auf Windows- und Linux-Instanzen, mit Empfehlungen pro Instanz.

🗓️

#### Patch-Bereitstellung

Automatisiert die Aktualisierung von Software- und OS-Patches; plant Anwendungsjobs.

-   Patch-**Freigaben** erstellen (welche angewendet werden).
-   **Flexible Planung**, wann ausgeführt wird.
-   Erweiterte Patch-Konfiguration.
-   Verwaltung der Jobs von einem benutzerdefinierten Standort aus.

### Images, Vorlagen und Instanzgruppen

#### Images

Basis-Betriebsumgebung der Instanz. Einmal registriert, erzeugt sie exakte Replikate des ursprünglichen Datenträgers.

#### Öffentlich

Werden von Google, Open-Source-Communitys und Drittanbietern gepflegt. In allen Projekten zugänglich. **Ohne Zusatzkosten**, außer einigen **Premium**\-Images.

#### Benutzerdefiniert

Nur in deinem Projekt verfügbar; werden aus Boot-Datenträgern oder anderen Images erstellt. Keine Kosten auf Instanzebene, aber **Gebühr für die Speicherung der Images**.

**Ablauf** zum Erstellen eines Images für eine Instanzgruppe (verwaltet oder nicht):

**1**Snapshot des Datenträgers erstellen

**2**Image aus Snapshot/Datenträger/anderem Image erstellen

**3**Instanzvorlage mit dem benutzerdefinierten Image

**4**MIG (oder nicht verwaltete Gruppe) erstellen

**Optional**Autoscaling im MIG (Best Practice)

#### Instanzvorlagen (instance templates)

-   Ressource zum Erstellen von VMs und **MIGs**; **für die Erstellung eines MIG erforderlich**.
-   Definiert Maschinentyp, Boot-Image oder Container, Tags, Startup-Skript und weitere Eigenschaften.
-   Unterstützt **Versionierung**: Bei einem Problem wählst du eine frühere Vorlage und stellst sie bereit.
-   **Globale Ressource**, nicht an Zone/Region gebunden; enthält sie jedoch zonale Ressourcen, ist sie auf diese Zone beschränkt.
-   **Keine Gebühr** für die Vorlage; nur für die Ressourcen, die sie erstellt.

\# Plantilla con script de inicio
gcloud compute instance-templates create app-template --metadata-from-file startup-script=<script-path>

In der Quelle erscheint der Name als „app template“ (mit Leerzeichen); in der CLI muss der Name ein einzelner Bezeichner sein, daher wird `app-template` geschrieben.

#### MIG vs. nicht verwaltete Gruppe

| Merkmal | Verwaltete Gruppe (MIG) | Nicht verwaltete Gruppe |
| --- | --- | --- |
| Definition | VMs, die als eine Einheit behandelt werden, basierend auf einer **Vorlage** | Gruppe von VMs in **einer einzigen Zone, VPC und einem Subnetz** |
| Autoscaler | ✅ Ja (skaliert je nach Bedarf auf/ab) | ❌ Nein; keine horizontale Skalierung |
| Autoheilung | ✅ Anwendungsbasiert (Health Check) | ❌ |
| Abdeckung | Zonal oder **regional** (mehrere Zonen einer Region) | Eine Zone |
| Updates | Automatisiertes Rolling Update | Manuell |
| Typischer Einsatz | Frontends, Batch, Apps mit Zustand (Datenbanken, DNS, Legacy) | VMs mit individueller Konfiguration gruppieren und Load Balancing auf eine selbst verwaltete Flotte anwenden |
| Empfehlung | **✅ Bevorzugt** | Es wird empfohlen, sie zugunsten von MIG **nicht zu verwenden** |

#### Automatisierte Dienste eines MIG

🛡️

#### Hohe Verfügbarkeit

-   Hält die VMs am Laufen
-   Anwendungsbasierte Autoheilung
-   Regionale oder zonale Abdeckung\*
-   Load Balancing

📈

#### Autoscaling

Erhöht die Instanzen bei Bedarf und reduziert sie, um Kosten zu senken.

🔁

#### Automatisierte Updates

Sichere Bereitstellung neuer Versionen.

💾

#### Workloads mit Zustand

Datenbanken, DNS-Server, monolithische Legacy-Apps oder lang laufende Batch-Jobs mit Checkpoints.

\***Regionale** MIGs bieten höhere Verfügbarkeit als zonale: Sie verteilen die Instanzen auf mehrere Zonen einer Region.

#### Rolling Update: maxSurge und maxUnavailable

#### maxSurge

Max. **überprovisionierte** Instanzen: wie viele neue Instanzen der MIG während des Updates über seine `targetSize` hinaus erstellen darf.

Beispiel aus der Quelle: targetSize = 5 und maxSurge = 1 → maximal **6 Instanzen** während des Updates.

#### maxUnavailable

Wie viele Instanzen während des Updates gleichzeitig **nicht verfügbar** sein dürfen (wie viele zum Aktualisieren gleichzeitig offline gehen).

#### Automatisches / proaktives Update

Wendet die Änderungen von selbst an.

#### Selektiv / opportunistisch (opportunistic)

Wird angewendet, wenn es manuell auf ausgewählten Instanzen gestartet wird oder wenn neue Instanzen erstellt werden.

MIGs **unterstützen keine Konfigurationsdateien** zum Bereitstellen von VMs. Für die Bereitstellung per Konfigurationsdatei dient **Deployment Manager** (heute eingestellt, siehe unten).

**Troubleshooting:** Wenn ein MIG mit Autoscaling Instanzen wiederholt beendet/herunterfährt, **deaktiviere die Health Checks** und **füge dem Projekt SSH-Schlüssel hinzu**, um auf die Instanz zu gelangen und das Problem zu beheben.

### Preemptible VMs (unterbrechbare VMs)

Günstige Rechenleistung für **Batch- und fehlertolerante Workloads**. Rabatt 60 %–91 % Compute Engine kann sie anhalten, um Kapazität zurückzufordern. Wird sie während eines Jobs angehalten, verlangsamt sich dieser, stoppt aber nicht vollständig.

#### Einschränkungen

-   Können jederzeit durch Systemereignisse angehalten werden (geringe Wahrscheinlichkeit, variabel je nach Tag und Zone).
-   Werden nach **24 Stunden** Laufzeit angehalten.
-   Begrenzte Ressourcen: nicht immer verfügbar.
-   Werden weder live auf normale VMs migriert noch automatisch neu gestartet.
-   **Kein SLA**.
-   Die Guthaben des kostenlosen Kontingents von Compute Engine gelten nicht.

#### Ablauf der Unterbrechung

**1**Benachrichtigung: ACPI-Signal **G2 Soft Off**

**2**Wenn sie nicht innerhalb von **30 s** stoppt: ACPI **G3 Mechanical Off**

**3**Instanzzustand → **TERMINATED**

\# Crear una VM interrumpible
gcloud compute instances create <nombre\_vm> --preemptible

\# Mantener el boot disk al interrumpirse (que no se elimine automáticamente)
gcloud compute instances create <instance-name> --preemptible --no-boot-disk-auto-delete

Die Quelle schreibt den zweiten Befehl als `gcloud compute instances <instance-name> –preemptible –no-boot-disk-auto-delete` (das Verb fehlt). Hier wird er mit `create` gezeigt, der syntaktisch gültigen Form; die Flags sind die der Quelle.

**Erweiterung:** **Spot VMs** sind das aktuelle Modell, das Preemptible VMs ersetzt: gleiches Konzept überschüssiger Kapazität mit Rabatt, aber **ohne das 24-h-Limit**. Weiterhin ohne SLA und können zurückgefordert werden. Für die Prüfung gilt: „fehlertolerant + minimale Kosten“ → Spot/Preemptible.

### Shielded VM (geschützte VM)

🔒

#### Secure Boot

Führt nur Software aus, die durch die digitale Signatur aller Komponenten mit UEFI-Firmware verifiziert ist.

🔑

#### Measured Boot + vTPM

**Virtuelles** Trusted Platform Module zum Speichern von Schlüsseln und anderen Geheimnissen.

🧪

#### Integritätsüberwachung

Vergleicht die Boot-Messwerte mit einer vertrauenswürdigen Referenz; liefert „true“ bei Übereinstimmung, sonst „false“.

### Deployment Manager

**Eingestellt.** Support endete am **1\. Apr. 2026**; neue Nutzer ab dem **30\. Juni 2026** gesperrt; stellt den Betrieb nach dem **30\. Juni 2027** ein. Ersatz: **Infrastructure Manager (Infra Manager)**, basierend auf **Terraform** (State in Cloud Storage; das Tool `DM Convert` hilft bei der Migration). Denke bei neuen Projekten und in der aktuellen Prüfung an **Terraform / Infra Manager**.

Dienst zur Infrastrukturbereitstellung, der die Erstellung und Verwaltung von Ressourcen mit Vorlagen und Konfigurationsdateien automatisiert. Die Vorlagen sind **YAML** und müssen drei Komponenten enthalten:

#### `name`

Zeichenfolge, die die Ressource in GCP identifiziert.

#### `type`

Typ der bereitzustellenden Ressource.

#### `properties`

Parameter des Typs (z. B. Zone oder Datenträgertyp).

\# Estructura genérica (ejemplo ilustrativo; el fuente muestra uno para un bucket de Cloud Storage)
resources:
- name: <nombre-del-recurso>
  type: <tipo-de-recurso>
  properties:
    <parametro>: <valor>

#### Befehle: `gcloud deployment-manager <comando>`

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

### Rabatte für kontinuierliche Nutzung und CUDs

**Rabatte für kontinuierliche Nutzung (sustained use):** automatisch, wenn Ressourcen einen erheblichen Teil des Monats laufen. Gelten für:

#### vCPU und Arbeitsspeicher

-   Vordefinierte und benutzerdefinierte Typen für allgemeine Zwecke
-   Rechenoptimiert
-   Speicheroptimiert
-   Single-Tenant-Knoten (Sole-Tenant)

#### Premium von 10 %

Der Premium-Aufschlag von **10 %** für Single-Tenant-Knoten, auch wenn vCPU und Arbeitsspeicher bereits durch Rabatte abgedeckt sind.

#### GPU

GPU-Geräte.

**Erweiterung (CUD):** **Committed Use Discounts** sind Rabatte für eine **Verpflichtung** von 1 oder 3 Jahren auf Ressourcen (vCPU/Arbeitsspeicher) oder Ausgaben, wobei die Verpflichtung auch bei Nichtnutzung bezahlt wird. Sie kommen in der Prüfung im Gegensatz zu den Rabatten für kontinuierliche Nutzung (automatisch, ohne Verpflichtung) vor. Die konkreten Prozentsätze variieren je nach Maschinentyp und sind in der Quelle nicht angegeben.

### Hybride und spezialisierte Lösungen

#### VMware Engine

Vollständig verwalteter Dienst zum Betrieb der **VMware**\-Plattform in GCP: Betriebskontinuität, geringere TCO, bedarfsgerechte Bereitstellung, nutzungsbasierte Zahlung und Kapazitätsoptimierung. Läuft nativ auf der physischen GCP-Infrastruktur; Google verwaltet Infrastruktur, Netzwerk und Verwaltungsdienste. Enthält **vSphere, vCenter, vSAN, NSX-T, HCX** und weitere Tools.

#### Vorteile

-   Agilität der Infrastruktur
-   Fehlerbehebung, Support und Überwachung
-   Sicherheit
-   Hybride Plattform
-   Komfortable Überwachung
-   Geringere Kosten
-   Betriebskontinuität und Richtlinienkompatibilität

#### Anwendungsfälle

-   Auflösung oder Migration von Rechenzentren in die Cloud
-   Bedarfsgerechte Kapazitätsskalierung
-   Disaster Recovery und virtuelle Desktops
-   Leistungsstarke Anwendungen und Datenbanken fördern
-   DevOps in VMware und Google Cloud vereinheitlichen

#### Bare Metal

Sichere Umgebung für spezialisierte Workloads auf **leistungsstarken physischen Servern**: Virtualisierungssoftware von Drittanbietern oder Anwendungen, die **direkten Zugriff auf niedriger Ebene** auf den Server benötigen. Verwaltete Lösung mit für **HPE oder Atos** vorbereiteten Servern.

#### Verantwortung von Google

Zentrale Infrastruktur, Netzwerk, physische und Netzwerksicherheit, Hardware-Monitoring; **Cloud-Interconnect-Verbindung mit niedriger Latenz** in der Kundenumgebung.

#### Verantwortung des Kunden

Software, Anwendungen und Daten, die in der Bare-Metal-Umgebung genutzt und gespeichert werden.

| Server | CPU-Kerne | vCPU | Sockets | Speicher | CPU-Plattform | Ethernet |
| --- | --- | --- | --- | --- | --- | --- |
| **Allgemeine Zwecke** |
| `o2-standard-16-metal` | 8 | 16 | 2 | 192 GB | Intel Xeon Gold, Serie 5200, 3,8 GHz | 4 × 25 GbE |
| `o2-standard-32-metal` | 16 | 32 | 2 | 384 GB | Intel Xeon Gold, Serie 6200, 3,2 GHz | 4 × 25 GbE |
| `o2-standard-48-metal` | 24 | 48 | 2 | 768 GB | Intel Xeon Gold, Serie 6200, 3,0 GHz | 4 × 25 GbE |
| `o2-standard-112-metal` | 56 | 112 | 2 | 1,5 TB | Intel Xeon Platinum, Serie 8200, 2,7 GHz | 4 × 25 GbE |
| **Allgemeine Zwecke mit hoher Speicherkapazität** |
| `o2-highmem-224-metal` | 112 | 224 | 4 | 3 TB | Intel Xeon Platinum, Serie 8200, 2,7 GHz | 4 × 25 GbE |
| **Speicheroptimiert** |
| `o2-ultramem-672-metal` | 336 | 672 | 12 | 18 TB | Intel Xeon Platinum, Serie 8200, 2,7 GHz | 6 × 25 GbE |
| `o2-ultramem-896-metal` | 448 | 896 | 16 | 24 TB | Intel Xeon Platinum, Serie 8200, 2,7 GHz | 6 × 25 GbE |

**Regionale Verfügbarkeit von Bare Metal (laut Quelle)**

| Region | Standort |
| --- | --- |
| `asia-northeast1` | Tokio, Japan, APAC |
| `asia-northeast3` | Seoul, Südkorea, APAC |
| `asia-southeast1` | Jurong West, Singapur, APAC |
| `australia-southeast1` | Sydney, Australien, APAC |
| `europe-west2` | London, England, Europa |
| `europe-west3` | Frankfurt, Deutschland, Europa |
| `europe-west4` | Eemshaven, Niederlande, Europa |
| `europe-west6` | Zürich, Schweiz, Europa |
| `northamerica-northeast1` | Montreal, Québec, Kanada, Nordamerika |
| `northamerica-northeast2` | Toronto, Ontario, Kanada, Nordamerika |
| `southamerica-east1` | Osasco, São Paulo, Brasilien, Südamerika |
| `us-central1` | Council Bluffs, Iowa, USA, Nordamerika |
| `us-east4` | Ashburn, Virginia, USA, Nordamerika |
| `us-west2` | Los Angeles, Kalifornien, USA, Nordamerika |

#### Google Distributed Cloud

Portfolio vollständig verwalteter Hardware- und Softwarelösungen, das die Infrastruktur und Dienste von Google Cloud **an den Edge und in deine Rechenzentren** erweitert. Ideal für lokale Datenverarbeitung, Edge-Verarbeitung, lokale Modernisierung, **Souveränität**, strenge Datensicherheit und Datenschutzanforderungen. Ermöglicht die Migration/Modernisierung von Apps und die lokale Datenverarbeitung mit GCP-Diensten (Datenbanken, ML, Datenanalyse, Container-Management und Drittanbieter).

#### Edge-Netzwerk von Google

#### Edge-Betreiber

#### Edge-Kunde

#### Rechenzentrum des Kunden

📡

#### Distributed Cloud Edge

Vollständig verwaltet; bringt GCP-Infrastruktur und -Dienste dorthin, wo Daten erzeugt und genutzt werden. Ermöglicht Telekommunikationsanbietern (CSP), **5G Core** und **RAN** am Edge zu betreiben.

🏛️

#### Distributed Cloud Hosted

**Benötigt keine Konnektivität zu GCP**, um Infrastruktur, Dienste, APIs oder Tools zu verwalten; nutzt eine lokale, von Anthos verwaltete Steuerungsebene. Für **sensible** Workloads und **digitale Souveränität**.

**Anthos → GKE Enterprise.** Laut Quelle ermöglicht Anthos Distributed Cloud; Anthos wurde in **GKE Enterprise** umbenannt, und seine Funktionen wurden in GKE oder in separate Produkte integriert (Config Sync, Policy Controller, **Cloud Service Mesh**, Google Distributed Cloud). Siehe Kap. 07.

### Wann was einsetzen? (Compute)

| Bedarf | GCE | GKE | Cloud Run | App Engine |
| --- | --- | --- | --- | --- |
| Modell | IaaS (VM) | Orchestrierte Container | Serverless (Container) | Serverless-PaaS |
| Kontrolle über das Betriebssystem / individuelle Software / Lizenzen | ✅ Maximal | Mittel (Standard-Knoten) | ❌ | Eingeschränkt (flexible > standard) |
| Lift & Shift bestehender Apps | ✅ | Wenn sie bereits containerisiert sind | Wenn sie bereits containerisiert sind | ❌ |
| Containerisierte Microservices im großen Maßstab | Möglich, mehr Aufwand | ✅ | ✅ (ohne Cluster-Verwaltung) | Möglich |
| Skalierung auf null / kein Infrastrukturbetrieb | ❌ | Autopilot: teilweise | ✅ | ✅ |
| Zustandsbehaftete Apps, DBs auf VMs, Legacy | ✅ (MIG mit Zustand) | StatefulSet | ❌ | ❌ |

**Erweiterung (allgemeines Prüfungswissen):** Das übliche Kriterium lautet „so stark verwaltet wie möglich, solange es die Anforderungen erfüllt“: Cloud Run / App Engine → GKE Autopilot → GKE Standard → GCE. Hilfstabelle für weitere Anforderungen:

| Wenn in der Aufgabe steht… | Wählen Sie |
| --- | --- |
| VMware ohne Refactoring migrieren | VMware Engine |
| Physische Server, direkter Hardwarezugriff (z. B. Oracle, HPE/Atos) | Bare Metal |
| Cloud am Edge / on-prem, Souveränität, ohne Verbindung zu GCP | Distributed Cloud (Edge / Hosted) |
| Fehlertoleranter Batch, minimale Kosten | Preemptible / Spot VM |
| Planbare 24x7-Nutzung über 1–3 Jahre | CUD (Verpflichtung) |
| Hohe ungeplante Nutzung im Monat | Rabatt für dauerhafte Nutzung (automatisch) |

**Schnellregeln:**

• „Ohne SLA / max. 24 h / 60–91 % Rabatt“ → **Preemptible** (Spot ohne 24-h-Limit).

• „Autoscaling, Selbstheilung, Rolling Update“ → **MIG**; eine nicht verwaltete Gruppe skaliert **nicht** automatisch.

• „Höhere Verfügbarkeit“ → **regionale** MIG (mehrere Zonen).

• „Beendet“ → Sie zahlen statische IPs und Laufwerke; „angehalten (suspended)“ → Sie zahlen den Speicher für den Zustand.

• „Snapshot projektübergreifend teilen“ → `gcloud compute snapshots create … --project` + `disks create --source-snapshot`.

• „Instanzvorlage“ = **globale** Ressource, versionierbar, kostenlos.

• „Sicherer Start / vTPM / Integrität“ → **Shielded VM**.

• „IaC“ → **Terraform / Infra Manager** (Deployment Manager wird eingestellt).

### Selbsttest

**Ein Rendering-Batch-Job verträgt Unterbrechungen und soll möglichst wenig kosten. Welche VM wählen Sie, und was müssen Sie über ihren Lebenszyklus wissen?**

**Preemptible**\-VM (oder Spot): 60–91 % Rabatt. Wird spätestens nach 24 h beendet (Preemptible), ohne SLA, ohne Live-Migration und ohne automatischen Neustart. Bei Unterbrechung: ACPI G2 Soft Off, nach 30 s G3 Mechanical Off, Status TERMINATED. Um das Bootlaufwerk zu behalten, verwendet man `--no-boot-disk-auto-delete`.
**Eine MIG mit Autoscaling beendet und erstellt Instanzen in einer Schleife neu. Wie untersuchen Sie das?**

Deaktivieren Sie die **Health Checks** (sie lösen die ständige Reparatur aus) und fügen Sie dem Projekt **SSH-Schlüssel** hinzu, um sich auf der Instanz anzumelden und zu diagnostizieren. Sie können auch die serielle Konsole aktivieren (`serial-port=TRUE`), um Startprobleme zu sehen.
**Sie müssen die Anwendung einer MIG ohne Dienstausfall aktualisieren. Welche Parameter verwenden Sie?**

Rolling Update mit **maxSurge** (zusätzliche Instanzen über targetSize; bei targetSize 5 und maxSurge 1 sind es bis zu 6) und **maxUnavailable** (gleichzeitig nicht verfügbare Instanzen). **Proaktiver** Modus für automatische Anwendung oder **opportunistischer** Modus, der nur beim Erstellen/Auswählen von Instanzen greift.
**Eine VM ohne externe IP muss Patches aus dem Internet laden. Was konfigurieren Sie?**

**Private Google Access** im **Subnetz** der Instanz (für Google-APIs/-Dienste). Für das allgemeine Internet wäre zusätzlich Cloud NAT nötig (siehe Netzwerk-Kapitel).
**Ein Unternehmen will sein On-Prem-vSphere nach GCP verschieben, ohne die VMs neu zu schreiben, und ein anderes braucht physische HPE-Server für eine App mit Low-Level-Zugriff. Welche Dienste?**

Erstes: **VMware Engine** (vSphere, vCenter, vSAN, NSX-T, HCX auf Google-Infrastruktur). Zweites: **Bare Metal** (HPE/Atos-Server in der Lösungsumgebung, mit latenzarmem Cloud Interconnect; der Kunde verwaltet Software, Apps und Daten).

07

## Google Kubernetes Engine (GKE)

Verwaltetes Kubernetes von Google: Autopilot- und Standard-Modus, Grundobjekte, Befehle und Observability. Schlüsselthema bei Fragen zur Architektur von Containern und Microservices.

### Was ist GKE

Verwaltete Umgebung zum **Bereitstellen, Verwalten und Skalieren containerisierter Anwendungen** auf der Google-Infrastruktur. Ein GKE-Cluster fasst mehrere Maschinen (Compute-Engine-Instanzen) zusammen und läuft mit dem Open-Source-**Kubernetes**, das die Mechanismen für die Interaktion mit dem Cluster bereitstellt.

⚖️

#### Load Balancing

Für GCE-Instanzen.

🗂️

#### Knotenpools

Teilmengen von Knoten innerhalb des Clusters (Node Pools).

📈

#### Autoscaling

Der Anzahl der Knoteninstanzen des Clusters.

⬆️

#### Automatische Upgrades

Der Knotensoftware.

🩹

#### Automatische Reparatur

Hält die Knoten verfügbar und gesund.

📊

#### Logging und Monitoring

Mit Google Cloud Operations Suite.

### Betriebsmodi

Der Grad an Flexibilität, Verantwortung und Kontrolle über den Cluster bestimmt den Modus.

🛠️

#### Standard

-   Flexible Knotenkonfiguration und **volle Kontrolle** über Clusterverwaltung und Knoteninfrastruktur.
-   Sie legen die Produktionskonfiguration fest.
-   Sie zahlen für die genutzten **Knoten**.

🤖

#### Autopilot

-   Cluster- und Knoteninfrastruktur **von Google verwaltet**.
-   Sie konzentrieren sich auf die Workloads; Sie zahlen nur für die **Ressourcen, die zum Ausführen der Apps nötig sind**.
-   Vorkonfiguriert mit einer für die Produktion optimierten Konfiguration.
-   Kann als **Serverless**\-Option betrachtet werden.

| Kriterium | Standard | Autopilot |
| --- | --- | --- |
| Wer verwaltet die Knoten | Sie | Google |
| Kontrolle / Flexibilität | Vollständig | Geringer, Best Practices bereits angewendet |
| Abrechnung | Pro Knoten | Nach den von den Workloads angeforderten Ressourcen |
| Betriebsaufwand | Höher | Geringer |

### Architektur eines Clusters

*Die Control Plane verwaltet den Cluster; die Knoten (GCE-VMs), in Node Pools gruppiert, führen Pods aus. Die internen Komponenten der Control Plane sind allgemeines Kubernetes-Wissen (die Quelle spricht nur von Cluster, Knoten und Pods).*

### Kubernetes-Definitionen

📦

#### Pod

Kleinste Einheit in Kubernetes. Enthält **einen oder mehrere Container**.

🚢

#### Deployment

Controller, der den aktuellen Zustand (_current_) an den gewünschten (_desired_, YAML-Datei) angleicht. Für **zustandslose** Apps (stateless); der Zustand lässt sich durch Anhängen eines **Persistent Volume (PV)** speichern, um ihn persistent (stateful) zu machen.

💽

#### StatefulSet

Ressource zur Verwaltung **persistenter (stateful)** Anwendungen.

👾

#### DaemonSet

Stellt sicher, dass der Pod auf **allen Knoten** läuft. Wird ein Knoten hinzugefügt/entfernt, wird der Pod automatisch hinzugefügt/entfernt.

🔐

#### Secret

Sichere Objekte für sensible Daten: Passwörter, OAuth-Tokens, SSH-Schlüssel.

⚙️

#### ConfigMap

**Nicht vertrauliche** Daten: Konfigurationsdateien, Kommandozeilenargumente, Umgebungsvariablen.

**Pods**unterste Ebene

**Deployments**mittlere Ebene

**Services**oberste Ebene

**Abstraktion in GKE von niedrig nach hoch:** Pods → Deployments → Services.

#### Typische Einsatzzwecke eines DaemonSet

-   **Monitoring**\-Daemon auf jedem Knoten.
-   **Log-Sammler**\-Daemon auf jedem Knoten.
-   **Speicher**\-Daemon des Clusters (Cluster Storage Daemon) auf jedem Knoten.

### Funktionen und Befehle

| Aktion | Befehl |
| --- | --- |
| Autoscaling im Cluster aktivieren | `gcloud container clusters update <cluster-name> --enable-autoscaling` |
| Einstellungen eines bestehenden Clusters aktualisieren | `gcloud container clusters update` |
| Anzahl der Knoten ändern | `gcloud container clusters resize <cluster-name> --num-nodes=X` |
| Pods aller Namespaces auflisten | `kubectl get pods --all-namespaces` |
| Informationen zu einem Pod | `kubectl describe pods <pod-name>` |
| Kontexte und die sie nutzenden Cluster auflisten | `kubectl config get-contexts` |
| Monitoring und Logging in bestehendem Cluster aktivieren | `gcloud container clusters update <cluster-name> --zone=<zone> --monitoring=<parameters> --logging=<parameters> --enable-managed-prometheus` |

\# Autoescalado, redimensionado y observabilidad
gcloud container clusters update <cluster-name> --enable-autoscaling
gcloud container clusters resize <cluster-name> --num-nodes=X
gcloud container clusters update <cluster-name> --zone=<zone> --monitoring=<parameters> --logging=<parameters> --enable-managed-prometheus

\# kubectl
kubectl get pods --all-namespaces
kubectl describe pods <pod-name>
kubectl config get-contexts

#### Regeln und Einschränkungen

#### Pod nicht bereitgestellt

Wurde ein Pod nicht bereitgestellt, gibt es **keine Logs**. Prüfen Sie die **Pod-Details** (`kubectl describe pods`), um die Warnmeldungen zu sehen.

#### GPU

GPUs können Sie **neuen** Node Pools hinzufügen. Zu **bestehenden** Node Pools können sie **nicht** hinzugefügt werden.

### Logging und Monitoring in GKE

**Standardmäßig**Cloud Monitoring und Cloud Logging werden beim Erstellen des Clusters aktiviert

**Ergebnis**Monitoring-Dashboard und Logs, die an Cloud Logging gesendet werden

**Wenn nicht aktiviert**Die Logs bleiben auf dem Worker-Knoten und gehen beim Löschen des Pods verloren → schwierige Fehlersuche

-   Um zu ändern, welche Metriken und Logs gesendet werden: den Cluster im Bereich **Cloud Logging, Cloud Monitoring oder Managed Service for Prometheus** bearbeiten.
-   Empfohlen: **Logging bereits beim Erstellen** des Clusters aktivieren.
-   Empfohlen: Logging-Export mit einem **Sink nach GCS** und einem **Dataflow**\-Job, der die Logs aus GCS nach **BigQuery** importiert.

**Anthos → GKE Enterprise.** Anthos wurde in **GKE Enterprise** umbenannt; seine Funktionen sind heute in GKE oder in separaten Produkten/Funktionen integriert: **Config Sync, Policy Controller, Cloud Service Mesh** (früher Anthos Service Mesh) und Google Distributed Cloud. Verwenden Sie „Cloud Service Mesh“ für das, was das Originaldokument Anthos Service Mesh nennt. Die Cloud-Operations-Metriken heißen heute **Google Cloud Observability**.

**Erweiterung:** Die Image-Registry für GKE sollte **Artifact Registry** sein (Container Registry ist veraltet). Progressives Deployment: **Cloud Build + Cloud Deploy**. Zugriff von Pods auf Google-APIs: **Workload Identity Federation for GKE** (Best Practice statt Dienstkonto-Schlüssel).

### Wann was einsetzen? GCE vs. GKE vs. Cloud Run vs. App Engine

**Erweiterung** (allgemeines Prüfungswissen; die Quelle beschreibt jeden Dienst nur einzeln).

| Wenn Sie brauchen … | Wählen Sie | Warum |
| --- | --- | --- |
| Volle Kontrolle über das Betriebssystem, lizenzierte Software, Lift & Shift von VMs, DBs auf VMs | Compute Engine | IaaS; Sie verwalten OS und Patches (OS Patch Management) |
| Viele containerisierte Microservices, Portabilität, Kubernetes-Ökosystem, Sidecars/DaemonSet, GPU | GKE | Vollständige Orchestrierung; Autopilot reduziert den Betrieb |
| Zustandsloser HTTP-/Event-Container, Skalierung auf null, Zahlung nach Nutzung, minimaler Betrieb | Cloud Run | Serverless für Container; bevorzugte Option, wenn Kubernetes nicht nötig ist |
| Web-App mit unterstützten Runtimes, einfaches Deployment, automatische Skalierung | App Engine | PaaS; Standard- oder Flexible-Umgebung |
| Kubernetes ohne Knotenverwaltung | GKE Autopilot | Google verwaltet die Knoten; Sie zahlen für die Ressourcen der Pods |
| Kubernetes mit individueller Knotenkonfiguration | GKE Standard | Volle Kontrolle; Sie zahlen pro Knoten |

**Schnellregeln:**

• „Ohne Knotenverwaltung / Serverless-Kubernetes“ → **Autopilot**. „Volle Kontrolle über Knoten“ → **Standard**.

• „Ein Pod auf jedem Knoten (Log-/Monitoring-Agent)“ → **DaemonSet**.

• „App mit Zustand“ → **StatefulSet** (+ Persistent Volume); „zustandslos“ → **Deployment**.

• „Passwörter/Tokens“ → **Secret**; „nicht sensible Konfiguration“ → **ConfigMap**.

• „GPU in einem bestehenden Node Pool“ → **nicht möglich**; neuen Node Pool erstellen.

• „Pod startet nicht und es gibt keine Logs“ → `kubectl describe pods`.

• „GKE-Logs nach BigQuery“ → Sink nach GCS + Dataflow → BigQuery (laut Quelle).

### Selbsttest

**Ein kleines Team will Container in Kubernetes ausführen, nur für die von den Pods genutzten Ressourcen zahlen und keine Knoten verwalten. Welcher GKE-Modus?**

**Autopilot**: Google verwaltet Cluster- und Knoteninfrastruktur mit produktionsoptimierter Konfiguration; bezahlt werden die für die Apps nötigen Ressourcen. Bei Standard müssen Sie die Knoten verwalten und bezahlen.
**Sie müssen auf jedem Knoten des Clusters einen Log-Sammel-Agenten ausführen, auch auf Knoten, die durch Autoscaling hinzukommen. Welches Objekt verwenden Sie?**

Ein **DaemonSet**: Es garantiert einen Pod pro Knoten und fügt ihn automatisch hinzu bzw. entfernt ihn, wenn ein Knoten hinzugefügt/entfernt wird.
**Ein Pod wurde nicht bereitgestellt, und kubectl logs liefert nichts. Wie diagnostizieren Sie?**

Ein Pod wurde nicht bereitgestellt, und `kubectl logs` liefert nichts. Wie diagnostizieren Sie?

Wurde der Pod nicht bereitgestellt, gibt es keine Logs; verwenden Sie `kubectl describe pods <pod-name>` und prüfen Sie die Warnmeldungen (Events). Prüfen Sie außerdem, ob Logging im Cluster aktiviert ist: Andernfalls bleiben die Logs nur auf dem Worker-Knoten und gehen beim Löschen des Pods verloren.
**Sie wollen den Workloads eines bestehenden GKE-Clusters GPUs hinzufügen. Wie?**

Erstellen Sie einen **neuen Node Pool** mit GPU; zu bestehenden Node Pools können keine GPUs hinzugefügt werden.
**Sie haben eine DB, die Daten über Pod-Neustarts hinweg behalten muss. Deployment oder StatefulSet?**

**StatefulSet** für persistente (stateful) Anwendungen, mit Persistent Volumes. Das Deployment wird für zustandslose Apps verwendet, lässt sich aber durch Anhängen eines PV persistent machen.

08

## Serverless-Ressourcen

App Engine, Cloud Run und Cloud Functions: Sie liefern den Code, Google die Server. In der Prüfung müssen Sie nach Timeout, Containern, Events und Skalierung wählen, was passt.

### Serverless im Überblick

🌐

#### App Engine

PaaS für Web-Apps im großen Maßstab. **Standard**\- und **Flexible**\-Umgebungen (kombinierbar).

Timeout 60 s

📦

#### Cloud Run

Führt **Container** aus, die durch Anfragen oder Events aufgerufen werden. Knative-API.

Timeout 60 min

🧩

#### Cloud Functions

FaaS: einfache Einzweckfunktionen, durch Events ausgelöst. Skaliert auf null.

Timeout max. 10 min

**Cloud Functions**Funktion · Event · 10 min

**App Engine**Web-App · Code/Docker · 60 s

**Cloud Run**Container · Anfrage/Event · 60 min

### App Engine

Serverlose, vollständig verwaltete Plattform zum Entwickeln und Hosten von Web-Anwendungen im großen Maßstab. Sie können aus mehreren gängigen Sprachen, Bibliotheken und Frameworks wählen. App Engine übernimmt die Bereitstellung der Server und die Skalierung der Instanzen Ihrer Anwendung nach Bedarf.

Ermöglicht das Ausführen von Anwendungen in der flexiblen oder der Standard-Umgebung, auch in beiden gleichzeitig, sodass jeder Dienst die Vorteile der jeweiligen Umgebung nutzt. Sehr gut geeignet für Anwendungen mit **Microservices-Architektur**, besonders wenn beide Umgebungen genutzt werden.

1️⃣

#### Eine App pro Projekt

-   Jedes Google-Cloud-Projekt kann nur **eine** App-Engine-Anwendung enthalten.
-   Nach dem Erstellen **lässt sich die Region nicht mehr ändern**.
-   Für eine andere Region muss ein **neues Projekt** erstellt werden.

🔀

#### Versionen und Traffic-Aufteilung

-   Timeout von **60 Sekunden**.
-   Prozentuale Traffic-Aufteilung auf 2 oder mehr Versionen → **A/B-Tests**.
-   Versionsverwaltung: Bei einem Fehler kann man **zu einer früheren Version zurückkehren**.

#### So teilen Sie den Traffic auf

#### Cloud Shell

\# Dividir tráfico entre versiones
gcloud app services set-traffic <my-app> --split=<version-number>=weight
\# Ejemplo del fuente
--split=v2=1

#### GCP-Konsole

**1**Seite „Versionen“ von App Engine

**2**Eine oder mehrere Versionen auswählen → auf „Aufteilen“ klicken

**3**Aufteilungsmethode und den Traffic-Anteil (%) jeder Version wählen

In der Quelle wird das Beispiel `--split=v2=1` als „sendet den gesamten Traffic an V1“ kommentiert; nach der Syntax `versión=peso` geht das Gewicht 1 (100 %) an die angegebene Version (v2).

App Engine ist in **neuen Regionen nicht verfügbar** (z. B. Madrid) und soll voraussichtlich eingestellt werden. Google empfiehlt, bei Nutzung ältere Regionen zu wählen, in denen es verfügbar ist; eine weitere Empfehlung ist, die **Anwendung nach GKE oder Cloud Run zu refaktorieren**.

### Standard vs. Flexible

| Aspekt | Standard-Umgebung | Flexible Umgebung |
| --- | --- | --- |
| **Wo es läuft** | Instanzen in einer Testumgebung (**Sandbox**) mit der Runtime einer unterstützten Sprache | **Docker**\-Container auf GCE-VMs |
| **Idealer Traffic** | Schnelle Skalierung; plötzliche Spitzen, die sofortige Skalierung erfordern | Gleichmäßiger Traffic, regelmäßige Schwankungen oder schrittweise Skalierung |
| **Sprachen** | Bestimmte Versionen: Python 2.7, 3.7 bis 3.10 · Java 8, 11 und 17 · Node.js 10, 12, 14 und 16 · PHP 5.5, 7.2, 7.3 und 7.4 · Ruby 2.5, 2.6, 2.7 und 3.0 · Go 1.11 bis 1.16 | Python, Java, Node.js, Go, Ruby, PHP oder .NET; benutzerdefinierte Runtime in Docker oder Code in anderen Sprachen |
| **Kosten** | Darauf ausgelegt, kostenlos oder sehr günstig zu laufen; die Abrechnung kann bei Inaktivität auf null sinken | — |
| **Skalierung** | Feingranular (_fine-grained_) | Schrittweise |
| **Runtimes** | Google stellt die Runtime-Binärdateien bereit und pflegt sie | Sie können **Binärdateien von Drittanbietern** installieren; nutzt Frameworks mit nativem Code |
| **Zugriff** | — | **SSH** möglich; die App kann **auf die lokale Festplatte schreiben**; Zugriff auf Projektressourcen im GCE-Netzwerk |
| **On-Prem-Konnektivität** | — | **Empfohlen** für die Anbindung einer On-Premises-DB über **Cloud VPN** |

#### ✅ Vorteile von Standard gegenüber Flexible

-   _Scaling is fine-grained._
-   _Google provides and maintains runtime binaries._
-   _Billing can drop to zero if your application is idle._

#### ✅ Vorteile von Flexible gegenüber Standard

-   _You can install third-party binaries._
-   _You can SSH in to your application._
-   _Your application can write to local disk._

#### App-Engine-Befehle

\# Administrar despliegues de App Engine
gcloud app

\# Crear una aplicación de App Engine en el proyecto actual
gcloud app create --region=<region>

\# Desplegar código y/o configuración de una aplicación de App Engine
gcloud app deploy

\# Listar las versiones que reciben tráfico (con su porcentaje)
gcloud app versions list --hide-no-traffic

### Cloud Run

Verwaltete Rechenplattform, mit der Sie **Container** ausführen können, die über Anfragen oder Events aufgerufen werden. Es ist eine Serverless-Plattform. Timeout 60 Minuten

-   Implementiert die **Knative-Serving-API**, mit der Serverless-Workloads auf Kubernetes laufen → **Cloud Run on GKE**.
-   Ermöglicht das Erstellen einer neuen Version (Revision) und das Konfigurieren eines **Traffic-Prozentsatzes zwischen Revisionen**.
-   **Cloud Run for Anthos**: Serverless-Erlebnis auf einer Anthos-Plattform; wenn Sie bereits Anthos nutzen, stellen Sie Workloads einfach in Hybrid- und Multi-Cloud-Umgebungen bereit.
-   **Was ist Anthos?** Plattform zur Anwendungsverwaltung, die eine Entwicklungs- und Betriebserfahrung für lokale und Cloud-Umgebungen bietet.

Anthos wurde in **GKE Enterprise** umbenannt; seine Funktionen sind heute in GKE Standard oder in separaten Produkten integriert (Config Sync, Policy Controller, **Cloud Service Mesh**, Google Distributed Cloud). Verwenden Sie „Cloud Service Mesh“ für Anthos Service Mesh.

#### Einsatzfälle von Cloud Run

🌍

#### Webdienste

-   **Websites**: fortgeschrittener Technologie-Stack, der dann auf eine DB in Cloud SQL zugreift.
-   **REST-API-Backend**.
-   **Interne Verwaltung**: Dokumente, Tabellen und andere benutzerdefinierte Integrationen.

🔄

#### Datenverarbeitung

-   **Leichte** Datentransformation.

🤖

#### Automatisierung

-   Zeitgesteuerte Dokumenterzeugung mit **Cloud Scheduler**.
-   Geschäfts-Workflow mit **Webhooks**: verbindet Abläufe mit einer ereignisbasierten Strategie.

### Cloud Functions FaaS

Function as a Service. Serverlose Ausführungsumgebung zum Erstellen und Verbinden von Cloud-Diensten: einfache Einzweckfunktionen, die an Events aus Ihrer Infrastruktur und Ihren Diensten gebunden sind. Sie werden in einer vollständig verwalteten Umgebung ausgelöst, ohne Infrastruktur bereitzustellen. **Kann auf null skalieren.** Timeout maximal 10 Minuten

Cloud Functions wurde am **21.08.2024** in **Cloud Run functions** umbenannt (2. Gen = Cloud Run functions; 1. Gen = „Cloud Run functions (1st gen)“). Seit Feb. 2025 werden sie aus Cloud Run bereitgestellt (GA). Die Runtime-Versionen und die 5 Event-Typen der Quelle entsprechen dem Originaldokument; nutzen Sie sie als konzeptionelle Referenz.

#### Drei Komponenten: Events → Trigger → Funktionen

**Event**Aktion, die in GCP stattfindet

**Trigger**Festlegung, wie auf das Event reagiert wird (hat eine zugeordnete Funktion)

**Funktion**Ihr Code in einer vollständig verwalteten Umgebung

Cloud Functions arbeitet nicht mit allen möglichen Events: Es ist darauf ausgelegt, auf **5 Event-Typen** zu reagieren.

| Event-Typ | Aktionen / Details |
| --- | --- |
| **Cloud Storage** | Events für Hochladen, Löschen und Archivieren |
| **Cloud Pub/Sub** | Events für das Veröffentlichen von Nachrichten |
| **HTTP** | 5 Aktionen: GET, POST, PUT, DELETE und OPTIONS |
| **Firebase** | Plattform zur Entwicklung mobiler Apps: DB-, Remote-Config- und Authentifizierungs-Trigger |
| **Cloud Monitoring und Logging** | Wird eine Nachricht in Stackdriver Logging geschrieben, kann sie an Cloud Pub/Sub weitergeleitet und von dort eine Cloud Function aufgerufen werden |

💳

#### Abrechnung: Zahlung nach Nutzung

-   Anzahl der Events.
-   Rechenzeit.
-   Netzwerk-Ein-/Ausgang (Ingress/Egress).

⌨️

#### Sprachen

Funktionen, geschrieben mit **JavaScript-, Python-3-, Go- und Java**\-Runtimes.

Läuft in jeder Standardumgebung von: Node.js (10 oder 12) · Python (3.7 oder 3.8) · Go (1.11 oder 1.13) · Java (11).

Cloud Functions nimmt Ihnen die Last ab, Server zu verwalten, Software zu konfigurieren, Frameworks zu aktualisieren und das Betriebssystem zu patchen. Google verwaltet Software und Infrastruktur; die Bereitstellung erfolgt automatisch als Reaktion auf Events. **Der Benutzer fügt nur den Code hinzu.**

#### Einsatzfälle von Cloud Functions

🔄

#### Datenverarbeitung / ETL

🪝

#### Webhooks

🔌

#### Einfache APIs

📱

#### Mobiles Backend über Firebase

📡

#### IoT

### Serverless-Entscheidungsbaum

*Serverless-Wahl: Funktion (Event) → Cloud Functions; Container → Cloud Run; Web-App mit verwalteten Runtimes → App Engine.*

### Wann was einsetzen?

| Wenn in der Aufgabe steht… | Wählen Sie | Warum |
| --- | --- | --- |
| Auf eine nach Cloud Storage hochgeladene Datei / Pub/Sub-Nachricht reagieren, leichtes ETL, Webhook | **Cloud Functions** | Eventgesteuertes FaaS, skaliert auf null, Zahlung nach Nutzung |
| Eigener Docker-Container, REST-API, Aufgaben von bis zu 60 min, ohne Cluster-Verwaltung | **Cloud Run** | Serverless-Container, Timeout 60 min, Traffic-Aufteilung pro Revision |
| Web-Anwendung mit plötzlichen Spitzen und minimalen Kosten, unterstützte Sprachen | **App Engine Standard** | Sandbox, feine Skalierung, Abrechnung kann null sein |
| Benutzerdefinierte Runtime, Binärdateien von Drittanbietern, lokale Festplatte, SSH, On-Prem-DB über Cloud VPN | **App Engine Flexible** | Docker auf GCE-VMs im GCE-Netzwerk |
| Volle Kontrolle über Kubernetes / App für neue Regionen ohne App Engine | **GKE** oder **Cloud Run** | Googles Empfehlung für das Refactoring |

**Timeouts**: App Engine **60 s** · Cloud Functions **10 min** (max.) · Cloud Run **60 min**.

„Eine On-Premises-DB über Cloud VPN“ + App Engine → **Flexible**. „Nur eine App-Engine-App pro Projekt und unveränderliche Region“ → neues Projekt für eine andere Region.

„A/B-Tests / Rollback“ → Traffic-Aufteilung zwischen Versionen (App Engine) oder Revisionen (Cloud Run).

### Selbsttest

**Eine App-Engine-Anwendung muss über Cloud VPN mit einer On-Premises-DB verbunden werden. Welche Umgebung wählen Sie?**

Die **flexible Umgebung**: Sie läuft in Docker-Containern auf GCE-VMs und greift auf Ressourcen des GCE-Netzwerks zu; sie wird für die Anbindung an On-Premises über Cloud VPN empfohlen.
**Sie wollen die App-Engine-App eines Projekts in einer anderen Region bereitstellen. Was tun Sie?**

Ein **neues Projekt** erstellen: Jedes Projekt unterstützt nur eine App-Engine-Anwendung, und ihre Region lässt sich nach dem Erstellen nicht mehr ändern.
**Eine Container-Aufgabe dauert 40 Minuten pro Anfrage, und Sie wollen keine Server verwalten. Cloud Functions, App Engine oder Cloud Run?**

**Cloud Run** (Timeout 60 min). Cloud Functions bleibt bei 10 min und App Engine bei 60 s.
**Sie wollen eine neue Version einer App-Engine-App nur für 10 % des Traffics veröffentlichen. Wie?**

Den Traffic mit `gcloud app services set-traffic <servicio> --split=v1=0.9,v2=0.1` zwischen Versionen aufteilen oder in der Konsole über „Versionen“ → „Aufteilen“. Das ermöglicht A/B-Tests und Rollback.
**Wenn ein Objekt in einen Bucket hochgeladen wird, wollen Sie ohne dauerhafte Server ein Vorschaubild erzeugen. Was verwenden Sie?**

**Cloud Functions** (heute Cloud Run functions) mit Cloud-Storage-Trigger: Upload-Event, Skalierung auf null und Zahlung nach Nutzung.

08b

## Cloud Operations: Monitoring, Logs und Metriken

Monitoring, Logging, Error Reporting, Trace und Profiler beantworten unterschiedliche Fragen zu Ihrem System; in der Prüfung müssen Sie wissen, welches Sie wann einsetzen und wie die Daten aufbewahrt und exportiert werden.

Die Marke Stackdriver → Cloud Operations heißt heute **Google Cloud Observability**: Cloud Monitoring, Cloud Logging (mit **Log Analytics**), Cloud Trace, Error Reporting, Cloud Profiler, **Managed Service for Prometheus** und Ops Agent mit OTLP/OpenTelemetry-Receiver.

### Observability-Stack: welches Tool welche Frage beantwortet

*Jedes Cloud-Operations-Tool beantwortet eine andere Frage. Cloud Debugger (Live-Inspektion) gibt es nicht mehr: 2023 abgeschaltet.*

| Tool | Frage | Kernpunkt |
| --- | --- | --- |
| **Cloud Monitoring** | Leistung, Uptime und Zustand? | Metriken, Zeitreihen, Alerts, Metrikbereich |
| **Cloud Logging** | Welche Events/Logs gibt es? | Buckets \_Required (400 d) und \_Default (30 d), Sinks |
| **Error Reporting** | Welche kritischen Fehler gibt es? | Automatische Gruppierung und sofortige Benachrichtigung |
| **Cloud Trace** | Wo liegt die Latenz? | Rolle Cloud Trace Agent; OpenTelemetry empfohlen |
| **Cloud Profiler** | Was verbraucht CPU/Speicher? | Daten 30 Tage; kompatibel mit VPC Service Controls |

### Cloud Monitoring

Laut **DORA** (DevOps Resource and Assessment) ist Monitoring „der Prozess des Sammelns, Analysierens und Nutzens von Informationen zur Überwachung von Anwendungen und Infrastruktur, um Geschäftsentscheidungen zu leiten. Monitoring ist eine Schlüsselfähigkeit, weil es einen Einblick in Systeme und Arbeit gibt“.

Sammelt Messwerte Ihres Dienstes und der Ressourcen von Google Cloud, **Amazon Web Services (AWS)**, der Anwendungsinstrumentierung und gehosteter Uptime-Probes. Bietet Einblick in Leistung, Uptime und allgemeinen Zustand der Cloud-Anwendungen.

-   **BindPlane**: sammelt Daten von über **150 Komponenten** gängiger Anwendungen, lokaler Systeme und Hybrid-Clouds (Metriken, Events und Metadaten von Projekten, Logs, Dienste, Systeme, Agenten, benutzerdefinierter Code, Cassandra, Nginx, Apache Web Server, ElasticSearch …). Im GCP-Projekt **ohne Zusatzkosten** enthalten.
-   Erzeugt Einblicke über **Dashboards**, Diagramme des **Metrik-Explorers** und **automatische Alerts**.

🆓

#### Automatisch

Kostenlose Aufnahme bei über **100 überwachten Ressourcen**; über **1500 Metriken** kostenlos verfügbar.

🔓

#### Open-Source-Standard

**Prometheus** und **OpenTelemetry** zum Erfassen von Metriken in Compute-Workloads.

🛠️

#### Anpassung

Verwalteter Dienst für Prometheus in **GKE** und **Cloud-Ops-Agent** in Compute Engine.

🔎

#### Visualisierung im Kontext

Visualisierungen und Alerts neben den Workloads in Google Cloud.

-   Um **Compute-Engine-Instanzen** zu überwachen, muss ein **Agent installiert** werden. Er kann beim Erstellen der Instanz installiert werden. **Ops Agent** basiert auf dem **OpenTelemetry**\-Standard.
-   Für **GKE**: Best Practice = **Google Managed Prometheus (GMP)**, Teil von Cloud Monitoring; die Metriken von Workloads und Clustern stehen als Prometheus-Daten zur Verfügung.

#### Typische Architektur: 3 Schichten

**1 · Erfassung**GKE, GCE, App Engine usw.

**2 · Speicherung**Speichert und leitet Daten weiter; die Cloud-Monitoring-API hilft, Metriken für die Detailanalyse zu sichten

**3 · Analyse und Visualisierung**Dashboards · Uptime-Checks · Alert-Richtlinien

#### Metriken

Die Messwerte heißen **Metriken**. Sie folgen einem Muster: Eigenschaften einer Entität, Zeiträume und ein numerischer Wert. Ihnen können **Labels** zugeordnet werden (nützlich zum Abfragen oder Filtern).

#### Zeitreihen (Time Series)

Menge von Metriken mit Zeitstempel, in Intervallen erfasst (jede Sekunde, jede Minute …). Jede Reihe ist einer Monitoring-Entität zugeordnet. Enthält **4 Informationsbestandteile**:

#### 1 · metric

-   **Metric-label**: Kombination von Label-Werten.
-   **Metric type**: verfügbare Labels und was die Punkte darstellen.

#### 2 · resource

Resource-label und Informationen zur Ressource, auf der die Metriken erfasst werden.

#### 3 · metricKind und valueType

Wie die Werte zu interpretieren sind; `valueType` ist der Datentyp des Messwerts.

#### 4 · points

Array von Werten mit Zeitstempeln.

#### Metriken mehrerer Projekte: Metrikbereich

Standardmäßig sieht ein Projekt nur die Metriken, die es selbst speichert. Der **Metrikbereich** legt fest, auf welche GCP-Projekte das aktuelle Projekt zugreifen kann.

**1**Ein Hauptprojekt auswählen

**2**Einen neuen Metrikbereich erstellen

**3**Monitoring → „Konfiguration“

**4**„GCP-Projekte hinzufügen“ und auswählen

### Cloud Logging

Vollständig verwalteter Dienst zum **Speichern\*, Suchen, Analysieren, Überwachen und Alarmieren** bei Log-Daten und -Events von GCP und AWS. Automatische Logs sind in App Engine, Cloud Run, Compute-Engine-Instanzen mit dem Logging-Agent und GKE integriert.

\*Sie können gespeichert und exportiert werden nach: **Cloud Pub/Sub, Cloud Storage und BigQuery**.

#### 📥 Erfassen

-   Cloud-Events, Konfigurationsänderungen und Daten von Kundendiensten.
-   Logs auf mehreren Ebenen der Ressourcenhierarchie.

#### 🔍 Analysieren

-   Echtzeitdaten mit dem **Logs Explorer**.
-   Nach Cloud Storage oder BigQuery exportierte Logs.

#### 📤 Exportieren

-   Cloud Storage; Pub/Sub für Echtzeitanalyse; BigQuery für **SQL**\-Abfragen.

Umfasst Speicher (**Log-Buckets**), den **Logs Explorer** und eine API zum Lesen/Schreiben von Einträgen, zum Abfragen und zur Steuerung, wie sie geroutet und verwendet werden.

-   Cloud-Logging-Agent: über die Monitoring-Seite (nur Linux); unter **Windows** manuelle Installation. Auch beim Erstellen der Compute-Engine-Instanz, **unabhängig vom Betriebssystem**.
-   In **GKE** ist er in neuen Clustern standardmäßig aktiviert (CLI oder Konsole); das Flag `--enable-cloud-logging` konfiguriert ihn automatisch.

#### Standard-Aufbewahrung

**Data Access Logs**30 Tage (konfigurierbar bis zu 3650 Tage = 10 Jahre)

**Admin-Logs**400 Tage

**Exportieren (Log Sink)**Cloud Storage oder BigQuery, um die Aufbewahrung zu verlängern

#### Architektur von Cloud Logging

*Collection → Router (Filter) → Standard-Buckets oder Sinks → Analyse-Tools.*

-   **Log Collection**: Ursprung der Logs (Google-Cloud-Dienste wie GCE, App Engine, GKE oder eigene Anwendungen).
-   **Log Router**: leitet die Logs mit einer Kombination aus **Einschluss- oder Ausschlussfiltern** an ihr Ziel. Optimiert für Streaming-Daten und zuverlässiges Buffering; sendet an beliebige Kombinationen von _Sink Locations_.
-   Standardmäßig landen Einträge in einem der vordefinierten Buckets. **Ausschlussfilter** können das teilweise oder ganz verhindern; Einschluss + Ausschluss steuern, welche Einträge in welchem Ziel landen und welche ignoriert werden.

#### Standard-Buckets

Für jedes Projekt erstellt Cloud Logging automatisch **zwei Buckets**, `_Required` und `_Default`, sowie deren Sinks mit denselben Namen.

|  | \_Required | \_Default |
| --- | --- | --- |
| **Inhalt** | Audit-Logs von **Admin Activity, System Event** und **Transparency Access** | Alle anderen aufgenommenen Logs, außer denen im Bucket \_Required |
| **Aufbewahrung** | **400 Tage**, nicht änderbar | **30 Tage**, außer bei benutzerdefinierter Aufbewahrungsregel |
| **Kosten** | Keine Gebühr | Standardpreise von Cloud Logging |
| **Löschen** | Kann nicht gelöscht werden | Kann nicht gelöscht werden, aber der Log Sink, der dorthin routet, lässt sich **deaktivieren** |

#### Log Sinks (Senken)

Ziele, in denen Logs gespeichert werden, wenn es nicht die Standardorte sind. Einsatzfälle: Log-Speicherung über längere Zeiträume, Abfrage mit SQL und Zugriffskontrolle. Sie können in **Projekten, Organisationen, Ordnern und Rechnungskonten** erstellt werden.

#### Log-Buckets

Für die Speicherung von Logs ausgelegte Container.

#### Pub/Sub-Topics

An andere Dienste routen: Drittanbieterlösungen oder Systeme mit eigenem Code.

#### BigQuery

Speichern und analysieren; die Logs werden in ein Dataset geschrieben.

#### Cloud Storage

Speicherung von Logs in einem Bucket.

#### Splunk

Integration in ein bestehendes Splunk-basiertes System.

#### Andere Projekte

Zugriffskontrolle für eine Teilmenge von Einträgen.

#### Log-Analyse

-   **Logs Explorer**: optimiert für die Fehlerbehebung (z. B. _Log Streaming_). Dient zum Erstellen von Abfragen; es lassen sich **Ausschlüsse** anlegen, um unerwünschte Einträge herauszufiltern, mit **sofortiger Wirkung**.
-   **Error Reporting**: reagiert mit Benachrichtigungen und automatischer Gruppierung auf kritische Fehler.
-   **Log Analytics**: erweitert die Tools um _Ad-hoc_\-Log-Analyse.

#### Verfügbare Log-Typen

| Typ | Was es ist |
| --- | --- |
| **Platform Logs** | Von Google-Cloud-Diensten geschrieben; helfen beim Debuggen und beim Verständnis der genutzten Dienste |
| **Component Logs** | Wie die Platform Logs, aber von Google-Softwarekomponenten erzeugt, die auf Ihren Systemen laufen |
| **Security Logs** | Beantworten „Wer hat was, wann und wo getan?“ |
| **Cloud Audit Logs** | Administrative Aktivitäten und Zugriffe auf Google-Cloud-Ressourcen. Erfordert die Rolle **Logging/Logs Viewer** oder **Project/Viewer**. Aufbewahrung **400 Tage**, kostenlos |
| **Access Transparency** | Aktionen des **Google-Personals** beim Zugriff auf Ihre Inhalte |
| **User-written Logs** | Von eigenen Apps und Diensten geschrieben, über **Ops Agent**, die **Cloud Logging API** oder Client-Bibliotheken |

#### Aggregationsebenen (Aggregation Levels)

Organization-level sink  
aggregiert auf Organisationsebene (Unterordner und untergeordnete Projekte)

⬇

Folder-level sink  
auf Ordnerebene (Unterordner oder untergeordnete Projekte)

⬇

Project-level sink  
alle Logs eines bestimmten Projekts

### Error Reporting

Aggregiert und zeigt Fehler aus Cloud-Diensten an. Über eine zentrale Oberfläche findet man neue oder besonders wichtige Fehler. Für neue Fehler lassen sich **Alerts** anlegen.

⚡

#### Echtzeit

Fehler werden in **Sekunden** verarbeitet und angezeigt.

🔎

#### Schnellansicht

Seite mit Details zu den Fehlern.

🔔

#### Sofortbenachrichtigung

Meldet sofort, wenn sich ein neuer Fehler **nicht mit den bestehenden gruppieren lässt**.

#### So aktivieren Sie es

-   Die **Error Reporting API** aktivieren.
-   In Ihrem Code: die **Client-Bibliotheken** und die Rolle **Error Reporting Writer** installieren.
-   **App Engine (Flexible und Standard), Cloud Run, Cloud Functions und Apps Script**: automatisch aktiviert.
-   **GKE**: beim Erstellen des Clusters den Scope `cloud-platform` (cloud-platform access scope) hinzufügen.
-   **Compute Engine**: Das Dienstkonto (service account) muss die Rolle Error Reporting Writer haben.
-   **Außerhalb von Google Cloud**: Projekt-ID und Anmeldedaten des Dienstkontos angeben.

### Cloud Debugger Abgeschaltet

Erlaubte es, den Zustand einer Anwendung an beliebiger Codestelle zu untersuchen, ohne sie anzuhalten oder zu verlangsamen und ohne Logging-Anweisungen hinzuzufügen. Diente in Test, Entwicklung und Produktion und fügte der Anfrage nur beim Erfassen des Zustands **weniger als 10 ms** Latenz hinzu.

**Cloud Debugger wurde am 31.05.2023 abgeschaltet.** Alternative: Open-Source-Snapshot-Debugger (archiviert am 07.09.2023). Kommt in der Prüfung nicht mehr vor.

### Cloud Trace

System für **verteiltes Tracing**, das Latenzdaten von Anwendungen sammelt und nahezu in Echtzeit in der Konsole anzeigt. Sammelt von App Engine, Compute-Engine-Instanzen und GKE. Analysiert automatisch alle Traces, um detaillierte Latenzberichte zu erzeugen, Verschlechterungen anzuzeigen und aktuelle Leistungsänderungen kontinuierlich zu erkennen.

#### Automatisches Tracing

-   **App Engine Standard**: Java-8-, Python-2.5- und PHP-5-Apps benötigen für URI-Anfragen keine Client-Bibliotheken.
-   **Cloud Functions und Cloud Run**: Latenz eingehender und ausgehender HTTP-Anfragen wird automatisch erfasst.

#### App instrumentieren empfohlen

Mit den Google-Client-Bibliotheken oder **OpenTelemetry**.

Erforderliche Rolle: **Cloud Trace Agent**, die externen Systemen oder Compute-Engine- und GKE-Umgebungen erteilt wird, die **nicht das Standard-Dienstkonto verwenden**. Standardzugriff: App Engine, Cloud Run, Cloud Functions, GKE\* und Compute Engine\*.

_\*Sofern sie das Standard-Dienstkonto verwenden._

### Cloud Profiler

**Statistischer Profiler mit geringem Overhead**, der kontinuierlich aus Ihren Produktions-Apps die **Speicherzuweisung und CPU-Nutzung** sammelt und dem Quellcode zuordnet, um die ressourcenintensivsten Teile zu finden.

#### Profiling-Agent

Wird auf den VMs installiert, die die Anwendung ausführen, und sammelt Daten, während sie läuft.

#### Profiler-Oberfläche

Zeigt, wie CPU- und Speicherstatistiken mit Bereichen der Anwendung korrelieren.

#### Aufbewahrung und Sicherheit

-   Profile werden **30 Tage** aufbewahrt (zur Langzeitspeicherung herunterladbar).
-   Kompatibel mit **VPC Service Controls**.

### Wann was einsetzen?

| Wenn in der Aufgabe steht… | Wählen Sie |
| --- | --- |
| Alerts für Uptime/CPU/Latenz oder Metrik-Dashboards ansehen | **Cloud Monitoring** |
| Logs > 30 Tage aufbewahren / mit SQL abfragen | **Log Sink** nach Cloud Storage oder BigQuery |
| Logs an Splunk oder ein Drittsystem senden | **Log Sink** nach Pub/Sub |
| Logs der gesamten Organisation zentralisieren | **Sink auf Organisationsebene** (oder Ordnerebene) |
| Über neue, gruppierte Fehler der Anwendung benachrichtigen | **Error Reporting** |
| Ein Microservice ist langsam; in welchem Aufruf? | **Cloud Trace** |
| Welche Funktion verbraucht in Produktion CPU/Speicher? | **Cloud Profiler** |
| Wer hat was im Projekt getan? | **Cloud Audit Logs** |
| Einen GKE-Cluster mit Prometheus überwachen | **Google Managed Prometheus** |

**Aufbewahrungen**: \_Required **400 d** (nicht änderbar, kostenlos, nicht löschbar) · \_Default **30 d** · Data Access **30 d** (bis 3650 d) · Admin-Logs **400 d** · Profiler **30 d**.

Um Metriken mehrerer Projekte zu sehen → **Metrikbereich** (Hauptprojekt). Um die Aufbewahrung zu verlängern oder mit SQL abzufragen → **Sink nach Cloud Storage/BigQuery**.

Falle: Compute-Engine-Instanzen **brauchen einen Agent** (Ops Agent); in GKE ist Logging in neuen Clustern standardmäßig aktiviert.

### Selbsttest

**Ein Audit verlangt, die Data-Access-Logs 5 Jahre aufzubewahren und mit SQL abzufragen. Was tun Sie?**

Einen **Log Sink** nach **BigQuery** erstellen (SQL-Abfrage); alternativ Cloud Storage für günstige Archivierung. Standardmäßig werden Data Access Logs 30 Tage gespeichert und können bis zu 3650 Tage konfiguriert werden.
**Sie wollen die Logs aller Projekte eines Ordners in einem Projekt zentralisieren. Welche Konfiguration?**

Ein **Log Sink auf Ordnerebene** (aggregiert die Logs von Unterordnern und untergeordneten Projekten) zum zentralen Ziel; auf Organisationsebene, wenn er das gesamte Unternehmen umfasst.
**Können Sie die 400-Tage-Aufbewahrung des Buckets _Required verkürzen oder ihn löschen?**

Können Sie die 400-Tage-Aufbewahrung des Buckets \_Required verkürzen oder ihn löschen?

Nein: Seine Aufbewahrung lässt sich nicht ändern, und er kann nicht gelöscht werden (keine Gebühr). Beim **\_Default** (30 d) können Sie die Aufbewahrung anpassen oder seinen Sink deaktivieren, aber ebenfalls nicht löschen.
**Ein Monitoring-Projekt soll Metriken von 10 Produktionsprojekten anzeigen. Wie?**

Ein Hauptprojekt wählen und einen **Metrikbereich** erstellen; in Monitoring → Konfiguration → „GCP-Projekte hinzufügen“.
**Eine API ist langsam, und Sie vermuten eine Abhängigkeit von mehreren Microservices. Welches Tool findet, wo die Zeit verloren geht, und welches identifiziert die Funktion, die CPU verbraucht?**

**Cloud Trace** (verteiltes Latenz-Tracing), um den langsamen Aufruf zu finden, und **Cloud Profiler** (CPU und Speicher pro Code) für die teure Funktion.

09

## Datenanalyse

Pub/Sub, Cloud Tasks, Dataproc, Dataflow, Dataprep, Datalab und Composer: wie Daten bewegt, transformiert und orchestriert werden. In der Prüfung müssen Sie fast immer das richtige Tool wählen.

### Datenpipeline: Streaming und Batch

*Streaming: Apps → Pub/Sub → Dataflow → BigQuery/Bigtable. Batch: Cloud Storage → Dataflow oder Dataproc → Ziel. Composer orchestriert es.*

### 📨 Pub/Sub

**Globale** Ressource. Ermöglicht Diensten die **asynchrone** Kommunikation mit Latenzen von etwa **100 Millisekunden**. Wird in Datenintegrations-Pipelines und Streaming-Analysen zum Übertragen und Verteilen von Daten verwendet.

Erstellt Systeme aus Event-Produzenten und -Konsumenten, genannt **Publisher** und **Subscriber**. Sie kommunizieren asynchron über Event-Streaming statt über synchrone Remote Procedure Calls (RPC).

**Publisher**veröffentlicht ein Event

**Topic**verteilt

**Subscription**1 pro Konsument

**Subscriber**verarbeitet das Event

#### Anwendungsfälle

👆

Übertragung von Benutzerinteraktionen und Server-Events

⚡

Verteilung von Events in Echtzeit

🔁

Daten zwischen Datenbanken replizieren

🧵

Parallele Verarbeitung und Workflows

🚌

Enterprise-Event-Bus

📡

Datenstreaming von Anwendungen, Diensten oder IoT-Geräten

🗃️

Aktualisierung verteilter Caches

⚖️

Lastverteilung für Zuverlässigkeit

Wird verwendet, um **Cloud-Functions-Trigger** (heute Cloud Run functions) auszuführen. Unterstützt **implizite Aufrufe**.

#### Arten von Pub/Sub-Diensten

| Dienst | Wann | Merkmale |
| --- | --- | --- |
| **Pub/Sub** | Standardoption für die meisten Benutzer und Anwendungen | Zuverlässigkeit und die größte Auswahl an Integrationen. Garantiert **synchrone Replikation der Daten in mindestens zwei Zonen**. |
| **Pub/Sub Lite** | Eigenständiger Messaging-Dienst, entwickelt für **geringere Kosten** | Geringere Zuverlässigkeit. **Zonale** Topics (nur eine Zone) oder **regionale** Topics (replizieren die Daten **asynchron** in eine zweite Zone). |

Erweiterung · nicht im MCP verifiziert Pub/Sub Lite wurde von Google als veraltet angekündigt (Abschaltung für 2026 geplant): Verwende für Prüfungen und neue Designs das Standard-Pub/Sub. Das Originaldokument führt es noch als gültige Option auf.

#### Pub/Sub-Befehle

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

Das Quelldokument schreibt diese beiden Befehle als `gcloud pubsub topics list subscriptions` und `gcloud pubsub topics detach-subscriptions`; die übliche CLI-Syntax verwendet Bindestriche (`list-subscriptions`, `detach-subscription`), wie oben gezeigt.

### ✅ Cloud Tasks

Vollständig verwalteter Dienst zur Verwaltung von **Ausführung, Verteilung und Zustellung** einer großen Anzahl verteilter Aufgaben. Die Aufgaben können in **App Engine** oder an einem beliebigen **HTTP-Endpunkt** ausgeführt werden.

#### Cloud Tasks

-   **Explizite Aufrufe**: Der Publisher hat die volle Kontrolle über die Ausführung
-   **Regionale** Verfügbarkeit

#### Pub/Sub

-   **Implizite Aufrufe**: Der Publisher weiß nicht, wer konsumiert
-   **Globale** Ressource

### ⚙️ Dataproc

Verwalteter **Spark- und Hadoop**\-Dienst für Batch-Verarbeitung, Abfragen, Streaming und maschinelles Lernen. Mit der Automatisierung von Dataproc lassen sich Cluster erstellen, einfach verwalten und **Kosten sparen, indem man sie bei Nichtgebrauch abschaltet**.

Einzigartige Vorteile gegenüber der Konkurrenz für Cluster mit **3 bis 100 Knoten**:

💰

#### Niedrige Kosten

Preis von nur 1 Cent pro vCPU im Cluster und Stunde. Können Preemptible-Instanzen enthalten.

⏱️

#### Schnelligkeit

Start, Skalierung und Herunterfahren von Clustern im Durchschnitt in **90 Sekunden oder weniger**.

🔌

#### Integriert

BigQuery, Cloud Storage, Cloud Bigtable, Cloud Logging und Monitoring.

🧰

#### Verwaltet

Ohne Administrator oder Spezialsoftware.

🚚

#### Einfach und vertraut

Bestehende Projekte lassen sich leicht übernehmen, ohne sie neu zu entwickeln.

#### Dataproc-Befehle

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

Verwalteter Dienst für eine große Bandbreite an Datenverarbeitungsmustern. Basiert auf **Apache Beam** (Open Source; Sprachen **Python und Java**). Dient zum Transformieren und Anreichern von **Stream**\-Daten (Echtzeit) und **Batch**\-Daten (historisch) mit gleicher Zuverlässigkeit und Ausdrucksstärke. Ermöglicht die Entwicklung von **ETL von Grund auf** in Pipelines.

📈

Streaming-Analysen

🧠

Künstliche Intelligenz in Echtzeit

🌡️

Verarbeitung von Sensor- und Protokolldaten

#### Dataflow-Befehle

\# Administrar recursos de Dataflow
gcloud dataflow
\# Listar todos los jobs de Dataflow
gcloud dataflow jobs list
\# Ejecutar un job de Dataflow desde una ruta específica
gcloud dataflow jobs run

### 🧹 Dataprep

Intelligenter, integrierter Datendienst, **betrieben von Trifacta**: untersucht, bereinigt und bereitet strukturierte oder unstrukturierte Daten **visuell** für Analysen, Berichte und maschinelles Lernen auf. Er ist **serverless** und arbeitet in jeder Größenordnung (ohne Infrastrukturverwaltung).

-   Die zu untersuchenden Daten müssen in einem **Cloud Storage-Bucket** liegen.
-   Lässt sich mit **BigTable** und **BigQuery** integrieren.

### 📓 Datalab

Daten interaktiv mit **Python und SQL** erkunden, visualisieren, analysieren und transformieren. Arbeitet mit **Notebooks**.

Laut der im Original zitierten Dokumentation wurde Datalab am **11\. August 2022** eingestellt; es wird durch **Vertex AI Workbench** (und Colab Enterprise) ersetzt. Dataprep ist weiterhin dokumentiert; für moderne Datenaufbereitung: BigQuery data preparation mit Gemini und Dataform Erweiterung.

### 🎼 Cloud Composer

**Vollständig verwalteter Dienst zur Orchestrierung von Workflows**, aufbauend auf **Apache Airflow** (Open Source, arbeitet mit **Python**). Erspart den Aufwand, eine lokale Airflow-Instanz zu installieren und zu verwalten.

### Wann was verwenden

| Dienst | Einsetzen, wenn … | Schlüsselwörter in der Aufgabe |
| --- | --- | --- |
| **Pub/Sub** | Du brauchst entkoppeltes asynchrones Messaging oder Event-Ingestion | Ereignisse, IoT, Publisher/Subscriber, entkoppeln, ~100 ms, global |
| **Cloud Tasks** | Du willst die Ausführung von Aufgaben an einen HTTP-/App-Engine-Endpunkt explizit steuern | Task-Warteschlange, Rate Limiting, explizite Aufrufe, regional |
| **Dataproc** | Du hast bereits **Spark/Hadoop**\-Jobs und willst sie ohne Neuentwicklung migrieren | Hadoop, Spark, bestehenden Cluster migrieren, Preemptible-Instanzen, 90 s |
| **Dataflow** | Neue Pipeline, **Stream und Batch** mit demselben Code, serverless | Apache Beam, Streaming, ETL, Echtzeit, ohne Cluster-Verwaltung |
| **Dataprep** | Daten **visuell** und ohne Code bereinigen | Trifacta, aufbereiten, bereinigen, Wrangling |
| **Composer** | Workflows mit Abhängigkeiten zwischen Diensten orchestrieren | Airflow, DAG, Workflow, Pipelines planen |
| **Datalab / Workbench** | Interaktive Exploration mit Notebooks | Notebook, Python, SQL |

„Lokales Hadoop/Spark mit minimalen Änderungen migrieren“ → **Dataproc**. „Streaming und Batch mit einem einzigen Modell verarbeiten, ohne Infrastrukturverwaltung“ → **Dataflow**. „Mehrere Jobs mit Abhängigkeiten orchestrieren“ → **Composer**. „Producer und Consumer entkoppeln“ → **Pub/Sub**; „Ich entscheide, wann und wie jede Aufgabe ausgeführt wird“ → **Cloud Tasks**.

### Selbsttest

**Du hast Hunderte Spark-Jobs in einem lokalen Hadoop-Cluster und willst mit minimalem Aufwand migrieren und durch Abschalten inaktiver Cluster sparen. Welchen Dienst wählst du?**

**Dataproc**: verwaltetes Spark/Hadoop, ohne Projekte neu zu schreiben; Cluster starten in ca. 90 s und lassen sich bei Nichtnutzung abschalten; unterstützt Preemptible-Instanzen.
**Du brauchst eine Pipeline, die IoT-Sensorereignisse in Echtzeit verarbeitet und auch historische Daten mit derselben Logik neu verarbeitet. Welche Architektur?**

Geräte → **Pub/Sub** → **Dataflow** (Apache Beam erlaubt denselben Code für Stream und Batch) → BigQuery/Bigtable.
**Eine Anwendung muss Aufgaben an einen HTTP-Endpunkt senden und dabei Taktung und Wiederholungen vom Sender aus steuern. Pub/Sub oder Cloud Tasks?**

**Cloud Tasks**: explizite Aufrufe; der Publisher hat die volle Kontrolle über die Ausführung. Pub/Sub arbeitet mit impliziten Aufrufen.
**Ein Analystenteam ohne Programmierkenntnisse muss CSV-Dateien in Cloud Storage bereinigen, bevor sie in BigQuery geladen werden. Was würdest du verwenden?**

**Dataprep** (Trifacta): visuelle Aufbereitung, serverless; erfordert die Daten in einem Cloud Storage-Bucket und integriert sich mit BigQuery.

10

## Repositories und CI/CD

Vom Commit zum bereitgestellten Container: Source Repositories, Cloud Build, Artifact Registry und Container Registry (zusätzlich Cloud Deploy als Erweiterung).

### CI/CD-Ablauf in Google Cloud

**1\. Repository**Push / Codeänderung

**2\. Trigger**Cloud Build erkennt das Ereignis

**3\. Cloud Build**Test + Container-Build

**4\. Artifact Registry**speichert das Image

**5\. Bereitstellung**GKE / Cloud Run / GCE / GAE (Cloud Deploy)

*Typische Pipeline: Codeänderung → Trigger → Build/Test → Image in Artifact Registry → Binary-Authorization-Richtlinie → Laufzeitumgebung.*

### 📁 Cloud Source Repositories

Vollständige **private Git-Repositories**, gehostet in GCP, für kollaborative Entwicklung mit Versionskontrolle. Verwendet die **gleichen Git-Befehle** und **Cloud Storage-Berechtigungen**. Du kannst mehrere Repositories im selben Projekt erstellen und ein **bestehendes GitHub- oder BitBucket-Repository verbinden**.

**Cloud Source Repositories befindet sich im End of Sale**: nicht mehr für Neukunden verfügbar (künftige Abschaltung mit mindestens 1 Jahr Vorlauf angekündigt). Alternativen: **Secure Source Manager** oder GitHub/GitLab/Bitbucket über Developer Connect / Cloud Build repositories.

### 🏗️ Cloud Build

**Serverlose** CI/CD-Plattform. Führt Builds in Google Cloud aus: importiert Quellcode aus verschiedenen Repositories oder Cloud Storage-Bereichen, führt den Build gemäß Vorgaben aus und erzeugt Artefakte wie **Docker-Container oder Java-Archive**.

#### Lebenszyklus eines Builds

**Vorbereiten**Anwendungscode und alles Nötige

**Konfigurieren**Konfigurationsdatei in YAML oder JSON mit Anweisungen für Cloud Build

**Senden**den Build an Cloud Build

**Ausführen**Cloud Build führt gemäß Konfiguration aus

**Veröffentlichen**gegebenenfalls werden die Artefakte an Artifact Registry gesendet

#### Cloud Build Triggers (Auslöser)

Ermöglichen die **CI/CD-Automatisierung**. Sie lauschen auf eingehende Ereignisse (z. B. einen neuen Commit in einem Repository) und führen automatisch einen Build aus; auch bei Änderungen im Repository oder Quellcode.

**Trigger**: Änderung an Code/Repository → löst Aktionen aus → **Code testen, Container bauen und in der Registry speichern** (in der Quelle Container Registry; heute Artifact Registry).

### 📦 Artifact Registry

Ein einziger Ort zum Speichern und Verwalten von **Paketen und Docker-Container-Images**.

#### Integration

-   CI/CD-Dienste von Google Cloud oder vorhandene Tools
-   Speichert Artefakte von Cloud Build
-   Stellt in GKE, Cloud Run, GCE und App Engine Flexible bereit

#### Sicherheit

-   IAM: einheitliche Anmeldedaten und Zugriffskontrolle
-   Schützt die Software-Lieferkette
-   Container Analysis: Metadaten und Schwachstellen
-   Binary Authorization: Bereitstellungsrichtlinien
-   Sicherheitsperimeter mit VPC Service Controls

#### Organisation

-   Mehrere regionale Repositories in einem einzigen GCP-Projekt
-   Speichert auch vertrauenswürdige Abhängigkeiten, die bei Bereitstellungen und Builds verwendet werden

Integriert sich mit Cloud Build und anderen CI/CD-Systemen. **Erweitert die Funktionen von Container Registry und ist die empfohlene Container-Registry** für Google Cloud.

### 🗂️ Container Registry

Private Registry für Container-Images, die die Formate **Docker Image Manifest V2 und OCI** unterstützt. Bietet eine **Teilmenge** der Funktionen von Artifact Registry.

Hinweis aus dem Original (21.02.2023): Der Dienst war noch verfügbar und mit der Google-Enterprise-API kompatibel; neue Funktionen gibt es nur in Artifact Registry, und er erhalte nur noch kritische Sicherheitskorrekturen. Es wird empfohlen, die Migrationsdokumentation zu konsultieren.

**Container Registry ist veraltet**: am 15.05.2023 als deprecated eingestuft, Schreibzugriff ab dem **18.03.2025** beendet. Ersatz: **Artifact Registry**. In der aktuellen Prüfung gilt: Jede Antwort mit einer Image-Registry → Artifact Registry.

### 🚀 Erweiterung: Cloud Deploy

Erweiterung **Cloud Deploy** ist der verwaltete Dienst für **Continuous Delivery (CD)** nach GKE, Cloud Run und andere Ziele: Er definiert eine _Delivery-Pipeline_ mit Stufen (Dev → Test → Produktion), Promotions und Freigaben und unterstützt Strategien wie Canary. Cloud Build übernimmt die **C**I; Cloud Deploy übernimmt die **C**D. Binary Authorization kann bei der Bereitstellung Richtlinien erzwingen (siehe Kapitel 13).

### Wann was verwenden

| Bedarf | Dienst |
| --- | --- |
| Privates Git-Repository in GCP (historisch; End of Sale) | Cloud Source Repositories → Alternative Secure Source Manager / GitHub |
| Images beim Commit automatisch kompilieren, testen und bauen | Cloud Build + Triggers |
| Docker-Images und Pakete (Maven, npm …) mit IAM und Scans speichern | Artifact Registry |
| Releases mit Freigaben zwischen Umgebungen promoten | Cloud Deploy Erweiterung |
| Nicht signierte/nicht freigegebene Images blockieren | Binary Authorization |

„Tests und Build beim Push automatisieren“ → **Cloud Build Trigger**. „Empfohlene Container-Registry“ → **Artifact Registry** (nicht Container Registry). „Nur verifizierte Images bereitstellen“ → **Binary Authorization**. „Serverloser CI/CD-Dienst“ → Cloud Build.

### Selbsttest

**Jeder Commit auf den Hauptzweig soll Tests starten, das Image bauen und speichern. Was konfigurierst du?**

Einen **Cloud Build Trigger** auf dem Repository mit einer YAML/JSON-Konfigurationsdatei; das resultierende Image wird in **Artifact Registry** veröffentlicht.
**Dein Unternehmen nutzte Container Registry und muss die aktuelle Empfehlung von Google erfüllen. Was tust du?**

Zu **Artifact Registry** migrieren: Es ist die empfohlene Registry, erweitert Container Registry und unterstützt IAM, Container Analysis, Binary Authorization und VPC Service Controls.
**Du hast den Code bereits in GitHub. Musst du ihn zu Cloud Source Repositories migrieren, um Cloud Build zu nutzen?**

Nein: Cloud Build kann Code aus mehreren Repositories importieren, und Cloud Source Repositories erlaubt die Verbindung mit GitHub/BitBucket. Außerdem befindet sich CSR im End of Sale.
**Welcher Dienst kann verhindern, dass in GKE ein Image bereitgestellt wird, das die CI-Pipeline nicht durchlaufen hat?**

**Binary Authorization**: wendet eine Richtlinie an, die die Bereitstellung anhand von Attestierungen/Richtlinie erlaubt oder blockiert.

11

## KI/ML und APIs

KI-Produkte für Data Scientists und Entwickler sowie API-Verwaltung mit Cloud Endpoints. Ergänzt durch Vertex AI, Gemini und Apigee als Erweiterung.

### In Google Cloud verfügbare KI-Produkte

🔬

#### KI für Data Scientists

-   **Vertex AI** / **Explainable AI**
-   **Vertex AI Workbench**

🧑‍💻

#### KI für Entwickler

-   AutoML
-   Cloud-APIs (Reference)
-   Cloud Natural Language
-   Dialogflow
-   Vision AI

### 🔍 Explainable AI

Tools und Frameworks, um **Modelle des maschinellen Lernens zu interpretieren und zu verstehen**. Hilft, die Ergebnisse des Modells bei **Regressions- und Klassifizierungsaufgaben** nachzuvollziehen.

### 👁️ Vision AI

Extrahiert wertvolle Informationen aus Bildern mit **AutoML Vision** oder nutzt **vortrainierte Modelle der Vision API**, um Emotionen zu erkennen, Text zu interpretieren und mehr.

### 🔌 APIs in Google Cloud

-   Google-APIs verwenden ein **Versionierungsschema**, um inkompatible Änderungen (Breaking Changes) zu vermeiden.
-   Schnittstellen müssen eine **Hauptversionsnummer** angeben. Führt eine API eine inkompatible Änderung ein, muss sie ihre **Version erhöhen**, damit der Code nicht plötzlich ausfällt.
-   Eine neue Hauptversion **darf nicht von einer früheren Hauptversion** derselben API abhängen. Eine API kann von anderen APIs abhängen; eine **stabile** Version darf nur von **stabilen** Versionen anderer APIs abhängen.

### 🛡️ Cloud Endpoints

API-Verwaltungssystem, das hilft, APIs zu **schützen, zu überwachen, zu analysieren und mit Kontingenten zu versehen**, und zwar mit derselben Infrastruktur, die Google für eigene APIs nutzt. Nach der Bereitstellung einer API kann das **Cloud Endpoints-Portal** genutzt werden, um ein Entwicklerportal zu erstellen.

**Client**App / Entwickler

**Cloud Endpoints**Authentifizierung · Kontingente · Monitoring

**Deine API**gehostetes Backend

Drei Optionen, je nachdem, wo die API gehostet wird und welches Kommunikationsprotokoll sie nutzt:

#### Cloud Endpoints für OpenAPI

REST-APIs, beschrieben mit OpenAPI (das Original schreibt „OpenAI“; das ist ein Tippfehler).

#### Cloud Endpoints für gRPC

APIs mit gRPC-Protokoll.

#### Cloud Endpoints für die App Engine-Standardumgebung

In App Engine Standard gehostete APIs.

### ✨ Erweiterung: Vertex AI, Gemini und Apigee

Erweiterung

#### Vertex AI

Einheitliche ML/KI-Plattform: Training, AutoML, Modellbereitstellung, Workbench, Explainable AI und Model Garden.

Erweiterung

#### Gemini

Googles Familie generativer Modelle, über Vertex AI nutzbar für Text, Bild und Multimodal (generative KI).

Erweiterung

#### Apigee

API-Verwaltung auf Enterprise-Niveau (Portal, Monetarisierung, erweiterte Richtlinien, Analysen). Cloud Endpoints ist die leichtgewichtige Option, um eigene APIs zu schützen und zu messen.

Erweiterung Allgemeines Prüfungswissen, nicht aus dem Originaldokument entnommen: Spricht die Aufgabe von **verwalteter generativer KI** → Vertex AI/Gemini; von **API-Verwaltung mit Monetarisierung und Enterprise-Portal** → Apigee.

### Wann was verwenden

| Bedarf | Produkt |
| --- | --- |
| Verstehen, warum ein Modell eine bestimmte Vorhersage liefert | Explainable AI |
| Objekte, Text oder Emotionen in Bildern erkennen | Vision AI (vortrainierte Vision API oder AutoML Vision mit eigenen Daten) |
| Chatbots/Konversationsagenten | Dialogflow |
| Textanalyse, Stimmung, Entitäten | Cloud Natural Language |
| Modelle ohne ML-Erfahrung trainieren | AutoML |
| Deine API authentifizieren, mit Kontingenten versehen und überwachen (OpenAPI/gRPC/GAE) | Cloud Endpoints |
| Enterprise-API-Programm mit Portal, Monetarisierung und erweiterten Analysen | Apigee Erweiterung |

„Black-Box-Modell, die Aufsicht verlangt eine Begründung der Entscheidungen“ → **Explainable AI**. „Die Nutzung einer eigenen API in GKE/GAE schützen und begrenzen“ → **Cloud Endpoints**. „Clients nicht durch API-Änderungen brechen“ → **neue Hauptversion**, die nicht von der vorherigen abhängt.

### Selbsttest

**Ein Versicherer muss gegenüber Aufsichtsbehörden begründen, warum sein Klassifizierungsmodell bestimmte Anträge ablehnt. Welches Tool verwendest du?**

**Explainable AI**: hilft, die Ergebnisse von Regressions- und Klassifizierungsmodellen zu interpretieren und zu verstehen.
**Du willst Text und Emotionen in Fotos erkennen, ohne ein Modell zu trainieren. Was wählst du?**

Die **vortrainierten Modelle der Vision API** (Vision AI). AutoML Vision nur, wenn du ein mit eigenen Bildern trainiertes Modell brauchst.
**Du willst eine in GKE gehostete gRPC-API schützen, überwachen und mit Kontingenten versehen. Welcher Dienst?**

**Cloud Endpoints für gRPC**; ermöglicht zusätzlich ein Entwicklerportal.
**Du führst eine inkompatible Änderung in einer öffentlichen API ein. Wie verhinderst du, dass Clients ausfallen?**

Veröffentliche eine **neue Hauptversion** (die alte bleibt aktiv). Die neue darf nicht von der alten abhängen, und eine stabile Version darf nur von stabilen Versionen anderer APIs abhängen.

12

## Bereitstellungs- und Teststrategien

Wie man eine neue Version mit minimalem Risiko ausrollt (Recreate, Rolling, Blue/Green) und wie man sie mit echten Nutzern testet (Canary, A/B, Shadow).

### Strategien für die Software-Bereitstellung

♻️

#### Recreate (Neuerstellung)

Du beendest die aktuelle Version der Anwendung und startest die neue.

🔄

#### Rolling Update (kontinuierliche Aktualisierung)

Du ersetzt die aktuelle Version, indem du die neue **schrittweise** ausrollst.

🔵🟢

#### Blue-Green (Blau-Grün)

Du startest die neue Version **neben** der aktuellen. Nach den nötigen Tests wird der **Traffic** auf die neue umgeschaltet.

*Recreate = Stopp; Rolling = schrittweise; Blue/Green = zwei Umgebungen und Traffic-Umschaltung.*

### Teststrategien für Anwendungen

🐤

#### Canary

**Teilweise** Einführung der neuen Version für eine **Teilmenge der Nutzer**, um ihre Leistung mit der Referenzbereitstellung zu vergleichen.

🧪

#### A/B

Du führst die neue Version für eine Teilmenge von Nutzern ein, die **durch bestimmte Bedingungen definiert** sind (z. B. Geolokalisierung), um eine Theorie oder Hypothese zu testen.

👥

#### Shadow (parallel)

Du testest die neue Version, indem du den Traffic der aktuellen **duplizierst**, **ohne** die Anfragen der Nutzer zu beeinträchtigen.

*Canary setzt echte Nutzer einem kleinen Prozentsatz aus. Shadow betrifft niemanden: Es kopiert nur den Traffic.*

### Vergleich

| Strategie | Typ | Risiko für Nutzer | Rollback | Ressourcenkosten |
| --- | --- | --- | --- | --- |
| Recreate | Bereitstellung | Hoch (Ausfall) | Vorherige Version neu bereitstellen | Niedrig |
| Rolling Update | Bereitstellung | Mittel (Versionen laufen parallel) | Schrittweise/langsam | Niedrig bis mittel |
| Blue-Green | Bereitstellung | Niedrig | Sofort (Traffic umschalten) | Hoch (doppelte Umgebung) |
| Canary | Test | Niedrig (Teilmenge) | Canary zurückziehen | Mittel |
| A/B | Test | Durch Bedingung gesteuert | Variante zurückziehen | Mittel |
| Shadow | Test | Keines (antwortet nicht) | Entfällt | Mittel bis hoch (verdoppelt die Last) |

Erweiterung In GCP kannst du sie umsetzen mit: **MIG** (Rolling Update), **App Engine/Cloud Run** (Traffic-Aufteilung nach Version/Revision), **GKE** (Deployments) und **Cloud Deploy** (verwaltetes Canary/Blue-Green).

„Keine Ausfallzeit und sofortiger Rollback“ → **Blue/Green**. „Mit einem kleinen Prozentsatz echter Nutzer testen“ → **Canary**. „Mit echter Last testen, ohne Nutzer zu beeinträchtigen“ → **Shadow**. „Eine Hypothese pro Segment prüfen (Geolokalisierung)“ → **A/B**. „Anwendung darf angehalten werden“ → Recreate.

### Selbsttest

**Ein Unternehmen will eine neue Version mit echter Produktionslast validieren, ohne dass ein Nutzer deren Antwort erhält. Welche Strategie?**

**Shadow-Test**: Der Traffic der aktuellen Version wird an die neue dupliziert, ohne die Anfragen der Nutzer zu beeinträchtigen.
**Du musst sofort zurückgehen können, falls die neue Version fehlschlägt, und es ist akzeptabel, die Infrastrukturkosten vorübergehend zu verdoppeln. Was wählst du?**

**Blue-Green**: Beide Versionen laufen parallel, und der Wechsel ist eine Traffic-Umschaltung (Rollback = zurück zur vorherigen Umgebung).
**Du willst die Version für 5 % der Nutzer ausrollen und ihre Leistung mit der aktuellen vergleichen, bevor du erweiterst. Wie heißt das?**

**Canary-Test**: teilweise Einführung für eine Teilmenge der Nutzer im Vergleich zu einer Referenzbereitstellung.
**Das Marketing will eine Hypothese nur mit Nutzern eines bestimmten Landes testen. Welcher Test?**

**A/B-Test**: Teilmenge von Nutzern, definiert durch bestimmte Bedingungen wie die Geolokalisierung.

13

## Anhang, SRE und Best Practices

Glossar, Cloud-Shell-Befehle, signierte URLs, Filestore, Cloud Service Mesh, Binary Authorization, Recommender, Golden Signals und SLI/SLO/SLA.

### Begriffe und Abkürzungen

| Begriff | Bedeutung |
| --- | --- |
| **PCI DSS** | Payment Card Industry Data Security Standard: Datensicherheitsstandard für die Zahlungskartenbranche, entwickelt von einem Gremium der größten Kartenunternehmen. |
| **HIPAA** | Reihe bundesstaatlicher Regelwerke, die Nutzung und Weitergabe geschützter Gesundheitsinformationen in den USA umreißen. |
| **OAuth 2.0** | Branchenstandardprotokoll für delegierte Autorisierung, damit Dritte APIs oder andere Dienste aufrufen können. |
| **DLP** | Data Loss Prevention: Bereinigung/Sanitisierung von Daten (Data Sanitization) → _de-identify the data with Cloud Data Loss Prevention API_. |
| **Sustained Use Discounts** | Rabatte für dauerhafte Nutzung. |
| **Committed Use Discounts** | Rabatt für verbindlich zugesagte Nutzung. |
| **Post Mortem** | Analyse, um zu verstehen, was fehlgeschlagen ist oder hätte schiefgehen können. Beinhaltet immer eine Analyse der Logs (Protokolle). |
| **COTS** | Commercial Off-The-Shelf: Untersuchung, um zwischen **Selbstbau und Kauf** einer Lösung zu entscheiden. |
| **ETL** | Extract, Transform and Load: Datenintegration, die Daten aus mehreren Quellen zusammenführt, oft zum Aufbau eines Data Warehouse: Sie werden aus der Quelle extrahiert, in ein speicherbares Format transformiert und in ein Data Warehouse oder ein anderes System geladen. |
| **ACPI** | Advanced Configuration and Power Interface: Standard, der die Funktionsweise des BIOS steuert und erweitertes Energiemanagement und Energiesparen bietet. |
| **CSP** | Cloud Services Platform: Unternehmen, die öffentliche oder private Clouds aufbauen oder Cloud-Computing-Elemente on demand anbieten und so helfen, Kosten zu senken. |
| **BGP** | Border Gateway Protocol (Grenzgateway-Protokoll). |
| **URL-Zuordnung** | \= URL Map. |
| **NEG** | Network Endpoint Group (Netzwerk-Endpunktgruppe): Konfigurationsobjekt, das eine Gruppe von Endpunkten oder Backend-Diensten festlegt. Anwendungsfall: Bereitstellung von Container-Diensten; Traffic fein granular auf Apps in Backend-Instanzen verteilen; Backends einiger Load Balancer und von **Traffic Director**. Mehr Informationen: [cloud.google.com/load-balancing/docs/negs](https://cloud.google.com/load-balancing/docs/negs). |

### Vertikale vs. horizontale Skalierung

⬆️

#### Vertikal (Scale-up)

Die Hardware durch eine leistungsfähigere ersetzen: mehr Speicher, RAM, Prozessor usw.

↔️

#### Horizontal

Mehrere Server oder Knoten zu einer Einheit (Cluster) zusammenschließen; die Last wird verteilt. Leidet die Leistung, werden Knoten hinzugefügt. Erfordert einen Primär-/Master-Server, der den Cluster verwaltet; die übrigen sind Slaves oder Worker.

### 🧯 Resilienz: Chaos Engineering

Um die Resilienz der Architektur zu testen, **validiere und dokumentiere das Verhalten jeder Stufe**, wenn sie:

**Sporadische Fehler** zeigt

den **Zugriff** auf die Abhängigkeiten des Dienstes blockiert

**jegliche Netzwerkkommunikation blockiert**

die **Hosts beendet**

Kurz gesagt: **„Chaos“** in das System einbringen, um ein zufälliges Beenden von Ressourcen auszulösen.

### 🖥️ Cloud-Shell-Befehle

Um ein Tool in Cloud Shell zu installieren und in allen Sitzungen verfügbar zu haben, installiere es in `~/bin`.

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

### 🔏 URLs in Cloud Storage aus Cloud Shell signieren

Um die Objekte eines Buckets abzusichern, kann man die **URL signieren**:

**1**Ein Dienstkonto (service account) erstellen und einen Schlüssel im JSON-Format generieren

**2**Ihm in Cloud Storage die Rolle **Viewer** zuweisen

**3**Den Befehl in Cloud Shell ausführen

\# Comando del documento original; -d indica cuánto tiempo estará disponible la URL firmada
gsutil signurl -d <duración> <ubicación\_fichero\_json> gs://<nombre\_bucket>/<objeto>
\# Equivalente con gcloud storage
gcloud storage sign-url --duration=<duración> --private-key-file=<ubicación\_fichero\_json> gs://<nombre\_bucket>/<objeto>

`gsutil` ist veraltet: Empfohlen wird **gcloud storage**, und nach März 2027 wird gsutil nicht mehr in der gcloud CLI enthalten sein (nur noch über PyPI). Das Äquivalent zu `signurl` ist `gcloud storage sign-url` (Optionen für Dauer und Schlüssel je nach gcloud-Version; prüfe `--help`).

### 🗄️ Eine Filestore-Instanz in einer GCE-Instanz einhängen

Mit einer Filestore-Instanz lässt sich Linux-Servern Zugriff auf den Dateiserver geben. Vorher muss das NFS-Dienstprogramm vorhanden sein:

\# Instalar el cliente NFS
sudo apt-get install nfs-common
\# Montar la instancia de Filestore
sudo mount <punto\_activación> <directorio\_montaje>

### 🕸️ Anthos Service Mesh → Cloud Service Mesh

**Vollständig verwaltetes, auf Istio basierendes** Service Mesh. Seine Seiten in Google Cloud bieten Messwerte, Diagramme und Grafiken zur Beobachtung des Verhaltens: den allgemeinen Zustand der Dienste überwachen oder einen Dienst aufschlüsseln, um ein **SLO** festzulegen oder Probleme zu beheben.

Anthos wurde in **GKE Enterprise** umbenannt; seine Funktionen wurden in Standard-GKE integriert oder als separate Produkte angeboten (Config Sync, Policy Controller, Cloud Service Mesh, Google Distributed Cloud). Verwende den Begriff **Cloud Service Mesh** für „Anthos Service Mesh“.

### 🔐 Binary Authorization

Sicherheit der **Software-Lieferkette** für containerbasierte Anwendungen. Erlaubt die Konfiguration einer **Richtlinie**, die beim Versuch angewendet wird, ein Image auf den unterstützten Plattformen bereitzustellen; sie **erlaubt oder blockiert** die Bereitstellung gemäß der Richtlinie. Genannte Integrationen:

-   Artifact Registry / Container Registry
-   Container Analysis
-   Google Cloud Deploy

**Tests**Testcluster

**Teststufen**Staging

**Produktion**nur Images, die die Richtlinie erfüllen

Bei containerbasierter Entwicklung können Images in einer **Abfolge von Clustern** bereitgestellt werden (Tests, Teststufen, Aktualisierung).

### 💡 Recommender (Empfehlungen)

Dienst, der **Empfehlungen und Statistiken** zur Nutzung der Google-Cloud-Ressourcen liefert. Sie gelten **pro Produkt oder Dienst** und werden mit **heuristischen Methoden, maschinellem Lernen und der aktuellen Ressourcennutzung** erzeugt. Beispiel: der Recommender zur **Größenanpassung von VM-Instanzen**, dessen Empfehlungen **24 Stunden nach der Erstellung** erscheinen.

### 🌟 Observability-Signale: Four Golden Signals

⏳

#### Latenz (latency)

Wie lange ein Teil des Systems braucht, um ein Ergebnis zu liefern. Wirkt sich direkt auf die Nutzererfahrung aus; eine Änderung kann auf Probleme hinweisen oder Verbesserungen messen.

**So wird gemessen:** Seitenladezeit, Anzahl der auf einen Thread wartenden Anfragen, Abfragedauer (query duration), Zeit bis zur ersten Antwort und bis zur vollständigen Datenrückgabe.

🚗

#### Traffic (traffic)

Wie viele Anfragen das System erreichen. Der historische Trend dient der Kapazitätsplanung; entscheidend bei der Berechnung der Infrastrukturausgaben.

**So wird gemessen:** HTTP-Req/s, statisch vs. dynamisch, Netzwerk-I/O, gleichzeitige Sitzungen, Transaktionen/s, Wiederholungen/s, aktive Anfragen, geschriebene/gelesene IOPS und aktive Verbindungen.

🧪

#### Sättigung (saturation)

Aktuelle Nachfrage: wie ausgelastet der Dienst ist. Konzentriert sich auf die am stärksten begrenzten Ressourcen.

**So wird gemessen:** % Speicher, Thread-Pool, Cache, Festplatte und CPU; Festplatten- und Speicherkontingent; verfügbare Verbindungen; Anzahl der Nutzer im System.

🚨

#### Fehler (errors)

Ereignisse, die Systemausfälle oder andere Vorfälle messen, die zu einem falschen oder unerwarteten Ergebnis führen. Sie können auf Konfigurations- oder Kapazitätsprobleme oder SLO-Verletzungen hinweisen.

**So wird gemessen:** falsche Antworten oder Inhalte, HTTP-Codes 400/500, fehlgeschlagene Anfragen, Ausnahmen, Stack Traces, Server mit fehlgeschlagenen Health Checks und abgebrochene Verbindungen.

Aktuelle Observability-Marke: **Google Cloud Observability** (Cloud Monitoring, Cloud Logging mit Log Analytics, Cloud Trace, Error Reporting, Cloud Profiler, Managed Service for Prometheus, Ops Agent mit OTLP/OpenTelemetry-Receiver).

### 📏 Service-Level: SLI, SLO, SLA

**SLI**Service Level Indicator: sorgfältig gewählte Monitoring-Metrik, die einen Aspekt der Zuverlässigkeit misst

**SLO**Service Level Objective: SLI + Zuverlässigkeitsziel. Vorzugsweise **S.M.A.R.T.**

**SLA**Service Level Agreement: Zusage an Kunden über die maximale Ausfallzeit und was bei Nichteinhaltung geschieht

-   **S.M.A.R.T.** = Specific, Measurable, Achievable, Relevant, Time-Bound. SLOs müssen spezifisch sein und auf messbaren, erreichbaren Indikatoren beruhen.
-   **SLA**: beschreibt das zugesagte Mindestniveau des Dienstes und die Folgen eines Bruchs der Zusage.

Erweiterung **Fehlerbudget (error budget)** = 100 % − SLO. Ein SLO von 99,9 % lässt zum Beispiel 0,1 % „erlaubte“ Nichtverfügbarkeit zu. Solange Budget übrig ist, können Änderungen ausgerollt werden; ist es aufgebraucht, hat Zuverlässigkeit Vorrang vor neuen Funktionen. Das interne SLO muss strenger sein als das vertragliche SLA.

### Wann was verwenden

| Szenario | Tool / Konzept |
| --- | --- |
| Ein privates Objekt vorübergehend teilen | Signierte URL (service account mit JSON + Rolle Viewer) |
| Dateisystem zwischen Linux-VMs teilen | Filestore + `nfs-common` + `mount` |
| Traffic zwischen Microservices beobachten, absichern und verwalten | Cloud Service Mesh (früher Anthos Service Mesh; basiert auf Istio) |
| Nicht autorisierte Images verhindern | Binary Authorization |
| Kosten überdimensionierter VMs senken | Recommender (Größenanpassung) |
| Sensible Daten anonymisieren | Cloud DLP API (de-identify) |
| Resilienz validieren | Chaos Engineering: sporadische Fehler, Blockaden, Hosts beenden |
| Dienstzustand messen | Golden Signals; SLI → SLO → SLA |

„Messbares internes Zuverlässigkeitsziel“ → **SLO**. „Vertragliche Zusage mit Vertragsstrafe“ → **SLA**. „Metrik, die den Aspekt misst“ → **SLI**. Die vier Golden Signals: **Latenz, Traffic, Fehler, Sättigung**. „Bereitstellung von Images je nach Richtlinie erlauben oder blockieren“ → **Binary Authorization**. Die Empfehlungen zur VM-Größenanpassung erscheinen 24 h nach der Erstellung.

### Selbsttest

**Ein externer Kunde muss eine private Datei 1 Stunde lang ohne Google-Konto herunterladen. Wie?**

Mit einer **signierten URL**: Dienstkonto (service account) mit JSON-Schlüssel und Rolle Viewer in Cloud Storage sowie dem Dauer-Parameter (`-d` bei `gsutil signurl`; heute `gcloud storage sign-url`).
**Was unterscheidet ein SLO von einem SLA, und was tut man, wenn das Fehlerbudget aufgebraucht ist?**

Das SLO ist das interne Ziel (SLI + Ziel, S.M.A.R.T.); das SLA ist die Zusage an den Kunden samt Folgen. Ist das Fehlerbudget aufgebraucht (SLO %, Erweiterung), werden Änderungen gestoppt und Zuverlässigkeit hat Vorrang.
**Das Sicherheitsteam verlangt, dass nur Images in GKE bereitgestellt werden, die die Pipeline durchlaufen haben. Welchen Dienst verwendest du?**

**Binary Authorization**, mit einer bei der Bereitstellung angewendeten Richtlinie und Attestierungen; integriert mit Artifact Registry, Container Analysis und Cloud Deploy.
**Welche sind die vier Golden Signals, und welches würdest du für die Kapazitätsplanung nutzen?**

Latenz, Traffic, Sättigung und Fehler. Für die Kapazitätsplanung dient der historische Trend des **Traffics** (und die Sättigung der am stärksten begrenzten Ressourcen).
**Du willst ein Filestore-Laufwerk in eine Linux-VM in Compute Engine einhängen. Welche Schritte?**

Den NFS-Client installieren (`sudo apt-get install nfs-common`) und `sudo mount <punto_activación> <directorio_montaje>` ausführen.

14

## Abschließender Spickzettel: schnelle Entscheidungen

Letzte Wiederholung: Schlüsselwörter der Aufgabe → empfohlener Dienst.

### Schlüsselwörter → Dienst

| Wenn in der Aufgabe steht… | Denke an … | Kapitel |
| --- | --- | --- |
| Globale relationale Transaktionen, starke Konsistenz über mehrere Regionen | Cloud Spanner | 04 |
| Verwaltetes relationales MySQL/PostgreSQL/SQL Server, eine Region | Cloud SQL | 04 |
| Zeitreihen / IoT, Milliarden Zeilen, niedrige Latenz | Bigtable | 04 |
| SQL-Analysen über Petabytes | BigQuery | 04 |
| In-Memory-Cache, Sitzungen, Leaderboards | Memorystore | 04 |
| Dokumente, Mobile/Web in Echtzeit | Firestore | 04 |
| Gemeinsame NFS-Dateien | Filestore | 03 |
| Selten genutzte Backups, 1-mal pro Jahr | Cloud Storage Archive | 03 |
| Unbekanntes / wechselndes Zugriffsmuster | Cloud Storage mit Autoclass | 03 |
| Temporärer Datenträger mit maximaler Leistung, Wegwerfdaten | Lokale SSD | 03 |
| Private Verbindung, hohe Bandbreite und stabile Latenz zwischen On-Prem ↔ GCP | Cloud Interconnect (Dedicated/Partner) | 05 |
| Schnelle verschlüsselte Verbindung über das Internet, 99,99 % SLA | HA VPN | 05 |
| WAF-Regeln, DDoS-Abwehr | Cloud Armor | 05 |
| Datenexfiltration aus verwalteten Diensten verhindern | VPC Service Controls | 05 |
| VM ohne öffentliche IP mit Zugang zum Internet | Cloud NAT | 05 |
| Container ohne Infrastrukturverwaltung, HTTP, Skalierung auf null | Cloud Run | 08 |
| Volle Kubernetes-Kontrolle ohne Knotenverwaltung | GKE Autopilot | 07 |
| Fehlertolerante und günstige Last | Spot-/Preemptible-VM | 06 |
| Entkoppelte asynchrone Ereignisse, Nachrichtenaufnahme | Pub/Sub | 09 |
| Verwaltete Batch-/Streaming-Pipeline (Apache Beam) | Dataflow | 09 |
| Bestehendes Hadoop/Spark migrieren | Dataproc | 09 |
| Workflows orchestrieren (Airflow) | Cloud Composer | 09 |
| Container-Images und Pakete | Artifact Registry | 10 |
| Wer hat was, wo und wann getan | Cloud Audit Logs | 02 |
| Anwendung zu Anwendung ohne Nutzerschlüssel | Dienstkonto (service account) | 02 |

### Goldene Regeln

#### 🔐 Sicherheit

-   Minimale Rechte, vordefinierte Rollen vor einfachen Rollen.
-   Berechtigungen an Gruppen, nicht an Nutzer.
-   Vermeide herunterladbare Dienstkonto-Schlüssel.

#### 🧱 Zuverlässigkeit

-   Standardmäßig mehrere Zonen; mehrere Regionen, wenn RTO/RPO es verlangen.
-   Kurzlebige, zustandslose Instanzen hinter einer MIG.
-   Definiere SLI/SLO, bevor du Alarme einrichtest.

#### 💰 Kosten

-   Wähle die Speicherklasse nach dem Zugriffsmuster.
-   Spot für fehlertolerante Lasten.
-   Budgets, Alarme und Export der Abrechnung nach BigQuery.

### Änderungen gegenüber den ursprünglichen Unterlagen

| Unterlagen | Heute |
| --- | --- |
| `gsutil` | `gcloud storage` (gsutil verschwindet nach März 2027 aus der gcloud CLI) |
| Deployment Manager | Infrastructure Manager (Terraform); DM seit 01.04.2026 ohne Support und Abschaltung am 30.06.2027 |
| Container Registry | Artifact Registry |
| Cloud Debugger | Abgeschaltet am 31.05.2023 |
| Cloud Source Repositories | End of Sale; Secure Source Manager oder externes Git verwenden |
| Cloud Functions | Cloud Run functions (Aug. 2024) |
| Anthos | GKE Enterprise / Cloud Service Mesh |
| Stackdriver / Cloud Operations | Google Cloud Observability |
| pd-extreme, pd-ssd … | Hyperdisk (Balanced, Extreme, Throughput, ML, Balanced HA) |

### Express-Glossar

#### RTO

Maximal tolerierbare Zeit zur Wiederherstellung des Dienstes.

#### RPO

Maximal tolerierbarer Datenverlust, in Zeit gemessen.

#### SLI / SLO / SLA

Gemessener Indikator / internes Ziel / vertragliche Zusage.

#### IOPS

Lese-/Schreiboperationen pro Sekunde.

#### IaC

Infrastruktur als Code (Terraform, Infra Manager).

#### CMEK

Vom Kunden verwalteter Verschlüsselungsschlüssel (Cloud KMS).

### Abschließende Selbstbewertung

**Eine App braucht konsistente SQL-Transaktionen zwischen Europa und den USA mit niedriger Leselatenz. Welche Datenbank?**

**Cloud Spanner** in Multi-Region-Konfiguration: relational, mit globaler starker Konsistenz. Cloud SQL skaliert Schreibvorgänge nicht regionsübergreifend.
**Du willst Datenkosten bei unvorhersehbarem Zugriff senken, ohne Lifecycle-Regeln zu verwalten.**

**Autoclass** im Bucket: verschiebt Objekte je nach Zugriff zwischen Klassen und vermeidet für diese Objekte Abruf- und Early-Deletion-Gebühren.
**Ein Auditor will wissen, wer eine VM gelöscht hat. Was fragst du ab?**

Die **Cloud Audit Logs für Administratoraktivitäten** (immer aktiv) in Cloud Logging.
**Deine lokale Anwendung braucht stabile 10 Gbps nach GCP.**

**Dedicated Interconnect** (oder Partner Interconnect, wenn du nicht in einer Google-Colocation bist). Ein VPN garantiert diese Bandbreite nicht.
**Du migrierst eine Bereitstellungs-Pipeline, die Container Registry und Deployment Manager nutzte. Womit ersetzt du sie?**

**Artifact Registry** für Images und **Infrastructure Manager** (Terraform) für Infrastruktur als Code.

### Quellen und nächste Schritte

-   [Offizieller PCA-Prüfungsleitfaden](https://cloud.google.com/learn/certification/guides/professional-cloud-architect)
-   [Google Cloud Well-Architected Framework](https://cloud.google.com/architecture/framework)
-   [Hinweis zur Einstellung von Deployment Manager](https://docs.cloud.google.com/deployment-manager/docs/deprecations)
-   [Autoclass](https://docs.cloud.google.com/storage/docs/autoclass) · [Hyperdisk](https://docs.cloud.google.com/compute/docs/disks/hyperdisks) · [gsutil → gcloud storage](https://docs.cloud.google.com/storage/docs/gsutil-transition-to-gcloud)
