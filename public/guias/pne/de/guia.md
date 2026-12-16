# Visueller Leitfaden · Google Cloud Professional Cloud Network Engineer

PROFESSIONAL CLOUD NETWORK ENGINEER

# Visueller Leitfaden · Google Cloud Professional Cloud Network Engineer

Visuelle, aktualisierte Zusammenfassung des Google-Cloud-Netzwerkstoffs, erstellt aus Ihren Notizen und mit der offiziellen Dokumentation abgeglichen. Jedes Kapitel endet mit Szenariofragen aus dem Netzwerk-Engineering.

**2 h**Dauer

**50–60**Single-/Multiple-Choice-Fragen

**200 USD**Anmeldegebühr

**EN · JA**Prüfungssprachen

00

## Die Prüfung und die Nutzung des Leitfadens

Was der PCNE prüft, wie er gewichtet ist und wie jedes Kapitel dazu passt.

Angaben abgeglichen mit der [offiziellen Zertifizierungsseite](https://cloud.google.com/learn/certification/guides/cloud-network-engineer): Die **neue Version der Prüfung** auf Englisch ist seit dem **24\. April 2026** aktiv (neu strukturiert, mit weniger Wiederholungen). Ihre ursprünglichen Notizen enthielten diesen Abschnitt nicht.

### Was die Prüfung abdeckt

Der Professional Cloud Network Engineer entwirft, implementiert und verwaltet die Netzwerkinfrastruktur von Google Cloud: hochverfügbare, skalierbare, resiliente und sichere Architekturen. Er beherrscht VPC, Routing, Load Balancing, Cloud NAT und Cloud DNS, die Hybrid- und Multicloud-Konnektivität mit Cloud Interconnect und Cloud VPN, die Diagnose mit Google Cloud Observability und Network Intelligence Center sowie die Netzwerksicherheit (Cloud NGFW, VPC-Firewalls, Secure Web Proxy, VPC Service Controls und Cloud Armor).

📐

#### 1\. VPC-Netzwerk entwerfen und planen

Topologie, Adressierung, Routen, Shared VPC, Peering. ~21 % (offiziell)

🧱

#### 2\. VPC-Netzwerk implementieren

Subnetze, Routen, Firewall, privater Zugriff auf Dienste.

🧩

#### 3\. Verwaltete Netzwerkdienste

Cloud DNS, Load Balancing, CDN, NAT.

🔗

#### 4\. Hybride und Multicloud-Konnektivität

Interconnect, VPN, Cloud Router, NCC.

📡

#### 5\. Verwalten, überwachen und Fehler beheben

Network Intelligence Center, Logs, Metriken.

🛡️

#### 6\. Netzwerksicherheit

Cloud NGFW, VPC-SC, Cloud Armor, Secure Web Proxy.

Nur die Gewichtung von Abschnitt 1 (~21 %) ist im offiziellen Leitfaden bestätigt. Inoffizielle Quellen nennen für die übrigen fünf etwa 20 / 16 / 16 / 14 / 13 %; verstehen Sie das als Orientierung und prüfen Sie die Verteilung im aktuellen Leitfaden.

### Praktische Angaben

| Merkmal | Detail |
| --- | --- |
| Dauer / Format | 2 Stunden · 50–60 Multiple-Choice- und Mehrfachauswahlfragen |
| Sprachen | Englisch und Japanisch |
| Gebühr | 200 USD (zzgl. Steuern, falls zutreffend) |
| Empfohlene Erfahrung | 3+ Jahre Branchenerfahrung, davon 1+ Jahre im Entwurf und Betrieb von Lösungen in Google Cloud |
| Durchführung | Online mit Fernüberwachung oder in einem Testcenter |
| Voraussetzungen | Keine |

### Übersicht des Leitfadens

**01 VPC**Routen, PSA, Serverless-Zugriff

**02 DNS**Zonen, Weiterleitung, Peering

**03 Load Balancing**Typen, Affinität, NEG

**04 Hybrid**Interconnect, VPN, BGP

**05 Sicherheit**NGFW, VPC-SC, Armor

**06 Dienste**CDN, NAT, NCC, Tiers

**07 Betrieb**NIC, Monitoring

**08 GKE**Cluster-Netzwerke

**09 Anhang**Glossar, Health Checks

**10 Spickzettel**schnelle Entscheidungen

### So lesen Sie die Hinweise

Typische Prüfungsregel oder -falle.

Änderung gegenüber den ursprünglichen Notizen (mit der offiziellen Dokumentation abgeglichen).

Merkhilfe oder Entscheidungshilfe.

Häufiger Fehler oder wichtige Einschränkung.

upd kennzeichnet gegenüber dem Originaldokument erweiterte oder korrigierte Inhalte. Als «Erweiterung» Gekennzeichnetes stammt aus allgemeinem Wissen und wurde nicht mit der offiziellen Dokumentation abgeglichen; bestätigen Sie es, bevor Sie es als gültig annehmen.

01

## Cloud VPC, Routen und privater Zugriff

Die VPC ist die Grundlage der gesamten PNE-Prüfung: Subnetze, Routen, Netzwerkprotokolle, Paketspiegelung und die vier Wege, Dienste ohne Umweg über das Internet zu erreichen (PGA, PSC, PSA und Serverless VPC Access).

**In diesem Kapitel angewendete Korrekturen an der Quelle:** Flags mit langem Gedankenstrich (`–region`, `–prefix-length`) wurden als `--region` und `--prefix-length` geschrieben; Tippfehler wurden korrigiert («trasnsferencia», «pro múltiples», «sientan para la cuota» → «cuentan para la cuota») und das fehlende Verb in «die Subnetzrouten … sind nur für Produzenten wie Apigee, Cloud SQL und Cloud TPU verfügbar» ergänzt. Die übrigen Angaben bleiben unverändert.

### Rolle des Professional Cloud Network Engineer

🛠️

#### Aufgaben

-   Implementiert und verwaltet die Netzwerkarchitektur in Google Cloud.
-   Arbeitet in Netzwerk- oder Cloud-Teams zusammen mit Architekten, die die Infrastruktur entwerfen.
-   Stellt die Implementierung per CLI oder Konsole sicher.

🎯

#### Erfahrung

-   Mindestens 1 Jahr mit Google Cloud.
-   Erfahrung in der Implementierung von VPC, Hybridkonnektivität, Netzwerkdiensten, Netzwerken für Anwendungen und Container sowie Netzwerksicherheit.

🧱

#### Warum es wichtig ist

Netzwerkressourcen sind die wichtigsten Ressourcen, damit alle anderen Ressourcen in GCP funktionieren. Das Thema ist komplex, die Bereitstellung aber einfach.

### GCP in Zahlen

🌍

#### 34 Regionen

📍

#### 101 Zonen

⚡

#### 147 Edge-Standorte

🗺️

#### +200 Länder und Gebiete

Dies sind Cloud-Computing-Dienste, die Google selbst in Gmail, Maps usw. nutzt. Alle GCP-Dienste bieten Tools, die den **PCI-DSS**\-Vorgaben zum Schutz von Zahlungskartendaten entsprechen. Quelle: 14. Jun. 2022

Die Zahlen (34 Regionen, 101 Zonen, 147 PoP) stammen von Juni 2022 und wachsen mit der Zeit; sie wurden nicht erneut geprüft. Für die Prüfung muss man sie nicht auswendig lernen: Wichtig ist, dass **VPC-Netzwerke global** und **Subnetze regional** sind.

### Cloud VPC — Virtual Private Cloud

Virtuelle Version eines physischen Netzwerks, implementiert im Produktionsnetzwerk von Google mittels **Andromeda**. Bietet Konnektivität für Ressourcen von GCE, GKE usw. Ein Projekt kann mehrere VPC-Netzwerke enthalten. Neue Projekte starten mit einem `default`\-Netzwerk mit einem Subnetz pro Region; neue Regionen werden automatisch hinzugefügt.

*Globale VPC, regionale Subnetze, lokale Subnetzrouten für die gesamte VPC.*

#### Netzwerkmodi

| Modus | Funktionsweise | Wann |
| --- | --- | --- |
| **Automatisch** | Erstellt in jeder Region ein Subnetz; IPv4-Bereiche aus einem festen Standardsatz. **Unterstützt kein IPv6.** | Tests und einfache, isolierte Netzwerke. |
| **Benutzerdefiniert (custom)** | Erstellt keine Subnetze: volle Kontrolle über Subnetze und Bereiche. Sie wählen Region, Bereich und Stack-Typ (**IPv4, IPv6 oder Dual-Stack**). Erstellt keine Standard-Firewallregeln, wohl aber Subnetzrouten und die Route für den Internetausgang. | In Produktion empfohlen: vermeidet Überschneidungen (_overlapping_). |

-   **Standard-MTU: 1460 Bytes.**
-   Der Wechsel von **automatisch zu benutzerdefiniert** ist möglich; die Umwandlung ist **unidirektional** (custom → auto gibt es nicht).
-   Prüfen Sie nach der Umwandlung API-Aufrufe und `gcloud`\-Befehle, die _implizit_ auf im automatischen Modus erstellte Subnetze verweisen: Sie müssen das Subnetz explizit angeben (z. B. von Hand bearbeitete Cloud-Deployment-Manager-Vorlagen).

Aufgabenstellung mit «Kontrolle der IP-Bereiche / Überschneidungen vermeiden / IPv6» → **VPC im benutzerdefinierten Modus**. «Zurück zum automatischen Modus» → **nicht möglich**. Netzwerke mit Peering oder VPN dürfen keine überlappenden Bereiche haben.

### Subnetze in GCP

📐

#### Grundregeln

-   Jedes Subnetz steuert den IP-Bereich seiner Instanzen.
-   Sie sind **regionale Ressourcen**: ein Subnetz, eine Region.
-   Subnetze derselben VPC sind untereinander verbunden.
-   Mindestgröße des primären oder sekundären Bereichs: **8 IP (/29)**.
-   Gültige IPv4-Bereiche (RFC 1918): `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`.

🚫

#### 4 nicht nutzbare IP pro Subnetz

GCP verwendet die **ersten zwei** und die **letzten zwei** Adressen des primären Bereichs.

Beispiel /29 = 8 IP → nur **4 nutzbar**.

-   **Hochverfügbarkeit:** Erstellen Sie ein zweites Subnetz in einer **anderen Region**, damit die Anwendung verfügbar bleibt, wenn die Hauptregion ausfällt.
-   **Compute-Engine-Instanzen:** Netzwerk/Subnetz wird nur **vor dem Erstellen** zugewiesen; danach können Subnetze weder hinzugefügt noch entfernt, sondern nur _geändert_ werden.

#### Den Bereich eines Subnetzes erweitern

Das neue Präfix muss **kleiner** sein (größerer Bereich) als das ursprüngliche; man kann nur erweitern, nicht verkleinern.

\# Ampliar rango de la subred (ej. /24 -> /20)
gcloud compute networks subnets expand-ip-range <my-subnet> --region=<region> --prefix-length=X

Bei einem im **automatischen Modus** erstellten Subnetz ist **/16** das weiteste Präfix, auf das erweitert werden kann. Brauchen Sie mehr, wandeln Sie das Netzwerk in ein benutzerdefiniertes um.

### Routen in GCP

Sie legen fest, welchen Weg der Traffic einer Instanz zu Zielen innerhalb oder außerhalb der VPC nimmt. Eine Route = **ein CIDR-Zielpräfix + genau ein nächster Hop** (_next hop_). Die Routingtabelle wird **auf VPC-Ebene** definiert; jede Instanz hat einen Controller, der über die anwendbaren Routen informiert ist, und ein Paket, das die VM verlässt, geht gemäß der Routing-Reihenfolge zum nächsten Hop der anwendbaren Route.

#### Routentypen

| Typ | Ziel | Nächster Hop | Hinweise |
| --- | --- | --- | --- |
| System Internetausgang | `0.0.0.0/0` (IPv4), `::/0` (IPv6) | `default-internet-gateway` | Gilt für die gesamte VPC; kann **entfernt oder ersetzt** werden. |
| System Subnetz | Bereich des Subnetzes | Das VPC-Netzwerk selbst (leitet an VMs und interne Load Balancer weiter) | GCP erstellt, aktualisiert und löscht sie im Lebenszyklus des Subnetzes. Lokale Routen für die gesamte VPC. |
| Benutzerdefiniert Statisch | Unterstützt mehrere Ziele | Standard-Gateway, Instanz, IP einer Instanz, VPN-Tunnel oder interner Passthrough-Network-Load-Balancer | Werden vom Administrator erstellt. |
| Benutzerdefiniert Dynamisch | Ziele, die nicht mit Subnetz- oder statischen Routen kollidieren | Peer einer BGP-Sitzung auf einem Cloud Router | Werden automatisch hinzugefügt und entfernt, je nachdem, was der Cloud Router lernt. |
| Peering Subnetzroute | Bereich eines Subnetzes in einer anderen, per VPC Peering verbundenen VPC | Nächster Hop in der per Peering verbundenen VPC | Austausch von Subnetzen. |
| Peering Statisch/dynamisch | Statische oder dynamische Routen in der per Peering verbundenen VPC | Nächster Hop in der per Peering verbundenen VPC | Austausch benutzerdefinierter Routen (Import/Export erforderlich). |

**Erweiterung:** Wenn mehrere Routen passen, wendet GCP die Routing-Reihenfolge an: zuerst die **Übereinstimmung mit dem längsten Präfix** (spezifischste) und bei gleicher Länge die mit der **niedrigeren numerischen Priorität** (Standard 1000). Subnetzrouten gewinnen immer gegen überlappende benutzerdefinierte Routen.

«Eine VM ohne externe IP erreicht das Internet nicht» → es fehlt eine Standardroute, Cloud NAT oder eine externe IP. «Instanzen mit einem Tag müssen über eine Appliance ausgehen» → **statische Route** mit _next hop_ Instanz und Netzwerk-Tag.

### VPC Flow Logs

Protokollieren eine **Stichprobe** von Netzwerkflüssen (≈ **1 von 10 Paketen**, laut Quelle), die von VMs gesendet und empfangen werden, einschließlich GKE-Knoten. Verwendung: Netzwerke überwachen, Eindringversuche erkennen, Sicherheitsanalyse in Echtzeit und Kostenoptimierung.

✅

#### Eigenschaften

-   Teil von **Andromeda**.
-   Werden **auf Subnetzebene** aktiviert; sie verursachen keine Verzögerung und beeinträchtigen die Leistung nicht.
-   Nur die Protokolle **TCP und UDP** (laut Quelle).
-   Nur VPC-Netzwerke, **keine Legacy-Netzwerke**.
-   Echtzeitexport: Mit Pub/Sub werden sie über Streaming-APIs analysiert.
-   Unterstützen Filter und VMs mit mehreren Netzwerkschnittstellen.
-   Zwischen Pods desselben GKE-Knotens: _Sichtbarkeit innerhalb der Knoten_ des Clusters aktivieren.

🔥

#### Zusammenspiel mit der Firewall

-   **Ausgang (egress):** Die Stichprobe erfolgt **vor** den Egress-Regeln → sie erscheinen auch dann, wenn eine Regel sie ablehnt.
-   **Eingang (ingress):** Die Stichprobe erfolgt **nach** den Ingress-Regeln → wenn sie abgelehnt werden, **erscheinen sie nicht**.

**Quell-VM**egress

**Flow Log**Stichprobe vor der Egress-Firewall

**Egress-Firewall**kann ablehnen

**Ingress-Firewall**kann ablehnen

**Flow Log**Stichprobe nach der Ingress-Firewall

**Ziel-VM**

Sie sind in **Cloud Logging** sichtbar (Einträge `vpc_flows` in Compute Engine im _Log Name_ filtern) und werden in jedes Ziel exportiert, das den Export aus Cloud Logging unterstützt.

«Ich möchte wissen, welcher **eingehende** Traffic von der Firewall blockiert wird» → Flow Logs zeigen ihn **nicht**; verwenden Sie **Firewall Rules Logging**. «Einen Host erkennen, der Daten exfiltriert» → Flow Logs.

### Firewall Rules Logging

Firewallregeln erlauben oder verweigern die Konnektivität zu/von einer VM gemäß einer Konfiguration; sie sind **immer aktiviert** und schützen die Instanzen unabhängig von Konfiguration, Betriebssystem oder davon, ob sie gestartet sind. Die Logs ermöglichen es, ihre Wirkung zu prüfen, zu verifizieren und zu analysieren.

-   Beim Erstellen einer Regel **standardmäßig deaktiviert**; sie können viele Logs erzeugen und die **Kosten für Cloud Logging erhöhen**.
-   Die **impliziten Regeln** haben keine Logs und lassen sich nicht aktivieren. Lösung, um Blockiertes zu sehen: Erstellen Sie eine **Deny-Regel mit aktiviertem Logging und niedrigerer Priorität (höhere Zahl)** als die übrigen, direkt vor der impliziten Regel, um _Hits_ zu erhalten.
-   Nur **TCP- und UDP**\-Verbindungen; für andere Protokolle verwenden Sie **Packet Mirroring**.
-   Wird in Legacy-Netzwerken nicht unterstützt.

Der aktuelle Google-Leitfaden empfiehlt **Cloud NGFW** (Firewallrichtlinien: hierarchisch, globale/regionale Netzwerkrichtlinien) statt der klassischen VPC-Firewallregeln. Das Logging pro Regel bleibt als Konzept bestehen; es wird im Sicherheitskapitel vertieft.

### Paketspiegelung (Packet Mirroring)

Klont den Traffic ausgewählter Instanzen einer VPC und leitet ihn zur Analyse an einen Collector weiter. Erfasst **den gesamten Traffic**, einschließlich **Nutzdaten und Header**; kann auf Ingress, Egress oder beides beschränkt werden.

Die Spiegelung erfolgt **auf den VMs, nicht im Netzwerk**: Sie verbraucht **zusätzliche Bandbreite** der gespiegelten VMs.

*Die Spiegelungsrichtlinie definiert Quelle und Ziel (Collector).*

#### Erforderliche Ressourcen

-   **Packet-Mirroring-Richtlinie**, die Quelle und Ziel festlegt.
-   **Gespiegelte Quelle:** Compute-Engine-VMs, ausgewählt nach **Subnetzen, Netzwerk-Tags (network tags) oder Instanznamen**. (Die Quelle fragt «Entspricht das einer Firewallregel?»: **nein**; sie wählt nur aus, welcher Traffic kopiert wird, und erlaubt oder verweigert nichts.)
-   **Collector-Instanzen** (_collector instances_): Instanzgruppe hinter einem **internen Load Balancer**.
-   Interner TCP/UDP/SSL-Netzwerk-Load-Balancer (laut Quelle; heute: **interner Passthrough Network Load Balancer**).

Weitere Informationen: [Packet Mirroring (docs)](https://cloud.google.com/vpc/docs/packet-mirroring?hl=es-419)

### Private Google Access (PGA)

Ermöglicht VMs **nur mit interner IP**, die externen IP der Google-APIs und -Dienste über die Produktionsinfrastruktur von Google zu erreichen. Der Traffic läuft nicht über das öffentliche Internet, es sei denn, Sie verbinden sich über eine externe Verbindung mit Google Cloud. Ermöglicht auch den Zugriff auf externe IP von **App Engine**, einschließlich auf App Engine basierender Drittanbieterdienste.

-   Die Instanzen nutzen die Standardroute (`0.0.0.0/0`), um Traffic an Google-APIs zu senden.
-   Wenn Sie es **deaktivieren**, senden die VMs Traffic nur innerhalb der VPC.
-   **Hat keine Wirkung** auf Instanzen mit externer IP.
-   **PGA für lokale Hosts:** Zugriff auf Google-APIs von On-Premises über Cloud VPN oder Cloud Interconnect.

#### Anforderungen

📋

#### Obligatorisch

-   PGA **auf Subnetzebene** in einer VPC aktivieren (Legacy-Netzwerke unterstützen es nicht: Sie haben keine Subnetze).
-   Die zu verwendenden Google-APIs vorher aktivieren (alle Google-Cloud-APIs und -Dienste unterstützen es).
-   Lokales Netzwerk, das über **VPN-Tunnel oder VLAN-Anhänge** mit der VPC verbunden ist.
-   Das lokale Netzwerk benötigt Routen zu den Bereichen von `private.googleapis.com` oder `restricted.googleapis.com`.
-   Die erforderlichen Einträge in **Cloud DNS** erstellen, wenn Sie diese Domains verwenden, und sie ihren IP zuordnen.

🔢

#### Bei Zugriff über IPv6

-   Instanzen mit einem IPv6-Bereich **/96**.
-   Die Software auf der Instanz muss Pakete senden, deren Quelle eine dieser IPv6-Adressen ist.
-   Möglicherweise müssen Einträge, Routen und Firewallregeln aktualisiert werden.

\# Habilitar Private Google Access en una subred (ampliación: comando equivalente a la opción de consola)
gcloud compute networks subnets update <my-subnet> --region=<region> --enable-private-ip-google-access

`restricted.googleapis.com` (199.36.153.4/30) gewährt nur Zugriff auf die mit **VPC Service Controls** kompatiblen APIs; `private.googleapis.com` (199.36.153.8/30) auf alle. _(Erweiterung; Bereiche nicht im MCP verifiziert.)_

### Optionen für privaten Zugriff: PGA, PSC, PSA und Serverless VPC Access

🔒

#### Private Service Connect (PSC)

Verbindet mit Google, Drittanbietern oder eigenen Diensten über interne Adressierung. Sie können Dienste mit internen IP nutzen, bereitstellen oder veröffentlichen.

☁️

#### Serverless VPC Access

Verbindet Serverless-Produkte mit der VPC über interne Adressen (Cloud Run, App Engine Standard, Cloud Functions → interne IPv4 der VPC).

🤝

#### Private Services Access (PSA)

Verbindet mit Google und Drittanbieterdiensten intern und direkt mit der VPC über **VPC Network Peering**.

🌐

#### Private Google Access

VMs ohne externe IP erreichen die öffentlichen IP der Google-APIs über die Standardroute.

**Erweiterung (nicht in der Quelle):** Serverless VPC Access (Connector) gilt weiterhin, aber für neue Cloud-Run-Workloads empfiehlt Google **Direct VPC egress** (ohne Connector); Tabellen und Limits finden Sie im Kapitel zu den Diensten. Im MCP nicht verifiziert.

### Private Service Connect (PSC)

Ermöglicht **Konsumenten**, aus ihrer VPC privat auf verwaltete Dienste zuzugreifen, und **Produzenten**, diese Dienste in ihren eigenen VPC zu hosten und mit privater Verbindung anzubieten. Beispiel: Zugriff auf Cloud SQL mit PSC → Sie sind der Konsument und Google der Produzent. Die Konsumenten nutzen **ihre eigenen internen IP** (dedizierter Bereich) und der Traffic verlässt Google Cloud nicht.

*Unidirektionale Konnektivität: Der Produzent kann keine Verbindungen zum Konsumenten initiieren.*

#### Was PSC unterstützt

-   Dienste, die in veröffentlichten VPC gehostet sind: **von Google veröffentlicht**, **von Dritten** oder **innerhalb der Organisation** (Konsument und Produzent können zwei verschiedene VPC desselben Unternehmens sein).
-   **Google-APIs**, wie Cloud Storage oder BigQuery.

#### Kombiniert mit einem Application Load Balancer HTTP(S)

-   URLs zuordnen und wählen, welche Dienste den Konsumenten zur Verfügung stehen.
-   Anfragen auswerten und an die richtige VM oder den richtigen Dienst weiterleiten.
-   **Vom Kunden verwaltete TLS-Zertifikate** verwenden.
-   **Datenresidenz bei der Übertragung** aktivieren, indem Workloads in derselben Region eine Verbindung zu **regionalen Endpoints** der Google-APIs herstellen.

⭐

#### Allgemeine Vorteile

-   Außer bei den globalen externen HTTP(S)-Load-Balancern nutzen die Verbindungen **interne IP**.
-   Der Traffic bleibt im **Backbone-Netz von Google**: sicherer und schneller als das Internet.
-   Einfache Konfiguration: interne Bereiche, die Sie vorgeben, und die Routingtabelle wird verwaltet.

🧑‍💻

#### Für Konsumenten

-   Sehr skalierbar: unterstützt **Tausende von Konsumenten**.
-   Greifen aus ihrer VPC auf VMs und Dienste von Produzenten-VPC zu.
-   Steuern die interne IP, die zur Verbindung mit verwalteten Diensten genutzt wird.
-   Reservieren keine Bereiche für die Backends der genutzten Dienste: Sie wählen die IP aus ihrem eigenen Subnetz.

🏭

#### Für Produzenten

-   Können **Multi-Tenant** implementieren (viele Konsumenten-VPC).
-   Skalieren auf so viele VMs wie nötig, ohne beim Konsumenten weitere IP anzufordern.
-   Ändern keine Firewallregeln, die auf den Subnetzbereichen des Konsumenten basieren.

**Sicherheit:** Jede Kommunikation zwischen Konsumenten- und Produzenten-VPC muss vom **Konsumenten** initiiert werden. Der Produzent kann sie nicht initiieren. Diese unidirektionale Konnektivität vereinfacht die Firewall und verringert das Risiko unerwünschten Traffics, der vom Produzenten ausgeht.

#### Hinweise

-   PSC-Endpoints können nicht in der **selben VPC** wie der veröffentlichte Dienst erstellt werden, auf den sie zugreifen: nur für Dienste, die in einer _anderen_ VPC veröffentlicht sind.
-   Die IP-Adressen **zählen zum Kontingent** des Projekts als globale interne IP-Adressen.
-   PSC-Endpoints sind **aus per Peering verbundenen VPC nicht erreichbar**: Es wird ein PSC-Endpoint im Peering-Projekt erstellt.

#### Dienstverbindungsrichtlinie (_service connection policy_)

**Regionale** Ressource. Ihre Felder:

| Feld | Was es festlegt |
| --- | --- |
| Dienstklasse (_service class_) | Art des verwalteten Dienstes, für den die Richtlinie gilt. |
| VPC-Netzwerk | Geltungsbereich der Richtlinie. |
| Subnetze | IP-Adressen für die PSC-Endpoints. |
| Verbindungslimit | Maximale Anzahl PSC-Verbindungen, die ein Produzent in dieser VPC und Region erstellen kann. |

Weitere Informationen: [Private Service Connect (docs)](https://cloud.google.com/vpc/docs/private-service-connect?hl=es-419)

### Private Service Access (PSA)

Wie PSC ermöglicht es die Nutzung von Produzentendiensten mit **internen IPv4**, aber die Verbindung nutzt **VPC Network Peering**; daher **müssen für die Subnetzroute zum Produzenten keine Routen importiert oder exportiert werden**. Subnetzrouten ohne PSA sind nur für Produzenten wie **Apigee, Cloud SQL und Cloud TPU** verfügbar. Konsumenten und Produzenten müssen die **Service Networking API** in ihren Projekten aktivieren.

*PSA nutzt VPC Network Peering wieder (nicht transitiv); die Bereiche werden in Ihrer VPC reserviert.*

#### Hinweise

-   Für die Verbindung mit **On-Premises**\-Netzwerken müssen die Routen zur Produzenten-VPC **exportiert** werden.
-   Nicht alle Google-Dienste werden unterstützt.
-   Es gelten die **gleichen Limits und Kontingente wie bei VPC Network Peering**.

**Erweiterung:** Peering ist nicht transitiv; On-Premises erreicht den Produzenten nur, wenn Sie die benutzerdefinierten Routen exportieren (über _custom route export_) und der Produzent sie auf der anderen Seite importiert.

### Serverless VPC Access

Verbindet Serverless-Umgebungen (**Cloud Run, App Engine und Cloud Functions**) direkt mit der VPC, die damit Anfragen über **internes DNS und interne IP-Adressen** senden.

🛡️

#### Vorteil 1

Anfragen an die VPC werden **nie dem Internet ausgesetzt**.

⏱️

#### Vorteil 2

Geringere Latenz als über das Internet.

### Cloud IDS — Intrusion Detection System

Verwalteter Dienst, der hilft, bestimmte **Malware, Spyware, Command-and-Control-Angriffe** und andere netzwerkbasierte Bedrohungen zu erkennen. Er funktioniert, indem ein per Peering verbundenes Netzwerk mit **gespiegelten VMs** erstellt wird (Packet Mirroring).

**Aktuelle Realität:** Cloud IDS (Technologie von Palo Alto Networks) basiert auf **Packet Mirroring** zu einem von Google verwalteten Peering-Netzwerk (Nord-Süd- und Ost-West-Traffic). Es **erkennt und alarmiert** nur: Es **blockiert und behebt nichts**. Um zu handeln, verwenden Sie **Cloud NGFW** (Enterprise-Stufe: IDPS).

### Wann was verwenden

| Bedarf / Aufgabenstellung | Wählen Sie | Warum |
| --- | --- | --- |
| VM ohne externe IP muss Cloud Storage/BigQuery aufrufen | **Private Google Access** (Subnetz) | Zugriff auf externe Google-IP ohne Internet. |
| On-Premises muss Google-APIs über VPN/Interconnect aufrufen | **PGA für lokale Hosts** + DNS `private/restricted.googleapis.com` | Routen und DNS zeigen auf diese Bereiche. |
| Einen von Dritten/einer anderen VPC veröffentlichten Dienst mit eigener IP nutzen | **Private Service Connect** | Endpoint mit interner IP, unidirektional und ohne Überschneidungen. |
| Cloud SQL, Apigee oder Cloud TPU über private IP mit reserviertem Bereich | **Private Service Access** | VPC Network Peering, verwaltet über Service Networking. |
| Cloud Run / App Engine Standard / Cloud Functions zu Ressourcen der VPC | **Serverless VPC Access** | Connector mit interner IP und internem DNS. |
| Paket-Payload analysieren (IDS, Forensik) | **Packet Mirroring** | Kopiert Header und Nutzdaten. |
| Flüsse und Zähler sehen und Muster ohne Payload erkennen | **VPC Flow Logs** | TCP/UDP-Stichproben pro Subnetz, ohne Leistungseinbußen. |
| Prüfen, welche Firewallregel erlaubt oder verweigert | **Firewall Rules Logging** | Pro Regel (nicht für die impliziten). |
| Malware und C2 im Netzwerk erkennen | **Cloud IDS** | Verwaltete Erkennung (blockiert nicht). |

**Entscheidungsregeln:** «nur private IP + Google-APIs» → PGA · «Drittanbieterdienst mit eigener interner IP, Konsument bestimmt die IP» → PSC · «Cloud SQL mit reserviertem Bereich + Peering» → PSA · «Serverless zu privaten Ressourcen» → Serverless VPC Access · «PSC aus per Peering verbundener VPC» → funktioniert nicht, den Endpoint in der per Peering verbundenen VPC erstellen.

### Selbsttest (PNE-Szenarien)

**Eine VM ohne externe IP in einem neuen Subnetz kann nicht mit Cloud Storage kommunizieren. Die Standardroute 0.0.0.0/0 existiert. Was prüfen und aktivieren Sie?**

Dass **Private Google Access** in **diesem Subnetz** aktiviert ist (es gilt pro Subnetz, nicht pro VPC), dass die API aktiviert ist und dass es DNS/Route zu den Google-Domains gibt. Ohne PGA, Cloud NAT oder externe IP gibt es keinen Ausgang. PGA wirkt sich nicht auf VMs mit externer IP aus.
**Sie möchten eine automatische VPC in eine benutzerdefinierte umwandeln und dann «zur Sicherheit» wieder auf automatisch zurückstellen. Ist das möglich und was müssen Sie prüfen?**

Auto → custom ist möglich, aber **unidirektional**: custom → auto **nicht**. Prüfen Sie nach der Umwandlung Skripte, Vorlagen (z. B. Deployment Manager) und `gcloud`\-/API-Aufrufe, die Subnetze implizit referenzieren; sie müssen explizit sein.
**Einem Subnetz 10.0.0.0/24 gehen die Adressen aus. Welchen Befehl verwenden Sie und welche Einschränkung gibt es?**

`gcloud compute networks subnets expand-ip-range <subred> --region=<r> --prefix-length=X`, mit X kleiner als 24 (z. B. 22). Man kann nur erweitern. Wurde das Subnetz von einem **automatischen** Netzwerk erstellt, ist das Maximum **/16**. Der Bereich darf sich nicht mit anderen Subnetzen der VPC oder verbundener Netzwerke überschneiden.
**Das Sicherheitsteam möchte die Nutzdaten des Traffics einer Gruppe von VMs mit einem IDS eines Drittanbieters prüfen. Genügen Flow Logs?**

Nein: Flow Logs speichern nur **Metadaten von Stichprobenflüssen** (TCP/UDP). Verwenden Sie **Packet Mirroring**: Richtlinie mit Quelle (Subnetz/Tag/Instanz) und Collectorn hinter einem **internen Passthrough-Load-Balancer**. Beachten Sie die **zusätzliche Bandbreite**, die die gespiegelten VMs verbrauchen. Für verwaltete Erkennung **Cloud IDS** (das nur alarmiert).
**Ein Kunde möchte einen Dienst aus seiner VPC für 300 VPC anderer Teams veröffentlichen, ohne deren IP-Bereiche anzufordern oder Firewallregeln zu ihnen zu öffnen. PSA oder PSC? Welche Einschränkung gibt es, wenn einer der Konsumenten per Peering mit einer anderen VPC verbunden ist?**

**PSC**: Produzenten-/Konsumentenmodell, skalierbar auf Tausende von Konsumenten, IP vom Konsumenten gewählt, unidirektionale Verbindung. Einschränkung: PSC-Endpoints sind **aus per Peering verbundenen VPC nicht erreichbar**; die per Peering verbundene VPC muss ihren eigenen Endpoint erstellen. PSA würde Peering und reservierte Bereiche erfordern und teilt sich die Kontingente des Peerings.
**Sie möchten in den Logs den Traffic sehen, der von der impliziten Ingress-Regel verweigert wird. Wie?**

Die impliziten Regeln **unterstützen kein Logging**. Erstellen Sie eine Ingress-**Deny**\-Regel mit **aktiviertem Logging** und **höherer numerischer Priorität** (niedrigere Priorität) als alle anderen, sodass sie den Traffic erfasst, der sonst in der impliziten Regel gelandet wäre. Für andere Protokolle als TCP/UDP verwenden Sie Packet Mirroring.

**Im MCP nicht verifiziert:** Die genaue Stichprobenrate von VPC Flow Logs (≈1 von 10 Paketen) und dass sie nur TCP/UDP abdecken, bleiben laut Quelle bestehen; die Zahlen zu Regionen/Zonen (Jun. 2022); die Bereiche von `private/restricted.googleapis.com` und das Flag `--enable-private-ip-google-access` sind Erweiterungen aus allgemeinem Wissen; auch der aktuelle Status von Serverless VPC Access gegenüber Direct VPC egress ist nicht verifiziert.

02

## Cloud DNS

Öffentliche und private Zonen, DNSSEC, Split Horizon, Weiterleitung, Serverrichtlinien und DNS-Peering: Die hybride Namensauflösung ist eine wiederkehrende Frage der PNE-Prüfung.

Korrekturen an der Quelle: «zoan» → zona, «DNBS» → DNS, «Activer Directory» → Active Directory; «intercambio de tráfico de DNS» = **DNS peering**; das Standard-Importformat von `gcloud dns record-sets import` sind YAML-Einträge (das BIND-Zonenformat wird mit `--zone-file-format` aktiviert). Vom Redakteur ergänzte Inhalte sind mit ampliación oder actualizado gekennzeichnet.

### Was Cloud DNS ist

**Globaler, resilienter und leistungsstarker** DNS-Dienst, der Ihre Domains kostengünstig im globalen DNS veröffentlicht, ohne dass Sie eigene DNS-Server oder -Software betreiben müssen. Ermöglicht das Veröffentlichen von Zonen und Einträgen.

🌍

#### Öffentliche Zone

Sichtbar für das **öffentliche Internet**. Cloud DNS fungiert als autoritativer Server.

🔒

#### Private Zone

Nur sichtbar aus **einem oder mehreren VPC-Netzwerken**, die Sie festlegen. Hostet Einträge, die nur in Ihrer Organisation sichtbar sind.

### DNS-Ökosystem in Google Cloud

🏷️

#### Internes DNS

Erstellt automatisch DNS-Namen für die **VMs und internen Load Balancer** von Compute Engine.

🔎

#### Cloud DNS

DNS-Zone mit niedriger Latenz und hoher Verfügbarkeit. Autoritativer Server für öffentliche oder private Zonen.

🗂️

#### Managed Service for Microsoft AD

Gehärteter (_hardened_), hochverfügbarer Dienst, der Microsoft Active Directory mit Domänencontroller ausführt.

📣

#### Öffentliches Google-DNS

Kein Bestandteil von Google Cloud: **offener, rekursiver** DNS-Resolver.

🧾

#### Cloud Domains

Domain-Registrar (_domain registrar_): Domains kaufen, übertragen und verwalten, mit API.

### DNSSEC

Authentifiziert die Antworten der Domain-Abfrage: verhindert, dass ein Angreifer die Antworten **manipuliert oder vergiftet**. Verschlüsselt die Abfragen nicht und schützt deren Privatsphäre nicht.

Für vollständigen Schutz muss es an **drei Stellen** aktiviert werden:

**1\. DNS-Zone**Beim Aktivieren übernimmt Cloud DNS nur die Erstellung und Rotation der Schlüssel (`DNSKEY`) und signiert die Daten mit `RRSIG`.

**2\. TLD-Eintrag**Es muss ein `DS`\-Eintrag existieren, der den `DNSKEY` der Zone authentifiziert. Er wird beim **Domain-Registrar** aktiviert.

**3\. Resolver**Einen Resolver verwenden, der die Signaturen signierter Domains **validiert**.

«Gefälschte DNS-Antworten / Cache-Poisoning» → **DNSSEC**. Wenn die Aufgabenstellung den `DS` beim Registrar vergisst, ist die Vertrauenskette unterbrochen, auch wenn die Zone signiert ist.

### Unterstützte Eintragstypen

| Typ | Beschreibung | Typ | Beschreibung |
| --- | --- | --- | --- |
| `A` | IPv4-Adresse | `NAPTR` | Kennzeichen der für die Namenszuweisung zuständigen Stelle |
| `AAAA` | IPv6-Adresse | `NS` | Nameserver |
| `ALIAS` | Alias-Eintrag | `PTR` | Pointer-Eintrag (Reverse) |
| `CAA` | Autorisierung der Zertifizierungsstelle | `SOA` | Start der Autorität |
| `CNAME` | Kanonischer Name | `SPF` | Sender Policy Framework |
| `DNSKEY` | DNSSEC-Schlüssel eines anderen Betreibers für sichere Übertragung | `SRV` | Dienst-Locator |
| `DS` | Fingerabdruck des DNSSEC-Schlüssels für die sichere delegierte Zone | `SSHFP` | SSH-Fingerabdruck für SSH-Clients |
| `HTTPS` | HTTPS-Dienstbindung | `SVCB` | Dienstbindung |
| `IPSECKEY` | Gateway-Daten des IPsec-Tunnels und öffentliche Schlüssel | `TLSA` | TLS-Authentifizierung |
| `MX` | Mailaustausch | `TXT` | Text |

### Split-Horizon-DNS (geteilter Horizont)

Es werden **zwei Zonen für dieselbe Domain** erstellt: eine private für das interne Netzwerk und eine öffentliche für das Internet. Gleicher Name, **unterschiedliche Antworten je nachdem, wer fragt**. Beispiel: Entwicklungsversion, wenn die Abfrage aus dem Entwicklungsnetzwerk kommt; Produktionsversion, wenn sie aus dem Internet kommt.

*Split Horizon: zwei Zonen für dieselbe Domain; die Sichtbarkeit der privaten Zone ist auf die verknüpften VPC beschränkt. (Beispieladressen.)*

### Weiterleitung, Serverrichtlinien und Peering

Cloud DNS bietet **Weiterleitungszonen** und **Serverrichtlinien**, um Namen zwischen On-Premises und Google Cloud aufzulösen, sowie **Peering-Zonen** zwischen VPC.

| Mechanismus | Richtung | Wofür |
| --- | --- | --- |
| **Weiterleitungszone** | VPC → On-Prem (ausgehend) | Lokale DNS für die Unternehmensdomain abfragen. Bevorzugter Ansatz. |
| **Eingehende Serverrichtlinie** | On-Prem → VPC | Lokale Hosts fragen private Cloud-DNS-Zonen ab (interne DNS-IP und Peering-Zonen). |
| **Ausgehende Serverrichtlinie** | VPC → alternative Server | Abfragen an _alternative name servers_ senden (z. B. um das DNS lokal zu überwachen/filtern). |
| **Peering-Zone** | VPC A → VPC B | Ausgehende Weiterleitung aus vielen VPC vermeiden: Eine VPC zentralisiert die Auflösung. |

#### Ausgehende Weiterleitung (Weiterleitungszone)

*Die Weiterleitungsabfragen kommen aus 35.199.192.0/19; die lokale Firewall, der DNS-Server und die Rückrouten müssen dies zulassen.*

#### Eingehende Weiterleitung (eingehende Serverrichtlinie)

*Damit On-Prem Namen von Google Cloud auflöst, wird eine eingehende Serverrichtlinie benötigt (die Quelle gibt an, dass sie nur mit gcloud erstellt werden kann).*

#### DNS-Peering

*Unidirektionale Beziehung mit nur einem transitiven Hop; unabhängig von VPC Network Peering.*

actualizado **Weiterleitungszonen**: Ziel **Typ 1** (Subnetzrouten der VPC), **Typ 2** (dynamische oder benutzerdefinierte statische Routen ohne Netzwerk-Tags; typischerweise On-Prem) oder **Typ 3** (Internet). **Standard**\- vs. **privates** Routing; bis zu **50 Ziele**; der Weiterleitungs-Cache hält ≤ 60 s (oder die TTL, falls kleiner). Die VMs müssen den Metadatenserver `169.254.169.254` verwenden. **Kein transitives Routing** zu Weiterleitungszielen: Nutzen Sie **Peering-Zonen** (unidirektional, nur ein transitiver Hop, unabhängig von VPC Network Peering).

actualizado **Limits**: 1 000 Peering-Zonen pro Netzwerk; UDP-Antwort max. 1 440 Bytes; 100 000 Abfragen/10 s pro VPC-Netzwerk und Zone; 1 Antwortrichtlinie (RPZ) pro VPC-Netzwerk.

### Best Practices

#### Private Zonen

-   **Shared VPC**: Hosten Sie alle privaten Zonen im **Host-Projekt**; so greifen alle Dienstprojekte auf die mit der Shared VPC verknüpften Einträge zu.
-   **Automatisieren** Sie die Erstellung von Einträgen, damit die Teams ihre eigenen in bestimmten Subdomains festlegen. Alternative: Terraform-Deskriptoren in einem Code-Repository mit Pull Requests, mit `roles/dns.admin` für ein Dienstkonto (service account) im Host-Projekt.
-   **Least Privilege** in IAM: Vermeiden Sie einfache Rollen (sie gewähren Zugriff über Cloud DNS hinaus); verwenden Sie die spezifischen DNS-Rollen.

actualizado Die Quelle nennt **Cloud Source Repositories** und **Cloud Deployment Manager** als Beispiele: beide sind veraltet/werden eingestellt (Deployment Manager seit Apr. 2026 ohne Support; Source Repositories im End-of-Sale). Verwenden Sie Terraform / Infrastructure Manager und GitHub/GitLab/Secure Source Manager.

#### Weiterleitung und Serverrichtlinien

-   **Weiterleitungszonen**, um lokale Server abzufragen (bevorzugter Ansatz): Sie behalten die internen Namen von Compute Engine und die öffentlichen IP werden ohne zusätzlichen Hop über einen lokalen Server aufgelöst.
-   Wenn Sie das DNS lokal **überwachen oder filtern** müssen → **alternative Nameserver**.
-   **Eingehende Serverrichtlinie**, damit lokale Hosts private Zonen des Projekts abfragen (interne IP und Peering-Zonen).

#### Firewalls und Routen für den DNS-Traffic

🧱

#### Lokale Firewall

Abfragen von Cloud DNS aus `35.199.192.0/19` akzeptieren, Ports **TCP und UDP 53**.

🖥️

#### Lokaler DNS-Server

So konfigurieren, dass Anfragen aus dem Bereich `35.199.192.0/19` akzeptiert werden.

🛣️

#### Cloud Router

Eine **Routenankündigung** für `35.199.192.0/19` hinzufügen, damit der Traffic von On-Prem zu den Weiterleitungs-IP fließt.

#### Von On-Prem auf Einträge in Google Cloud zugreifen

Cloud DNS nutzt Weiterleitungszonen nur, um private Einträge in lokalen DNS zu erreichen. Für die Gegenrichtung gibt es je nach DNS-Software Optionen:

↪️

#### Bedingte Weiterleitung empfohlen

Das lokale DNS leitet bestimmte Zonen/Subdomains an die Weiterleitungs-IP in Google Cloud weiter. Weniger Komplexität und zentralisierte Überwachung aller Anfragen auf den lokalen Servern.

📮

#### Delegation

Wenn die private GCP-Zone eine **Subdomain** der lokalen Zone ist, delegieren Sie sie mit `NS`\-Einträgen. Die Clients sprechen direkt mit den Weiterleitungs-IP; die Firewall muss dies zulassen.

🚫

#### Zonenübertragung

Von Cloud DNS **nicht unterstützt**: synchronisiert keine Einträge mit lokalen DNS.

**DNS-Peering zu lokalen Servern: nicht empfohlen.** Kann Probleme mit dem Rückverkehr verursachen: Google Cloud akzeptiert Antworten von DNS-Servern nur, wenn sie in die **VPC geroutet werden, aus der die Abfrage stammt**.

### Befehle

\# Importar un fichero de zona (registros en YAML) reemplazando todo lo existente
gcloud dns record-sets import <zone-file\_name> --zone=<cloud-dns-zone> --delete-all-existing --replace-origin-ns

\# Importar un fichero en formato de zona BIND
gcloud dns record-sets import <zone-file\_name> --zone-file-format --zone=<cloud-dns-zone>

\# Política de servidor ENTRANTE (on-prem → VPC)
gcloud dns policies create <name> --networks=<vpc-list> --enable-inbound-forwarding

\# Política de servidor SALIENTE (VPC → servidores alternativos)
gcloud dns policies create <name> --networks=<vpc-list> --alternative-name-servers=<alternative-name-servers> --private-alternative-name-servers=<private-alternative-name-servers>

### Wann was verwenden

| Wenn die Aufgabenstellung sagt… | Wählen Sie |
| --- | --- |
| VMs in der VPC müssen `*.corp.local` auflösen, das On-Prem gehostet wird | Weiterleitungszone (Typ 2, wenn über VPN/Interconnect) |
| On-Prem-Server müssen Namen privater Cloud-DNS-Zonen auflösen | Eingehende Serverrichtlinie + bedingte lokale Weiterleitung |
| Viele VPC, ein einziger Weiterleitungspunkt zu On-Prem | Peering-Zone zu einer zentralen VPC mit der Weiterleitungszone |
| Gleicher Name, interne IP vs. öffentliche IP | Split Horizon (private + öffentliche Zone) |
| Das gesamte DNS lokal prüfen/filtern | Ausgehende Richtlinie mit alternativen Servern |
| Spoofing/Vergiftung von Antworten verhindern | DNSSEC (Zone + DS beim Registrar + validierender Resolver) |
| Zonen per Übertragung mit lokalen DNS synchronisieren | Nicht möglich: bedingte Weiterleitung oder Delegation verwenden |
| Shared VPC mit privaten Zonen | Im Host-Projekt hosten |

Schnellregeln: **eingehend** = On-Prem fragt GCP; **ausgehend/Weiterleitungszone** = GCP fragt On-Prem; **Peering** ≠ VPC Network Peering. Schlüsselbereich `35.199.192.0/19`: Firewall + lokales DNS + Ankündigung im Cloud Router. Wenn die hybride Auflösung fehlschlägt, prüfen Sie diese drei Dinge.

ampliación Reihenfolge der Auflösung in einer VPC (allgemeines Wissen, im Material dieses Leitfadens nicht verifiziert): Wenn es eine ausgehende Richtlinie mit alternativen Servern gibt, haben diese Vorrang; andernfalls wird die private Zone/Weiterleitung/das Peering mit dem **längsten passenden Suffix** gewählt; danach internes DNS und zuletzt öffentliches DNS. Lesen Sie die offizielle Dokumentation, bevor Sie sich auf Details stützen.

### Selbsttest

**Die VMs einer VPC lösen db.corp.example nicht auf, das im lokalen DNS gehostet wird, der per Cloud VPN mit BGP angebunden ist. Es gibt bereits eine Weiterleitungszone. Was prüfen Sie?**

Die VMs einer VPC lösen `db.corp.example` nicht auf, das im lokalen DNS gehostet wird, der per Cloud VPN mit BGP angebunden ist. Es gibt bereits eine Weiterleitungszone. Was prüfen Sie?

Dass die lokale Firewall und das lokale DNS Abfragen aus `35.199.192.0/19` (TCP/UDP 53) akzeptieren und dass der Cloud Router diese Route für den Rückweg ankündigt. Außerdem, dass das Ziel vom Typ 2 ist (über dynamische Route erreichbar) und dass die VMs `169.254.169.254` verwenden.
**Die On-Prem-Server müssen *.gcp.example.com einer privaten Zone auflösen. Was konfigurieren Sie?**

Die On-Prem-Server müssen `*.gcp.example.com` einer privaten Zone auflösen. Was konfigurieren Sie?

Eine DNS-Serverrichtlinie mit eingehender Weiterleitung in der VPC und im lokalen DNS eine bedingte Weiterleitung zu den eingehenden Weiterleitungs-IP (oder `NS`\-Delegation, wenn `gcp.example.com` eine Subdomain der lokalen Zone ist). Cloud DNS unterstützt keine Zonenübertragung.
**Fünfzehn Spoke-VPC müssen On-Prem-Namen auflösen, ohne 15 Weiterleitungszonen zu erstellen. Welches Design?**

Eine zentrale VPC mit der Weiterleitungszone und Peering-Zonen aus den 15 VPC dorthin. Denken Sie daran: unidirektionales Peering mit nur einem transitiven Hop, und nicht direkt zu lokalen DNS (Probleme mit dem Rückverkehr).
**Sie möchten, dass app.example.com den VMs interne IP und dem Internet die öffentliche IP liefert. Wie?**

Sie möchten, dass `app.example.com` den VMs interne IP und dem Internet die öffentliche IP liefert. Wie?

Split Horizon: öffentliche und private Zone für `example.com`, wobei die private mit den internen VPC verknüpft ist.
**Die Zone ist mit DNSSEC signiert, aber die validierenden Resolver liefern SERVFAIL. Was ist die wahrscheinlichste Ursache?**

Der `DS`\-Eintrag fehlt (oder ist falsch) in der TLD über den Registrar: Ohne ihn gibt es keine Vertrauenskette. DNSSEC in der Zone zu aktivieren genügt nicht; es muss beim Registrar aktiviert werden.

**Nicht verifiziert:** Die Quelle sagt, die eingehende Richtlinie «lasse sich nur über gcloud erstellen»; ich habe das nicht mit der aktuellen Dokumentation abgeglichen (die Konsole bietet es möglicherweise an). Ebenso wurden die erweiterte Auflösungsreihenfolge und die Nutzung von Cloud DNS mit Cloud Domains über die Quelle hinaus nicht verifiziert.

03

## Cloud Load Balancing

Eine einzige IP vor vielen Backends: Load-Balancer-Typen, URL-Maps, Connection Draining, Sitzungsaffinität, Health Checks, Logs und NEG. Das ist der Kern von «den richtigen Load Balancer wählen» in der PNE-Prüfung.

**Korrekturen an der Quelle** (Tippfehler und offensichtliche Fehler): `CLINET_IP_NO_DESTINATION` → `CLIENT_IP_NO_DESTINATION`; «Netowrk Load Balancerl» → _Network Load Balancer_; «Afinidad de cooke» → _cookie_; «extermos» → _extremos_; «puede varias» → _puede variar_; das Flag `–port` (langer Gedankenstrich) → `--port`; «accesible manera externa» → _accesible de manera externa_. Die Daten, Limits und Befehle bleiben erhalten.

### Was ist Cloud Load Balancing?

⚖️

#### Verwalteter, softwaredefinierter Dienst

Platziert GCP-Ressourcen hinter **einer einzigen IP-Adresse**, extern oder intern aus dem VPC-Netzwerk erreichbar.

🛡️

#### Geringeres Leistungsrisiko

Verteilt den Traffic auf mehrere Instanzen Ihrer Anwendung und verringert so Leistungsprobleme.

🚀

#### Nah am Benutzer

Liefert Inhalte so nah wie möglich an den Benutzern aus; beantwortet **mehr als eine Million Abfragen pro Sekunde**.

### Load-Balancer-Typen (aus der Quelle)

🌍

#### Global Load Balancing

-   **HTTP(S) extern**: HTTP(S)-Traffic; der häufigste für eine typische Website. Als einziger mit **Host- und Path-Regeln**\*.
-   **SSL Proxy**: Reverse-Proxy, der SSL-Traffic aus dem Internet auf VMs Ihrer VPC verteilt. Gedacht für Traffic, der **kein HTTP(S)** ist.
-   **TCP Proxy**: Reverse-Proxy für TCP-Traffic aus dem Internet zu VMs der VPC, auf bestimmten bekannten Ports (z. B. SMTP 25).

📍

#### Regional Load Balancing

-   **Externer TCP/UDP Network Load Balancer**: regionaler _Passthrough_; verteilt externen Traffic auf VMs derselben Region\*\*.
-   **HTTP(S) intern**: proxybasiert auf Schicht 7; betreibt und skaliert Dienste hinter einer internen IP. HTTP/HTTPS zu Backends in GCE und GKE.
-   **TCP/UDP intern**: regional, aufgebaut auf dem Netzwerkvirtualisierungs-Stack **Andromeda**; verteilt auf interne VMs derselben Region in einer VPC.

\* Der LB nutzt diese Regeln, um Anfragen anhand von **Host und Pfad der URL** an einen Backend-Dienst weiterzuleiten (z. B. an die eine oder andere Instanzgruppe). Unterstützt auch `HEADER_FIELD` als Sitzungsaffinität. Ist der **einzige** Typ, der sich mit **Cloud CDN** kombinieren lässt.  
\*\* Dieser Load-Balancer-Typ kann **keinen Internet NEG** als Backend verwenden.

upd **Aktuelle Taxonomie.** Die Namen in der Quelle sind die alten. Heute spricht man von: **Application Load Balancer** (L7, HTTP/S, Proxy), **Proxy Network Load Balancer** (L4 TCP, Proxy, optionales SSL-Offload) und **Passthrough Network Load Balancer** (L4, ohne Terminierung der Verbindung, DSR; TCP/UDP/ESP/GRE/ICMP). Modus **extern / intern** und Bereich **global, regional, regionsübergreifend (cross-region) oder klassisch**. Schemata: `EXTERNAL_MANAGED`, `EXTERNAL`, `INTERNAL_MANAGED`, `INTERNAL` und `EXTERNAL_PASSTHROUGH` (globaler externer Passthrough, in Preview). Die globalen/Cross-Region-Varianten überstehen den Ausfall einer Region; die regionalen laufen in mehreren Zonen einer Region.

### Typentabelle: Name in der Quelle ↔ aktueller Name

| Name in der Quelle | Aktueller Name | Schicht / Modus | Bereich | Wichtige Hinweise |
| --- | --- | --- | --- | --- |
| HTTP(S) extern | Application LB extern | L7 · Proxy | Global (auch regional / klassisch) | Host- und Path-Regeln; einziger mit Cloud-CDN-Unterstützung; IPv4 und IPv6 (global) |
| SSL Proxy | Proxy Network LB extern (mit SSL) | L4 · Proxy | Global | SSL-Traffic, nicht HTTP(S); IPv6 unterstützt |
| TCP Proxy | Proxy Network LB extern | L4 · Proxy | Global | Bestimmte TCP-Ports (z. B. 25); IPv6 unterstützt; Affinität `NONE` / `CLIENT_IP` |
| Network LB TCP/UDP extern | Passthrough Network LB extern | L4 · Passthrough | Regional | Gleiche Region; **kein Internet NEG**; Legacy-Health-Check, wenn er einen Target Pool nutzt |
| HTTP(S) intern | Application LB intern | L7 · Proxy | Regional (auch Cross-Region) | Interne IP; Backends in GCE und GKE; unterstützt Affinität per Header-Feld |
| TCP/UDP intern | Passthrough Network LB intern | L4 · Passthrough | Regional | Basiert auf Andromeda; Affinität `CLIENT_IP_NO_DESTINATION` verfügbar |
| TCP Proxy (intern) | Proxy Network LB intern | L4 · Proxy | Regional | Erscheint in der Log-Liste der Quelle |

### Entscheidungsbaum: Welchen Load Balancer wähle ich?

*Entscheidungsbaum für Load Balancer. Aus der Quelle und der aktuellen Taxonomie erstellter Baum (Erweiterung bei den als «aktuell» gekennzeichneten Teilen).*

**1 · Protokoll**HTTP(S) / TCP-SSL / UDP-andere

**2 · Herkunft**Internet (extern) oder VPC (intern)

**3 · Reichweite**Mehrere Regionen → global; eine Region → regional

**4 · Extras**Host/Pfad, CDN, Affinität, IPv6

### Global vs. regional · intern vs. extern

🌍

#### Global

Verwenden Sie ihn, wenn die Backends in **mehreren Regionen** liegen, die Benutzer Zugriff auf dieselben Anwendungen und Inhalte benötigen und der Zugriff über **eine einzige Anycast-IP** erfolgt. Verfügbar mit **IPv4 und IPv6**.

📍

#### Regional

Verwenden Sie ihn, wenn die Backends in **einer Region** liegen. In der Quelle: nur IPv4 und **Standard-Netzwerkdienststufe**.

🏠

#### Intern

Verteilt den Traffic auf Instanzen **innerhalb von GCP**.

🌐

#### Extern

Verteilt den Traffic aus dem **Internet** in die GCP-VPC. Erfordert die **Premium**\-Stufe der Netzwerkdienststufen (laut Quelle).

**Nicht verifiziert.** Die Aussagen der Quelle «regional nur IPv4 / Standardstufe» und «extern erfordert Premium» sind veraltete Verallgemeinerungen: Die regionalen und klassischen externen Load Balancer unterstützen Standard, und heute gibt es mehr Kombinationen. Sie bleiben für die Prüfung gemäß der Quelle erhalten; prüfen Sie die aktuelle Dokumentation, bevor Sie ein reales Design dimensionieren.

### IPv6 bei Proxy-Load-Balancern

Google Cloud unterstützt IPv6 bei diesen Proxy-Load-Balancern:

#### Global External HTTPS LB

#### External SSL Proxy LB

#### External TCP Proxy LB

### URL-Maps

Bei den externen (globalen, regionalen und klassischen) und internen LB werden **URL-Maps** konfiguriert: Regelsätze, die eingehende HTTPS-Anfragen an bestimmte **Backend-Dienste oder Buckets** weiterleiten. Eine **minimale** URL-Map passt auf alle Pfade eingehender Anfragen.

HTTPS-Anfrage

⬇

URL-Map (Host-Regel + Path-Regel)

⬇

/api → Backend-Dienst A (MIG)

/static → Backend-Bucket

Rest → Standarddienst

### Draining Connections — Verbindungen leeren

**VM wird entfernt**aus der Instanzgruppe

**Draining-Timeout**0 – 3600 s

**Laufende Verbindungen**enden normal

**Ende der Frist**verbleibende werden geschlossen

Stellt sicher, dass bestehende laufende Anfragen Zeit zum Abschluss haben, wenn eine VM aus einer Instanzgruppe entfernt wird. Der _connection draining timeout_ wird im **Backend-Dienst** konfiguriert (zwischen **0 und 3600 s**). Den Vorgang führt der Load Balancer im Backend-Dienst aus.

Typisches Szenario: «Bei Rolling Update oder Autoscaling in werden lange Anfragen abgebrochen» → **den Connection-Draining-Timeout erhöhen** (max. 3600 s) im Backend-Dienst.

### Affinity Session — Sitzungsaffinität

Steuert, wie der LB Backends für **neue Verbindungen** vorhersagbar auswählt, **solange die Anzahl gesunder Backends konstant bleibt**. Nützlich, damit mehrere Anfragen eines Benutzers an dasselbe Backend oder denselben Endpoint gehen. Die LB von Google Cloud bieten Affinität nach dem **Best-Effort**\-Prinzip.

| Typ (Wert) | Aufgaben | Wo / Bedingungen |
| --- | --- | --- |
| Client-IP ohne Zielaffinität  
`CLIENT_IP_NO_DESTINATION` | Gleiche Quell-IP des Clients → gleiche Backend-Instanz. | Nur **interne Passthrough Network Load Balancer**. |
| Client-IP-Affinität  
`CLIENT_IP` | Gleiche Client-IP → gleiche Backend-Instanz. | Alle LB von Google Cloud, die Backend-Dienste nutzen. |
| Generiertes Cookie  
`GENERATED_COOKIE` | Der LB stellt bei der ersten Anfrage ein Cookie aus; jede Anfrage mit diesem Cookie geht an dieselbe VM oder denselben Endpoint. | Application LB (einschl. klassisch). |
| Header-Feld  
`HEADER_FIELD` | Hash über den Wert eines HTTP-Headers. | **Traffic Director** und **interne Application LB** mit: Lokalitätsrichtlinie `RING_HASH` oder `MAGLEV` und `consistentHash` des Backend-Dienstes mit `httpHeaderName`. |
| HTTP-Cookie  
`HTTP_COOKIE` | Leitet anhand des angegebenen HTTP-Cookies an VM-Endpoints eines **NEG** weiter; sendet der Client es nicht, erzeugt der Proxy es und gibt es in `Set-Cookie` zurück. | NEG-Backends. |

upd **Aktuelle Optionen** beim globalen/regionalen externen und internen Application LB: `NONE` (Standard, 5-Tupel-Hash), `CLIENT_IP`, `GENERATED_COOKIE`, `HEADER_FIELD`, `HTTP_COOKIE` und `STRONG_COOKIE_AFFINITY` (zustandsbehaftetes Cookie). **Klassischer Application LB: nur `NONE`, `CLIENT_IP`, `GENERATED_COOKIE`.** Externer Proxy Network LB: `NONE` und `CLIENT_IP` (2-Tupel-Hash). Interner Passthrough: Leerlaufzeit des Connection-Trackings von **10 min bis 16 h** (`connectionTrackingPolicy.idleTimeoutSec`, nur bei Affinität kleiner als 5-Tupel).

«Ein Benutzer muss zum selben Backend zurückkehren» → Sitzungsaffinität. «Hinter NAT/Proxy teilen viele Benutzer eine IP» → `CLIENT_IP` vermeiden und Cookie verwenden. «Affinität bei einem internen Netzwerk-LB unter Ignorieren der Ziel-IP» → `CLIENT_IP_NO_DESTINATION`. Sie ist **Best Effort**: Ändert sich die Anzahl gesunder Backends, kann sie verloren gehen.

### Health Checks und Load Balancer

Die **Network Load Balancer auf Basis von Target Pools** erfordern **Legacy-Health-Checks**, die das Protokoll **HTTP** verwenden, auch wenn der Target Pool TCP oder UDP unterstützt. Sie müssen auf den VMs der Instanzgruppe einen **HTTP-Server** betreiben, damit sie auf die Prüfungen antworten.

\# Crear un health check heredado (HTTP)
gcloud compute http-health-checks create <name> --check-interval=<check-interval> --healthy-threshold=<healthy-threshold> --port=<port> --timeout=<timeout> --unhealthy-threshold=<unhealthy-threshold>

Weitere Informationen: [Cloud-SDK-Referenz für http-health-checks create](https://cloud.google.com/sdk/gcloud/reference/compute/http-health-checks/create).

### Load-Balancer-Logs

Mehrere LB von Google Cloud unterstützen **Cloud Monitoring** und **Cloud Logging**, um den Benutzertraffic zu analysieren und zu debuggen. Typ und Felder der Logs variieren je nach Load-Balancer-Typ. Unterstützt:

#### Application LB HTTP/S

Intern und extern.

#### Network LB TCP/UDP

Intern und extern.

#### SSL Proxy und TCP Proxy

Extern.

#### TCP Proxy

Intern.

-   **Network LB**: Das _per-connection logging_ meldet, wie jede Verbindung zu den Backend-Diensten geroutet wird.
-   **HTTP/S extern mit Backend-Buckets**: Die Logs werden **automatisch aktiviert und lassen sich nicht deaktivieren** (laut Quelle).
-   Die Logs können angezeigt und zur Analyse **nach Cloud Storage, BigQuery oder Pub/Sub exportiert** werden.

### NEG — Network Endpoint Group

Konfigurationsobjekt, das eine **Gruppe von Endpoints oder Backend-Diensten** festlegt.

-   **Praxisfall**: Bereitstellung von Container-Diensten; ermöglicht eine feingranulare Verteilung des Traffics auf die Anwendungen der Backend-Instanzen.
-   Werden als Backends einiger LB und mit **Traffic Director** verwendet.
-   Die **regionalen NEG sind kein gültiges Backend** für die externen HTTP(S)-Application-LB (laut Quelle).
-   Der externe (regionale) Network LB **unterstützt keinen Internet NEG**.

Weitere Informationen: [cloud.google.com/load-balancing/docs/negs](https://cloud.google.com/load-balancing/docs/negs)

**Nicht verifiziert / mögliche Ungenauigkeit der Quelle.** «Regionale NEG für externes HTTP(S) nicht gültig» widerspricht der üblichen Nutzung von Serverless-NEG (regional) und zonalen/Internet-NEG mit dem globalen externen Application LB. Es bleibt wie in der Quelle; prüfen Sie es in der NEG-Dokumentation, bevor Sie mit Sicherheit antworten.

### Wann was verwenden

| Wenn die Aufgabenstellung sagt… | Wählen Sie | Warum |
| --- | --- | --- |
| Website mit den Pfaden `/api` und `/img`, CDN, WAF | Application LB extern global | Host-/Path-Regeln, einziger mit Cloud CDN, IPv6, Anycast |
| SSL-Traffic, nicht HTTP, global | Proxy Network LB (SSL Proxy) | SSL-Terminierung, L4, Anycast-IP |
| SMTP oder anderes TCP auf bestimmtem Port, global | Proxy Network LB (TCP Proxy) | TCP-Reverse-Proxy |
| UDP / Quell-IP beibehalten / gleiche Region | Passthrough Network LB extern | Passthrough, regional, kein Internet NEG |
| Interne HTTP(S)-Microservices hinter einer privaten IP | Application LB intern | L7-Proxy, GCE und GKE |
| TCP/UDP intern zwischen Schichten einer VPC | Passthrough Network LB intern | Andromeda; Affinität `CLIENT_IP_NO_DESTINATION` |
| Affinität per HTTP-Header | Application LB intern / Traffic Director mit `RING_HASH` oder `MAGLEV` | Erfordert `consistentHash` + `httpHeaderName` |

Merkhilfen: **Host/Pfad oder Cloud CDN → HTTP(S) extern**; **kein HTTP + global → TCP/SSL Proxy**; **UDP oder gleiche Region → Passthrough Network LB**; **VM entfernen, ohne Anfragen abzubrechen → Connection Draining (0–3600 s)**; **Target Pool → HTTP-Legacy-Health-Check**.

### Selbsttest (Szenarien aus dem Netzwerk-Engineering)

**Eine Webanwendung hat Backends in den USA und Europa, und gewünscht sind eine einzige öffentliche IP mit Routing nach /video und /img sowie Caching am Edge. Welcher Load Balancer?**

Eine Webanwendung hat Backends in den USA und Europa, und gewünscht sind eine einzige öffentliche IP mit Routing nach `/video` und `/img` sowie Caching am Edge. Welcher Load Balancer?

**HTTP(S) extern global (Application LB extern)**: Anycast-IP, Host-/Path-Regeln und er ist der einzige, der sich mit Cloud CDN kombinieren lässt.
**Ein SMTP-Dienst (Port 25) für Internet-Clients in mehreren Regionen muss über eine einzige IP erreichbar sein. Welche Option passt?**

**TCP Proxy (Proxy Network LB extern global)**: gedacht für TCP auf bekannten Ports wie SMTP 25; unterstützt IPv6.
**Beim Scale-in einer MIG werden 20-minütige Downloads abgebrochen. Was passen Sie an und mit welchem Limit?**

Den **Connection-Draining-Timeout** des Backend-Dienstes, zwischen **0 und 3600 s**; 20 min = 1200 s, innerhalb des Bereichs.
**Die Benutzer eines Büros teilen sich eine NAT-Ausgangs-IP und landen mit CLIENT_IP alle im selben Backend. Was ändern Sie?**

Die Benutzer eines Büros teilen sich eine NAT-Ausgangs-IP und landen mit `CLIENT_IP` alle im selben Backend. Was ändern Sie?

Alle teilen sich eine Client-IP, daher sendet der Hash sie an dasselbe Backend. Verwenden Sie **Affinität per generiertem Cookie** (oder HTTP-Cookie / per Header, wenn der LB es erlaubt), um Sitzungen zu unterscheiden. Denken Sie daran, dass sie Best Effort ist.
**Ein Netzwerk-LB auf Basis eines Target Pools markiert alle VMs als nicht gesund, obwohl sie TCP akzeptieren. Was prüfen Sie?**

Diese LB erfordern **HTTP-Legacy-Health-Checks**: Die VMs müssen einen **HTTP-Server** betreiben, der auf die Prüfung antwortet (`gcloud compute http-health-checks create …`). Ein TCP-Check ist nicht anwendbar.
**Sie möchten Affinität anhand eines HTTP-Headers bei einem internen LB. Welche Bedingungen müssen erfüllt sein?**

Application LB intern (oder Traffic Director) mit Lokalitätsrichtlinie `RING_HASH` oder `MAGLEV` und `consistentHash` des Backend-Dienstes mit `httpHeaderName`.

04

## Hybride und Multicloud-Konnektivität

Peering, Cloud Interconnect (Dedicated, Partner, Cross-Cloud), Cloud VPN, Cloud Router/BGP und IAP: welches wählen, wie man auf 99,99 % kommt und wie geroutet wird. Das ist Ziel 4 der PNE-Prüfung.

**Korrekturen an der Quelle.** «menos de 50 Gbps» bei Partner Interconnect sind in Wirklichkeit **50 Mbps**; das Flag von IAP lautet `--local-host-port=localhost:<puerto>` (die Quelle hatte «:»); «activo-activo(activo-pasivo.» und «pro completo»/«provar» waren Tippfehler. «las rangos IP» wurde vervollständigt und klargestellt, dass Classic VPN und Legacy-Netzwerke veraltet sind (siehe Aktualisierungshinweise).

🤝

#### Peering

Direct / Carrier: Zugriff auf Google Workspace und Google-APIs, **nicht** auf VPC-Ressourcen.

🔌

#### Interconnect

Dedicated, Partner und Cross-Cloud. Privat, ohne Internet. SLA 99,9 % oder 99,99 %.

🔐

#### Cloud VPN

IPsec über das Internet. HA VPN 99,99 %; klassisch 99,9 %.

🧭

#### Cloud Router

Verwaltetes BGP: tauscht dynamische Routen mit On-Prem aus.

### Peering-Dienste (Traffic-Austausch)

Das _Peering_ verbindet zwei getrennte Netzwerke, damit sie Traffic austauschen (z. B. GCP mit dem privaten Netzwerk oder dem Rechenzentrum eines Unternehmens). Es gibt zwei Lösungen:

📡

#### Direct Peering

-   Dedizierte Verbindung zwischen Ihrem privaten Netzwerk und dem **Edge-Netzwerk** von Google.
-   Nur für **Google Workspace und Google-APIs**.
-   Dient **nicht** dem Zugriff auf Compute-Ressourcen von GCP.

🏢

#### Carrier Peering

-   Über einen Dienstanbieter (z. B. Verizon).
-   Zugriff auf Google-Anwendungen für Unternehmensnetzwerke; höhere Verfügbarkeit und geringere Latenz.
-   Wird aus Sicherheitsgründen genutzt, um nur einen Teil des Netzwerks im öffentlichen Internet bereitzustellen.

**Erweiterung / aktueller Stand:** Direct und Carrier Peering sind _Peering_\-Optionen am Netzwerkrand und unterscheiden sich von Cloud Interconnect. Wenn die Aufgabe verlangt, **VPC-Ressourcen** über eine private Verbindung zu erreichen, lautet die Antwort Interconnect oder VPN, nicht Peering. (Der aktuelle Status dieser Produkte wurde nicht im MCP verifiziert; es gilt die Angabe der Quelle.)

### Cloud Interconnect: die Produktfamilie

Verbindungen auf Unternehmensniveau zu GCP. Der Traffic läuft nicht über das öffentliche Internet und kann günstiger sein als zusätzliche Internet-Bandbreite.

| Durchführung | Was es ist | Kapazität | Zentrale Voraussetzung |
| --- | --- | --- | --- |
| **Dedicated Interconnect** | Direkte physische Verbindung zwischen Google und Ihrem lokalen Netzwerk. | Circuits mit 10 Gbit/s oder 100 Gbit/s (nicht in einer Verbindung mischen). Max. 8×10 Gbit/s = 80 Gbit/s oder 2×100 Gbit/s = 200 Gbit/s. VLAN-Anhänge: max. 16. | Ihr Netzwerk liegt ≤ 10 km von einer Colocation-Einrichtung von Google entfernt. |
| **Partner Interconnect** | Konnektivität über einen Dienstanbieter, der physisch mit Google verbunden ist. | Ab 50 Mbit/s. | Sie haben keine physische Präsenz in einer Google-Colocation. |
| **Cross-Cloud Interconnect** | Dedizierte physische Verbindung zwischen Google und einem anderen Cloud-Anbieter (AWS, Azure, OCI, Alibaba Cloud). | 10 Gbit/s oder 100 Gbit/s. | Multi-Cloud-Strategie. |

### Dedicated Interconnect

#### Technische Anforderungen On-Premises

-   **Single-Mode**\-Glasfaser
-   **VLAN 802.1Q**
-   **BGP**
-   OSPF ist **keine** technische Voraussetzung

#### Kapazität

-   Standard-Anhang: 10 Gbit/s (maximal 20 oder 50 Gbit/s).
-   Wird bei Latenzproblemen eingesetzt.
-   Wenn Sie < 10 Gbit/s benötigen → **Partner Interconnect**.

#### Disaster Recovery

Nutzen Sie Dedicated Interconnect **mit Cloud VPN HA** als Backup, falls die erste Verbindung ausfällt.

#### Bereitstellung Schritt für Schritt

**1\. Bestellen**Google-Cloud-Konsole. Google sendet das **LOA-CFA** (Letter of Authorization and Connecting Facility Assignment); es kann auch heruntergeladen werden.

**2\. LOA-CFA an den Anbieter**Damit er die physische Verbindung herstellt.

**3\. Tests**Google sendet IPs, um die Lichtpegel jedes Circuits zu testen; danach IPs zum Testen der Konnektivität, die auf die Cloud Router angewendet werden.

**4\. VLAN + BGP**VLAN-Anhänge und BGP-Sitzungen erstellen.

**5\. On-Prem-Router**BGP-Sitzungen zum Cloud Router konfigurieren.

### Hochverfügbarkeits-Topologien (SLA)

**Was die Quelle sagt und was verifiziert wurde.** Die Quelle beschreibt 99,99 % mit 4 VLAN-Anhängen in zwei Metropolregionen und 2 Cloud Routern in zwei Regionen. Die aktuelle Dokumentation unterscheidet: **99,99 %** multiregional (4 Verbindungen, 2 redundante Paare in 2 Regionen; jedes Paar im selben Metro-Gebiet, aber in unterschiedlichen _Edge Availability Domains_; 4 VLAN-Anhänge; VPC mit **globalem** dynamischem Routing) oder in einer einzelnen Region (4 Dedicated-Verbindungen in 2 Kombinationen aus Einrichtung/Domain eines Metro-Gebiets, Interconnect-Gruppe `PRODUCTION_CRITICAL`, 4 Anhänge in der Region des Metro-Gebiets). **99,9 %**: 2 redundante Verbindungen in einer Region, in zwei Edge Availability Domains desselben Metro-Gebiets.

*99,99 % multiregional: 4 Verbindungen (2 Paare), 4 VLAN-Anhänge, 2 Cloud Router in 2 Regionen und globales dynamisches Routing in der VPC.*
*99,9 %: 2 redundante Verbindungen in einer Region, in zwei Edge Availability Domains (EAD) desselben Metro-Gebiets.*

| SLA | Verbindungen | VLAN-Anhänge / Cloud Router | Hinweise |
| --- | --- | --- | --- |
| 99,99 % multiregional | 4 (2 Paare in 2 Regionen; jedes Paar in einem Metro-Gebiet, in unterschiedlichen EAD) | 4 Anhänge; ≥ 2 Cloud Router in 2 Regionen (2 Anhänge pro Cloud Router) | Dynamisches VPC-Routing = **global** |
| 99,99 % eine Region | 4 Dedicated in 2 Kombinationen aus Einrichtung/Domain eines Metro-Gebiets | 4 Anhänge in der Region des Metro-Gebiets | Interconnect-Gruppe `PRODUCTION_CRITICAL` |
| 99,9 % | 2 redundante, 2 EAD desselben Metro-Gebiets | Eine Region | Das ist auch das Minimum für Cross-Cloud Interconnect |

Für die 99,99-%-SLA von **HA VPN** darf der Cloud Router der BGP-Sitzung **nicht** gleichzeitig eine Sitzung eines Partner-Interconnect-Anhangs verwalten (siehe unten).

#### Klassisches Szenario: 100-Gbit/s-Interconnect, die nur die halbe Leistung bringt

Nach der Bereitstellung einer dedizierten 100-Gbit/s-Interconnect und ihrer VLAN-Anhänge erreicht die tatsächliche Bandbreite nur die Hälfte. Die Quelle nennt als Lösung, **einen zweiten 50-Gbit/s-VLAN-Anhang in derselben Region wie den ersten** zu erstellen und den On-Premises-Router so zu konfigurieren, dass er Routen mit dem **gleichen MED-Wert** ankündigt (so wird der Traffic per ECMP auf beide Anhänge verteilt).

Die Angabe zur Anhangskapazität und diese Lösung stehen so in der Quelle; sie wurden nicht im MCP verifiziert (**nicht verifiziert**).

### Partner Interconnect: Layer 2 vs. Layer 3

Stellt über einen unterstützten Anbieter die Konnektivität zwischen Ihrem lokalen Netzwerk und der VPC her. Sobald die Konnektivität zum Anbieter besteht, fordern Sie bei ihm eine Partner-Interconnect-Verbindung an; nach der Bereitstellung können Sie Traffic über sein Netzwerk senden. Mindestgröße: **50 Mbit/s** (bei weniger sollten Sie Cloud VPN in Betracht ziehen).

| Aspekt | Layer 2 (L2) | Layer 3 (L3) |
| --- | --- | --- |
| Wer konfiguriert BGP | **Sie**: BGP-Sitzung zwischen Ihren Routern und jedem Cloud Router, pro VLAN-Anhang. Sie kümmern sich auch um die IPs. | Der **Anbieter** richtet BGP zwischen seinen Routern und den Cloud Routern ein. Auf Ihrem lokalen Router gibt es kein BGP. |
| Rolle des Anbieters | Konfiguriert den VLAN-Anhang und liefert Ihnen die BGP-Konfigurationsdaten. | Google und der Anbieter automatisieren die BGP-Konfiguration. |
| Voraktivierung des Anhangs | Nein | Ja (wird aktiv, sobald der Anbieter ihn konfiguriert hat) |
| MED | Unterstützt: Sie können Routen priorisieren | MED-Werte werden **nicht** weitergegeben |
| Wann | Sie möchten BGP und das Routing kontrollieren | Sie möchten weder Traffic über das Internet noch die Verbindung und BGP-Sitzungen verwalten |

„Ich möchte weder BGP verwalten noch Traffic über das Internet leiten“ → **Partner Interconnect L3**. „Ich muss Prioritäten mit MED steuern“ → **L2** (oder Dedicated). „Ich brauche < 50 Mbit/s“ → Cloud VPN.

### Cross-Cloud Interconnect

☁️

#### Unterstützte Anbieter

-   Amazon Web Services (AWS)
-   Microsoft Azure
-   Oracle Cloud Infrastructure (OCI)
-   Alibaba Cloud

Größen: **10 Gbit/s** und **100 Gbit/s**.

⚠️

#### SLA und Support

-   Mindestens **2 Verbindungen** (primär + redundant), jeweils in einer anderen **EAD** eines Metro-Gebiets → **99,9 %**.
-   Google **garantiert nicht** die Verfügbarkeit des anderen Anbieters und eröffnet für Sie keine Support-Tickets.

**Erweiterung:** Cross-Cloud Interconnect verbindet über einen externen Router mit einem anderen Cloud-Anbieter; Google unterstützt die Verbindung bis zu dem Punkt, an dem das Netzwerk des anderen Anbieters erreicht wird.

### Sicherheit und Berechtigungen bei Interconnect

🛡️

#### MACsec for Cloud Interconnect

-   **Dedicated:** verschlüsselt zwischen dem Edge-Router von Google und dem On-Prem-Router.
-   **Partner:** verschlüsselt zwischen dem Edge-Router von Google und dem Edge-Router des Anbieters.
-   Verschlüsselt den Transit innerhalb von Google **nicht**.
-   Best Practice: mit **IPsec und TLS** kombinieren.

🔑

#### Berechtigungen

**Prinzip der minimalen Rechte**: Erstellen Sie eine **benutzerdefinierte Rolle** mit den Berechtigungen `compute.interconnect*`.

### Cloud VPN

Schützt den Traffic zwischen der VPC und einem anderen Endpunkt per **IPsec**: Ein Gateway verschlüsselt, das andere entschlüsselt. So sind Daten aus dem öffentlichen Internet geschützt, bevor sie GCP erreichen; außerdem lassen sich zwei Cloud-VPN-Instanzen miteinander verbinden.

-   Unterstützt **ECMP**, solange der Tunnel verfügbar ist.
-   Empfohlene MTU für das Remote-Gateway (Peer VPN Gateway): **1460**.
-   Allgemeine SLA laut Quelle: **99,9 %** (HA VPN erreicht mit korrekter Konfiguration 99,99 %).
-   Komponenten: **Cloud VPN Gateway**, **Cloud Router**, **Peer Gateway**.

📝

#### Logs

Cloud Logging speichert die Logs von Cloud VPN nur **30 Tage**. Für längere Aufbewahrung exportieren Sie sie nach **Pub/Sub** oder **BigQuery**.

📈

#### Monitoring

Zum Zählen der aufgebauten Tunnel dient die Metrik `tunnel_established`.

#### Classic VPN

Eine einzige Schnittstelle und eine einzige externe IP; Tunnel mit dynamischem (BGP) oder statischem Routing (routenbasiert oder richtlinienbasiert). SLA **99,9 %**.

**Veraltet:** Laut Quelle waren bestimmte Funktionen von Classic VPN ab dem **31.03.2022** nicht mehr verfügbar. Behandeln Sie sie als Legacy und bevorzugen Sie **HA VPN** (der Abgleich mit dem aktuellen Stand wurde nicht im MCP verifiziert; Allgemeinwissen).

| Routing-Typ (Classic) | Funktionsweise |
| --- | --- |
| **BGP (dynamisch)** | Nicht für Verbindungen außerhalb von Google Cloud nutzbar; wohl aber für VPN-Gateway-Software auf Compute-Engine-Instanzen. |
| **Route-based** | Sie geben die Remote-IP-Bereiche an. Auf der Google-Cloud-Seite ist der _Local Traffic Selector_ alles (0.0.0.0/0). |
| **Policy-based** | Sie geben IP-Bereiche von Google Cloud und der Gegenseite an; es werden statische Routen zu den Remote-Bereichen mit dem VPN-Tunnel als Next Hop erzeugt. |

Die **Traffic Selectors lassen sich nach der Erstellung des VPN nicht ändern**. Und wenn Sie eine VPC vom **Auto-Modus in den benutzerdefinierten Modus** umstellen, müssen die Cloud-VPN-Tunnel **gelöscht und neu erstellt** werden.

#### HA VPN

Verbindet Ihr lokales Netzwerk per IPsec sicher mit einer VPC **in einer einzelnen Region**. SLA **99,99 %**. Funktioniert **ausschließlich mit BGP**.

*99,99 %: mindestens ein Tunnel an jeder Gateway-Schnittstelle (0↔0, 1↔1), beide Gateways in derselben Region.*

**Verifizierte Voraussetzungen für 99,99 %:** ein HA-VPN-Gateway pro VPC-Netzwerk (oder Peer-HA), **beide in derselben Region**; **mindestens ein Tunnel an jeder Schnittstelle** jedes Gateways mit Schnittstelle 0↔0 und 1↔1; kein Classic-VPN-Gateway; und der Cloud Router der BGP-Sitzung darf **nicht** gleichzeitig eine Sitzung eines Partner-Interconnect-Anhangs verwalten.

#### Aktiv/Aktiv vs. Aktiv/Passiv

-   Standardmäßig arbeitet HA VPN **aktiv/aktiv**: Die Routen der BGP-Sitzungen haben dieselbe Priorität (ECMP).
-   Um auf **aktiv/passiv** umzustellen, ändern Sie die **angekündigte Routenpriorität** (_advertised route priority_); sie wird über das BGP-Attribut **MED** (Multi-Exit Discriminator) übertragen und beeinflusst die Auswahl der besten Route.
-   Priorität: **0–65535**; **0 = die höchste** (kleinere Zahl = höhere Priorität). Standard: **100**.
-   Die Priorität lässt sich bei **Cloud-VPN-Tunneln** und **VLAN-Anhängen** ändern; sie ist in der Tabelle _Routes_ sichtbar.
-   Kosten von Region zu Region: Werte zwischen **201 und 9999**, abhängig von Entfernung, Latenz und weiteren Faktoren; Google erzeugt sie automatisch und sie **lassen sich nicht ändern**.

**ASN.** Die ASN von Google Cloud muss **eindeutig** sein (von keinem anderen Cloud Router und nicht im On-Prem-Netzwerk verwendet). Die Remote-ASN muss **auf allen On-Prem-Routern identisch** sein: Bei unterschiedlichen ASN wird der Traffic nur über einen Tunnel gesendet; bei gleichen ASN kann er verteilt (aktiv/aktiv) oder als aktiv/passiv konfiguriert werden.

**Migration von Classic zu HA:** Bestehende Tunnel **lassen sich nicht migrieren**; sie müssen neu erstellt werden, da die Routen bei Classic statisch und bei HA dynamisch sind (sie werden über Cloud Router gelernt und angekündigt).

#### Vergleichstabelle: HA VPN vs. Classic VPN

| Funktion | HA VPN | Classic VPN |
| --- | --- | --- |
| SLA | 99,99 % mit zwei Schnittstellen und zwei externen IPs | 99,9 % |
| Externe IPs und Weiterleitungsregeln | Externe IPs werden aus einem Pool erstellt; Weiterleitungsregeln sind **nicht** erforderlich | Externe IPs und Weiterleitungsregeln müssen erstellt werden |
| Routing | Dynamisch (BGP) | Statisch und dynamisch (BGP) |
| Zwei Tunnel zum selben Peer-Gateway | Unterstützt | Nicht unterstützt |
| API-Ressource | `vpn-gateway` | `target-vpn-gateway` |

### Cloud Router und BGP

Verteilter, verwalteter GCP-Dienst, der **BGP** nutzt, um benutzerdefinierte **dynamische Routen** zu programmieren, und mit Ihrem Traffic skaliert. Laut Quelle funktioniert er sowohl für Legacy-Netzwerke als auch für VPC (Legacy-Netzwerke sind veraltet, siehe cap-09). Er tauscht Routen dynamisch zwischen der VPC und dem lokalen Netzwerk aus: Präfix- und Next-Hop-Änderungen werden ohne statische Routen weitergegeben.

#### Dedicated Interconnect

BGP-Dienste.

#### Partner Interconnect

BGP-Dienste.

#### HA VPN

BGP-Dienste.

#### Router Appliance

Teil von Network Connectivity Center.

Die Quelle ergänzt, dass Cloud Router **SYN-Floods blockieren kann** (Half-Open-Angriff: DDoS, der die Netzwerkressourcen des Servers verbraucht). nicht verifiziert

#### BGP-Konzepte für die Prüfung (Erweiterung)

| Merkmal | Aufgaben |
| --- | --- |
| **Dynamischer Routing-Modus** | **Regional**: Cloud Router kündigt nur in seiner Region an bzw. propagiert dort. **Global**: kündigt alle Subnetze an und gibt Gelerntes an alle weiter, unabhängig von der Region (Pflicht in der multiregionalen 99,99-%-Topologie). |
| **MED** | Priorität der angekündigten Route (0 = beste). Bestimmt, welcher Link/Tunnel primär ist. Bei Partner L3 wird sie nicht übertragen. |
| **Custom Advertisements** | Cloud Router kündigt standardmäßig die Subnetze der VPC an; Sie können benutzerdefinierte Bereiche ankündigen. |
| **AS-Path und Communities** Erweiterung | Zusätzliche BGP-Attribute, um die Routenauswahl zu beeinflussen und Routen zu markieren. |
| **ECMP** | Bei Routen mit gleicher Priorität wird der Traffic auf die verfügbaren Tunnel/Anhänge verteilt. |

#### Cloud-Router-Befehle

\# Anunciar una IP personalizada en una sesión BGP existente
gcloud compute routers update-bgp-peer <cloud-router-name> --peer-name=<peer-name> --set-advertisement-ranges=<ip-range/32>

\# Anunciar una IP personalizada en el Cloud Router
gcloud compute routers update <cloud-router-name> --set-advertisement-ranges=<ip-range/32>

### Entscheidungsbaum: Interconnect oder VPN?

Müssen Sie Workspace/Google-APIs erreichen, nicht die VPC?

Ja → Direct / Carrier Peering

Nein ⬇

Muss das öffentliche Internet vermieden werden oder brauchen Sie viel Bandbreite / geringe Latenz?

Nein → **Cloud VPN** (HA VPN: 99,99 %)

Ja ⬇

Erreichen Sie eine Google-Colocation (≤ 10 km) und brauchen Sie ≥ 10 Gbit/s?

Ja → **Dedicated Interconnect**

Nein ⬇

Verbinden Sie sich mit einer anderen Cloud?

Ja → **Cross-Cloud Interconnect**

Nein → **Partner Interconnect** (L2 mit BGP-Kontrolle / L3 ohne BGP; ≥ 50 Mbit/s)

| Wann was verwenden | Option |
| --- | --- |
| Schnell, günstig, verschlüsselt, < 3 Gbit/s, ohne Hardware | **HA VPN** |
| < 50 Mbit/s | **Cloud VPN** |
| ≥ 10 Gbit/s, in Google-Colocation | **Dedicated Interconnect** |
| Keine Präsenz in einer Colocation, ab 50 Mbit/s | **Partner Interconnect** |
| Kein BGP On-Prem, kein Internet | **Partner L3** |
| Verbindung mit AWS/Azure/OCI/Alibaba | **Cross-Cloud Interconnect** |
| DR einer Interconnect | **HA VPN** als Backup |
| L2 bei Interconnect verschlüsseln | **MACsec** (+ IPsec/TLS) |

Der Richtwert „< 3 Gbit/s“ ist Prüfungs-Allgemeinwissen (ungefähre Kapazität pro Tunnel); er steht nicht in der Quelle und wurde nicht im MCP verifiziert.

**Schnellregeln:** „SLA 99,99 %“ bei Interconnect → **4 VLAN-Anhänge**, 2 Cloud Router in 2 Regionen, globales Routing; bei VPN → **HA VPN** mit 2 Schnittstellen/2 Tunneln. „Dynamische Routen“ → Cloud Router. „Die ASN ändert sich nicht“ → denken Sie daran, dass sie bei den On-Prem-Peers identisch sein muss. „Höchste Priorität“ → MED/Priorität **0**. „Single-Mode-Glasfaser, 802.1Q, BGP“ (nicht OSPF) → Dedicated.

### Identity-Aware Proxy (IAP)

Globaler GCP-Dienst: **zentrale Autorisierungsebene** für HTTPS-Vorgänge. Wird auch für **TCP-Weiterleitung** genutzt: ein verschlüsselter Tunnel für SSH, RDP und anderen Traffic zu VMs **ohne externe IP**. Die IAP-Proxys verbinden sich mit der **primären internen IP von nic0** der VM.

#### Option 1: Firewallregel

-   Den Bereich `35.235.240.0/20` (IAP) auf TCP 22 und 3389 zulassen.
-   Dem Nutzer die Rolle `roles/iap.tunnelResourceAccessor` (IAP-geschützter Tunnelnutzer) zuweisen → Zugriff auf alle Instanzen des Projekts.

#### Option 2: IAP-Seite

-   Unter „SSH- und TCP-Ressourcen“ die Instanzen auswählen → Seitenleiste → **Add principals**.
-   Die Rolle `roles/iap.tunnelResourceAccessor` dem Nutzer oder der Gruppe zuweisen.

\# Iniciar un túnel IAP (puerto de instancia: 22 SSH, 3389 RDP)
gcloud compute start-iap-tunnel <instance-name> <instance-port> --local-host-port=localhost:<local-port> --zone=<zone>

Auf Windows-Arbeitsplätzen kann die Anwendung **IAP Desktop** verwendet werden.

### Selbsttest (Netzwerkszenarien)

**Ihr Unternehmen benötigt 99,99 % Verfügbarkeit bei Dedicated Interconnect mit VPC in mehreren Regionen. Was müssen Sie bereitstellen?**

Vier Verbindungen (zwei redundante Paare in zwei Regionen, jedes Paar in einem Metro-Gebiet und in unterschiedlichen EAD), 4 VLAN-Anhänge, Cloud Router in zwei Regionen mit je 2 Anhängen und **globales dynamisches Routing** in der VPC, damit der Cloud Router alle Subnetze unabhängig von der Region ankündigt und propagiert.
**Sie haben keine Präsenz in einer Google-Colocation, wollen kein BGP verwalten und nicht über das Internet gehen, brauchen aber 200 Mbit/s. Was wählen Sie?**

**Partner Interconnect Layer 3**: Der Anbieter richtet BGP mit den Cloud Routern ein, On-Prem muss kein BGP konfiguriert werden und der Anhang kann voraktiviert werden. (Bei Layer 2 müssten Sie BGP selbst verwalten.)
**Sie möchten, dass HA VPN einen Tunnel als primären und einen als Backup nutzt. Wie gehen Sie vor und mit welchem Attribut?**

Ändern Sie die **angekündigte Routenpriorität** (0–65535; kleiner = besser, Standard 100); sie wird als **MED** übertragen. Bei gleichen Prioritäten wäre es aktiv/aktiv (ECMP). Die Remote-ASN muss auf den On-Prem-Routern übereinstimmen.
**Ein 100-Gbit/s-VLAN-Anhang erreicht nur die Hälfte der Bandbreite. Was soll laut Material getan werden?**

Laut Quelle: einen zweiten VLAN-Anhang (50 Gbit/s) in derselben Region erstellen und den On-Prem-Router so konfigurieren, dass er Routen mit dem **gleichen MED** ankündigt, sodass sich der Traffic auf beide Anhänge verteilt. nicht verifiziert
**Sie benötigen SSH zu VMs ohne externe IP, ohne ein VPN aufzubauen. Was tun Sie?**

Nutzen Sie **IAP TCP Forwarding**: Firewallregel für `35.235.240.0/20` auf TCP 22 (und 3389 für RDP), Rolle `roles/iap.tunnelResourceAccessor` für den Nutzer und `gcloud compute start-iap-tunnel`; IAP verbindet sich mit der internen IP von nic0.
**Sie möchten den Dedicated-Interconnect-Traffic zwischen Ihrem Router und dem von Google verschlüsseln. Genügt MACsec?**

MACsec verschlüsselt die Verbindung zwischen dem Edge-Router von Google und dem On-Prem-Router (bei Partner bis zum Router des Anbieters), aber **nicht** den Transit innerhalb von Google; für mehr Sicherheit kombinieren Sie es mit **IPsec und TLS**.

05

## Netzwerksicherheit

Firewall (VPC-Regeln und Cloud NGFW), VPC Service Controls, Shared VPC, VPC Peering und Cloud Armor: der Block zur Traffic- und Perimetersteuerung, der in Ziel 6 der PNE-Prüfung am häufigsten abgefragt wird.

**Korrekturen an der Quelle** (das Originaldokument wird nicht verändert): „upd“ → `udp` in `default-allow-internal`; „Clodu Armor“ → Cloud Armor; „accesión“ → „acción“; „Managed Protection Plus“ → **Cloud Armor Enterprise** (siehe Aktualisierung). Übrige Angaben, Zahlen und Befehle unverändert wie in der Quelle.

🧱

#### Firewall

VPC-Regeln und Cloud-NGFW-Richtlinien: was in jede VM hinein- und aus ihr herausgeht.

🏛️

#### VPC Service Controls

Dienstperimeter auf Organisationsebene gegen Datenexfiltration.

🤝

#### Shared VPC / Peering

Zwischen Projekten und Organisationen geteilte oder gepeerte Netzwerke.

🛡️

#### Cloud Armor

WAF und DDoS-Schutz am Rand von Google.

### Zugriff auf VMs ohne öffentliche IP: IAP Desktop

Wenn der Arbeitsplatz **Windows** nutzt, kann die Anwendung **IAP Desktop** verwendet werden, um sich über IAP per RDP/SSH mit den VMs zu verbinden.

### Cloud Firewall — VPC-Firewallregeln

Sie gelten für **ein Projekt und ein bestimmtes Netzwerk**. Sie erlauben oder verweigern Verbindungen **zu oder von** VM-Instanzen entsprechend Ihrer Konfiguration. **Aktivierte Regeln werden immer angewendet**: Sie schützen die Instanzen unabhängig von deren Konfiguration und Betriebssystem, **auch wenn sie nicht gestartet wurden**.

📋

#### Merkmale der VPC-Regeln

-   Jede Regel gilt für eingehende **oder ausgehende, aber nicht für beide** Verbindungen.
-   Immer IPv4; **IPv6** in VPCs, in denen dieses Protokoll aktiviert ist. CIDR (z. B. `192.168.1.0/24`).
-   Eine Regel enthält **entweder IPv4- oder IPv6-Bereiche, aber nicht beide**.
-   Die Aktion jeder Regel ist **allow** oder **deny**; sie wirkt, solange die Regel angewendet wird.
-   Beim Erstellen muss ein **VPC-Netzwerk** gewählt werden (die Konfiguration ist daran gebunden), auch wenn die Regel auf Instanzebene gilt.
-   Fragmentierte TCP-Pakete werden **nicht wieder zusammengesetzt**: Die Regel gilt nur für das **erste Fragment** (es enthält den TCP-Header).

🏷️

#### Segmentierung

-   Mit **Netzwerk-Tags (Network Tags)** und Firewallregeln lässt sich der Traffic segmentieren.
-   Netzwerke im **Auto-Modus**: erstellen automatisch ein Subnetz in jeder Region.
-   Netzwerke im **benutzerdefinierten Modus**: starten ohne Subnetze (volle Kontrolle); es kann **mehr als ein Subnetz pro Region** geben.

#### Maximale Anzahl zustandsbehafteter Verbindungen pro Instanz

| Maschinentyp | Maximale Anzahl zustandsbehafteter Verbindungen |
| --- | --- |
| Shared-Core-Maschinen | 130.000 |
| Instanzen mit 1 bis 8 vCPUs | 130.000 Verbindungen **pro vCPU** |
| Instanzen mit mehr als 8 vCPUs | 1.040.000 Verbindungen insgesamt |

#### Standardregeln (Standardnetzwerk)

| Regel | Ri. | Priorität | Quelle | Aktion | Protokoll : Ports | Beschreibung |
| --- | --- | --- | --- | --- | --- | --- |
| `default-allow-internal` | ingress | 65534 | 10.128.0.0/9 | allow | tcp: 0-65535, udp: 0-65535 | Eingehende Verbindungen zu VMs von anderen VMs derselben VPC. |
| `default-allow-ssh` | ingress | 65534 | 0.0.0.0/0 | allow | tcp: 22 | SSH, SCP oder SFTP. |
| `default-allow-rdp` | ingress | 65534 | 0.0.0.0/0 | allow | tcp: 3389 | Microsoft RDP. |
| `default-allow-icmp` | ingress | 65535 (laut Quelle) | 0.0.0.0/0 | allow | icmp | Erlaubt die Nutzung von `ping`. |

Erweiterung (nicht im MCP verifiziert): In der offiziellen Dokumentation haben die vier Standardregeln die Priorität **65534**; **65535** ist die Priorität der **impliziten** Regeln (gesamten Egress erlauben / gesamten Ingress verweigern). Wenn eine Frage die Zahl der Quelle verwendet, lesen Sie sie mit dieser Einschränkung. Kleinere Zahl = höhere Priorität.

### Cloud NGFW und Auswertungsreihenfolge aktualisiert

Die Quelle spricht nur von „VPC-Firewallregeln“. Heute heißt das Produkt **Cloud Next Generation Firewall (Cloud NGFW)**. VPC-Regeln haben weniger Funktionen: **Best Practice ist die Verwendung von Firewallrichtlinien**.

🟢

#### Essentials kostenlos

-   IP, Ports und Protokolle
-   Sichere Tags (Secure Tags)
-   Adressgruppen
-   Stateful Inspection

🟡

#### Standard

-   **FQDN**\-Objekte
-   **Geolokalisierung**
-   Bedrohungsinformationen
-   Abrechnung pro GiB Nord-Süd

🔴

#### Enterprise

-   **IDPS** (Intrusion Prevention)
-   Anti-Malware-Sandbox
-   URL-Filterung und TLS-Inspektion
-   Abrechnung pro Endpunkt + GiB

#### Richtlinientypen

| Typ | Bereich | Hinweise |
| --- | --- | --- |
| **Hierarchisch** | Organisation / Ordner | Wird zuerst ausgewertet; delegiert mit `goto_next` (Erweiterung). |
| **Globales Netzwerk** | VPC-Netzwerk (global) | Ersetzt/ergänzt die VPC-Regeln. |
| **Regionales Netzwerk** | VPC-Netzwerk, eine Region | Für Regeln pro Region. |
| **Regionales System** | Region | Von Google verwaltet; **nur** das Logging lässt sich aktivieren/deaktivieren. |

#### Auswertungsreihenfolge

**1 · Hierarchisch**Organisation → Ordner

**2 · Regionales System**Von Google verwaltet

**3 · VPC-Regeln / Netzwerkrichtlinie**Nach Priorität (kleinere Nr. gewinnt)

**4 · Implizit**Allow Egress · Deny Ingress

*Eine übergeordnete Richtlinie, die entscheidet (allow/deny), beendet die Auswertung; die untergeordneten werden nur geprüft, wenn die übergeordnete delegiert oder nicht zutrifft.*

„Eine Regel in der VPC erlaubt SSH, aber es ist weiterhin blockiert“ → prüfen Sie zuerst die **hierarchischen Richtlinien** (Org/Ordner): Sie werden **vorher** ausgewertet. „Traffic nach Land oder Domainname blockieren“ → **Cloud NGFW Standard** (Geolokalisierung / FQDN). „TLS inspizieren, IDPS oder URL filtern“ → **Enterprise**. Cloud IDS **erkennt** nur; zum **Blockieren** verwenden Sie NGFW Enterprise.

Erweiterung **Secure Web Proxy** (verwalteter Egress-Proxy zur Kontrolle des ausgehenden Webverkehrs) gehört ebenfalls zum aktuellen Prüfungsstoff.

### VPC Service Controls

Verbessern die Möglichkeit, das **Risiko des Datendiebstahls (Exfiltration)** aus Google-Cloud-Diensten wie **Cloud Storage und BigQuery** zu mindern. Sie ermöglichen **Perimeter**, die die Ressourcen und Daten der explizit angegebenen Dienste schützen. Clients innerhalb eines Perimeters mit privatem Zugriff auf Ressourcen **können nicht auf nicht autorisierte Ressourcen außerhalb des Perimeters zugreifen**.

Werden auf **Organisationsebene** erstellt (Zugriffsrichtlinie), **nicht auf Projektebene**.

*Perimeter isolieren Projekte und Dienste; die Bridge ermöglicht die Kommunikation zwischen verschiedenen Perimetern; das lokale Netzwerk gelangt über autorisiertes VPN/Interconnect hinein.*

#### Anwendungsfälle

-   Google-Cloud-Ressourcen und VPC-Netzwerke in **Dienstperimetern** isolieren.
-   **Perimeter auf lokale Netzwerke ausweiten** über autorisierte VPNs oder VPC-Netzwerke der Cloud-Interconnect-Landing-Zone.
-   Den Zugriff auf Google-Cloud-Ressourcen **aus dem Internet** kontrollieren.
-   Den Datenaustausch zwischen Perimetern und Organisationen mit **Ingress- und Egress-Regeln** schützen.
-   **Kontextabhängiger** Zugriff anhand von Client-Attributen über Ingress-Regeln.

Es gibt eine offizielle Liste unterstützter Produkte und Dienste; hervorzuheben ist darunter **Memorystore**.

Die Quelle behauptet, „auf Ressourcen kann nur zugegriffen werden, wenn man sich im Unternehmensnetzwerk befindet“. Das ist eine Vereinfachung: Der Zugriff von außerhalb des Perimeters kann mit **Ingress-Regeln** (Zugriffsebenen / Client-Attribute) ausdrücklich erlaubt werden, wie die eigenen Anwendungsfälle zeigen.

#### Dry Run — Testausführungsmodus

Es ist schwer vorherzusagen, welche Auswirkungen das Erstellen oder Ändern eines Perimeters hat. Mit **Dry Run** werden neue Perimeter erstellt oder bestehende geändert **ohne Auswirkung** auf die Umgebung: Anfragen, die gegen die neue Konfiguration verstoßen, werden **nie blockiert**.

**1 · Im Dry Run erstellen**Neuer Perimeter oder Änderungen

**2 · Logs analysieren**Ablehnungen (Verstöße) suchen

**3 · Anpassen**Konfiguration korrigieren

**4 · Anwenden**In den Enforced-Modus wechseln

#### Perimeter Bridge — Perimeter-Brücken

Ermöglichen die Kommunikation von Projekten und Diensten **verschiedener Perimeter**. Laut Quelle können Perimeter-Brücken **nur zwischen zwei Projekten** erstellt werden.

Nicht im MCP verifiziert: Die offizielle Dokumentation beschreibt die Bridge als Ressource, die **Perimeter** (mit Mitgliedsprojekten) verbindet und bidirektional ist; die Einschränkung „zwischen zwei Projekten“ wurde nicht bestätigt. Behalten Sie die Angabe der Quelle für die Prüfung bei, beachten Sie aber, dass heute **Ingress- und Egress-Regeln** gegenüber Bridges empfohlen werden.

„Verhindern, dass ein Nutzer mit gültigen Anmeldedaten einen BigQuery-/Storage-Bucket in ein externes Projekt kopiert“ → **VPC Service Controls** (IAM und Firewall verhindern das nicht). „Einen Perimeter testen, ohne die Produktion zu stören“ → **Dry Run**. „Zwei Perimeter müssen Daten austauschen“ → **Bridge** (oder Ingress-/Egress-Regeln). „Auf welcher Ebene wird er erstellt?“ → **Organisation**.

### Shared VPC

Verbindet Ressourcen **mehrerer Projekte** mit einem gemeinsamen VPC-Netzwerk, die sicher und effizient über **interne IPs** dieses Netzwerks kommunizieren. Verbindet Projekte innerhalb derselben **Organisation**, im selben oder in verschiedenen Ordnern. Nützlich, um **Berechtigungen und den Zugriff** auf Ressourcen zu trennen.

*Ein Projekt ist entweder Host oder Dienstprojekt, nie beides; ein Dienstprojekt wird nur einem Host zugeordnet.*

🏠

#### Host-Projekt

Hier werden die VPC-Netzwerke und ihre Subnetze erstellt. Es muss als Host **aktiviert** werden:

gcloud compute shared-vpc enable <host-project-id>

🔌

#### Dienstprojekt

Jedes mit einem Host verbundene Projekt. Zum Zuordnen:

gcloud compute shared-vpc associated-projects add \\
  --host-project=<host-project-id> <service-project-id>

Zum Erstellen der Shared VPC ist die Rolle `roles/compute.xpnAdmin` erforderlich.

#### Eigenschaften

-   Ein Projekt **kann nicht gleichzeitig Host und Dienstprojekt sein**; ein Dienstprojekt kann also nicht Host anderer Projekte sein.
-   Es können **mehrere Host-Projekte** erstellt werden, aber ein Dienstprojekt wird nur mit **einem einzigen Host** verknüpft.
-   Im Host werden Netzwerke, Subnetze, sekundäre Bereiche, Firewallregeln und andere Ressourcen erstellt; der Host teilt die **ausgewählten Subnetze** (einschließlich sekundärer Bereiche) mit den Dienstprojekten.
-   **Lien (Sperre)**: spezielle Sperre, die das versehentliche Löschen des Host-Projekts verhindert; sie wird automatisch entfernt, sobald es nicht mehr als Shared VPC genutzt wird.
-   Um einzuschränken, wer die Sperre manuell entfernen darf, wird eine **Richtlinie auf Organisationsebene** angewendet (sie betrifft alle Projekte, statt Projekt für Projekt).
-   **Eigenständiges Projekt**: nimmt nicht an Shared VPC teil. **Eigenständiges VPC-Netzwerk**: nicht geteiltes Netzwerk in einem eigenständigen Projekt oder Dienstprojekt.

### VPC Peering — Traffic-Austausch zwischen VPC-Netzwerken

Konnektivität über **interne IPs** zwischen zwei VPC-Netzwerken: im selben Projekt, in verschiedenen Projekten derselben Organisation oder in Projekten **anderer Organisationen**. Der Traffic bleibt im Google-Netzwerk und **läuft nicht über das öffentliche Internet**. Bietet interne IPv4- und IPv6-Konnektivität mit **geringer Latenz**; funktioniert mit Compute Engine, GKE und der flexiblen App-Engine-Umgebung.

Zum Erstellen und Löschen von Peerings ist die Rolle `roles/compute.networkAdmin` erforderlich.

\# Crear un VPC Peering
gcloud compute networks peering create <peering-name> \\
  --network=<network-name> \\
  --peer-project=<peer-project-id> \\
  --peer-network=<peer-network-name>
\# --peer-project: ID del proyecto que contiene la red a la que conectar
\# --peer-network: nombre de la red con la que se intercambia tráfico

**VPC Peering unterstützt keine sich überschneidenden (overlapping) Subnetze.** Erweiterung Es ist außerdem nicht **transitiv**: Bei A↔B und B↔C erreicht A nicht C. Und das Peering muss von **beiden Seiten** erstellt werden, damit es aktiv wird.

#### Wann was: Shared VPC vs. VPC Peering

| Kriterium | Shared VPC | VPC Peering |
| --- | --- | --- |
| Geltungsbereich | Dieselbe **Organisation** | Dieselbe Org oder **andere Organisationen** |
| Netzwerke | **Ein** geteiltes Netzwerk (zentrale Kontrolle) | **Zwei** unabhängige Netzwerke, jedes mit eigener Verwaltung |
| Verwaltung | Zentralisiert im Host (`compute.xpnAdmin`) | Dezentral (`compute.networkAdmin`) |
| IP-Bereiche | Ein einziger Adressraum | **Dürfen sich nicht überschneiden** |
| Typischer Fall | Zentrales Netzwerkteam + nach Projekten getrennte Anwendungsteams | VPCs verschiedener Organisationen oder verwaltete Dienste verbinden |

### Cloud Armor

Dienst, der Infrastruktur und Anwendungen vor **DDoS**\-Angriffen auf Layer 3 oder 4, **volumetrischen Angriffen auf Layer 7** und anderen gegen Anwendungen gerichteten Angriffen schützt. Nutzt das **globale Netzwerk und die verteilte Infrastruktur von Google**, um Angriffe zu erkennen und abzufangen und den Traffic über vom Nutzer konfigurierbare **Sicherheitsrichtlinien** zu filtern.

**Managed Protection Plus heißt jetzt Cloud Armor Enterprise.** Die Quelle (mit „Managed Protection Plus“) beschreibt ein Abonnement, das WAF und DDoS-Schutz mit Zusatzdiensten kombiniert. Heute gibt es **zwei Stufen**: **Standard** und **Enterprise**. Enterprise gibt es als **Annual** (12 Monate Laufzeit) oder **Paygo**; beide enthalten Adaptive Protection, Google Threat Intelligence, erweiterten Netzwerk-DDoS-Schutz und WAF; **nur Enterprise Annual** enthält **DDoS Bill Protection** und **DDoS Response Support**.

| Kapazität | Standard | Enterprise Paygo | Enterprise Annual |
| --- | --- | --- | --- |
| Sicherheitsrichtlinien / WAF | ✔ | ✔ | ✔ |
| Adaptive Protection · Threat Intelligence · Erweiterter Netzwerk-DDoS-Schutz | — | ✔ | ✔ |
| DDoS Bill Protection · DDoS Response Support | — | — | ✔ |

Hinweis: Das Briefing verifiziert nur, was **Enterprise** enthält; dass Standard diese erweiterten Funktionen nicht enthält, ist eine Schlussfolgerung (nicht im Detail verifiziert).

#### Kriterien, mit denen Cloud-Armor-Richtlinien erstellt werden können

🌐

#### IP

Der Ausdruck trifft auf Anfragen von einer **IP-Adresse** zu.

🍪

#### Cookie

Anfragen mit einem Cookie mit einem **bestimmten Wert**.

🗺️

#### Region

Anfragen aus einer **bestimmten Region**.

🧭

#### Pfad (Path)

Wenn der **URI** zu einem **regulären Ausdruck** passt.

🔑

#### Header

Der **Base64-dekodierte** Wert des Headers `user-id` enthält einen bestimmten Wert.

💉

#### SQLi

Satz **vorkonfigurierter** Ausdrücke für **SQL-Injection**\-Angriffe.

„Schädliche IPs, ein Land oder SQLi-/XSS-Muster vor dem HTTP(S)-Load-Balancer blockieren“ → **Cloud Armor** (Richtlinie am Backend-Dienst). „Einen volumetrischen DDoS abfangen“ → Cloud Armor nutzt das globale Netzwerk von Google. „Schutz vor Rechnungsspitzen durch DDoS“ → **Enterprise Annual**. Cloud Armor ersetzt die VPC-Firewall **nicht**: Das eine filtert am Rand/L7, das andere pro VM.

### Wann was verwenden

| Anforderung in der Aufgabe | Wählen Sie |
| --- | --- |
| Ports und IPs zwischen VMs einer VPC erlauben/verweigern | VPC-Firewallregeln / **Cloud-NGFW-Essentials-Richtlinie** |
| Blockieren nach **FQDN** oder **Geolokalisierung** | Cloud NGFW **Standard** |
| IDPS, Anti-Malware, TLS-Inspektion, URL-Filterung | Cloud NGFW **Enterprise** |
| Regeln für die gesamte Organisation oder einen Ordner | **Hierarchische** Firewallrichtlinie |
| Datenexfiltration aus BigQuery/Storage verhindern | **VPC Service Controls** |
| Einen Perimeter testen, ohne zu blockieren | **Dry Run** |
| Gemeinsames, zentral verwaltetes Netzwerk für mehrere Projekte | **Shared VPC** |
| Zwei VPCs (auch anderer Org) ohne Überschneidung verbinden | **VPC Peering** |
| WAF und DDoS L3/L4/L7 am Rand | **Cloud Armor** |

### Selbsttest (PNE-Szenarien)

**Eine VPC-Regel mit Priorität 100 erlaubt tcp:22 von 0.0.0.0/0, aber die SSH-Verbindungen schlagen fehl. Keine andere VPC-Regel verhindert das. Wo suchen Sie?**

In den **hierarchischen Firewallrichtlinien** (Organisation/Ordner) und in denen des regionalen Systems: Sie werden **vor** den VPC-Regeln ausgewertet. Eine dortige `deny`\-Regel hat Vorrang. Nutzen Sie **Firewall Insights** oder **Connectivity Tests**, um die blockierende Regel zu finden.
**Sie möchten ausgehenden Traffic zu einer bestimmten Domain (per Name) blockieren, ohne IP-Listen zu pflegen, und die Treffer protokollieren. Was wählen Sie?**

**Cloud NGFW Standard**: unterstützt **FQDN**\-Objekte (sowie Geolokalisierung / Bedrohungsinformationen). Essentials nutzt nur IP, Ports und Protokolle; Enterprise ergänzt IDPS/TLS/URL, was hier unnötig ist.
**Ein Administrator mit gültiger Rolle kopiert Daten aus einem Bucket in ein privates Projekt. Firewallregeln und IAM verhindern das nicht. Wie entschärfen Sie das und wie testen Sie die Änderung, ohne die Produktion zu beeinträchtigen?**

Erstellen Sie einen **VPC-Service-Controls-Perimeter** (auf Organisationsebene), der die Projekte und Dienste (Storage/BigQuery) umfasst. Rollen Sie ihn zuerst im **Dry Run** aus, prüfen Sie die Verstoß-Logs, passen Sie Ingress-/Egress-Regeln an und wenden Sie den Perimeter anschließend an.
**Zwei Dienstperimeter sollen Daten zwischen je einem Projekt austauschen. Welche Ressource nutzen Sie?**

Eine **Perimeter Bridge** (Perimeter-Brücke), die die Kommunikation zwischen Projekten/Diensten verschiedener Perimeter ermöglicht. Moderne Alternative: **Ingress- und Egress-Regeln**.
**Ein zentrales Netzwerkteam muss Subnetze und Firewall verwalten, während drei Teams VMs in eigenen Projekten mit internen IPs desselben Netzwerks bereitstellen. Welches Design und welche Rolle?**

**Shared VPC**: ein Host-Projekt (aktiviert mit `gcloud compute shared-vpc enable`) und drei zugeordnete Dienstprojekte. Erfordert `roles/compute.xpnAdmin`. Ein Dienstprojekt kann nicht zwei Hosts zugeordnet werden.
**Sie müssen Ihre VPC mit der einer anderen Organisation verbinden, aber beide verwenden 10.0.0.0/16. Funktioniert VPC Peering?**

**Nein**: VPC Peering unterstützt keine überlappenden Subnetze. Die Bereiche müssen neu entworfen werden (oder eine andere Konnektivitätsoption wie Private Service Connect oder NAT nutzen).

Nicht verifiziert: die genaue Priorität von `default-allow-icmp` (Quelle: 65535 vs. Dokumentation: 65534), die Einschränkung „Bridge zwischen zwei Projekten“ und die Feinheiten von Cloud Armor Standard gegenüber Enterprise. Die Auswertungsreihenfolge der Firewall stammt aus dem verifizierten Briefing.

06

## Verwaltete Netzwerkdienste

CDN, Service Mesh, NAT, Network Connectivity Center, Network Service Tiers und Service Directory: die Bausteine, die das Prüfungsziel „verwaltete Netzwerkdienste konfigurieren“ der PNE-Prüfung abrunden.

**Korrekturen an der Quelle.** Die typografischen Anführungszeichen der Befehle wurden normalisiert (`“…”` → `"…"`), „VIP (Volatile IP)“ wurde zu **VIP = Virtual IP** korrigiert, ebenso kleinere Tippfehler (_perta_ → puerta, _habilitador_ → habilitados, _Pâra_). Die alten Namen der Load Balancer („HTTP(S) extern global oder klassisch“) werden mit der aktuellen Taxonomie angezeigt: **Externer globaler oder klassischer Application Load Balancer**.

🚀

#### Cloud CDN

Cache am Rand von Google, auf einem externen Application LB.

🕸️

#### Cloud Service Mesh

Früher Traffic Director: verwaltete Steuerungsebene für Anwendungsnetzwerke.

🚪

#### Cloud NAT

Verwaltetes ausgehendes NAT für Ressourcen ohne externe IP.

🧭

#### Network Connectivity Center

Hub-and-Spoke für hybride und VPC-übergreifende Konnektivität.

🎚️

#### Network Service Tiers

Premium vs. Standard für den Internet-Traffic.

📒

#### Service Directory

Zentrale Registry zum Veröffentlichen und Auffinden von Diensten.

### Cloud CDN — Content Delivery Network

Nutzt das **globale Edge-Netzwerk von Google**, um Inhalte näher an die Nutzer zu liefern und Websites und Anwendungen zu beschleunigen. Arbeitet **zusammen mit dem externen Application Load Balancer** (global oder klassisch): Der Load Balancer stellt die Ports und Frontend-IPs bereit, die Anfragen entgegennehmen, sowie die Backends, die antworten. In Cloud CDN heißen die Backends auch **Ursprungsserver**.

*Cloud CDN arbeitet am Rand: Ein Cache-Treffer erspart den Weg zum Ursprung.*

#### Backend-Typen (Ursprung)

#### Instanzgruppen

MIG / nicht verwaltete Gruppen von Compute Engine.

#### Zonale NEGs

Zonale Netzwerk-Endpunktgruppen.

#### Serverlose NEGs

Ein oder mehrere Dienste von App Engine, Cloud Run oder Cloud Functions (heute _Cloud Run functions_).

#### Internet-NEG

Externe Backends: Inhalte On-Premises oder in einer anderen Cloud.

#### Cloud-Storage-Buckets

Statische Inhalte, die der LB ausliefert.

**Internet-NEGs** (externe Backends) werden nur vom **externen Application LB** unterstützt. Wenn die Aufgabe sagt „Inhalte liegen On-Premises oder in einer anderen Cloud und ich möchte das CDN von Google“ → Internet-NEG + externer Application LB + Cloud CDN.

#### Cache-Trefferquote (Cache Hit Ratio) verbessern

**Statisches cachen**den Header `Cache-Control` verwenden

**Nutzerspezifisches nicht cachen**personalisierte Inhalte ausnehmen

**Benutzerdefinierte Cache-Schlüssel**unnötige Fragmentierung des Caches vermeiden

**Weglassen / einbeziehen**beliebige Kombination aus Protokoll, Host und Query-String

-   **Standard-TTL: 3600 s (1 Stunde).**
-   Um zu **verhindern, dass Cloud CDN Inhalte** eines Cloud-Storage-Buckets cacht: `cache-control:private` setzen und **Signed URLs deaktivieren**.

#### Cache-Invalidierung

Ein gecachtes Objekt bleibt bis zu seinem Ablauf oder bis es zugunsten neuer Inhalte verdrängt wird. Soll es früher entfernt werden, stellt man eine **Invalidierungsanfrage**: Der Cache ignoriert dieses Objekt oder diese Objektgruppe. Es gibt drei Arten:

| Geltungsbereich | Befehl |
| --- | --- |
| Eine einzelne Datei | `gcloud compute url-maps invalidate-cdn-cache <lb-name> --path "/my-path/file.jpg"` |
| Ein ganzes Verzeichnis | `gcloud compute url-maps invalidate-cdn-cache <lb-name> --path "/my-path/*"` |
| Alles | `gcloud compute url-maps invalidate-cdn-cache <lb-name> --path "/*"` |

#### Komprimierung

-   Cloud CDN bietet **dynamische Komprimierung** für Ursprünge, die ihre Antworten nicht komprimieren können. Best Practice: **am Ursprung komprimieren**, um die Kosten für das Befüllen des Caches zu senken.
-   Wenn Antworten komprimiert sein sollten, es aber nicht sind, prüfen Sie den Webserver: Manche **deaktivieren die Komprimierung** bei Anfragen mit dem Header `Via` (zeigt an, dass ein Proxy die Anfrage weitergeleitet hat, wie es der externe Application LB tut). Dieser Standardwert muss überschrieben werden.

Beispiel in **nginx** (`nginx.conf`, im Abschnitt `http`):

\# Habilita la compresión, incluidas las solicitudes enviadas por un proxy (p. ej. el Application LB externo)
gzip\_proxied any;
\# Agrega un encabezado Vary: Accept-Encoding a las respuestas
gzip\_vary on;

Erweiterung Cache-Modi des Backends: `CACHE_ALL_STATIC` (Standard), `USE_ORIGIN_HEADERS` und `FORCE_CACHE_ALL`; unterstützt außerdem signierte URLs und Cookies für geschützte Inhalte. Nicht im MCP verifiziert: Allgemeinwissen.

### Traffic Director → Cloud Service Mesh

aktualisiert Anthos Service Mesh und Traffic Director wurden **zu Cloud Service Mesh zusammengeführt**. Die Architektur von Traffic Director ist die globale, mandantenfähige verwaltete Steuerungsebene. Die alte verwaltete `ISTIOD`\-Steuerungsebene und die Cluster-Steuerungsebene in GKE sind **seit dem 28.09.2026 veraltet**: auf die Implementierung `TRAFFIC_DIRECTOR` migrieren.

Eine **verwaltete Steuerungsebene für Anwendungsnetzwerke**. Ermöglicht die Bereitstellung **globaler und hochverfügbarer** Dienste mit fortgeschrittenen Anwendungsnetzwerkfunktionen wie **Traffic-Management** und **Observability**. Hilft bei den Herausforderungen einer modernen, dienstbasierten Implementierung und unterstützt das **Service Mesh** (z. B. Microservices in einem globalen Mesh betreiben) und andere Bereitstellungsmuster.

🧠

#### Steuerungsebene

Von Google verwaltet, global; Sie betreiben die Control Plane nicht selbst.

🔀

#### Traffic-Management

Fortgeschrittenes Routing zwischen den Diensten des Mesh.

👁️

#### Observability

Einblick in den Traffic zwischen Microservices.

Erweiterung Die Daten-Proxys (Envoy als Sidecar oder gRPC _proxyless_) erhalten die Konfiguration über die xDS-API von der Steuerungsebene; bei Traffic Director wird das Load-Balancing-Schema `INTERNAL_SELF_MANAGED` verwendet. Nicht im MCP verifiziert.

### Cloud NAT

**Verwalteter, verteilter und softwaredefinierter** Dienst zur Netzwerkadressübersetzung. Ermöglicht Ressourcen **ohne externe IP**, **ausgehende Verbindungen** ins Internet aufzubauen. Unterstützt **TCP, UDP und ICMP**.

*Nur ausgehendes NAT; Traffic zu den IPs der Google-APIs wird nicht übersetzt.*

#### Abgedeckte Ressourcen (ausgehende Konnektivität)

-   **GCE-Instanzen ohne externe IP**: Updates, Patches, Konfigurationsverwaltung …
-   **Private GKE-Cluster**.
-   **Cloud Run**, **Cloud Functions** und **App Engine (Standardumgebung)** über **Serverless VPC Access**.

#### Funktionsweise und Vorteile

-   Keine Engpässe (_Chokepoints_): **hängt nicht von einem einzelnen physischen Gerät ab**; sehr zuverlässig, effizient und skalierbar.
-   **Skaliert mit der Netzwerkgröße**, ohne ein weiteres NAT-Gateway hinzuzufügen oder zu verwalten.
-   Verringert den Bedarf an öffentlichen IPs pro VM, auch bei **MIGs mit Autoscaling**; skaliert die Anzahl der genutzten NAT-IPs automatisch.
-   Das NAT-Gateway wird in einem **Cloud Router** konfiguriert, der die **Steuerungsebene** bereitstellt und die NAT-Parameter enthält.
-   Nur **ausgehendes NAT** (_outbound_). Es gibt **kein eingehendes NAT**: Hosts außerhalb der VPC können nicht direkt auf die privaten Instanzen zugreifen, die isoliert bleiben.

#### IP-Zuweisung für NAT

#### Manuell

Sie reservieren die Adressen: nützlich, wenn die Gegenseite nach Quell-IP filtert (NAT-Adressen auf der Empfängerseite erlauben).

#### Automatisch

Die NAT-IPs werden je nach Anzahl der Instanzen automatisch zugewiesen und skaliert.

Bei einem öffentlichen NAT-Gateway mit **manueller** Zuweisung können Sie beim Reduzieren von NAT-IPs wählen:

-   Die manuell zugewiesene IP **entfernen**: Bestehende NAT-Verbindungen werden **sofort unterbrochen**.
-   Die IP manuell **ausleiten (Drain)**: Bestehende Verbindungen werden normal beendet, bevor sie entfernt wird.

#### Cloud NAT + Private Google Access

**Führt nie NAT durch**für Traffic zu den externen IPs der Google-APIs und -Dienste: Er wird intern geroutet

**Automatische Aktivierung**beim Anwenden eines Gateways auf einen Subnetzbereich aktiviert Google Private Google Access für diesen Bereich

**Lässt sich nicht deaktivieren**solange ein Gateway NAT für diesen Bereich durchführt

#### Cloud NAT Logs

Netzwerktelemetrie von Cloud NAT. Sie werden beim **Erstellen** des Gateways oder durch **Bearbeiten** eines bestehenden aktiviert.

-   Logs werden erzeugt, wenn eine **Verbindung mit NAT aufgebaut wird** und wenn ein **Paket wegen nicht verfügbarem Port verworfen wird (Drop)**.
-   Ermöglichen das Protokollieren von NAT-**Verbindungen und/oder -Fehlern**; enthalten **nur TCP- und UDP-Traffic**.
-   Schwellenwert der Log-Rate: maximal **50–100 Einträge pro Sekunde und vCPU**.
-   Nur **zwei Typen** werden an Cloud Logging gesendet: Translation logs Error logs
-   Im **Logs Explorer**: nach der Ressource **Cloud NAT Gateway** filtern und optional nach Region oder einem bestimmten Gateway.

\# Ampliación (no verificado en el MCP): crear pasarela NAT con registros de errores
gcloud compute routers nats create my-nat --router=my-router --region=europe-west1 \\
  --auto-allocate-nat-external-ips --nat-all-subnet-ip-ranges \\
  --enable-logging --log-filter=ERRORS\_ONLY

„VM ohne externe IP muss Patches herunterladen“ → **Cloud NAT**. „Jemand aus dem Internet muss die Verbindung zur VM initiieren“ → Cloud NAT eignet sich **nicht** (kein eingehendes NAT): nutzen Sie einen Load Balancer, eine externe IP oder Protokollweiterleitung. „Drops wegen nicht verfügbarem Port“ → prüfen Sie die **Error logs** (Port-Erschöpfung); Erweiterung Abhilfen: mehr NAT-IPs, mehr Mindestports pro VM oder dynamische Portzuweisung.

### Network Connectivity Center (NCC)

Konnektivitätsprodukt mit **Hub-and-Spoke-Architektur** zur Verwaltung hybrider Konnektivität über eine zentrale, logische Plattform. Jede Konnektivitätsressource ist ein **Spoke**; jeder Spoke wird an einen **Hub** angeschlossen, die zentrale Verwaltungsressource. Ermöglicht **Datenübertragung zwischen Standorten**.

*Hub-and-Spoke: VPC↔VPC-, Site-to-Cloud- und Site-to-Site-Konnektivität (Datenübertragung zwischen Standorten über das Google-Netzwerk).*

aktualisiert Die Quelle spricht von „zwei Arten von Spokes“. Heute hat NCC: **VPC-Spokes**, **Producer-VPC-Spokes**, **NCC-Gateway-Spokes** (Einbindung von Sicherheitsdiensten, z. B. SSE von Drittanbietern) und **Hybrid-Spokes** (Interconnect-VLAN-Anhänge, HA-VPN-Tunnel, Router-Appliance-VMs). Der Hub ist eine **globale logische** Ressource. Die Quelle ergänzt, dass „nur einer dieser beiden Typen unterstützt wird, nicht beide“: **nicht verifiziert** mit der aktuellen Dokumentation, prüfen Sie es nach, bevor Sie es als gültig annehmen.

#### Spoke-Typen laut Quelle

#### VPC-Spokes

Verbinden mehrere VPCs miteinander, auch in Projekten derselben Organisation oder verschiedener Organisationen.

#### Hybrid-Spokes

-   **HA-VPN**\-Tunnel
-   **VLAN**\-Anhänge von Cloud Interconnect
-   **Router-Appliance**\-Spokes

#### Was es ermöglicht

| Kapazität | Beschreibung |
| --- | --- |
| **VPC ↔ VPC** | Mehrere VPC-Netzwerke verbinden (gleiches oder anderes Projekt/Organisation). |
| **Site-to-Cloud** | Ein externes Netzwerk über Router-Appliance-VMs mit einer VPC verbinden. Für On-Premises ↔ Google Cloud ist **keine Konfiguration nötig**: Beim Erstellen eines Spokes wird die Site-to-Cloud-Konnektivität automatisch aktiviert. |
| **Verwaltung zwischen VPCs** | Die Router-Appliance-VMs nutzen, um die Konnektivität zwischen VPC-Netzwerken zu verwalten. |
| **Site-to-Site-Datenübertragung** | Eine Google-Cloud-VPC als **WAN** nutzen, um externe Netzwerke zu verbinden, über Cloud-VPN-Tunnel, Interconnect-VLAN-Anhänge oder Router-Appliance-VMs. |

-   Die **von einem NCC-Hub installierten Routen** werden als **dynamische Routen** behandelt.
-   **Router Appliance**: eine virtuelle Netzwerk-Appliance eines Drittanbieters (Compute-Engine-Instanz) in GCP installieren und Routen mit dem **Cloud Router** austauschen.
-   Ist in das **Network Intelligence Center** integriert, um die Konnektivität von Hub-and-Spoke-Architekturen (Google Cloud, On-Premises und andere Clouds) zu überwachen, zu visualisieren und zu testen.

#### Shared VPC mit NCC

Der **Hub wird im Host-Projekt erstellt**. Best Practice: Die Rolle `networkconnectivity.googleapis.com/spokeAdmin` den Administratoren der Dienstprojekte zuweisen.

#### Vordefinierte Rollen

| Rolle | Beschreibung |
| --- | --- |
| Hub & Spoke Admin  
`roles/networkconnectivity.hubAdmin` | Volle Kontrolle über Hub- und Spoke-Ressourcen. |
| Hub & Spoke Viewer  
`roles/networkconnectivity.hubViewer` | Nur Lesezugriff auf Hub und Spoke. |
| Spoke Admin  
`roles/networkconnectivity.spokeAdmin` | Volle Kontrolle über Spokes und nur Lesezugriff auf Hubs. |

Die Rollen können auf Projektebene zugewiesen werden.

**NCC unterstützt nicht:** **IPv6**\-Adressierung; **BGP-Communities**; **Legacy-VPC-Netzwerke**; **klassische Cloud-VPN-Tunnel**. Außerdem ist die Site-to-Site-Datenübertragung **nur in den unterstützten Regionen verfügbar**.

### Network Service Tiers

Ermöglichen die Wahl unterschiedlicher Netzwerkqualitätsstufen für den **ausgehenden Internet-Traffic**, um Leistung oder Kosten zu optimieren: **Premium** oder **Standard** (in der Quelle „neu“; heute ist es bereits eine etablierte Stufe).

**Premium**globales Google-Netzwerk · > 100 PoPs · globale SLA

**Standard**geringere Kosten · ISP · regionaler LB

| Kriterium | Premium Voreinstellung | Standard |
| --- | --- | --- |
| Traffic-Pfad | Innerhalb des **globalen Google-Netzwerks**, Ein-/Austritt am **dem Nutzer nächsten PoP**; Routing mit hoher Leistung. | Wird von den **Netzwerken der ISPs** statt vom Google-Netzwerk zugestellt; der Traffic nutzt das Google-Netzwerk nur wenig. |
| Qualität | Gut ausgebautes, latenzarmes und sehr zuverlässiges Netzwerk; globales privates Glasfasernetz mit **mehr als 100 PoPs**. Einzigartig in Google Cloud. | Vergleichbar mit anderen öffentlichen Cloud-Anbietern; schwächer als Premium. |
| Preis | Basiert auf **Quelle und Ziel** des Traffics. | Niedriger; basiert auf der **Quelle** (_source-based_). |
| SLA | Bietet eine **globale SLA**. | **Keine globale SLA**. |
| Load Balancing / CDN | **Globaler Load Balancer**, Cloud CDN. | Load Balancer **auf regional beschränkt** (eine VIP pro Region). |
| Priorität | Die **Leistung** ist das Hauptkriterium. | Die **Kosten** sind das Hauptkriterium. |

#### Entscheidungsbaum

**Was priorisiert das Projekt?**globale Leistung vs. Kosten

**Leistung / globale SLA / globaler LB / CDN**→ Premium

**Minimale Kosten, Nutzer in nur einer Region, regionaler LB**→ Standard

Die Stufe **Premium ist auf Projektebene der Standardwert**; sie wird auf der Seite _Network Service Tiers_ der Konsole geändert. Die Stufe kann auch pro Ressource festgelegt werden (z. B. pro externer IP).

\# Ampliación (no verificado en el MCP): nivel por defecto del proyecto y de una IP
gcloud compute project-info update --default-network-tier=STANDARD
gcloud compute addresses create my-ip --region=europe-west1 --network-tier=STANDARD

„Kosten für ausgehenden Traffic minimieren; die Nutzer brauchen keine globale Leistung“ → **Standard**. „Globaler HTTP(S)-Load-Balancer mit einer einzigen Anycast-IP, globale SLA“ → **Premium**. Standard erlaubt nur regionales Load Balancing (laut Quelle); Erweiterung die LB-Funktionen pro Stufe wurden mit der Zeit erweitert: prüfen Sie sie in der aktuellen Dokumentation.

### Service Directory

**Einziger** Ort, um Dienste einheitlich und zuverlässig **zu veröffentlichen, aufzufinden und zu verbinden**, **unabhängig von der Umgebung**. Unterstützt Dienste in **GCP, Multi-Cloud und On-Premises** und skaliert bis zu **Tausenden von Diensten und Endpunkten für ein einzelnes Projekt**.

📣

#### Veröffentlichen

Registriert Dienste und ihre Endpunkte.

🔍

#### Auffinden

Abfrage einer zentralen Registry, unabhängig davon, wo der Dienst läuft.

🔌

#### Verbinden

Einheitliche Auflösung über GCP, Multi-Cloud und On-Prem hinweg.

Erweiterung Ressourcenmodell: **Namespace → Dienst → Endpunkt** (mit Metadaten), abfragbar per API oder DNS (Cloud-DNS-Zonen, die von Service Directory unterstützt werden). Nicht im MCP verifiziert.

### Wann was verwenden?

| Anforderung in der Aufgabe | Dienst | Schlüssel |
| --- | --- | --- |
| Globale statische Inhalte beschleunigen, Last am Ursprung verringern | Cloud CDN + externer Application LB | Cache-Schlüssel, `Cache-Control`, Invalidierung |
| Ursprung On-Premises/in anderer Cloud hinter dem CDN | Internet-NEG + externer Application LB | Nur externer Application LB |
| Microservice-Mesh mit verwaltetem Traffic-Management | Cloud Service Mesh (früher Traffic Director) | Globale verwaltete Steuerungsebene |
| VMs ohne externe IP, die ins Internet gelangen müssen | Cloud NAT (auf Cloud Router) | Nur ausgehend; TCP/UDP/ICMP |
| Viele VPCs und Standorte mit zentralisiertem Routing | Network Connectivity Center | Hub und Spokes; kein IPv6 und keine BGP-Communities |
| Transit zwischen Standorten über das Google-Netzwerk | NCC Site-to-Site-Datenübertragung | Nur unterstützte Regionen |
| Globale Leistung und globale SLA / minimale Kosten | Premium Tier / Standard Tier | Premium als Standard |
| Dienstregistrierung und -erkennung über mehrere Umgebungen | Service Directory | Tausende Endpunkte pro Projekt |

### Selbsttest (Szenarien aus dem Netzwerk-Engineering)

**Eine VM ohne externe IP in einem Subnetz mit Cloud NAT verliert zu Spitzenzeiten sporadisch ausgehende Pakete. Wo schauen Sie nach und was vermuten Sie?**

Aktivieren/prüfen Sie die **Cloud NAT Logs** vom Typ **Error** im Logs Explorer (Ressource Cloud NAT Gateway): Pakete werden verworfen, wenn **kein Port verfügbar ist**. Vermuten Sie Port-/NAT-IP-Erschöpfung; bei automatischer Zuweisung skaliert die Anzahl der IPs, bei manueller müssen IPs ergänzt werden. (Erweiterung auch Mindestports pro VM anpassen oder dynamische Portzuweisung nutzen.)
**Ein Partner erlaubt nur Traffic von bekannten IPs, und Ihre privaten VMs gehen über Cloud NAT mit automatischer IP nach außen. Was ändern Sie?**

Wechseln Sie zur **manuellen Zuweisung von NAT-IPs** mit reservierten externen Adressen und teilen Sie diese dem Partner mit. Wenn Sie später eine IP entfernen, werden die Verbindungen sofort getrennt, es sei denn, Sie **leiten sie zuvor aus (Drain)**.
**Der Inhalt Ihres Backends in einem Bucket wird nach einer Aktualisierung weiter aus dem Cache ausgeliefert und Sie können nicht auf die TTL (3600 s) warten. Was tun Sie?**

Starten Sie eine **Cache-Invalidierung** in der URL-Map: `gcloud compute url-maps invalidate-cdn-cache <lb> --path "/ruta/archivo"` (oder `/ruta/*` / `/*`). Künftig nutzen Sie ein passendes `Cache-Control` oder benutzerdefinierte Cache-Schlüssel.
**Ihr Unternehmen hat drei VPCs in verschiedenen Organisationen, zwei Interconnects und ein HA VPN und möchte zentralisierten Routenaustausch. Was entwerfen Sie und welche Einschränkungen prüfen Sie?**

Einen **Network-Connectivity-Center-Hub** mit **VPC-Spokes** für die VPCs und **Hybrid-Spokes** für die VLAN-Anhänge und die HA-VPN-Tunnel. Prüfen Sie, dass Sie weder **IPv6**, **BGP-Communities**, **Classic VPN** noch Legacy-Netzwerke nutzen (nicht unterstützt) und dass das Site-to-Site in einer **unterstützten Region** liegt. Die Routen des Hubs werden als dynamisch behandelt. Wenn der Hub in einer Shared VPC liegt, erstellen Sie ihn im **Host-Projekt**.
**Eine globale Anwendung braucht niedrige Latenz und globale SLA; eine andere, interne und kostengünstige Anwendung läuft in nur einer Region. Welche Netzwerkstufe weisen Sie jeweils zu?**

Der ersten: **Premium** (globales Google-Netzwerk, globaler Load Balancer, globale SLA). Der zweiten: **Standard** (geringere Kosten, Routing über ISPs, regionaler LB).
**Sie möchten Ihr mit ISTIOD verwaltetes Mesh in GKE migrieren. Welche Steuerungsebene nutzen Sie?**

Sie möchten Ihr mit `ISTIOD` verwaltetes Mesh in GKE migrieren. Welche Steuerungsebene nutzen Sie?

Die Implementierung **TRAFFIC\_DIRECTOR** von **Cloud Service Mesh**: Die alte verwaltete `ISTIOD`\-Steuerungsebene und die Cluster-Steuerungsebene sind seit dem 28.09.2026 veraltet.

07

## Network Intelligence Center, Monitoring und Fehlerbehebung

Die Werkzeuge, um das Google-Cloud-Netzwerk zu sehen, zu testen und zu diagnostizieren, bevor und nachdem es ausfällt. Sie bilden den Kern von Ziel 5 der PNE-Prüfung (Netzwerk verwalten, überwachen und Fehler beheben).

Korrekturen an der Quelle: Das Original kündigt „6 Funktionen“ an, beschreibt aber **5** (Network Topology, Connectivity Tests, Firewall Insights, Performance Dashboard, Network Analyzer); hier werden die 5 behandelt. „Overly permissive _role_ insights“ heißt eigentlich _rule_ insights (Regeln, nicht Rollen). Kleinere Tippfehler wurden korrigiert („pro“ → „por“, „revisado“ → „revisando“).

### Network Intelligence Center (NIC)

Eine einzige Konsole für **Transparenz**, **Audit**, **Überwachung** und **Fehlerbehebung** des GCP-Netzwerks mit dem Ziel, **Ausfälle und Leistungsprobleme zu verhindern, bevor sie auftreten**.

*Die fünf in der Quelle beschriebenen NIC-Module und ihr Bezug zum analysierten Netzwerk.*

🗺️

#### Network Topology

Ansicht des Netzwerks als **Graph**. Dient dazu, Konfigurationen zu erkunden und Störungen schnell zu beheben.

-   _Network Entities_ auswählen und filtern
-   Kommunikationslinien mit **Bandbreiteninformationen**
-   Hierarchien auf-/zuklappen
-   **Zeitgrenzen** auswählen

Limit Zeigt keinen Traffic zu/von einigen verwalteten Diensten: App Engine Memcache, Filestore, Memorystore, Cloud SQL sowie Partner- und Marketplace-Lösungen.

🧪

#### Connectivity Tests

Diagnostiziert Konnektivitätsprobleme **innerhalb von Google Cloud** oder zwischen Google Cloud und einer **externen IP** (On-Premises oder andere Cloud). Hilft zu **isolieren, ob die Störung in Google Cloud oder außerhalb liegt**.

-   Es ist das Werkzeug, das die Support-Teams von Google Cloud verwenden
-   Beispiel aus der Quelle: Anmeldung an einer Linux-VM von Compute Engine nicht möglich

upd Simuliert den Pfad eines Pakets und prüft bei unterstützten Pfaden zusätzlich die Datenebene.

🔥

#### Firewall Insights

Berichte über die **Nutzung** der Firewallregeln und ihre Auswirkung auf die VPC. Deckt Fehlkonfigurationen auf und erkennt Regeln, die strenger sein könnten.

-   Fehlkonfigurationen von Regeln erkennen
-   Sicherheitsangriffe erkennen
-   Regeln optimieren und Sicherheitsgrenzen verstärken

⏱️

#### Performance Dashboard

**Echtzeit**\-Metriken zu **Latenz** und **verlorenen Paketen** zwischen **Zonen**, in denen sich VMs befinden. Zeigt, wo Pakete verloren gehen und ob das Problem im Netzwerk liegt.

-   _Workers_ auf den **physischen Hosts**, die die VMs hosten
-   Senden und empfangen **Sondenpakete** über dasselbe Netzwerk wie der echte Traffic
-   Verbrauchen keine VM-Ressourcen; die VMs sehen diesen Traffic nicht

🔬

#### Network Analyzer

-   Überwacht automatisch die VPC-Konfiguration und erkennt Fehler und **suboptimale** Konfigurationen
-   Liefert Einblicke in Topologien, Firewall, Routen, Abhängigkeiten und die Konnektivität zu Diensten/Anwendungen
-   Erkennt Fehler, nennt die **Hauptursache** und schlägt Lösungen vor
-   Läuft **kontinuierlich**, ausgelöst durch Konfigurationsänderungen in Echtzeit

📊

#### Cloud Monitoring

Mit dem Monitoring-Tool von Google Cloud erstellt man **Messwerte und Warnungen**, damit man bei einem Ausfall benachrichtigt wird (VPN, Interconnect, Load Balancer, Flow Logs …).

#### Firewall Insights: wenn keine Ergebnisse erscheinen

#### 1 · Kein Logging

Das **Logging** wurde für die Firewallregeln nicht aktiviert; es ist erforderlich.

#### 2 · Option deaktiviert

Die Option „**Overly permissive rule insights**“ wurde nicht aktiviert: Sie ist **standardmäßig deaktiviert**.

#### 3 · ICMP-Traffic

**ICMP-Traffic ist nicht** in den Analysen enthalten: Es gibt keine Logs.

**Overly permissive rule insights**: erkennen _allow_\-Regeln, die **ungenutzt** sind, _allow_\-Regeln mit **ungenutzten Attributen** und _allow_\-Regeln, deren Attribute **zu weit gefasst** sein könnten.

Um Details zu sehen, müssen die **Logs der Firewallregeln** aktiviert werden. Um Speicherkosten zu vermeiden, kannst du beim Aufklappen der Logdetails die **Metadatenfelder deaktivieren**.

upd Die **VPC-Firewallregeln** werden in der Praxis zunehmend durch **Cloud-NGFW-Richtlinien** ersetzt (hierarchisch, globale/regionale Netzwerkrichtlinien). Firewall Insights bleibt das Tool zum Erkennen **verdeckter Regeln** und zu weit gefasster Regeln. Network Analyzer wird nun als kontinuierliche Erkennung von Konfigurationsfehlern mit Ursachenanalyse und Empfehlungen beschrieben.

### Netzwerk-Monitoring und Fehlerbehebung

Laut **DORA** (_DevOps Research and Assessment_; die Quelle schreibt „DevOps Resource and Assessment“) ist Monitoring „der Prozess des Sammelns, Analysierens und Nutzens von Informationen zur Überwachung von Anwendungen und Infrastruktur, um Geschäftsentscheidungen zu leiten“. Es ist eine **Schlüsselfähigkeit**, weil es Einblick in die Systeme und die Arbeit gibt.

#### Troubleshooting-Ablauf nach Schichten Erweiterung

Ordne die Diagnose von unten nach oben und schließe Schichten mit dem passenden Tool aus. Die NIC-Tools stammen aus der Quelle; die Reihenfolge nach Schichten ist ein praktischer Leitfaden für die Prüfung.

**1 · Liegt es an Google Cloud oder extern?**Connectivity Test zur/von der externen IP. Ist die simulierte Route in GCP korrekt, liegt der Fehler außerhalb (On-Prem / andere Cloud).

**2 · Physische Schicht / Hybridverbindung**Status von VPN-Tunneln, VLAN-Anhängen und Interconnect; BGP-Sitzungen des Cloud Router (Warnungen in Cloud Monitoring). Performance Dashboard für Latenz/Verlust zwischen Zonen.

**3 · Adressierung und Routen**Richtiges Subnetz, sich nicht überschneidende Bereiche, Routentabelle und _Next Hop_ (Network Analyzer und Connectivity Test zeigen die angewendete Route).

**4 · Firewall**Eingehende/ausgehende Regel, die blockiert (Connectivity Test nennt die Regel). Firewall Insights + Regel-Logs, um die tatsächliche Nutzung sowie verdeckte oder zu lockere Regeln zu sehen.

**5 · Netzwerkdienste: DNS, NAT, Load Balancer**Namensauflösung, Cloud NAT, Status der _Health Checks_ und Backends; Logs des Load Balancers.

**6 · Anwendung und VM**Dienst lauscht auf dem Port, Gast-Betriebssystem/-Firewall, Messwerte und Logs der VM.

#### Symptom → Tool

| Symptom / Bedarf | Tool | Warum |
| --- | --- | --- |
| Ich kann mich nicht per SSH an einer Linux-VM anmelden | **Connectivity Test** | Zeigt, ob die Route oder eine Firewallregel das Paket verwirft. |
| Liegt der Fehler bei Google Cloud oder On-Premises? | **Connectivity Test** | Grenzt ein, auf welcher Seite die Störung liegt. |
| Ich möchte sehen, wie meine Ressourcen verbunden sind und wie viel Traffic fließt | **Network Topology** | Graph mit Kommunikationslinien und Bandbreite. |
| Paketverlust oder Latenz zwischen Zonen | **Performance Dashboard** | Sonden auf den physischen Hosts; zeigt, ob es ein Netzwerkproblem ist. |
| Ungenutzte oder zu weit gefasste Firewallregeln | **Firewall Insights** | Nutzungsmesswerte und _Overly permissive rule insights_. |
| Konfigurationsfehler und ihre Ursache kontinuierlich erkennen | **Network Analyzer** | Kontinuierliche Analyse, ausgelöst durch Konfigurationsänderungen. |
| Benachrichtigt werden, wenn etwas ausfällt | **Cloud Monitoring** (Messwerte und Warnungen) | Automatische Benachrichtigung. |

**Prüfungsregeln.** „Verbindungsprobleme / eingrenzen, ob GCP oder extern“ → **Connectivity Test**. „Paketverlust / Latenz zwischen Zonen“ → **Performance Dashboard**. „Ungenutzte oder zu permissive Firewallregeln“ → **Firewall Insights** (mit aktivem Logging!). „Fehlkonfiguration automatisch erkannt, mit Empfehlung“ → **Network Analyzer**. „Traffic von Cloud SQL, Memorystore oder Filestore erscheint nicht“ → ist eine **Einschränkung von Network Topology**, kein Netzwerkfehler.

### Wann was verwenden

| Ich brauche … | Nutze | Beachte |
| --- | --- | --- |
| Punktuellen Test einer Route auf Abruf | Connectivity Tests | Simulation; deckt auch externe Ziele ab. |
| Dauerhafte Überwachung der Konfiguration | Network Analyzer | Läuft von selbst und schlägt die Lösung vor. |
| Transportqualität (Latenz/Verlust) | Performance Dashboard | Zwischen Zonen mit VMs; verbraucht keine VM-Ressourcen. |
| Firewall-Hygiene | Firewall Insights | Erfordert Logs und aktiviertes Overly permissive. |
| Gesamtüberblick und Bandbreite | Network Topology | Zeigt einige verwaltete Dienste nicht an. |
| Das Team alarmieren | Cloud Monitoring | Messwerte + Warnrichtlinien. |

### Selbsttest

**Administratoren können sich nicht per SSH an einer Linux-VM in Compute Engine anmelden, und du weißt nicht, ob eine Regel, eine Route oder das Firmennetzwerk die Ursache ist. Was tust du zuerst?**

Einen **Connectivity Test** ausführen (Quelle: IP des Administrators oder VM; Ziel: die VM; TCP/22). Er zeigt, an welchem Hop oder an welcher Regel das Paket verworfen wird, und hilft einzugrenzen, ob das Problem in Google Cloud oder außerhalb liegt (das ist das Beispiel aus der Quelle selbst).
**Du hast Firewall Insights aktiviert, aber es erscheint kein Ergebnis zu permissiven Regeln. Nenne die drei wahrscheinlichsten Ursachen.**

(1) Für die Regeln ist das **Logging** nicht aktiviert; (2) die Option **Overly permissive rule insights** ist nicht aktiviert (standardmäßig deaktiviert); (3) du prüfst **ICMP**\-Traffic, der nicht in den Analysen enthalten ist.
**Nutzer bemerken Langsamkeit zwischen zwei VMs in verschiedenen Zonen. Du musst wissen, ob das Google-Netzwerk oder deine Anwendung die Ursache ist. Welches Modul nutzt du?**

**Performance Dashboard**: zeigt Latenz und Paketverlust zwischen Zonen, gemessen mit Sonden auf den physischen Hosts, im selben Netzwerk wie der echte Traffic. Sind die Messwerte normal, liegt das Problem wahrscheinlich in der Anwendung oder der VM.
**Du möchtest benachrichtigt werden, wenn eine Konfigurationsänderung einen Dienst von der Konnektivität abschneidet, mit Angabe der Ursache und der Lösung. Welches Tool?**

**Network Analyzer**: läuft kontinuierlich, reagiert in Echtzeit auf Konfigurationsänderungen, identifiziert die Hauptursache und empfiehlt eine Lösung. Messwertbasierte Warnungen (z. B. Tunnel ausgefallen) werden mit Cloud Monitoring erstellt.
**In Network Topology siehst du keinen Traffic zwischen deinem Cluster und Cloud SQL. Ist das ein Netzwerkfehler?**

Nicht unbedingt: Network Topology **zeigt den Traffic zu oder von einigen verwalteten Diensten nicht an** (Memcache von App Engine, Filestore, Memorystore, Cloud SQL und Partner-/Marketplace-Lösungen). Prüfe die Konnektivität mit einem Connectivity Test.

08

## Networking in GKE

Wie GKE IPs an Knoten, Pods und Services vergibt, wie die Control Plane geschützt wird und was passiert, wenn die Adressen ausgehen. Häufige Frage in der PNE-Prüfung.

Korrekturen an der Quelle: Der Abschnitt „Cluster mit benutzerdefiniertem Subnetz erstellen“ ist **leer**; er wird weiter unten ergänzt und als Erweiterung gekennzeichnet (in dieser Überarbeitung nicht anhand der offiziellen Dokumentation verifiziert). „pro nodo“ → „por nodo“ und „alías“ → „alias“ werden korrigiert, und das Format der gcloud-Flags wird vereinheitlicht. In der Quelle ist „--create-subnetwork name=my-subnet-1“ so gültig.

### VPC-natives vs. routenbasiertes Cluster

Sie unterscheiden sich darin, **wie der Traffic von einem Pod zum anderen geroutet wird**: mit **Alias-IPs** → **VPC-nativ** (VPC-native); mit **Google-Cloud-Routen** → **routenbasiert** (route-based).

*VPC-nativ (sekundäre Bereiche + Alias-IPs) gegenüber routenbasiert (/24 pro Knoten und eine Route pro Knoten).*

| Aspekt | VPC-nativ Alias-IP | Routenbasiert route-based |
| --- | --- | --- |
| Routing Pod ↔ Pod | Alias-IPs | Google-Cloud-Routen |
| Bereiche | Ein Bereich für Pods und ein **anderer** für Services (sekundär im Subnetz) | **Ein einziger** Bereich für Pods und Services |
| Pod-IPs pro Knoten | Konfigurierbar (_maximale Pods pro Knoten_) | Jedem Knoten wird ein **/24** für die Pods zugewiesen |
| Konfiguration | **Besser anpassbar** und flexibler | Starrer |
| Woran man es erkennt | Alias-IP-Bereiche im Subnetz | `next hop` der Routen = Name eines Clusterknotens |

**Prüfungsregel.** „Sekundäre Bereiche / Alias-IPs / konfigurierbare maximale Pods pro Knoten“ → **VPC-native**. „Der _Next Hop_ der Route ist ein Clusterknoten“ → **routenbasiert**. Zum Konfigurieren der „maximalen Pods pro Knoten“ ist **VPC-native** nötig. Erweiterung Neue Cluster werden standardmäßig VPC-native erstellt, und das ist das empfohlene Modell.

### IP-Bereiche mit Zugriff auf die Control Plane

Gilt für zwei unterschiedliche Fälle: ein Cluster mit **automatischem** oder mit **benutzerdefiniertem** Subnetz.

#### Fall 1 · GKE erstellt das Subnetz automatisch

🌐

#### Knoten-Subnetz

Mit aktiviertem **Privaten Google-Zugriff**.

🧩

#### Zwei sekundäre Bereiche

Einer für **Pods** und einer für **Services**.

🎛️

#### Bereich der Control Plane

Ein interner IP-Bereich (_optional in Autopilot_). Er ist **dauerhaft** und muss in der VPC **eindeutig** sein.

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

`--enable-master-authorized-networks` beschränkt den Zugriff auf den **öffentlichen Endpunkt** auf die autorisierten Bereiche. Nur diese haben Zugriff auf die Control Plane:

**Primärer Bereich**des neuen Subnetzes (Knoten)

**Sekundärer Bereich**für die Pods

**Autorisierte Bereiche**(z. B. 203.0.113.0/29)

#### Fall 2 · Benutzerdefiniertes Subnetz Erweiterung

Die Quelle lässt diesen Abschnitt leer. Allgemeine Idee (in dieser Überarbeitung nicht verifiziert): Du erstellst vorher das Subnetz mit seinen **sekundären Bereichen** (Pods und Services) und gibst sie beim Erstellen des Clusters an; der Bereich `--master-ipv4-cidr` für die Control Plane bleibt nötig, eindeutig in der VPC, und der Private Google-Zugriff muss im Subnetz aktiviert sein, wenn die Knoten privat sind.

\# Ampliación (no verificada): clúster VPC-native en subred existente
gcloud container clusters create my-cluster \\
  --enable-ip-alias \\
  --network my-vpc --subnetwork my-subnet \\
  --cluster-secondary-range-name pods-range \\
  --services-secondary-range-name services-range \\
  --enable-private-nodes --master-ipv4-cidr 172.16.0.16/28

### GKE und Cloud Armor

Um eine in GKE bereitgestellte Anwendung mit Cloud Armor zu schützen, muss man bei der Wahl des **Targets** angeben, dass es ein **GKE-Ingress** ist. Danach erstellt man ein **BackendConfig**\-Objekt, das die Richtlinie referenziert:

apiVersion: cloud.google.com/v1
kind: BackendConfig
metadata:
  name: my-backendconfig
spec:
  securityPolicy:
    name: "cloud-armor-policy-name"

Erweiterung Das BackendConfig wird über die Annotation `cloud.google.com/backend-config` mit dem Service verknüpft; der externe GKE-Ingress erstellt einen Application Load Balancer, auf den Cloud Armor angewendet wird.

upd Cloud Armor hat heute zwei Stufen: **Standard** und **Enterprise** (früher „Managed Protection Plus“; Varianten Annual und Paygo).

### Maximale Pods pro Knoten (GKE Standard)

Dieser Wert bestimmt die **Größe der IP-Adressbereiche, die den Knoten zugewiesen werden**. Die Pods eines Knotens erhalten Adressen aus dem CIDR-Bereich dieses Knotens. GKE nutzt diese Zahl, um zu entscheiden, ob Kapazität zum Planen eines Pods vorhanden ist, und zählt nur die dem Knoten zugewiesenen Pods, die noch nicht beendet sind.

#### Nur VPC-native

Die maximalen Pods pro Knoten lassen sich nur in VPC-nativen Clustern konfigurieren.

#### Adressbegrenzung

Das Erstellen von Knoten ist durch die Anzahl der im Pod-Bereich verfügbaren Adressen begrenzt.

#### System-Pods

Beim Verringern des Maximums zählen die Pods der Arbeitslast **und die des Systems**.

-   Wird beim **Erstellen des Clusters** oder eines **Knotenpools** konfiguriert; **danach nicht mehr änderbar**.
-   Gehen dir die Pod-IPs aus, kannst du zusätzliche Bereiche mit **mehreren nicht zusammenhängenden Pod-CIDRs** hinzufügen.
-   In `gcloud`: `--default-max-pods-per-node`. **Maximum 256**; wenn weggelassen, ist der Standardwert **110**.

| Max. Pods pro Knoten | Reservierter Pod-CIDR pro Knoten Erweiterung |
| --- | --- |
| 8 | /28 |
| 16 | /27 |
| 32 | /26 |
| 64 | /25 |
| 110 (Standard) | /24 |
| 256 | /23 |

In dieser Überarbeitung nicht verifizierte Faustregel: GKE reserviert ungefähr die **doppelte** Menge an Adressen im Vergleich zum Pod-Maximum, um den Pod-Wechsel zu erleichtern. Referenz der Quelle: Dokumentation „flexible-pod-cidr“ (CIDR-Bereiche für Cluster) auf cloud.google.com/kubernetes-engine.

Dimensionierung: maximale Knoten ≈ Größe des Pod-Bereichs ÷ CIDR pro Knoten. Weniger Pods pro Knoten ermöglichen **mehr Knoten** im selben Bereich, lassen aber weniger Pods pro Knoten zu (denke an die System-Pods).

### Fehlerbehebung in GKE

⏳

#### VPC-natives Cluster hängt im Status „wird bereitgestellt“

Wenn das Cluster lange im Status der Bereitstellung bleibt, liegt die Ursache darin, dass **im Pod-Bereich nicht genügend IP-Adressen vorhanden sind**.

-   Prüfe die Größe des sekundären Pod-Bereichs und die max. Pods pro Knoten
-   Erweitere mit zusätzlichen, nicht zusammenhängenden Pod-CIDRs

🛡️

#### Sicherheitsvorfall: Kommunikation zwischen Pods einschränken

Im GKE-Cluster muss eine **Netzwerkrichtlinie (NetworkPolicy)** konfiguriert werden.

-   Erweiterung Setzt voraus, dass die Durchsetzung von Netzwerkrichtlinien (Calico) oder Dataplane V2 aktiviert ist

### Wann was verwenden

| Bedarf | Wählen Sie |
| --- | --- |
| Getrennte Bereiche für Pods und Services und einstellbare Pods pro Knoten | **VPC-native**\-Cluster (Alias-IPs) |
| Einschränken, wer den öffentlichen Endpunkt der Control Plane erreicht | `--enable-master-authorized-networks` + `--master-authorized-networks` |
| Knoten ohne öffentliche IP, Control Plane mit internem Bereich | `--enable-private-nodes` + `--master-ipv4-cidr` |
| Cloud Armor auf einen GKE-Dienst anwenden | **Ingress** + **BackendConfig** (`securityPolicy`) |
| Pods nach einem Sicherheitsvorfall isolieren | **NetworkPolicy** |
| Mehr Knoten mit demselben Pod-Bereich | `--default-max-pods-per-node` verringern (beim Erstellen) oder nicht zusammenhängende Pod-CIDRs hinzufügen |

**Fallstricke.** (1) Max. Pods pro Knoten: wird nach dem Erstellen von Cluster/Knotenpool **nicht geändert**; Standard **110**, max. **256**. (2) Der Bereich der Control Plane ist **dauerhaft und eindeutig** in der VPC. (3) Cluster hängt in der Bereitstellung = **Pod-IPs fehlen**. (4) Routenbasiert: **/24 pro Knoten** und nur ein Bereich für Pods+Services.

### Selbsttest

**Beim Erstellen eines VPC-nativen Clusters bleibt es lange im Status „wird bereitgestellt“. Was ist die wahrscheinlichste Ursache, und wie behebst du sie?**

Es sind **nicht genügend IPs im Adressbereich der Pods** vorhanden. Abhilfe: einen größeren Pod-Bereich verwenden, die maximalen Pods pro Knoten beim Erstellen verringern oder zusätzliche Pod-Bereiche über mehrere nicht zusammenhängende Pod-CIDRs hinzufügen.
**Ein Knotenpool wurde mit dem Standardmaximum an Pods pro Knoten erstellt, und jetzt möchtest du es verringern. Kannst du es ändern?**

Nein: Der Wert **kann nicht geändert werden**, nachdem Cluster oder Knotenpool erstellt wurden. Man müsste einen neuen Knotenpool mit dem gewünschten Wert erstellen (`--default-max-pods-per-node`; Standard 110, Maximum 256). Außerdem ist er nur in VPC-nativen Clustern konfigurierbar.
**Du musst eine Anwendung in GKE mit Cloud Armor schützen. Welche Ressourcen erstellst du?**

Die Cloud-Armor-Richtlinie mit dem Target-Typ **GKE-Ingress** und ein **BackendConfig**\-Objekt, dessen `spec.securityPolicy.name` auf die Richtlinie verweist.
**Wegen eines Sicherheitsvorfalls musst du verhindern, dass Pods frei miteinander kommunizieren. Was konfigurierst du?**

Eine **Netzwerkrichtlinie (NetworkPolicy)** im GKE-Cluster, um die Kommunikation zwischen Pods einzuschränken.
**Beim Auflisten der VPC-Routen siehst du Routen, deren Next Hop der Name mehrerer Knoten eines GKE-Clusters ist. Welcher Clustertyp ist das, und was bedeutet das für die Pods?**

Beim Auflisten der VPC-Routen siehst du Routen, deren _Next Hop_ der Name mehrerer Knoten eines GKE-Clusters ist. Welcher Clustertyp ist das, und was bedeutet das für die Pods?

Es ist ein **routenbasiertes** Cluster: Jeder Knoten erhält einen **/24**\-Bereich für seine Pods, und das Cluster nutzt einen einzigen Bereich für Pods und Services. Ein VPC-natives Cluster würde Alias-IPs nutzen, mit einem Bereich für Pods und einem für Services.
**Dein privates Cluster muss vom Büro (203.0.113.0/29) aus verwaltbar sein, aber nicht aus dem Internet. Was tust du?**

**Autorisierte Netzwerke der Control Plane** aktivieren: `gcloud container clusters update … --enable-master-authorized-networks --master-authorized-networks 203.0.113.0/29`. Nur der primäre Bereich des Subnetzes, der sekundäre Pod-Bereich und die autorisierten Bereiche haben Zugriff auf die Control Plane.

09

## Anhang: Legacy-Netzwerke, Observability und Vokabular

Einzelne Themen, die die Prüfung als Ablenkung oder als Troubleshooting-Detail nutzt: Legacy Networks, IP Forwarding, Logs, Bereiche der Health Checks, signierte URLs, Golden Signals und das Glossar der Abkürzungen.

**Korrekturen an der Quelle:** „PerKit“ → **PerfKit** Benchmarker, „Jija2“ → **Jinja2**, „dónd ey“ → „dónde y“, „par ayudar“ → „para ayudar“, „habilita“ → „habilitar“ und das überzählige Leerzeichen in „los backends“. Die leeren Definitionen im Vokabular (MTU, WAN, SD-WAN, BGP, TLS, PoP) werden unten ergänzt und als Erweiterung gekennzeichnet.

### Legacy-Netzwerke (Legacy Network)

**Veraltet:** Sie können nicht mehr erstellt werden, und viele neue Funktionen von Google Cloud unterstützen sie nicht. Best Practice: **VPC-Netzwerke** verwenden. (Angabe in diesem Leitfaden nicht anhand der offiziellen Dokumentation verifiziert: als Allgemeinwissen behandeln, „keine neuen Netzwerke dieses Typs erstellen“.)

| Aspekt | Legacy-Netzwerk ❌ | VPC-Netzwerk ✅ |
| --- | --- | --- |
| Erstellung | Können nicht mehr erstellt werden | Können erstellt werden |
| IP-Bereich | Ein einziger globaler Bereich, nicht in Subnetze teilbar | Wird in Subnetze unterteilt |
| Subnetze | Keine regionalen Subnetze vorhanden | Null oder mehr Subnetze pro Region |
| Netzwerk-Tools | Bestimmte Funktionen nicht verfügbar | Alle Netzwerk-Tools von Google Cloud |

Spricht die Aufgabe von einem Netzwerk mit **einem einzigen globalen Bereich ohne Subnetze** und verlangt moderne Funktionen → **zu einer VPC migrieren** (es gibt keine Option „ein weiteres Legacy erstellen“).

### IP Forwarding (IP-Weiterleitung)

🔀

#### Standard: deaktiviert

Die VM verwirft Pakete, deren Quelle/Ziel nicht ihre eigene IP ist.

⚙️

#### Instanzebene

Wird pro VM konfiguriert; laut Quelle kann es nach dem Erstellen durch Bearbeiten ihrer Eigenschaften aktiviert werden.

🧭

#### Typische Verwendung

Erweiterung Netzwerk-Appliances (NVA, Firewall, Router), die als Next Hop einer Route fungieren.

\# ampliación: habilitar al crear la VM
gcloud compute instances create nva-1 --zone=europe-west1-b --can-ip-forward

**Nicht verifiziert:** Die offizielle Dokumentation besagt, dass `canIpForward` normalerweise bei der **Erstellung** festgelegt wird; die Quelle sagt, dass es nachträglich bearbeitet werden kann. Prüfe das aktuelle Verhalten, bevor du es in einer Prüfung oder in Produktion als gültig ansiehst.

### Cloud Audit Logs und Cloud Logging

**Cloud Audit Logs**: Transparenz darüber, **wer was wann und wo getan hat**, für die gesamte Nutzeraktivität in GCP. Lässt sich in gängige SIEM-Tools integrieren.

#### Kategorien der Cloud-Logging-Logs

☁️

#### Platform Logs

Plattform-Logs: werden von den Diensten von Google Cloud geschrieben.

🧱

#### Component Logs

Wie die Plattform-Logs, werden aber von Software-Komponenten von Google erzeugt, die auf deinen Systemen laufen.

🔐

#### Security Logs

Beantworten „Wer hat was, wo und wann getan?“.

-   Cloud Audit Logs
-   Access Transparency

✍️

#### User-written Logs

Werden von deinen Anwendungen und Diensten geschrieben.

-   Ops Agent / Agent Log
-   Cloud Logging API
-   Cloud Logging und Clientbibliotheken

🌍

#### Multicloud & Hybrid-cloud logs

Logs anderer Cloud-Anbieter und von Hybrid-Clouds.

### Health Checks (Zustandsprüfungen)

Damit sie funktionieren, muss eine **eingehende (allow)** Firewallregel erstellt werden, die dem Traffic der Prüfsysteme von Google den Zugriff auf die Backends erlaubt. Ohne sie werden die Backends als **unhealthy** markiert.

| Quellbereiche der Prüfungen |
| --- |
| `35.191.0.0/16` |
| `130.211.0.0/22` |
| `209.85.152.0/22` |
| `209.85.204.0/22` |

*Ohne die eingehende Regel erscheinen die Backends als nicht fehlerfrei, obwohl die Anwendung funktioniert.*

**Nicht verifiziert:** Die Liste der Quelle fasst die 4 Bereiche zusammen. Je nach Load-Balancer-Typ dokumentiert Google unterschiedliche Teilmengen (z. B. `35.191.0.0/16` und `130.211.0.0/22` in den meisten Fällen; die Bereiche `209.85.*` für Passthrough extern). Bestätige den genauen Bereich deines Load Balancers in der aktuellen Dokumentation.

### Eine signierte URL für einen Bucket erstellen

**1 · Signierten Anfrageschlüssel erstellen**Für den Bucket muss der Zugriff auf Cloud CDN aktiviert sein (Backend Bucket).

**2 · Schlüssel hinzufügen**Den erstellten Schlüssel dem Bucket zuordnen.

**3 · Dem Dienstkonto (service account) von Cloud CDN Berechtigungen geben\***Rolle: `objectViewer`.

**4 · Signierte URL erzeugen**Nur mit gcloud (nicht in der Konsole möglich): `gcloud compute sign-url`.

\# ampliación: ejemplo orientativo de los 4 pasos (sustituye valores)
head -c 16 /dev/urandom | base64 | tr +/ -\_ | tr -d '\\n' > key.txt
gcloud compute backend-buckets add-signed-url-key BACKEND\_BUCKET --key-name=KEY --key-file=key.txt
gcloud storage buckets add-iam-policy-binding gs://BUCKET \\
  --member=serviceAccount:service-PROJECT\_NUMBER@cloud-cdn-fill.iam.gserviceaccount.com \\
  --role=roles/storage.objectViewer
gcloud compute sign-url "https://DOMINIO/objeto" --key-name=KEY --key-file=key.txt --expires-in=30m

\*Das Dienstkonto von Cloud CDN **erscheint nicht** in der Liste der Dienstkonten des Projekts: Es gehört Cloud CDN, nicht dem Projekt. Referenz: [cloud.google.com/cdn/docs/using-signed-urls](https://cloud.google.com/cdn/docs/using-signed-urls). Das Befehlsbeispiel ist eine Erweiterung und nicht anhand der aktuellen CLI-Version verifiziert.

### PerfKit Benchmarker

📊

#### PerfKit Benchmarker

**Von Google entwickeltes Open-Source-Tool**, das Aufgaben und Tests (Benchmarks) zur Netzwerkleistung erleichtert und beschleunigt. Sieh dir die Dokumentation dazu und die zu den **Best Practices beim Design von VPC-Netzwerken** an.

### Observability-Signale: Four Golden Signals

Vier Signale, die die **Leistung und Zuverlässigkeit** von Systemen messen.

⏱️

#### Latenz (latency)

Wie lange ein Teil des Systems braucht, um ein Ergebnis zu liefern. Wirkt sich direkt auf die Nutzererfahrung aus; eine Änderung kann auf aufkommende Probleme hinweisen oder Verbesserungen messen.

**Wie gemessen wird:**

-   Ladezeit der Seite
-   Anzahl der Anfragen, die auf einen Thread warten
-   Abfragedauer (query duration)
-   Zeit bis zur ersten Antwort
-   Zeit bis zur vollständigen Datenrückgabe

🚦

#### Traffic (traffic)

Wie viele Anfragen das System erreichen. Der historische Trend dient der **Kapazitätsplanung** und der Berechnung der Infrastrukturkosten.

**Wie gemessen wird:**

-   HTTP/S-Anfragen
-   Statisch vs. dynamisch
-   Netzwerk-I/Os
-   Gleichzeitige Sitzungen
-   Transaktionen und Wiederholungen pro Sekunde
-   Aktive Anfragen und Verbindungen
-   Geschriebene/gelesene IOPS

📈

#### Sättigung (saturation)

Aktuelle Nachfrage: wie voll der Dienst ist, mit Fokus auf die **am stärksten begrenzten Ressourcen**.

**Wie gemessen wird:**

-   % von Speicher, Thread-Pool, Cache, Datenträger und CPU
-   Datenträger- und Speicherkontingent
-   Verfügbare Verbindungen
-   Anzahl der Nutzer im System

❌

#### Fehler (errors)

Ereignisse, die Ausfälle oder andere Vorfälle messen: falsche Ergebnisse oder unerwünschtes Verhalten. Sie können auf Konfigurations- oder Kapazitätsprobleme oder **SLO-Verletzungen** hinweisen.

**Wie gemessen wird:**

-   Falsche Antworten oder Inhalte
-   HTTP-Codes 400/500
-   Fehlgeschlagene Anfragen, Exceptions, Stack Traces
-   Server, die Health Checks nicht bestehen
-   Abgebrochene Verbindungen

| Symptom in der Aufgabe | Signal | Beispiel für einen Netzwerk-Messwert |
| --- | --- | --- |
| „Die Seiten laden langsamer“ | Latenz | Zeit bis zur ersten Antwort |
| „Kapazität / Kosten planen“ | Traffic | Anfragen/s, aktive Verbindungen |
| „Fast keine Ressourcen / Kontingent“ | Sättigung | % CPU, verfügbare Verbindungen |
| „5xx nehmen zu / Health Checks schlagen fehl“ | Fehler | 500er-Codes, fehlgeschlagene Anfragen |

Merke dir **L-T-S-E**: Latency, Traffic, Saturation, Errors. Fehlgeschlagene Health Checks zählen als **Fehler**; der prozentuale Verbrauch einer begrenzten Ressource ist **Sättigung**.

### Vokabular (visuelles Glossar)

📏

#### MTU

**Maximum Transmission Unit** (maximale Übertragungseinheit).

Erweiterung Maximale Paketgröße ohne Fragmentierung; in der VPC beträgt der Standardwert 1460 Byte und ist konfigurierbar.

📄

#### TFTP

**Trivial File Transfer Protocol**: einfache FTP-Variante zum Übertragen kleiner Dateien. Nutzt **UDP-Port 69**. In Google Cloud wird es hinter einem **Network Load Balancer** verwendet.

🌐

#### WAN

**Wide Area Network**.

Erweiterung Netzwerk, das geografisch weit entfernte Standorte verbindet (z. B. On-Prem ↔ Cloud).

🛰️

#### SD-WAN

**Software-Defined Wide Area Network**.

Erweiterung Softwaregesteuertes WAN, das die beste Verbindung auswählt; in GCP wird es z. B. mit Router Appliances von NCC integriert.

🧭

#### BGP

**Border Gateway Protocol**.

Erweiterung Dynamisches Routing-Protokoll, das Cloud Router nutzt, um Routen mit Interconnect und VPN auszutauschen.

🔒

#### TLS

**Transport Layer Security**.

Erweiterung Transportverschlüsselung; Proxy-Load-Balancer können sie terminieren (SSL Offload).

📍

#### PoP

**Point of Presence**.

Erweiterung Präsenzpunkt von Google am Netzwerkrand, an dem die Verbindung zu Anbietern und ISPs besteht (Peering, Interconnect, CDN).

🧩

#### Deployment Manager

GCP-Dienst, um die Bereitstellung von Infrastruktur per Code zu automatisieren. Vorlagen mit **Jinja2** und **Python**.

aktualisiert Support am 1. Apr. 2026 eingestellt; ersetzt durch **Infrastructure Manager** (Terraform).

Deployment Manager: Angabe aus dem Schwesterleitfaden (PCA), dort verifiziert; für diesen PNE-Leitfaden nicht erneut verifiziert. Nutze bei neuen IaC-Übungen für Netzwerke **Terraform / Infrastructure Manager**.

### Wann was verwenden

| Bedarf | Wählen Sie |
| --- | --- |
| Wer hat was, wann und wo getan | Cloud Audit Logs (Security Logs) |
| Logs deiner App auf einer VM | Ops Agent (User-written Logs) |
| Backends „unhealthy“ nach dem Erstellen des Load Balancers | Firewallregel ingress allow für Prüfbereiche |
| Temporärer Zugriff auf privaten Inhalt über CDN | Signierte URL (`gcloud compute sign-url`) |
| Netzwerkleistung reproduzierbar messen | PerfKit Benchmarker |
| Eine VM muss fremden Traffic routen (Appliance) | IP Forwarding auf der Instanz |
| Netzwerk ohne Subnetze, ein globaler Bereich | Legacy: zu VPC migrieren |

### Selbsttest

**Du hast gerade einen Load Balancer erstellt, und alle Backends erscheinen als unhealthy, aber die App antwortet über die interne IP einwandfrei. Was prüfst du zuerst?**

Dass eine **eingehende (allow)** Firewallregel für die Prüfbereiche von Google existiert (`35.191.0.0/16`, `130.211.0.0/22`; und je nach Load-Balancer-Typ `209.85.*`) zum Port des Health Checks. Ohne sie erreichen die Prüfungen die Backends nicht.
**Eine VM fungiert als Firewall-Appliance und ist Next Hop einer Route, verwirft aber den Transit-Traffic. Was fehlt?**

**IP Forwarding** auf der Instanz aktivieren (standardmäßig deaktiviert; wird auf VM-Ebene konfiguriert). Ohne es verwirft die VM Pakete, die nicht für ihre eigene IP bestimmt sind.
**Ein Kunde hat ein Legacy-Netzwerk mit einem einzigen globalen Bereich und möchte nach Regionen segmentieren. Ist das möglich?**

Nein: Legacy-Netzwerke unterstützen keine regionalen Subnetze und können nicht mehr erstellt werden. Man muss zu einem **VPC-Netzwerk** migrieren, das null oder mehr Subnetze pro Region unterstützt.
**Beim Erzeugen einer signierten URL für einen Backend Bucket erhältst du 403, obwohl die Signatur korrekt ist. Welcher Schritt des Ablaufs fehlt wahrscheinlich?**

Dem **Dienstkonto von Cloud CDN** die Rolle `objectViewer` für den Bucket geben. Dieses Konto gehört Cloud CDN und erscheint nicht in der Liste der Dienstkonten des Projekts, daher muss es über seine Kennung berechtigt werden.
**Nutzer melden Langsamkeit, und du siehst, dass die Health Checks mehrerer Server fehlschlagen und die 5xx steigen. Auf welche Golden Signals deutet das hin?**

**Fehler** (5xx, Server, die Health Checks nicht bestehen) und in der Folge wahrscheinlich **Latenz**. Prüfe zusätzlich die **Sättigung** (CPU, verfügbare Verbindungen) als Grundursache.
**Du musst über die Google Cloud Console eine signierte URL erzeugen. Wie?**

Das geht nicht: nur mit `gcloud compute sign-url` (oder Bibliotheken/eigener Signierung). Die Konsole bietet diese Option nicht.

10

## Abschließender Spickzettel: schnelle Netzwerkentscheidungen

Wiederholung in letzter Minute: Schlüsselwörter der Aufgabe → Netzwerkentscheidung.

### Schlüsselwörter → Dienst

| Wenn die Aufgabenstellung sagt… | Denke an … | Kap. |
| --- | --- | --- |
| On-Prem-Namen aus der VPC auflösen | Weiterleitungszone von Cloud DNS | 02 |
| VPC-Namen von On-Prem aus auflösen | Richtlinie für eingehenden DNS-Server | 02 |
| Mehrere VPCs müssen dieselben On-Prem-Server abfragen | DNS-Peering-Zone (keine transitive Weiterleitung) | 02 |
| Gleicher Name, innen und außen unterschiedliche Antwort | Split Horizon DNS | 02 |
| Globales HTTP/S mit einer einzigen Anycast-IP und URL Map | Globaler externer Application Load Balancer | 03 |
| TCP mit Terminierung am Edge und SSL Offload | Proxy Network Load Balancer | 03 |
| Quell-IP beibehalten, UDP oder Nicht-TCP-Protokolle | Passthrough Network Load Balancer | 03 |
| Dieselbe Sitzung immer zum selben Backend | Sitzungsaffinität (Cookie / Client-IP) | 03 |
| Hohe Bandbreite und vorhersehbare Latenz zu On-Prem | Dedicated Interconnect | 04 |
| Keine Präsenz in einer Google-Colocation | Partner Interconnect (L2 oder L3) | 04 |
| IPsec-Verschlüsselung über das Internet mit SLA 99,99 % | HA VPN (2 Tunnel/Schnittstelle) | 04 |
| Dynamische Routen zwischen VPC und On-Prem | Cloud Router (BGP) | 04 |
| Filterung nach FQDN, Geolokalisierung oder Bedrohungen | Cloud NGFW Standard | 05 |
| Intrusion Prevention, URL-Filterung, TLS-Inspektion | Cloud NGFW Enterprise | 05 |
| Bedrohungen nur erkennen (ohne zu blockieren) | Cloud IDS | 01 |
| Exfiltration aus verwalteten Diensten verhindern | VPC Service Controls | 05 |
| WAF und DDoS-Abwehr am Edge | Cloud Armor (Enterprise für erweiterten Schutz) | 05 |
| VMs ohne öffentliche IP mit Internetzugang nach außen | Cloud NAT | 06 |
| Viele VPCs und Standorte per Hub-and-Spoke verbinden | Network Connectivity Center | 06 |
| Statische Inhalte nah am Nutzer cachen | Cloud CDN | 06 |
| Prüfen, ob A B erreicht und warum nicht | Connectivity Tests (Network Intelligence Center) | 07 |
| Ungenutzte oder zu permissive Firewallregeln | Firewall Insights | 07 |
| Pods mit routbaren IPs der VPC | VPC-natives GKE-Cluster (Alias-IP) | 08 |

### Diagnosebaum nach Schichten

**1 · Gibt es eine Route?**Connectivity Tests, Routentabelle, Cloud Router und BGP-Ankündigungen

**2 · Erlaubt es die Firewall?**Richtlinien, implizite Regeln, Firewall Insights, Regel-Logging

**3 · Wird der Name aufgelöst?**Zonen, Weiterleitung, Peering, Metadaten 169.254.169.254

**4 · Ist das Backend gesund?**Health Checks, Load-Balancer-Logs, Affinität und Kapazität

**5 · Liegt es am Netzwerk oder an der Anwendung?**Performance Dashboard, Monitoring, Trace, Golden Signals

### Goldene Regeln

#### 🛡️ Sicherheit

-   Firewallrichtlinien den VPC-Regeln vorziehen.
-   Sichere Tags statt fester IPs.
-   VPC-SC vor der Anwendung im Dry-Run-Modus testen.

#### 🧱 Verfügbarkeit

-   Zwei Tunnel pro Schnittstelle bei HA VPN.
-   Vier Verbindungen für die 99,99 % bei Interconnect.
-   Globale Load Balancer gegen regionale Ausfälle.

#### 💰 Kosten und Leistung

-   Premium Tier für die beste globale Leistung.
-   Cloud CDN, um Egress und Latenz zu senken.
-   IP-Bereiche für Subnetz, Pods und NAT großzügig dimensionieren.

### Änderungen gegenüber den ursprünglichen Unterlagen

| Unterlagen | Heute |
| --- | --- |
| Cloud Armor Managed Protection Plus | Cloud Armor Enterprise (Annual oder Paygo) |
| Traffic Director / Anthos Service Mesh | Cloud Service Mesh |
| VPC-Firewallregeln | Cloud NGFW (Essentials, Standard, Enterprise) mit hierarchischen und Netzwerkrichtlinien |
| HTTP(S) LB, TCP/SSL Proxy, interner LB | Application, Proxy Network und Passthrough Network Load Balancer |
| NCC mit zwei Spoke-Typen | VPC-Spokes, Producer-VPC, NCC Gateway und Hybrid-Spokes |
| Affinität: Client-IP, generiertes Cookie … | STRONG\_COOKIE\_AFFINITY kommt hinzu; der klassische Load Balancer unterstützt nur drei Optionen |
| Deployment Manager | Infrastructure Manager (Terraform) |

### Abschließende Selbstbewertung

**Zwei VPCs müssen die Namen eines On-Prem-DNS auflösen, der nur mit der ersten verbunden ist. Wie?**

Eine autorisierte **Weiterleitungszone** in der VPC mit der Verbindung und eine **Peering**\-Zone in der zweiten, die auf die erste verweist: Cloud DNS routet nicht transitiv zu Weiterleitungszielen.
**Du brauchst 99,99 % Verfügbarkeit mit Dedicated Interconnect in einer Region. Was stellst du mindestens bereit?**

**Vier Verbindungen**, verteilt auf zwei Kombinationen aus Anlage und Edge Availability Domain innerhalb desselben Metros, mit vier VLAN-Anhängen.
**Der Partner-Interconnect-Anbieter verwaltet BGP für dich. Welcher Typ ist das, und welche Einschränkung gibt es?**

**Schicht 3**. Du kannst den Anhang vorab aktivieren, aber es werden keine MED-Werte übergeben, sodass du Routen nicht damit priorisierst.
**Du möchtest Malware blockieren und vollständige URLs im ausgehenden Traffic von VMs filtern.**

**Cloud NGFW Enterprise** (IDPS, Anti-Malware-Sandbox, URL-Filterung mit TLS-Inspektion). Cloud IDS allein erkennt nur.
**Eine App hinter einem klassischen Load Balancer braucht Affinität per Header. Ist das möglich?**

Nein: Der klassische Application LB unterstützt nur **NONE, CLIENT\_IP und GENERATED\_COOKIE**. Header-Affinität erfordert einen modernen globalen oder regionalen Application LB.

### Quellen und nächste Schritte

-   [Offizieller Leitfaden zur PCNE-Prüfung](https://cloud.google.com/learn/certification/guides/cloud-network-engineer)
-   [Einen Load Balancer auswählen](https://docs.cloud.google.com/load-balancing/docs/choosing-load-balancer) · [Cloud NGFW](https://docs.cloud.google.com/firewall/docs/about-firewalls)
-   [Network Intelligence Center](https://docs.cloud.google.com/network-intelligence-center/docs/overview) · [SLA von Cloud Interconnect](https://docs.cloud.google.com/network-connectivity/docs/interconnect/sla)
