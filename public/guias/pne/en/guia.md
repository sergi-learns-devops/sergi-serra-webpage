# Visual guide · Google Cloud Professional Cloud Network Engineer

PROFESSIONAL CLOUD NETWORK ENGINEER

# Visual guide · Google Cloud Professional Cloud Network Engineer

An up-to-date visual summary of the Google Cloud networking syllabus, built from your notes and cross-checked against the official documentation. Each chapter ends with network engineering scenario questions.

**2 h**duration

**50–60**multiple-choice / multiple-select questions

**200 USD**registration fee

**EN · JA**exam languages

00

## The exam and how to use this guide

What the PCNE tests, how it is weighted, and how each chapter fits in.

Facts checked against the [official certification page](https://cloud.google.com/learn/certification/guides/cloud-network-engineer): the **new version of the exam** in English has been live since **April 24, 2026** (restructured, with less repetition). Your original notes did not include this section.

### What the exam tests

The Professional Cloud Network Engineer designs, implements, and manages Google Cloud network infrastructure: highly available, scalable, resilient, and secure architectures. You master VPC, routing, load balancing, Cloud NAT, and Cloud DNS; hybrid and multicloud connectivity with Cloud Interconnect and Cloud VPN; troubleshooting with Google Cloud Observability and Network Intelligence Center; and network security (Cloud NGFW, VPC firewalls, Secure Web Proxy, VPC Service Controls, and Cloud Armor).

📐

#### 1\. Designing and planning the VPC network

Topology, addressing, routes, Shared VPC, peering. ~21% (official)

🧱

#### 2\. Implementing the VPC network

Subnets, routes, firewall, private access to services.

🧩

#### 3\. Managed network services

Cloud DNS, load balancing, CDN, NAT.

🔗

#### 4\. Hybrid and multicloud interconnectivity

Interconnect, VPN, Cloud Router, NCC.

📡

#### 5\. Managing, monitoring, and troubleshooting

Network Intelligence Center, logs, metrics.

🛡️

#### 6\. Network security

Cloud NGFW, VPC-SC, Cloud Armor, Secure Web Proxy.

Only the weight of section 1 (~21%) is confirmed in the official guide. Unofficial sources suggest roughly 20 / 16 / 16 / 14 / 13% for the other five; treat this as a rough guide and confirm the breakdown in the current guide.

### Practical details

| Item | Detail |
| --- | --- |
| Duration / format | 2 hours · 50–60 multiple-choice and multiple-select questions |
| Languages | English and Japanese |
| Fee | 200 USD (plus taxes where applicable) |
| Recommended experience | 3+ years in the industry, including 1+ years designing and managing solutions on Google Cloud |
| Delivery | Online with remote proctoring or at a test center |
| Prerequisites | None |

### Guide map

**01 VPC**routes, PSA, serverless access

**02 DNS**zones, forwarding, peering

**03 Load balancing**types, affinity, NEG

**04 Hybrid**Interconnect, VPN, BGP

**05 Security**NGFW, VPC-SC, Armor

**06 Services**CDN, NAT, NCC, tiers

**07 Operations**NIC, monitoring

**08 GKE**cluster networking

**09 Appendix**glossary, health checks

**10 Cheat sheet**quick decisions

### How to read the callouts

Typical exam rule or trap.

Change from the original notes (verified against official documentation).

Shortcut to remember or decide.

Common mistake or important limitation.

upd marks content that has been expanded or corrected relative to the original document. Anything marked as "extension" comes from general knowledge and has not been checked against the official documentation; confirm it before relying on it.

01

## Cloud VPC, routes, and private access

The VPC is the foundation of the entire PNE exam: subnets, routes, network logs, packet mirroring, and the four ways to reach services without going over the internet (PGA, PSC, PSA, and Serverless VPC Access).

**Corrections to the source applied in this chapter:** flags written with a long dash (`–region`, `–prefix-length`) have been written as `--region` and `--prefix-length`; typos have been fixed ("trasnsferencia", "pro múltiples", "sientan para la cuota" → "cuentan para la cuota") and the missing verb in "subnet routes… are only available to producers such as Apigee, Cloud SQL, and Cloud TPU" has been restored. The rest of the data is kept as is.

### Role of the Professional Cloud Network Engineer

🛠️

#### What they do

-   Implements and manages the network architecture on Google Cloud.
-   Works in networking or cloud teams alongside architects who design the infrastructure.
-   Ensures the implementation through the CLI or console.

🎯

#### Experience

-   At least 1 year with Google Cloud.
-   Experience implementing: VPC, hybrid connectivity, network services, networking for applications and containers, and network security.

🧱

#### Why it matters

Network resources are the most important ones for all other resources to work on GCP. It is a complex topic, but easy to deploy.

### GCP in numbers

🌍

#### 34 regions

📍

#### 101 zones

⚡

#### 147 edge network locations

🗺️

#### 200+ countries and territories

These are cloud computing services that Google itself uses in Gmail, Maps, and more. All GCP services provide tools that comply with the **PCI DSS** standard for protecting payment card data. Source: Jun 14, 2022

The figures (34 regions, 101 zones, 147 PoPs) are from June 2022 and grow over time; they have not been re-verified. You don't need to memorize them for the exam: what matters is that **VPC networks are global** and **subnets are regional**.

### Cloud VPC — Virtual Private Cloud

A virtual version of a physical network, implemented inside Google's production network using **Andromeda**. It provides connectivity for GCE, GKE resources, and more. A project can contain several VPC networks. New projects start with a `default` network with one subnet per region; new regions are added automatically.

*Global VPC, regional subnets, local subnet routes across the whole VPC.*

#### Network modes

| Mode | How it works | When |
| --- | --- | --- |
| **Auto** | Creates one subnet in each region; IPv4 ranges from a fixed predefined set. **Does not support IPv6.** | Testing and simple isolated networks. |
| **Custom** | Creates no subnets: full control over subnets and ranges. You choose the region, range, and stack type (**IPv4, IPv6, or dual-stack**). It creates no default firewall rules, but it does create subnet routes and the route to the internet. | Recommended for production: avoids _overlapping_ ranges. |

-   **Default MTU: 1460 bytes.**
-   You can switch from **auto to custom**; the conversion is **one-way** (custom → auto does not exist).
-   After converting, review API calls and `gcloud` commands that _implicitly_ reference subnets created in auto mode: they must point to the subnet explicitly (e.g., hand-edited Cloud Deployment Manager templates).

A prompt with "IP range control / avoid overlaps / IPv6" → **custom mode VPC**. "Go back to auto mode" → **not possible**. Networks with peering or VPN cannot have overlapping ranges.

### Subnets in GCP

📐

#### Basic rules

-   Each subnet controls the IP range of its instances.
-   They are **regional resources**: one subnet, one region.
-   Subnets in the same VPC are interconnected.
-   Minimum size of a primary or secondary range: **8 IPs (/29)**.
-   Valid IPv4 ranges (RFC 1918): `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`.

🚫

#### 4 unusable IPs per subnet

GCP uses the **first two** and the **last two** addresses of the primary range.

Example: /29 = 8 IPs → only **4 usable**.

-   **High availability:** create a second subnet in **another region** so the application stays available if the primary region goes down.
-   **Compute Engine instances:** the network/subnet is assigned only **before you create them**; afterward you cannot add or remove subnets, only _change_ them.

#### Expanding a subnet's range

The new prefix must be **smaller** (a larger range) than the original; you can only expand, not shrink.

\# Ampliar rango de la subred (ej. /24 -> /20)
gcloud compute networks subnets expand-ip-range <my-subnet> --region=<region> --prefix-length=X

In a subnet created in **auto mode**, the broadest prefix you can expand to is **/16**. If you need more, convert the network to custom.

### Routes in GCP

They define the path an instance's traffic takes to destinations inside or outside the VPC. A route = **one CIDR destination prefix + a single next hop** (_next hop_). The routing table is defined **at the VPC level**; each instance has a controller informed of the applicable routes, and a packet leaving the VM goes to the next hop of the applicable route according to the routing order.

#### Route types

| Type | Destination | Next hop | Notes |
| --- | --- | --- | --- |
| System Internet egress | `0.0.0.0/0` (IPv4), `::/0` (IPv6) | `default-internet-gateway` | Applies to the whole VPC; it can be **removed or replaced**. |
| System Subnet | Subnet range | The VPC network itself (forwards to VMs and internal load balancers) | GCP creates, updates, and deletes it along the subnet lifecycle. Local routes for the whole VPC. |
| Custom Static | Supports multiple destinations | Default gateway, instance, instance IP, VPN tunnel, or internal passthrough Network Load Balancer | Created by the administrator. |
| Custom Dynamic | Destinations that do not conflict with subnet or static routes | Peer of a BGP session on a Cloud Router | Added and removed automatically based on what Cloud Router learns. |
| Peering Subnet route | Range of a subnet in another VPC connected with VPC Peering | Next hop in the peered VPC | Subnet exchange. |
| Peering Static/dynamic | Static or dynamic routes in the peered VPC | Next hop in the peered VPC | Custom route exchange (you must import/export). |

**Extension:** when several routes match, GCP applies the routing order: first the **longest prefix match** (most specific) and, for equal length, the one with the **lowest numeric priority** (default 1000). Subnet routes always win over custom routes that overlap them.

"A VM without an external IP does not reach the internet" → missing default route, Cloud NAT, or external IP. "Instances with a tag must go out through an appliance" → **static route** with an instance _next hop_ and a network tag.

### VPC Flow Logs

They record a **sample** of network flows (≈ **1 in every 10 packets**, per the source) sent and received by VMs, including GKE nodes. Uses: network monitoring, intrusion detection, real-time security analysis, and cost optimization.

✅

#### Properties

-   Part of **Andromeda**.
-   Enabled **at the subnet level**; they add no delay and do not degrade performance.
-   **TCP and UDP** protocols only (per the source).
-   VPC networks only, **not legacy networks**.
-   Real-time export: with Pub/Sub they are analyzed with streaming APIs.
-   They support filters and VMs with multiple network interfaces.
-   Between pods on the same GKE node: enable _intranode visibility_ on the cluster.

🔥

#### Interaction with the firewall

-   **Egress:** sampled **before** the egress rules → they appear even if a rule rejects them.
-   **Ingress:** sampled **after** the ingress rules → if denied, they **do not appear**.

**Source VM**egress

**Flow Log**sampled before the egress firewall

**Egress firewall**can deny

**Ingress firewall**can deny

**Flow Log**sampled after the ingress firewall

**Destination VM**

They are visible in **Cloud Logging** (filter `vpc_flows` entries in Compute Engine, under _Log Name_) and can be exported to any destination that supports Cloud Logging export.

"I want to know what **inbound** traffic the firewall is blocking" → Flow Logs do **not** show it; use **Firewall Rules Logging**. "Detect a host exfiltrating data" → Flow Logs.

### Firewall Rules Logging

Firewall rules allow or deny connectivity to/from a VM based on a configuration; they are **always enabled** and protect instances regardless of their configuration, OS, or whether they are running. Logs let you audit, verify, and analyze their effects.

-   **Disabled by default** when you create a rule; they can generate many logs and **raise Cloud Logging costs**.
-   **Implied rules** have no logs and logging cannot be enabled on them. Workaround to see what is blocked: create a **deny rule with logging enabled and a lower priority (higher number)** than the others, right before the implied rule, to get _hits_.
-   **TCP and UDP** connections only; for other protocols use **Packet Mirroring**.
-   Not supported on legacy networks.

Google's current guidance recommends **Cloud NGFW** (firewall policies: hierarchical, global/regional network) over classic VPC firewall rules. Per-rule logging remains as a concept; it is covered further in the security chapter.

### Packet Mirroring

Clones the traffic of selected instances in a VPC and forwards it to a collector for analysis. It captures **all traffic**, including **payloads and headers**; it can be limited to ingress, egress, or both.

Mirroring happens **on the VMs, not in the network**: it consumes **additional bandwidth** on the mirrored VMs.

*The mirroring policy defines the source and the destination (collector).*

#### Required resources

-   **Packet Mirroring policy** that specifies source and destination.
-   **Mirrored source:** Compute Engine VMs selected by **subnets, network tags, or instance names**. (The source asks "is it equivalent to a firewall rule?": **no**; it only selects which traffic to copy and neither allows nor denies anything.)
-   **Collector instances** (_collector instances_): an instance group behind an **internal load balancer**.
-   Internal TCP/UDP/SSL network load balancer (per the source; today: **internal passthrough Network Load Balancer**).

More information: [Packet Mirroring (docs)](https://cloud.google.com/vpc/docs/packet-mirroring?hl=es-419)

### Private Google Access (PGA)

Lets VMs with **internal IPs only** reach the external IPs of Google APIs and services, through Google's production infrastructure. It does not go over the public internet unless you connect to Google Cloud through an external connection. It also allows access to the external IPs of **App Engine**, including third-party services based on App Engine.

-   Instances use the default route (`0.0.0.0/0`) to send traffic to Google APIs.
-   If you **disable** it, VMs can only send traffic within the VPC.
-   It has **no effect** on instances with an external IP.
-   **PGA for on-premises hosts:** access to Google APIs from on-prem through Cloud VPN or Cloud Interconnect.

#### Requirements

📋

#### Mandatory

-   Enable PGA **at the subnet level** in a VPC (legacy networks do not support it: they have no subnets).
-   Enable in advance the Google APIs you plan to use (all Google Cloud APIs and services support it).
-   On-premises network connected to the VPC through **VPN tunnels or VLAN attachments**.
-   The on-premises network needs routes to the `private.googleapis.com` or `restricted.googleapis.com` ranges.
-   Create the required records in **Cloud DNS** if you use those domains, and map them to their IPs.

🔢

#### If accessed over IPv6

-   Instances with an IPv6 **/96** range.
-   Software on the instance must send packets sourced from one of those IPv6 addresses.
-   You may need to update entries, routes, and firewall rules.

\# Habilitar Private Google Access en una subred (ampliación: comando equivalente a la opción de consola)
gcloud compute networks subnets update <my-subnet> --region=<region> --enable-private-ip-google-access

`restricted.googleapis.com` (199.36.153.4/30) only gives access to APIs supported by **VPC Service Controls**; `private.googleapis.com` (199.36.153.8/30) gives access to all of them. _(Extension; ranges not verified in the MCP.)_

### Private access options: PGA, PSC, PSA, and Serverless VPC Access

🔒

#### Private Service Connect (PSC)

Connects to Google, third-party, or your own services using internal addressing. You can consume, produce, or publish services with internal IPs.

☁️

#### Serverless VPC Access

Connects serverless products to the VPC with internal addresses (Cloud Run, App Engine standard, Cloud Functions → internal IPv4 addresses of the VPC).

🤝

#### Private Services Access (PSA)

Connects to Google and third-party services internally and directly to the VPC through **VPC Network Peering**.

🌐

#### Private Google Access

VMs without an external IP reach the public IPs of Google APIs through the default route.

**Extension (not in the source):** Serverless VPC Access (connector) is still supported, but for new Cloud Run workloads Google recommends **Direct VPC egress** (no connector); for more detail with tables and limits, see the services chapter. Not verified in the MCP.

### Private Service Connect (PSC)

Lets **consumers** privately access managed services from their VPC, and lets **producers** host those services in their own VPCs and offer them over a private connection. Example: accessing Cloud SQL with PSC → you are the consumer and Google is the producer. Consumers use **their own internal IPs** (a dedicated range) and traffic never leaves Google Cloud.

*One-way connectivity: the producer cannot initiate connections to the consumer.*

#### What PSC supports

-   Services hosted in published VPCs: **published by Google**, **by third parties**, or **within the organization** (consumer and producer can be two different VPCs of the same company).
-   **Google APIs**, such as Cloud Storage or BigQuery.

#### Combined with an HTTP(S) Application Load Balancer

-   Map URLs and choose which services are available to consumers.
-   Evaluate requests and route them to the right VM or service.
-   Use **customer-managed TLS certificates**.
-   Enable **data residency in transit** by connecting to **regional endpoints** of Google APIs from workloads in that same region.

⭐

#### General benefits

-   Except on global external HTTP(S) load balancers, connections use **internal IPs**.
-   Traffic stays on **Google's backbone network**: more secure and faster than the internet.
-   Simple setup: internal ranges that you provide, and the routing table is managed for you.

🧑‍💻

#### For consumers

-   Highly scalable: supports **thousands of consumers**.
-   They access VMs and services in producer VPCs from their own VPC.
-   They control the internal IP used to connect to managed services.
-   They do not reserve ranges for the backends of consumed services: they pick the IP from their own subnet.

🏭

#### For producers

-   They can implement **multi-tenant** setups (many consumer VPCs).
-   They scale to as many VMs as they need without requesting more IPs from the consumer.
-   They do not change firewall rules based on consumer subnet ranges.

**Security:** all communication between the consumer and producer VPC must be initiated by the **consumer**. The producer cannot initiate it. This one-way connectivity simplifies the firewall and reduces the risk of unwanted traffic originating from the producer.

#### Caveats

-   You cannot create PSC endpoints in the **same VPC** as the published service they access: only for services published in _another_ VPC.
-   The IP addresses **count toward the quota** of the project as global internal IP addresses.
-   PSC endpoints are **not reachable from peered VPCs** (peering): you create a PSC endpoint in the peered project.

#### Service connection policy (_service connection policy_)

**Regional** resource. Its fields:

| Field | What it specifies |
| --- | --- |
| Service class (_service class_) | Type of managed service the policy is for. |
| VPC network | Scope of the policy. |
| Subnets | IP addresses for the PSC endpoints. |
| Connection limit | Maximum number of PSC connections a producer can create in that VPC and region. |

More information: [Private Service Connect (docs)](https://cloud.google.com/vpc/docs/private-service-connect?hl=es-419)

### Private Service Access (PSA)

Like PSC, it lets you consume producer services with **internal IPv4 addresses**, but the connection uses **VPC Network Peering**; for that reason **you do not need to import or export routes** for the subnet route to the producer. Subnet routes without PSA are only available to producers such as **Apigee, Cloud SQL, and Cloud TPU**. Consumers and producers must enable the **Service Networking API** in their projects.

*PSA reuses VPC Network Peering (non-transitive); the ranges are reserved in your VPC.*

#### Caveats

-   To connect with **on-premises** networks, you must **export the routes** to the producer VPC.
-   Not all Google services are supported.
-   The **same limits and quotas as VPC Network Peering** apply.

**Extension:** peering is not transitive; on-prem only reaches the producer if you export custom routes (via _custom route export_) and, on the other side, the producer imports them.

### Serverless VPC Access

Connects directly to the VPC from serverless environments (**Cloud Run, App Engine, and Cloud Functions**), which then send requests using **internal DNS and internal IP addresses**.

🛡️

#### Benefit 1

Requests to the VPC are **never exposed to the internet**.

⏱️

#### Benefit 2

Lower latency than over the internet.

### Cloud IDS — Intrusion Detection System

A managed service that helps detect certain **malware, spyware, command-and-control attacks**, and other network-based threats. It works by creating a peered network with **mirrored VMs** (Packet Mirroring).

**Current reality:** Cloud IDS (Palo Alto Networks technology) is based on **Packet Mirroring** to a peered network managed by Google (north-south and east-west traffic). It only **detects and alerts**: it **does not block or remediate**. To take action, use **Cloud NGFW** (Enterprise tier: IDPS).

### When to use what

| Need / prompt | Choose | Why |
| --- | --- | --- |
| A VM without an external IP must call Cloud Storage/BigQuery | **Private Google Access** (subnet) | Access to Google's external IPs without the internet. |
| On-prem must call Google APIs over VPN/Interconnect | **PGA for on-premises hosts** + DNS `private/restricted.googleapis.com` | Routes and DNS pointing to those ranges. |
| Consume a service published by a third party/another VPC with your own IP | **Private Service Connect** | Endpoint with an internal IP, one-way and with no overlaps. |
| Cloud SQL, Apigee, or Cloud TPU over a private IP with a reserved range | **Private Service Access** | VPC Network Peering managed through Service Networking. |
| Cloud Run / App Engine standard / Cloud Functions to VPC resources | **Serverless VPC Access** | Connector with internal IP and DNS. |
| Analyze packet payload (IDS, forensics) | **Packet Mirroring** | Copies headers and payload. |
| View flows, counts, and detect patterns without payload | **VPC Flow Logs** | TCP/UDP sampling per subnet, with no performance impact. |
| Audit which firewall rule allows or denies | **Firewall Rules Logging** | Per rule (not for implied rules). |
| Detect malware and C2 on the network | **Cloud IDS** | Managed detection (does not block). |

**Decision rules:** "private IPs only + Google APIs" → PGA · "third-party service with your own internal IP, consumer decides the IP" → PSC · "Cloud SQL with a reserved range + peering" → PSA · "serverless to private resources" → Serverless VPC Access · "PSC from a peered VPC" → does not work, create the endpoint in the peered VPC.

### Self-assessment (PNE scenarios)

**A VM without an external IP in a new subnet cannot talk to Cloud Storage. The default route 0.0.0.0/0 exists. What do you check and enable?**

That **Private Google Access** is enabled on **that subnet** (it is per subnet, not per VPC), that the API is enabled, and that there is DNS/route to the Google domains. Without PGA, Cloud NAT, or an external IP, there is no egress. PGA does not affect VMs with an external IP.
**You want to convert an auto VPC to custom, and then go back to auto "just in case". Is it possible, and what should you review?**

Auto → custom is possible, but **one-way**: custom → auto is **not**. After converting, review scripts, templates (e.g., Deployment Manager), and `gcloud`/API calls that reference subnets implicitly; they must be explicit.
**A 10.0.0.0/24 subnet runs out of addresses. Which command do you use and what restriction applies?**

`gcloud compute networks subnets expand-ip-range <subred> --region=<r> --prefix-length=X`, with X smaller than 24 (e.g., 22). You can only expand. If the subnet was created by an **auto** network, the maximum is **/16**. The range must not overlap other subnets in the VPC or in connected networks.
**The security team wants to inspect the payload of the traffic of a group of VMs with a third-party IDS. Do Flow Logs work?**

No: Flow Logs only store **sampled flow metadata** (TCP/UDP). Use **Packet Mirroring**: a policy with a source (subnet/tag/instance) and collectors behind an **internal passthrough load balancer**. Keep in mind the **extra bandwidth** the mirrored VMs consume. For managed detection, use **Cloud IDS** (which only alerts).
**A customer wants to publish a service from their VPC to 300 VPCs of other teams without asking them for IP ranges or opening firewall rules toward them. PSA or PSC? What limitation applies if one of the consumers is peered with another VPC?**

**PSC**: producer/consumer model, scalable to thousands of consumers, IP chosen by the consumer, one-way connection. Limitation: PSC endpoints are **not reachable from peered VPCs**; the peered VPC must create its own endpoint. PSA would require peering and reserved ranges, and shares the peering quotas.
**You want to see in the logs the traffic denied by the implied ingress rule. How?**

Implied rules **do not support logging**. Create an ingress **deny** rule with **logging enabled** and a **higher numeric priority** (lower priority) than the rest, so it captures the traffic that would have hit the implied rule. For protocols other than TCP/UDP, use Packet Mirroring.

**Not verified in the MCP:** the exact VPC Flow Logs sampling (≈1 in 10 packets) and that they only cover TCP/UDP are kept per the source; the region/zone figures (Jun 2022); the ranges of `private/restricted.googleapis.com` and the `--enable-private-ip-google-access` flag are extensions from general knowledge; the current status of Serverless VPC Access versus Direct VPC egress is also unverified.

02

## Cloud DNS

Public and private zones, DNSSEC, split horizon, forwarding, server policies, and DNS peering: hybrid name resolution is a recurring question on the PNE exam.

Corrections to the source: "zoan" → zone, "DNBS" → DNS, "Activer Directory" → Active Directory; "DNS traffic exchange" = **DNS peering**; the default import format of `gcloud dns record-sets import` is YAML records (the BIND zone file format is enabled with `--zone-file-format`). Content added by the editor is marked as extension or updated.

### What Cloud DNS is

A **global, resilient, high-performance** DNS service that publishes your domains to the global DNS in a cost-effective way, without managing your own DNS servers or software. It lets you publish zones and records.

🌍

#### Public zone

Visible to the **public internet**. Cloud DNS acts as the authoritative server.

🔒

#### Private zone

Visible only from **one or more VPC networks** that you specify. It hosts records that are only visible inside your organization.

### DNS ecosystem on Google Cloud

🏷️

#### Internal DNS

Automatically creates DNS names for Compute Engine **VMs and internal load balancers**.

🔎

#### Cloud DNS

Low-latency, highly available DNS zone. Authoritative server for public or private zones.

🗂️

#### Managed Service for Microsoft AD

A _hardened_, highly available service that runs Microsoft Active Directory, with a domain controller.

📣

#### Google Public DNS

Not part of Google Cloud: an **open, recursive** DNS resolver.

🧾

#### Cloud Domains

Domain registrar (_domain registrar_): buy, transfer, and manage domains, with an API.

### DNSSEC

Authenticates domain lookup responses: it prevents an attacker from **tampering with or poisoning** the responses. It does not encrypt or provide privacy for queries.

It must be enabled in **three places** for full protection:

**1\. DNS zone**When enabled, Cloud DNS handles only key creation and rotation (`DNSKEY`) and signs the data with `RRSIG`.

**2\. TLD record**A `DS` record must exist that authenticates the zone's `DNSKEY`. It is enabled at the **domain registrar**.

**3\. Resolver**Use a resolver that **validates the signatures** of signed domains.

"Spoofed DNS responses / cache poisoning" → **DNSSEC**. If the prompt omits the `DS` at the registrar, the chain of trust is broken even though the zone is signed.

### Supported record types

| Type | Description | Type | Description |
| --- | --- | --- | --- |
| `A` | IPv4 address | `NAPTR` | Naming authority pointer |
| `AAAA` | IPv6 address | `NS` | Name server |
| `ALIAS` | Alias record | `PTR` | Pointer record (reverse) |
| `CAA` | Certificate authority authorization | `SOA` | Start of authority |
| `CNAME` | Canonical name | `SPF` | Sender Policy Framework |
| `DNSKEY` | DNSSEC key from another operator for secure transfer | `SRV` | Service locator |
| `DS` | Fingerprint of the DNSSEC key for the secure delegated zone | `SSHFP` | SSH fingerprint for SSH clients |
| `HTTPS` | HTTPS service binding | `SVCB` | Service binding |
| `IPSECKEY` | IPsec tunnel gateway data and public keys | `TLSA` | TLS authentication |
| `MX` | Mail exchange | `TXT` | Text |

### Split horizon DNS

You create **two zones for the same domain**: a private one for the internal network and a public one for the internet. Same name, **different answers depending on who asks**. Example: development version if the query comes from the development network; production version if it comes from the internet.

*Split horizon: two zones for the same domain; the visibility of the private zone is limited to the linked VPCs. (Example addresses.)*

### Forwarding, server policies, and peering

Cloud DNS offers **forwarding zones** and **server policies** to resolve names between on-premises and Google Cloud, and **peering zones** between VPCs.

| Mechanism | Direction | Purpose |
| --- | --- | --- |
| **Forwarding zone** | VPC → on-prem (outbound) | Query on-premises DNS for the corporate domain. Preferred approach. |
| **Inbound server policy** | On-prem → VPC | On-premises hosts query Cloud DNS private zones (internal DNS IPs and peering zones). |
| **Outbound server policy** | VPC → alternative servers | Send queries to _alternative name servers_ (e.g., to monitor/filter DNS locally). |
| **Peering zone** | VPC A → VPC B | Avoid outbound forwarding from many VPCs: one VPC centralizes resolution. |

#### Outbound forwarding (forwarding zone)

*Forwarded queries originate from 35.199.192.0/19; the on-premises firewall, the DNS server, and the return routes must allow it.*

#### Inbound forwarding (inbound server policy)

*For on-prem to resolve Google Cloud names, you need an inbound server policy (the source says it can only be created with gcloud).*

#### DNS peering

*One-way relationship with a single transitive hop; it does not depend on VPC Network Peering.*

updated **Forwarding zones**: target **type 1** (VPC subnet routes), **type 2** (custom dynamic or static routes without network tags; typically on-prem), or **type 3** (internet). **Standard** vs **private** routing; up to **50 targets**; the forwarding cache lasts ≤ 60 s (or the TTL if smaller). VMs must use the metadata server `169.254.169.254`. There is **no transitive routing** to forwarding targets: use **peering zones** (one-way, a single transitive hop, independent of VPC Network Peering).

updated **Limits**: 1,000 peering zones per network; max UDP response 1,440 bytes; 100,000 queries/10 s per VPC network and zone; 1 response policy (RPZ) per VPC network.

### Best practices

#### Private zones

-   **Shared VPC**: host all private zones in the **host project**; that way all service projects can access the records bound to the Shared VPC.
-   **Automate** record creation so teams can set their own in specific subdomains. Alternative: Terraform descriptors in a code repository with pull requests, granting `roles/dns.admin` to a service account in the host project.
-   **Least privilege** in IAM: avoid basic roles (they grant access beyond Cloud DNS); use the DNS-specific roles.

updated The source cites **Cloud Source Repositories** and **Cloud Deployment Manager** as examples: both are deprecated/being retired (Deployment Manager unsupported since Apr 2026; Source Repositories at end of sale). Use Terraform / Infrastructure Manager and GitHub/GitLab/Secure Source Manager.

#### Forwarding and server policies

-   **Forwarding zones** to query on-premises servers (preferred approach): you keep the internal Compute Engine names, and public IPs are resolved without an extra hop through an on-premises server.
-   If you need to **monitor or filter** DNS on-premises → **alternative name servers**.
-   **Inbound server policy** so on-premises hosts can query the project's private zones (internal IPs and peering zones).

#### Firewalls and routes for DNS traffic

🧱

#### On-premises firewall

Accept Cloud DNS queries from `35.199.192.0/19`, ports **TCP and UDP 53**.

🖥️

#### On-premises DNS server

Configure it to accept requests from the `35.199.192.0/19` range.

🛣️

#### Cloud Router

Add a **route advertisement** for `35.199.192.0/19` so traffic flows from on-prem to the forwarding IPs.

#### Accessing Google Cloud records from on-prem

Cloud DNS only uses forwarding zones to reach private records in on-premises DNS. For the opposite direction, there are options depending on your DNS software:

↪️

#### Conditional forwarding recommended

The on-premises DNS forwards specific zones/subdomains to the forwarding IPs in Google Cloud. Less complexity and centralized monitoring of all requests on the on-premises servers.

📮

#### Delegation

If the GCP private zone is a **subdomain** of the on-premises zone, delegate it with `NS` entries. Clients talk directly to the forwarding IPs; the firewall must allow it.

🚫

#### Zone transfer

**Not supported** by Cloud DNS: it does not sync records with on-premises DNS.

**DNS peering toward on-premises servers: not recommended.** It can cause return-traffic problems: Google Cloud only accepts responses from DNS servers if they are routed to the **VPC where the query originated**.

### Commands

\# Importar un fichero de zona (registros en YAML) reemplazando todo lo existente
gcloud dns record-sets import <zone-file\_name> --zone=<cloud-dns-zone> --delete-all-existing --replace-origin-ns

\# Importar un fichero en formato de zona BIND
gcloud dns record-sets import <zone-file\_name> --zone-file-format --zone=<cloud-dns-zone>

\# Política de servidor ENTRANTE (on-prem → VPC)
gcloud dns policies create <name> --networks=<vpc-list> --enable-inbound-forwarding

\# Política de servidor SALIENTE (VPC → servidores alternativos)
gcloud dns policies create <name> --networks=<vpc-list> --alternative-name-servers=<alternative-name-servers> --private-alternative-name-servers=<private-alternative-name-servers>

### When to use what

| If the prompt says… | Choose |
| --- | --- |
| VMs in a VPC must resolve `*.corp.local` hosted on-prem | Forwarding zone (type 2 if it goes over VPN/Interconnect) |
| On-prem servers must resolve names from Cloud DNS private zones | Inbound server policy + on-premises conditional forwarding |
| Many VPCs, a single forwarding point toward on-prem | Peering zone toward a central VPC with the forwarding zone |
| Same name, internal IP vs public IP | Split horizon (private + public zone) |
| Inspect/filter all DNS on-premises | Outbound policy with alternative servers |
| Prevent response spoofing/poisoning | DNSSEC (zone + DS at registrar + validating resolver) |
| Sync zones with on-premises DNS via transfer | Not possible: use conditional forwarding or delegation |
| Shared VPC with private zones | Host them in the host project |

Quick rules: **inbound** = on-prem asks GCP; **outbound/forwarding zone** = GCP asks on-prem; **peering** ≠ VPC Network Peering. Key range `35.199.192.0/19`: firewall + on-premises DNS + advertisement on Cloud Router. If hybrid resolution fails, check those three things.

extension Resolution order in a VPC (general knowledge, not verified in this guide's material): if there is an outbound policy with alternative servers, they take priority; otherwise, the private zone/forwarding/peering with the **longest matching suffix** is chosen; then internal DNS and, lastly, public DNS. Consult the official documentation before relying on the details.

### Self-assessment

**VMs in a VPC cannot resolve db.corp.example, hosted on on-premises DNS connected through Cloud VPN with BGP. A forwarding zone already exists. What do you check?**

VMs in a VPC cannot resolve `db.corp.example`, hosted on on-premises DNS connected through Cloud VPN with BGP. A forwarding zone already exists. What do you check?

That the on-premises firewall and DNS accept queries from `35.199.192.0/19` (TCP/UDP 53) and that Cloud Router advertises that route for the return path. Also that the target is type 2 (reachable via a dynamic route) and that the VMs use `169.254.169.254`.
**On-prem servers must resolve *.gcp.example.com from a private zone. What do you configure?**

On-prem servers must resolve `*.gcp.example.com` from a private zone. What do you configure?

A DNS server policy with inbound forwarding in the VPC, and on the on-premises DNS a conditional forwarder toward the inbound forwarding IPs (or `NS` delegation if `gcp.example.com` is a subdomain of the on-premises zone). Cloud DNS does not support zone transfer.
**Fifteen spoke VPCs must resolve on-prem names without creating 15 forwarding zones. What design?**

A central VPC with the forwarding zone and peering zones from the 15 VPCs toward it. Remember: one-way peering with a single transitive hop, and not directly toward on-premises DNS (return-traffic problems).
**You want app.example.com to return internal IPs to VMs and the public IP to the internet. How?**

You want `app.example.com` to return internal IPs to VMs and the public IP to the internet. How?

Split horizon: a public zone and a private zone for `example.com`, with the latter bound to the internal VPCs.
**The zone is signed with DNSSEC, but validating resolvers return SERVFAIL. What is the most likely cause?**

The `DS` record is missing (or incorrect) in the TLD via the registrar: without it there is no chain of trust. Enabling DNSSEC on the zone is not enough; you must enable it at the registrar.

**Not verified:** the source says the inbound policy "can only be created with gcloud"; I have not checked this against the current documentation (the console may offer it). The extended resolution order and the use of Cloud DNS with Cloud Domains beyond the source were not verified either.

03

## Cloud Load Balancing

A single IP in front of many backends: load balancer types, URL maps, connection draining, session affinity, health checks, logs, and NEGs. It is the core of "choosing the right load balancer" on the PNE exam.

**Corrections to the source** (typos and obvious errors): `CLINET_IP_NO_DESTINATION` → `CLIENT_IP_NO_DESTINATION`; "Netowrk Load Balancerl" → _Network Load Balancer_; "Afinidad de cooke" → _cookie_; "extermos" → _endpoints_; "puede varias" → _can vary_; the flag `–port` (long dash) → `--port`; "accesible manera externa" → _accessible externally_. The data, limits, and commands are kept.

### What is Cloud Load Balancing?

⚖️

#### Managed, software-defined service

Places GCP resources behind **a single IP address**, accessible externally or internally to the VPC network.

🛡️

#### Lower performance risk

Spreads traffic across several instances of your application, which reduces performance problems.

🚀

#### Close to the user

Delivers content as close as possible to users; it responds to **more than one million queries per second**.

### Load balancer types (from the source)

🌍

#### Global Load Balancing

-   **External HTTP(S)**: HTTP(S) traffic; the most common for a typical website. The only one with **host and path rules**\*.
-   **SSL Proxy**: reverse proxy that distributes SSL traffic from the internet to VMs in your VPC. Designed for traffic that is **not HTTP(S)**.
-   **TCP Proxy**: reverse proxy for TCP traffic from the internet to VMs in the VPC, on specific well-known ports (e.g., SMTP 25).

📍

#### Regional Load Balancing

-   **External TCP/UDP Network Load Balancer**: regional _passthrough_; spreads external traffic across VMs in the same region\*\*.
-   **Internal HTTP(S)**: layer 7, proxy-based; runs and scales services behind an internal IP. HTTP/HTTPS to backends on GCE and GKE.
-   **Internal TCP/UDP**: regional, built on the **Andromeda** network virtualization stack; spreads traffic across internal VMs in the same region in a VPC.

\* The LB uses these rules to redirect requests to a backend service based on the requested **URL host and path** (e.g., send to one instance group or another). It also supports `HEADER_FIELD` as session affinity. It is the **only** type that can be paired with **Cloud CDN**.  
\*\* This type of load balancer **cannot use Internet NEG** as a backend.

upd **Current taxonomy.** The names in the source are the old ones. Today the terms are: **Application Load Balancer** (L7, HTTP/S, proxy), **Proxy Network Load Balancer** (L4 TCP, proxy, optional SSL offload), and **Passthrough Network Load Balancer** (L4, does not terminate the connection, DSR; TCP/UDP/ESP/GRE/ICMP). **External / internal** mode and **global, regional, cross-region, or classic** scope. Schemes: `EXTERNAL_MANAGED`, `EXTERNAL`, `INTERNAL_MANAGED`, `INTERNAL`, and `EXTERNAL_PASSTHROUGH` (global external passthrough, in Preview). Global/cross-region ones survive the failure of a region; regional ones live across several zones within a region.

### Types table: source name ↔ current name

| Name in the source | Current name | Layer / mode | Scope | Key notes |
| --- | --- | --- | --- | --- |
| External HTTP(S) | External Application LB | L7 · proxy | Global (also regional / classic) | Host and path rules; only one compatible with Cloud CDN; IPv4 and IPv6 (global) |
| SSL Proxy | External Proxy Network LB (with SSL) | L4 · proxy | Global | Non-HTTP(S) SSL traffic; IPv6 supported |
| TCP Proxy | External Proxy Network LB | L4 · proxy | Global | Specific TCP ports (e.g., 25); IPv6 supported; affinity `NONE` / `CLIENT_IP` |
| External TCP/UDP Network LB | External Passthrough Network LB | L4 · passthrough | Regional | Same region; **no Internet NEG**; legacy health check if it uses a target pool |
| Internal HTTP(S) | Internal Application LB | L7 · proxy | Regional (also cross-region) | Internal IP; backends on GCE and GKE; supports header-field affinity |
| Internal TCP/UDP | Internal Passthrough Network LB | L4 · passthrough | Regional | Based on Andromeda; `CLIENT_IP_NO_DESTINATION` affinity available |
| TCP Proxy (internal) | Internal Proxy Network LB | L4 · proxy | Regional | Appears in the source's list of logs |

### Decision tree: which load balancer do I choose?

*Load balancer decision tree. Tree built from the source and the current taxonomy (extension where marked as "current").*

**1 · Protocol**HTTP(S) / TCP-SSL / UDP-other

**2 · Origin**Internet (external) or VPC (internal)

**3 · Scope**Several regions → global; one region → regional

**4 · Extras**Host/path, CDN, affinity, IPv6

### Global vs regional · internal vs external

🌍

#### Global

Use it when the backends are in **several regions**, users need access to the same applications and content, and access is provided through **a single anycast IP**. Available with **IPv4 and IPv6**.

📍

#### Regional

Use it when the backends are in **one region**. In the source: IPv4 only and **Standard network service tier**.

🏠

#### Internal

Distributes traffic to instances **inside GCP**.

🌐

#### External

Distributes traffic coming from the **internet** into the GCP VPC. Requires the **Premium** network service tier (per the source).

**Not verified.** The source's statements "regional is IPv4 only / Standard tier" and "external requires Premium" are old generalizations: regional and classic external load balancers support Standard, and today there are more combinations. They are kept for the exam as in the source; confirm against the current documentation before sizing a real design.

### IPv6 on proxy load balancers

Google Cloud supports IPv6 on these proxy load balancers:

#### Global External HTTPS LB

#### External SSL Proxy LB

#### External TCP Proxy LB

### URL maps

On external (global, regional, and classic) and internal LBs, you configure **URL maps**: sets of rules that route incoming HTTPS requests to specific **backend services or buckets**. A **minimal** URL map matches all incoming request paths.

HTTPS request

⬇

URL map (host rule + path rule)

⬇

/api → backend service A (MIG)

/static → backend bucket

rest → default service

### Draining Connections — Connection draining

**VM is removed**from the instance group

**Draining timeout**0 – 3600 s

**In-flight connections**finish normally

**End of period**remaining ones are closed

Ensures that existing in-flight requests have time to complete when a VM is removed from an instance group. You configure the _connection draining timeout_ on the **backend service** (between **0 and 3600 s**). The process is run by the load balancer on the backend service.

Typical scenario: "during a rolling update or autoscaling in, long requests get cut off" → **increase the connection draining timeout** (max 3600 s) on the backend service.

### Affinity Session — Session affinity

Controls how the LB selects backends for **new connections** in a predictable way, **as long as the number of healthy backends stays constant**. Useful so that several requests from a user go to the same backend or endpoint. Google Cloud LBs offer **best-effort** affinity.

| Type (value) | What they do | Where / conditions |
| --- | --- | --- |
| Client IP with no destination affinity  
`CLIENT_IP_NO_DESTINATION` | Same client source IP → same backend instance. | **Internal passthrough Network Load Balancers** only. |
| Client IP affinity  
`CLIENT_IP` | Same client IP → same backend instance. | All Google Cloud LBs that use backend services. |
| Generated cookie  
`GENERATED_COOKIE` | The LB issues a cookie on the first request; each request with that cookie goes to the same VM or endpoint. | Application LB (incl. classic). |
| Header field  
`HEADER_FIELD` | Hash on the value of an HTTP header. | **Traffic Director** and **internal Application LB** with: locality policy `RING_HASH` or `MAGLEV` and backend service `consistentHash` with `httpHeaderName`. |
| HTTP cookie  
`HTTP_COOKIE` | Routes to VM endpoints in a **NEG** based on the specified HTTP cookie; if the client does not send it, the proxy generates it and returns it in `Set-Cookie`. | NEG backends. |

upd **Current options** on global/regional external and internal Application LB: `NONE` (default, 5-tuple hash), `CLIENT_IP`, `GENERATED_COOKIE`, `HEADER_FIELD`, `HTTP_COOKIE`, and `STRONG_COOKIE_AFFINITY` (stateful cookie). **Classic Application LB: only `NONE`, `CLIENT_IP`, `GENERATED_COOKIE`.** External Proxy Network LB: `NONE` and `CLIENT_IP` (2-tuple hash). Internal passthrough: connection tracking idle timeout of **10 min to 16 h** (`connectionTrackingPolicy.idleTimeoutSec`, only with affinity below 5-tuple).

"A user must return to the same backend" → session affinity. "Behind NAT/proxy many users share an IP" → avoid `CLIENT_IP` and use a cookie. "Affinity on an internal network LB ignoring the destination IP" → `CLIENT_IP_NO_DESTINATION`. It is **best effort**: if the number of healthy backends changes, it can be lost.

### Health checks and load balancers

**Target pool-based network load balancers** require **legacy health checks**, which use the **HTTP** protocol even if the target pool supports TCP or UDP. You must run an **HTTP server** on the VMs in the instance group so they respond to the checks.

\# Crear un health check heredado (HTTP)
gcloud compute http-health-checks create <name> --check-interval=<check-interval> --healthy-threshold=<healthy-threshold> --port=<port> --timeout=<timeout> --unhealthy-threshold=<unhealthy-threshold>

More information: [Cloud SDK reference for http-health-checks create](https://cloud.google.com/sdk/gcloud/reference/compute/http-health-checks/create).

### Load Balancer Logs

Several Google Cloud LBs support **Cloud Monitoring** and **Cloud Logging** to analyze and debug user traffic. The log type and fields vary by load balancer type. Supported:

#### HTTP/S Application LB

Internal and external.

#### TCP/UDP Network LB

Internal and external.

#### SSL Proxy and TCP Proxy

External.

#### TCP Proxy

Internal.

-   **Network LB**: _per-connection logging_ reports how each connection is routed to the backend services.
-   **External HTTP/S with backend buckets**: logs are enabled **automatically and cannot be disabled** (per the source).
-   Logs can be viewed and **exported to Cloud Storage, BigQuery, or Pub/Sub** for analysis.

### NEG — Network Endpoint Group

A configuration object that specifies a **group of endpoints or backend services**.

-   **Use case**: deploying container services; it lets you distribute traffic at a fine-grained level to applications on backend instances.
-   They are used as backends for some LBs and with **Traffic Director**.
-   **Regional NEGs are not a valid backend** for external HTTP(S) application LBs (per the source).
-   The external (regional) Network LB **does not support Internet NEG**.

More information: [cloud.google.com/load-balancing/docs/negs](https://cloud.google.com/load-balancing/docs/negs)

**Not verified / possible inaccuracy in the source.** "Regional NEGs not valid for external HTTP(S)" contradicts the common use of serverless NEGs (regional) and zonal/Internet NEGs with the global external Application LB. It is left as in the source; check it against the NEG documentation before answering with certainty.

### When to use what

| If the prompt says… | Choose | Why |
| --- | --- | --- |
| Website with `/api` and `/img` paths, CDN, WAF | Global external Application LB | Host/path rules, only one with Cloud CDN, IPv6, anycast |
| Non-HTTP SSL traffic, global | Proxy Network LB (SSL Proxy) | SSL termination, L4, anycast IP |
| SMTP or other TCP on a specific port, global | Proxy Network LB (TCP Proxy) | TCP reverse proxy |
| UDP / preserve source IP / same region | External Passthrough Network LB | Passthrough, regional, no Internet NEG |
| Internal HTTP(S) microservices behind a private IP | Internal Application LB | L7 proxy, GCE and GKE |
| Internal TCP/UDP between tiers of a VPC | Internal Passthrough Network LB | Andromeda; `CLIENT_IP_NO_DESTINATION` affinity |
| Affinity by HTTP header | Internal Application LB / Traffic Director with `RING_HASH` or `MAGLEV` | Requires `consistentHash` + `httpHeaderName` |

Shortcuts: **host/path or Cloud CDN → external HTTP(S)**; **non-HTTP + global → TCP/SSL Proxy**; **UDP or same region → passthrough Network LB**; **remove a VM without cutting requests → connection draining (0–3600 s)**; **target pool → HTTP legacy health check**.

### Self-assessment (network engineering scenarios)

**A web application has backends in the US and Europe, and you want a single public IP with routing by /video and /img and caching at the edge. Which load balancer?**

A web application has backends in the US and Europe, and you want a single public IP with routing by `/video` and `/img` and caching at the edge. Which load balancer?

**Global external HTTP(S) (external Application LB)**: anycast IP, host/path rules, and it is the only one that pairs with Cloud CDN.
**An SMTP service (port 25) for internet clients in several regions must go out through a single IP. Which option fits?**

**TCP Proxy (global external Proxy Network LB)**: designed for TCP on well-known ports such as SMTP 25; supports IPv6.
**When a MIG scales in, 20-minute downloads get cut off. What do you adjust, and what is the limit?**

The backend service's **connection draining timeout**, between **0 and 3600 s**; 20 min = 1200 s, within range.
**Users in an office share a NAT egress IP and all end up on the same backend with CLIENT_IP. What do you change?**

Users in an office share a NAT egress IP and all end up on the same backend with `CLIENT_IP`. What do you change?

They all share one client IP, so the hash sends them to the same backend. Use **generated cookie affinity** (or HTTP cookie / header-based if the LB allows it) to tell sessions apart. Remember it is best effort.
**A target pool-based network LB marks all VMs as unhealthy even though they accept TCP. What do you check?**

These LBs require **HTTP legacy health checks**: the VMs must run an **HTTP server** that responds to the check (`gcloud compute http-health-checks create …`). A TCP check does not apply.
**You want affinity by an HTTP header on an internal LB. What conditions must be met?**

Internal Application LB (or Traffic Director) with locality policy `RING_HASH` or `MAGLEV` and backend service `consistentHash` with `httpHeaderName`.

04

## Hybrid and multicloud connectivity

Peering, Cloud Interconnect (Dedicated, Partner, Cross-Cloud), Cloud VPN, Cloud Router/BGP, and IAP: which to choose, how to reach 99.99%, and how routing works. This is objective 4 of the PNE exam.

**Corrections to the source.** "less than 50 Gbps" for Partner Interconnect is actually **50 Mbps**; the IAP flag is `--local-host-port=localhost:<puerto>` (the source had ":"); "activo-activo(activo-pasivo." and "pro completo"/"provar" were typos. "las rangos IP" has been completed, and it has been clarified that Classic VPN and legacy networks are deprecated (see the update callouts).

🤝

#### Peering

Direct / Carrier: access to Google Workspace and Google APIs, **not** to VPC resources.

🔌

#### Interconnect

Dedicated, Partner, and Cross-Cloud. Private, no internet. SLA 99.9% or 99.99%.

🔐

#### Cloud VPN

IPsec over the internet. HA VPN 99.99%; classic 99.9%.

🧭

#### Cloud Router

Managed BGP: exchanges dynamic routes with on-prem.

### Peering services (traffic exchange)

_Peering_ interconnects two separate networks so they exchange traffic (for example, GCP with a company's private network or data center). There are two solutions:

📡

#### Direct Peering

-   A dedicated connection between your private network and Google's **edge network**.
-   Only for **Google Workspace and Google APIs**.
-   It is **not** for accessing GCP compute resources.

🏢

#### Carrier Peering

-   Through a service provider (e.g., Verizon).
-   Access to Google applications for enterprise network services; higher availability and lower latency.
-   Used for security, to expose only part of the network to the public Internet.

**Extension / current status:** Direct and Carrier Peering are edge _peering_ options, distinct from Cloud Interconnect. If the question requires reaching **VPC resources** over a private connection, the answer is Interconnect or VPN, not peering. (The current status of these products is not verified in the MCP; the source’s content is kept.)

### Cloud Interconnect: the family

Enterprise-grade connections to GCP. Traffic does not go over the public Internet and can be more cost-effective than paying for more Internet bandwidth.

| Delivery | What it is | Capacity | Key requirement |
| --- | --- | --- | --- |
| **Dedicated Interconnect** | A direct physical connection between Google and your on-premises network. | 10 Gbps or 100 Gbps circuits (don’t mix them on one connection). Max. 8×10 Gbps = 80 Gbps or 2×100 Gbps = 200 Gbps. VLAN attachments: max. 16. | Your network within ≤ 10 km of a Google colocation facility. |
| **Partner Interconnect** | Connectivity through a service provider with a physical connection to Google. | From 50 Mbps. | You have no physical presence in a Google colocation facility. |
| **Cross-Cloud Interconnect** | A dedicated physical connection between Google and another cloud provider (AWS, Azure, OCI, Alibaba Cloud). | 10 Gbps or 100 Gbps. | Multicloud strategy. |

### Dedicated Interconnect

#### On-prem technical requirements

-   **Single-mode** fiber
-   **802.1Q VLAN**
-   **BGP**
-   OSPF is **not** a technical requirement

#### Capacity

-   Default attachment: 10 Gbps (maximum 20 or 50 Gbps).
-   Used for latency problems.
-   If you need < 10 Gbps → **Partner Interconnect**.

#### Disaster Recovery

Use Dedicated Interconnect **with Cloud VPN HA** as a backup in case the first one fails.

#### Step-by-step provisioning

**1\. Order**Google Cloud console. Google sends the **LOA-CFA** (Letter of Authorization and Connecting Facility Assignment); you can also download it.

**2\. LOA-CFA to the provider**So they complete the physical connection.

**3\. Testing**Google sends IPs to test the light levels of each circuit; then IPs to test connectivity, which are applied to the Cloud Routers.

**4\. VLAN + BGP**Create VLAN attachments and BGP sessions.

**5\. On-prem router**Configure BGP sessions against the Cloud Router.

### High-availability topologies (SLA)

**What the source says and what has been verified.** The source describes 99.99% with 4 VLAN attachments in two metropolitan areas and 2 Cloud Routers in two regions. The current documentation distinguishes: **99.99%** in multi-region (4 connections, 2 redundant pairs in 2 regions; each pair in the same metropolitan area but in different _edge availability domains_; 4 VLAN attachments; VPC with **global** dynamic routing) or in a single region (4 Dedicated connections in 2 facility/domain combinations of a metro, `PRODUCTION_CRITICAL` interconnect group, 4 attachments in the metro’s region). **99.9%**: 2 redundant connections in one region, in two edge availability domains of the same metro.

*99.99% multi-region: 4 connections (2 pairs), 4 VLAN attachments, 2 Cloud Routers in 2 regions, and global dynamic routing in the VPC.*
*99.9%: 2 redundant connections in one region, in two edge availability domains (EADs) of the same metro.*

| SLA | Connections | VLAN attachments / Cloud Routers | Notes |
| --- | --- | --- | --- |
| 99.99% multi-region | 4 (2 pairs in 2 regions; each pair in one metro, in different EADs) | 4 attachments; ≥ 2 Cloud Routers in 2 regions (2 attachments per Cloud Router) | VPC dynamic routing = **global** |
| 99.99% single region | 4 Dedicated in 2 facility/domain combinations of a metro | 4 attachments in the metro’s region | `PRODUCTION_CRITICAL` interconnect group |
| 99,9 % | 2 redundant, 2 EADs of the same metro | One region | It is also the minimum for Cross-Cloud Interconnect |

For the 99.99% SLA of **HA VPN**, the Cloud Router of the BGP session must **not** also manage a session from a Partner Interconnect attachment (see below).

#### Classic scenario: 100 Gbps Interconnect that only delivers half

After provisioning a 100 Gbps dedicated interconnect and its VLAN attachments, the actual bandwidth reaches only half. The source gives as the solution to create **a second 50 Gbps VLAN attachment in the same region as the first** and configure the on-premises router to advertise routes with the **same MED value** (so traffic is split via ECMP between both attachments).

The attachment capacity figure and this solution are as they appear in the source; they have not been verified in the MCP (**not verified**).

### Partner Interconnect: layer 2 vs layer 3

It provides connectivity between your on-premises network and the VPC through a supported provider. Once connectivity with the provider is established, you request a partner interconnect from them and, once it is provisioned, you can pass traffic through their network. Minimum size: **50 Mbps** (if you need less, consider Cloud VPN).

| Aspect | Layer 2 (L2) | Layer 3 (L3) |
| --- | --- | --- |
| Who configures BGP | **You**: a BGP session between your routers and each Cloud Router, for each VLAN attachment. You also handle the IPs. | The **provider** establishes BGP between its routers and the Cloud Routers. There is no BGP on your on-prem router. |
| Provider’s role | Configures the VLAN attachment and gives you the BGP configuration information. | Google and the provider automate the BGP configuration. |
| Attachment pre-activation | No | Yes (activated as soon as the provider configures it) |
| MED | Supported: you can prioritize routes | MED values are **not** passed |
| When | You want to control BGP and routing | You don’t want traffic over the Internet or to manage the connection and BGP sessions |

“I don’t want to manage BGP or have traffic go over the Internet” → **Partner Interconnect L3**. “I need to control priorities with MED” → **L2** (or Dedicated). “I need < 50 Mbps” → Cloud VPN.

### Cross-Cloud Interconnect

☁️

#### Supported providers

-   Amazon Web Services (AWS)
-   Microsoft Azure
-   Oracle Cloud Infrastructure (OCI)
-   Alibaba Cloud

Sizes: **10 Gbps** and **100 Gbps**.

⚠️

#### SLA and support

-   Minimum **2 connections** (primary + redundant), each in a different **EAD** of a metropolitan area → **99.9%**.
-   Google does **not guarantee** the other provider’s uptime or open support tickets for you.

**Extension:** Cross-Cloud Interconnect connects to another cloud provider through an external router; Google supports the connection up to the point where the other provider’s network is reached.

### Interconnect security and permissions

🛡️

#### MACsec for Cloud Interconnect

-   **Dedicated:** encrypts between Google’s edge router and the on-prem router.
-   **Partner:** encrypts between Google’s edge router and the provider’s edge router.
-   It does **not** encrypt transit inside Google.
-   Best practice: combine with **IPsec and TLS**.

🔑

#### Permissions

**Least privilege** principle: create a **custom role** with the `compute.interconnect*` permissions.

### Cloud VPN

It protects traffic between the VPC and another endpoint using **IPsec**: one gateway encrypts and the other decrypts. It ensures that data coming from the public Internet is protected before reaching GCP, and it also lets you connect two Cloud VPN instances to each other.

-   It supports **ECMP** as long as the tunnel is available.
-   Recommended MTU for the remote gateway (peer VPN gateway): **1460**.
-   General SLA stated in the source: **99.9%** (HA VPN rises to 99.99% with the correct configuration).
-   Components: **Cloud VPN Gateway**, **Cloud Router**, **Peer Gateway**.

📝

#### Logs

Cloud Logging keeps Cloud VPN logs for only **30 days**. For longer, export them to **Pub/Sub** or **BigQuery**.

📈

#### Monitoring

To count established tunnels, the metric is `tunnel_established`.

#### Classic VPN

A single interface and a single external IP; tunnels with dynamic (BGP) or static (route-based or policy-based) routing. **99.9%** SLA.

**Deprecation:** the source states that certain Classic VPN features would stop being available on **Mar 31, 2022**. Treat it as legacy and prefer **HA VPN** (the comparison with the present day has not been verified in the MCP; general knowledge).

| Routing type (classic) | How it works |
| --- | --- |
| **BGP (dynamic)** | It cannot be used for connections external to Google Cloud; it can be used for VPN gateway software on Compute Engine instances. |
| **Route-based** | You specify the remote IP ranges. For the Google Cloud side, the _local traffic selector_ is everything (0.0.0.0/0). |
| **Policy-based** | You specify Google Cloud and remote IP ranges; static routes are generated to the remote ranges with the VPN tunnel as next hop. |

**Traffic selectors cannot be modified** after the VPN is created. And if you convert a VPC from **auto mode to custom mode**, you must **delete and recreate** the Cloud VPN tunnels.

#### HA VPN

Securely connects your on-premises network to a VPC using IPsec **in a single region**. **99.99%** SLA. It works **exclusively with BGP**.

*99.99%: at least one tunnel on each gateway interface (0↔0, 1↔1), both gateways in the same region.*

**Verified requirements for 99.99%:** one HA VPN gateway per VPC network (or peer HA), **both in the same region**; **at least one tunnel on each interface** of each gateway with interface 0↔0 and 1↔1; no Classic VPN gateways; and the Cloud Router of the BGP session must **not** also manage a session from a Partner Interconnect attachment.

#### Active/active vs active/passive

-   By default, HA VPN is **active/active**: routes from the BGP sessions have the same priority (ECMP).
-   To switch to **active/passive**, change the **advertised route priority** (_advertised route priority_), which is conveyed with the BGP **MED** (Multi-Exit Discriminator) attribute and affects best-route selection.
-   Priority: **0–65535**; **0 = highest** (lower number = higher priority). Default: **100**.
-   The priority can be changed on **Cloud VPN tunnels** and on **VLAN attachments**; it is visible in the _Routes_ table.
-   Region-to-region cost: values between **201 and 9999**, depending on distance, latency, and other factors; Google generates them automatically and they **cannot be modified**.

**ASN.** The Google Cloud ASN must be **unique** (not used by another Cloud Router or on the on-prem network). The remote ASN must be **the same on all on-prem routers**: if they differ, traffic is sent over only one tunnel; if they match, you can load balance (active/active) or configure active/passive.

**Migrating from Classic to HA:** existing tunnels **cannot be migrated**; they must be recreated, because in Classic the routes are static and in HA they are dynamic (learned and advertised via Cloud Router).

#### Comparison table: HA VPN vs Classic VPN

| Feature | HA VPN | Classic VPN |
| --- | --- | --- |
| SLA | 99.99% with two interfaces and two external IPs | 99,9 % |
| External IPs and forwarding rules | External IPs created from a pool; forwarding rules are **not** required | You must create external IPs and forwarding rules |
| Routing | Dynamic (BGP) | Static and dynamic (BGP) |
| Two tunnels to the same peer gateway | Supported | Not supported |
| API resource | `vpn-gateway` | `target-vpn-gateway` |

### Cloud Router and BGP

A distributed, managed GCP service that uses **BGP** to program custom **dynamic routes** and scales with your traffic. The source states that it serves both legacy networks and VPCs (legacy networks are obsolete, see cap-09). It exchanges routes dynamically between the VPC and the on-premises network: prefix and next-hop changes are propagated without static routes.

#### Dedicated Interconnect

BGP services.

#### Partner Interconnect

BGP services.

#### HA VPN

BGP services.

#### Router appliance

Part of Network Connectivity Center.

The source adds that Cloud Router **can block SYN floods** (a half-open attack: a DDoS that consumes the server’s network resources). not verified

#### BGP concepts for the exam (extension)

| Item | What they do |
| --- | --- |
| **Dynamic routing mode** | **Regional**: Cloud Router only advertises/propagates in its own region. **Global**: advertises all subnets and propagates what it learns to all regions, whichever they are (required in the 99.99% multi-region topology). |
| **MED** | Priority of the advertised route (0 = best). Decides which link/tunnel is primary. It is not passed in Partner L3. |
| **Custom advertisements** | Cloud Router advertises the VPC subnets by default; you can advertise custom ranges. |
| **AS-path and communities** extension | Additional BGP attributes to influence route selection and tag routes. |
| **ECMP** | With equal-priority routes, traffic is distributed across the available tunnels/attachments. |

#### Cloud Router commands

\# Anunciar una IP personalizada en una sesión BGP existente
gcloud compute routers update-bgp-peer <cloud-router-name> --peer-name=<peer-name> --set-advertisement-ranges=<ip-range/32>

\# Anunciar una IP personalizada en el Cloud Router
gcloud compute routers update <cloud-router-name> --set-advertisement-ranges=<ip-range/32>

### Decision tree: Interconnect or VPN?

Do you need to reach Workspace/Google APIs, not the VPC?

Yes → Direct / Carrier Peering

No ⬇

Must it avoid the public Internet, or do you need high bandwidth / low latency?

No → **Cloud VPN** (HA VPN: 99.99%)

Yes ⬇

Can you reach a Google colocation facility (≤ 10 km) and do you need ≥ 10 Gbps?

Yes → **Dedicated Interconnect**

No ⬇

Are you connecting to another cloud?

Yes → **Cross-Cloud Interconnect**

No → **Partner Interconnect** (L2 BGP control / L3 no BGP; ≥ 50 Mbps)

| When to use what | Option |
| --- | --- |
| Fast, cheap, encrypted, < 3 Gbps, no hardware | **HA VPN** |
| < 50 Mbps | **Cloud VPN** |
| ≥ 10 Gbps, in a Google colocation facility | **Dedicated Interconnect** |
| No colocation presence, from 50 Mbps | **Partner Interconnect** |
| No BGP on-prem, no Internet | **Partner L3** |
| Interconnection with AWS/Azure/OCI/Alibaba | **Cross-Cloud Interconnect** |
| DR for an Interconnect | **HA VPN** as backup |
| Encrypt L2 on Interconnect | **MACsec** (+ IPsec/TLS) |

The “< 3 Gbps” reference is general exam knowledge (approximate capacity per tunnel); it does not appear in the source and was not verified in the MCP.

**Quick rules:** “99.99% SLA” on Interconnect → **4 VLAN attachments**, 2 Cloud Routers in 2 regions, global routing; on VPN → **HA VPN** with 2 interfaces/2 tunnels. “Dynamic routes” → Cloud Router. “Don’t change the ASN” → remember it must be the same on the on-prem peers. “Highest priority” → MED/priority **0**. “Single-mode fiber, 802.1Q, BGP” (not OSPF) → Dedicated.

### Identity-Aware Proxy (IAP)

Global GCP service: a **central authorization layer** for HTTPS operations. It is also used for **TCP forwarding**: an encrypted tunnel for SSH, RDP, and other traffic to VMs **without an external IP**. IAP proxies connect to the VM’s **primary internal IP on nic0**.

#### Option 1: firewall rule

-   Allow the `35.235.240.0/20` (IAP) range on TCP 22 and 3389.
-   Grant the user the `roles/iap.tunnelResourceAccessor` role (IAP-secured Tunnel User) → access to all instances in the project.

#### Option 2: IAP page

-   Under “SSH and TCP Resources,” select the instances → side panel → **Add principals**.
-   Assign the `roles/iap.tunnelResourceAccessor` role to the user or group.

\# Iniciar un túnel IAP (puerto de instancia: 22 SSH, 3389 RDP)
gcloud compute start-iap-tunnel <instance-name> <instance-port> --local-host-port=localhost:<local-port> --zone=<zone>

On Windows workstations you can use the **IAP Desktop** application.

### Self-assessment (network scenarios)

**Your company needs 99.99% availability on Dedicated Interconnect with a multi-region VPC. What should you deploy?**

Four connections (two redundant pairs in two regions, each pair in one metro and in different EADs), 4 VLAN attachments, Cloud Routers in two regions with 2 attachments each, and **global dynamic routing** in the VPC, so that Cloud Router advertises and propagates all subnets regardless of region.
**You have no presence in a Google colocation facility, you don’t want to manage BGP or go over the Internet, and you need 200 Mbps. What do you choose?**

**Layer 3 Partner Interconnect**: the provider establishes BGP with the Cloud Routers, no on-prem BGP is configured, and the attachment can be pre-activated. (Layer 2 would require you to manage BGP.)
**You want HA VPN to use one tunnel as primary and another as backup. How do you do it, and with which attribute?**

Change the **advertised route priority** (0–65535; lower = better, default 100); it is conveyed as **MED**. With equal priorities it would be active/active (ECMP). The remote ASN must match on the on-prem routers.
**A 100 Gbps VLAN attachment only reaches half the bandwidth. What does the material say to do?**

According to the source: create a second VLAN attachment (50 Gbps) in the same region and configure the on-prem router to advertise routes with the **same MED**, so traffic is split between both attachments. not verified
**You need SSH to VMs without an external IP without setting up a VPN. What do you do?**

Use **IAP TCP forwarding**: a firewall rule for `35.235.240.0/20` on TCP 22 (and 3389 for RDP), the `roles/iap.tunnelResourceAccessor` role for the user, and `gcloud compute start-iap-tunnel`; IAP connects to the internal IP of nic0.
**You want to encrypt Dedicated Interconnect traffic between your router and Google’s. Is MACsec enough?**

MACsec encrypts the link between Google’s edge router and the on-prem router (with Partner, up to the provider’s router), but **not** transit inside Google; for stronger security, combine it with **IPsec and TLS**.

05

## Network security

Firewall (VPC rules and Cloud NGFW), VPC Service Controls, Shared VPC, VPC Peering, and Cloud Armor: the traffic-control and perimeter block that is tested most in objective 6 of the PNE exam.

**Corrections to the source** (the original document is not modified): “upd” → `udp` in `default-allow-internal`; “Clodu Armor” → Cloud Armor; “accesión” → “action”; “Managed Protection Plus” → **Cloud Armor Enterprise** (see update). All other data, figures, and commands are as in the source.

🧱

#### Firewall

VPC rules and Cloud NGFW policies: what goes in and out of each VM.

🏛️

#### VPC Service Controls

Organization-level service perimeters against data exfiltration.

🤝

#### Shared VPC / Peering

Networks shared or peered across projects and organizations.

🛡️

#### Cloud Armor

WAF and DDoS protection at Google’s edge.

### Access to VMs without a public IP: IAP Desktop

If the workstation uses **Windows**, you can use the **IAP Desktop** application to connect (RDP/SSH) to VMs through IAP.

### Cloud Firewall — VPC firewall rules

They apply to **a given project and network**. They allow or deny connections **to or from** VM instances based on your configuration. **Enabled rules are always enforced**: they protect instances regardless of their configuration or operating system, **even if they haven’t started**.

📋

#### Characteristics of VPC rules

-   Each rule applies to **either ingress or egress connections, but not both**.
-   IPv4 always; **IPv6** in VPCs with that protocol enabled. CIDR (e.g., `192.168.1.0/24`).
-   A rule contains **IPv4 or IPv6 ranges, but not both**.
-   The action of each rule is **allow** or **deny**; it takes effect as long as it is enforced.
-   When you create it, you must choose a **VPC network** (the configuration is tied to it), even though the rule is applied at the instance level.
-   It **does not reassemble** fragmented TCP packets: it only applies to the **first fragment** (which contains the TCP header).

🏷️

#### Segmentation

-   You can use **network tags** and firewall rules to segment traffic.
-   **Auto mode** networks: automatically create one subnet in each region.
-   **Custom mode** networks: start with no subnets (full control); there can be **more than one subnet per region**.

#### Maximum stateful connections per instance

| Machine type | Maximum number of stateful connections |
| --- | --- |
| Shared-core machines | 130.000 |
| Instances with 1 to 8 vCPUs | 130,000 connections **per vCPU** |
| Instances with more than 8 vCPUs | 1,040,000 connections in total |

#### Default rules (default network)

| Rule | Dir. | Priority | Source | Action | Protocol : ports | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `default-allow-internal` | ingress | 65534 | 10.128.0.0/9 | allow | tcp: 0-65535, udp: 0-65535 | Incoming connections to VMs from other VMs in the same VPC. |
| `default-allow-ssh` | ingress | 65534 | 0.0.0.0/0 | allow | tcp: 22 | SSH, SCP, or SFTP. |
| `default-allow-rdp` | ingress | 65534 | 0.0.0.0/0 | allow | tcp: 3389 | Microsoft RDP. |
| `default-allow-icmp` | ingress | 65535 (per source) | 0.0.0.0/0 | allow | icmp | Allows the use of `ping`. |

Extension (not verified in the MCP): in the official documentation, the four default rules have priority **65534**; **65535** is the priority of the **implied** rules (allow all egress / deny all ingress). If a question uses the figure from the source, read it with that nuance. Lower number = higher priority.

### Cloud NGFW and evaluation order updated

The source only talks about “VPC firewall rules.” Today the product is **Cloud Next Generation Firewall (Cloud NGFW)**. VPC rules have fewer features: the **best practice is to use firewall policies**.

🟢

#### Essentials free

-   IPs, ports, and protocols
-   Secure tags
-   Address groups
-   Stateful inspection

🟡

#### Standard

-   **FQDN** objects
-   **Geolocation**
-   Threat intelligence
-   Charged per GiB north-south

🔴

#### Enterprise

-   **IDPS** (intrusion prevention)
-   Antimalware sandbox
-   URL filtering and TLS inspection
-   Charged per endpoint + GiB

#### Policy types

| Type | Scope | Notes |
| --- | --- | --- |
| **Hierarchical** | Organization / folder | Evaluated first; delegates with `goto_next` (extension). |
| **Global network** | VPC network (global) | Replaces/complements VPC rules. |
| **Regional network** | VPC network, one region | For per-region rules. |
| **Regional system** | Region | Managed by Google; you can **only** turn logging on/off. |

#### Evaluation order

**1 · Hierarchical**Organization → folder

**2 · Regional system**Managed by Google

**3 · VPC rules / network policy**By priority (lower number wins)

**4 · Implied**Allow egress · Deny ingress

*A higher-level policy that makes a decision (allow/deny) ends the evaluation; lower ones are only consulted if the higher one delegates or doesn’t match.*

“A VPC rule allows SSH but it’s still blocked” → check the **hierarchical policies** (org/folder) first: they are evaluated **before**. “Block traffic by country or by domain name” → **Cloud NGFW Standard** (geolocation / FQDN). “Inspect TLS, IDPS, or filter URLs” → **Enterprise**. Cloud IDS only **detects**; to **block**, use NGFW Enterprise.

extension **Secure Web Proxy** (a managed egress proxy to control outbound web traffic) is also part of the current syllabus.

### VPC Service Controls

They improve your ability to **mitigate the risk of data theft (exfiltration)** from Google Cloud services, such as **Cloud Storage and BigQuery**. They let you create **perimeters** that protect the resources and data of the services you explicitly specify. Clients inside a perimeter with private access to resources **cannot access unauthorized resources outside the perimeter**.

They are created at the **organization level** (access policy), **not at the project level**.

*Perimeters isolate projects and services; the bridge allows communication between different perimeters; the on-prem network enters through an authorized VPN/Interconnect.*

#### Use cases

-   Isolate Google Cloud resources and VPC networks in **service perimeters**.
-   **Extend perimeters to on-prem networks** using authorized VPNs or the VPC networks of the Cloud Interconnect landing zone.
-   Control access to Google Cloud resources **from the Internet**.
-   Protect data exchange between perimeters and organizations with **ingress and egress rules**.
-   **Context-aware** access based on client attributes through ingress rules.

There is an official list of supported products and services; **Memorystore** stands out among them.

The source states that “resources can only be accessed from inside the corporate network.” This is a simplification: access from outside the perimeter can be explicitly allowed with **ingress rules** (access levels / client attributes), as its own use cases indicate.

#### Dry run — test execution mode

It is hard to predict the impact of creating or changing a perimeter. With **dry run**, you create new perimeters or modify existing ones **with no impact** on the environment: requests that violate the new configuration are **never blocked**.

**1 · Create in dry run**New perimeter or changes

**2 · Analyze logs**Look for denials (violations)

**3 · Adjust**Fix the configuration

**4 · Enforce**Switch to enforced mode

#### Perimeter bridge

They let projects and services in **different perimeters** communicate. According to the source, perimeter bridges **can only be created between two projects**.

Not verified in the MCP: the official documentation describes the bridge as a resource that joins **perimeters** (with member projects) and is bidirectional; the “between two projects” restriction has not been confirmed. Keep the source’s claim for the exam, but keep in mind that **ingress and egress rules** are recommended over bridges today.

“Prevent a user with valid credentials from copying a BigQuery/Storage bucket to an external project” → **VPC Service Controls** (IAM and firewall don’t prevent it). “Test a perimeter without breaking production” → **dry run**. “Two perimeters must exchange data” → **bridge** (or ingress/egress rules). “At what level is it created?” → **organization**.

### Shared VPC

Connects resources from **multiple projects** to a common VPC network, communicating securely and efficiently using that network’s **internal IPs**. It connects projects within the **same organization**, in the same folder or in different folders. It is useful for **isolating permissions** and access to resources.

*A project is either a host or a service project, never both; a service project attaches to only one host.*

🏠

#### Host project

VPC networks and their subnets are created here. You must **enable** it as a host:

gcloud compute shared-vpc enable <host-project-id>

🔌

#### Service project

Any project connected to a host. To attach it:

gcloud compute shared-vpc associated-projects add \\
  --host-project=<host-project-id> <service-project-id>

To create the Shared VPC you need the `roles/compute.xpnAdmin` role.

#### Characteristics

-   A project **cannot be both host and service project**; therefore, a service project cannot be a host for others.
-   You can create **multiple host projects**, but a service project links to only **one host**.
-   Networks, subnets, secondary ranges, firewall rules, and other resources are created in the host; the host shares the **selected subnets** (including secondary ranges) with the service projects.
-   **Lien**: a special lock that prevents accidental deletion of the host project; it is removed automatically when the project is no longer used as a Shared VPC.
-   To limit who can manually remove the lien, an **organization-level policy** is applied (it affects all projects, instead of project by project).
-   **Standalone project**: does not participate in Shared VPC. **Standalone VPC network**: a non-shared network in a standalone or service project.

### VPC Peering — traffic exchange between VPC networks

Connectivity over **internal IPs** between two VPC networks: same project, different projects in the same organization, or projects in **other organizations**. Traffic stays on Google’s network and **does not traverse the public Internet**. It provides **low-latency** internal IPv4 and IPv6 connectivity; it works with Compute Engine, GKE, and the App Engine flexible environment.

Creating and deleting peerings requires the `roles/compute.networkAdmin` role.

\# Crear un VPC Peering
gcloud compute networks peering create <peering-name> \\
  --network=<network-name> \\
  --peer-project=<peer-project-id> \\
  --peer-network=<peer-network-name>
\# --peer-project: ID del proyecto que contiene la red a la que conectar
\# --peer-network: nombre de la red con la que se intercambia tráfico

**VPC Peering does not support overlapping subnets.** extension It is also not **transitive**: if A↔B and B↔C, A cannot reach C. And the peering must be created from **both sides** to become active.

#### When to use which: Shared VPC vs VPC Peering

| Criterion | Shared VPC | VPC Peering |
| --- | --- | --- |
| Scope | Same **organization** | Same org or **other organizations** |
| Networks | **One** shared network (central control) | **Two** independent networks, each with its own administration |
| Administration | Centralized in the host (`compute.xpnAdmin`) | Decentralized (`compute.networkAdmin`) |
| IP ranges | A single address space | **Cannot overlap** |
| Typical case | Central network team + application teams separated by project | Connecting VPCs from different organizations or managed services |

### Cloud Armor

A service that protects infrastructure and applications from layer 3 or 4 **DDoS** attacks, **volumetric layer 7** attacks, and other attacks targeting applications. It leverages **Google’s global network and distributed infrastructure** to detect and absorb attacks and to filter traffic using user-configurable **security policies**.

**Managed Protection Plus is now called Cloud Armor Enterprise.** The source (with “Managed Protection Plus”) describes a subscription that combines WAF and DDoS Protection with additional services. Today there are **two tiers**: **Standard** and **Enterprise**. Enterprise comes in **Annual** (12-month commitment) or **Paygo** mode; both include Adaptive Protection, Google Threat Intelligence, advanced network DDoS protection, and WAF; **only Enterprise Annual** includes **DDoS bill protection** and **DDoS response support**.

| Capacity | Standard | Enterprise Paygo | Enterprise Annual |
| --- | --- | --- | --- |
| Security policies / WAF | ✔ | ✔ | ✔ |
| Adaptive Protection · Threat Intelligence · Advanced network DDoS | — | ✔ | ✔ |
| DDoS bill protection · DDoS response support | — | — | ✔ |

Note: the brief only verifies what **Enterprise** includes; that Standard does not include those advanced capabilities is a deduction (not verified in detail).

#### Criteria you can use to create Cloud Armor policies

🌐

#### IP

The expression matches requests coming from an **IP address**.

🍪

#### Cookie

Requests with a cookie that has a **specific value**.

🗺️

#### Region

Requests from a **specific region**.

🧭

#### Path

If the **URI** matches a **regular expression**.

🔑

#### Header

The **Base64-decoded** value of the `user-id` header contains a specific value.

💉

#### SQLi

A set of **preconfigured** expressions for **SQL injection** attacks.

“Block malicious IPs, a country, or SQLi/XSS patterns in front of the HTTP(S) load balancer” → **Cloud Armor** (policy attached to the backend service). “Absorb a volumetric DDoS” → Cloud Armor leveraging Google’s global network. “Protection against bills from DDoS spikes” → **Enterprise Annual**. Cloud Armor does **not** replace the VPC firewall: one filters at the edge/L7, the other per VM.

### When to use what

| Requirement in the question | Choose |
| --- | --- |
| Allow/deny ports and IPs between VMs in a VPC | VPC firewall rules / **Cloud NGFW Essentials policy** |
| Blocking by **FQDN** or **geolocation** | Cloud NGFW **Standard** |
| IDPS, antimalware, TLS inspection, URL filtering | Cloud NGFW **Enterprise** |
| Rules for the whole organization or folder | **Hierarchical** firewall policy |
| Prevent BigQuery/Storage data exfiltration | **VPC Service Controls** |
| Test a perimeter without blocking | **Dry run** |
| A common, centrally managed network for several projects | **Shared VPC** |
| Join two VPCs (even from another org) without overlap | **VPC Peering** |
| WAF and DDoS L3/L4/L7 at the edge | **Cloud Armor** |

### Self-assessment (PNE scenarios)

**A priority-100 VPC rule allows tcp:22 from 0.0.0.0/0, but SSH connections fail. No other VPC rule blocks it. Where do you look?**

In the **hierarchical firewall policies** (organization/folder) and the regional system ones: they are evaluated **before** VPC rules. A `deny` rule there takes precedence. Use **Firewall Insights** or **Connectivity Tests** to locate the blocking rule.
**You want to block outbound traffic to a specific domain (by name) without maintaining IP lists, and log the matches. What do you choose?**

**Cloud NGFW Standard**: it supports **FQDN** objects (and geolocation / threat intelligence). Essentials only uses IPs, ports, and protocols; Enterprise adds IDPS/TLS/URL, which aren’t needed here.
**An administrator with a valid role copies data from a bucket to a personal project. Firewall rules and IAM don’t prevent it. How do you mitigate it, and how do you test the change without affecting production?**

Create a **VPC Service Controls perimeter** (at the organization level) that includes the projects and services (Storage/BigQuery). Deploy it first in **dry run**, review the violation logs, adjust ingress/egress rules, and then enforce the perimeter.
**Two service perimeters must share data between one project in each. Which resource do you use?**

A **perimeter bridge**, which allows communication between projects/services in different perimeters. Modern alternative: **ingress and egress rules**.
**A central network team must manage subnets and firewall while three teams deploy VMs in their own projects using internal IPs of the same network. What design and which role?**

**Shared VPC**: one host project (enabled with `gcloud compute shared-vpc enable`) and three attached service projects. It requires `roles/compute.xpnAdmin`. A service project cannot be attached to two hosts.
**You need to connect your VPC with another organization’s, but both use 10.0.0.0/16. Does VPC Peering work?**

**No**: VPC Peering does not support overlapping subnets. You need to redesign the ranges (or use another connectivity option such as Private Service Connect or NAT).

Not verified: the exact priority of `default-allow-icmp` (source: 65535 vs. documentation: 65534), the “bridge between two projects” restriction, and the fine details of Cloud Armor Standard versus Enterprise. The firewall evaluation order was taken from the verified brief.

06

## Managed network services

CDN, service mesh, NAT, Network Connectivity Center, Network Service Tiers, and Service Directory: the pieces that complete the PNE exam objective “configure managed network services.”

**Corrections to the source.** The typographic quotes in the commands have been normalized (`“…”` → `"…"`), “VIP (Volatile IP)” has been corrected to **VIP = Virtual IP**, and minor typos were fixed (_perta_ → port, _habilitador_ → enabled, _Pâra_). The old load balancer names (“global or classic external HTTP(S)”) are shown with the current taxonomy: **global or classic external Application Load Balancer**.

🚀

#### Cloud CDN

Cache at Google’s edge, on top of an external Application LB.

🕸️

#### Cloud Service Mesh

Formerly Traffic Director: managed control plane for application networking.

🚪

#### Cloud NAT

Managed outbound NAT for resources without an external IP.

🧭

#### Network Connectivity Center

Hub-and-spoke for hybrid and VPC-to-VPC connectivity.

🎚️

#### Network Service Tiers

Premium vs Standard for Internet traffic.

📒

#### Service Directory

A single registry to publish and discover services.

### Cloud CDN — Content Delivery Network

It uses **Google’s global edge network** to deliver content closer to users and speed up sites and applications. It works **together with the external Application Load Balancer** (global or classic): the load balancer provides the frontend ports and IPs that receive requests and the backends that respond. In Cloud CDN, backends are also called **origin servers**.

*Cloud CDN acts at the edge: a cache hit avoids the trip to the origin.*

#### Backend (origin) types

#### Instance groups

Compute Engine MIGs / unmanaged groups.

#### Zonal NEGs

Zonal network endpoint groups.

#### Serverless NEGs

One or more App Engine, Cloud Run, or Cloud Functions services (today _Cloud Run functions_).

#### Internet NEGs

External backends: on-premises or other-cloud content.

#### Cloud Storage buckets

Static content served by the LB.

**Internet NEGs** (external backends) are only supported with the **external Application LB**. If the question says “content hosted on-premises or in another cloud and I want Google’s CDN” → Internet NEG + external Application LB + Cloud CDN.

#### Improving the cache hit ratio

**Cache static content**use the `Cache-Control` header

**Don’t cache user-specific content**keep personalized content out

**Custom cache keys**avoid fragmenting the cache unnecessarily

**Omit / include**any combination of protocol, host, and query string

-   **Default TTL: 3600 s (1 hour).**
-   To **prevent Cloud CDN from caching** content from a Cloud Storage bucket: set `cache-control:private` and **disable signed URLs**.

#### Cache invalidation

A cached object stays until it expires or is evicted to make room for new content. If it must be removed sooner, you make an **invalidation request**: the cache ignores that object or set of objects. There are three types:

| Scope | Command |
| --- | --- |
| A single file | `gcloud compute url-maps invalidate-cdn-cache <lb-name> --path "/my-path/file.jpg"` |
| An entire directory | `gcloud compute url-maps invalidate-cdn-cache <lb-name> --path "/my-path/*"` |
| Everything | `gcloud compute url-maps invalidate-cdn-cache <lb-name> --path "/*"` |

#### Compression

-   Cloud CDN offers **dynamic compression** for origins that cannot compress their responses. Best practice: **compress at the origin** to reduce cache fill costs.
-   If responses should be compressed and aren’t, check the web server: some **disable compression** on requests with a `Via` header (indicating a proxy forwarded the request, as the external Application LB does). You must override that default.

Example in **nginx** (`nginx.conf`, inside the `http` section):

\# Habilita la compresión, incluidas las solicitudes enviadas por un proxy (p. ej. el Application LB externo)
gzip\_proxied any;
\# Agrega un encabezado Vary: Accept-Encoding a las respuestas
gzip\_vary on;

extension Backend cache modes: `CACHE_ALL_STATIC` (default), `USE_ORIGIN_HEADERS`, and `FORCE_CACHE_ALL`; it also supports signed URLs and cookies for protected content. Not verified in the MCP: general knowledge.

### Traffic Director → Cloud Service Mesh

updated Anthos Service Mesh and Traffic Director **converged into Cloud Service Mesh**. The Traffic Director architecture is the global, multi-tenant managed control plane. The old managed `ISTIOD` control plane and the in-cluster one on GKE are **deprecated as of Sep 28, 2026**: migrate to the `TRAFFIC_DIRECTOR` implementation.

It is a **managed control plane for application networking**. It lets you deliver **global, highly available** services with advanced application networking capabilities, such as **traffic management** and **observability**. It helps solve the challenges of a modern service-based deployment and supports the **service mesh** (e.g., running microservices on a global mesh) and other deployment patterns.

🧠

#### Control plane

Managed by Google, global; you don’t operate the control plane.

🔀

#### Traffic management

Advanced routing between services in the mesh.

👁️

#### Observability

Visibility into traffic between microservices.

extension Data plane proxies (Envoy as a sidecar or _proxyless_ gRPC) receive their configuration through the xDS API from the control plane; Traffic Director uses the `INTERNAL_SELF_MANAGED` load balancing scheme. Not verified in the MCP.

### Cloud NAT

A **managed, distributed, software-defined** network address translation service. It lets resources **without an external IP** create **outbound connections** to the Internet. It supports **TCP, UDP, and ICMP**.

*Outbound-only NAT; traffic to Google API IPs is not translated.*

#### Resources it covers (outbound connectivity)

-   **GCE instances without an external IP**: updates, patches, configuration management…
-   **Private GKE clusters**.
-   **Cloud Run**, **Cloud Functions**, and **App Engine (standard environment)**, through **Serverless VPC Access**.

#### How it works and benefits

-   No bottlenecks (_chokepoints_): it **does not depend on a single physical device**; it is highly reliable, efficient, and scalable.
-   **Scales with the size of the network** without adding or managing another NAT gateway.
-   Reduces the need for public IPs per VM, including **autoscaled MIGs**; it automatically scales the number of NAT IPs it uses.
-   The NAT gateway is configured on a **Cloud Router**, which provides the **control plane** and holds the NAT parameters.
-   **Outbound NAT** only (_outbound_). There is **no inbound NAT**: hosts outside the VPC cannot directly reach private instances, which remain isolated.

#### IP allocation for NAT

#### Manual

You reserve the addresses: useful if the other party filters by source IP (allow NAT addresses on the receiving side).

#### Automatic

NAT IPs are allocated and scaled automatically based on the number of instances.

On a public NAT gateway with **manual** allocation, when you reduce NAT IPs you can choose:

-   **Remove** the manually assigned IP: established NAT connections are **interrupted immediately**.
-   **Drain** the IP manually: existing connections end normally before it is removed.

#### Cloud NAT + Private Google Access

**Never performs NAT**on traffic to the external IPs of Google APIs and services: it is routed internally

**Automatic activation**when you apply a gateway to a subnet range, Google enables Private Google Access on that range

**Cannot be disabled**while a gateway provides NAT for that range

#### Cloud NAT Logs

Cloud NAT network telemetry. You enable it when you **create** the gateway or by **editing** an existing one.

-   Logs are generated when a **connection is created** using NAT and when a **packet is dropped because no port is available**.
-   They let you log NAT **connections and/or errors**; they contain **only TCP and UDP traffic**.
-   Log rate threshold: a maximum of **50–100 entries per second, per vCPU**.
-   Only **two types** are sent to Cloud Logging: Translation logs Error logs
-   In **Logs Explorer**: filter by the **Cloud NAT Gateway** resource and, optionally, by region or specific gateway.

\# Ampliación (no verificado en el MCP): crear pasarela NAT con registros de errores
gcloud compute routers nats create my-nat --router=my-router --region=europe-west1 \\
  --auto-allocate-nat-external-ips --nat-all-subnet-ip-ranges \\
  --enable-logging --log-filter=ERRORS\_ONLY

“A VM without an external IP needs to download patches” → **Cloud NAT**. “Someone on the Internet must initiate the connection to the VM” → Cloud NAT does **not** work (there is no inbound NAT): use a load balancer, external IP, or protocol forwarding. “Drops due to no port available” → check the **Error logs** (port exhaustion); extension remedies: more NAT IPs, more minimum ports per VM, or dynamic port allocation.

### Network Connectivity Center (NCC)

A connectivity product with a **hub-and-spoke** architecture to manage hybrid connectivity from a centralized, logical platform. Each connectivity resource is a **spoke**; each spoke attaches to a **hub**, the central management resource. It enables **site-to-site data transfer**.

*Hub-and-spoke: VPC↔VPC, site-to-cloud, and site-to-site connectivity (site-to-site data transfer over Google’s network).*

updated The source says “two types of spokes.” Today NCC has: **VPC spokes**, **producer VPC spokes**, **NCC Gateway spokes** (security service insertion, e.g., third-party SSE), and **hybrid spokes** (Interconnect VLAN attachments, HA VPN tunnels, router appliance VMs). The hub is a **global logical** resource. The source adds that “it only supports one of these two types, not both”: **not verified** against current documentation, so check it before treating it as valid.

#### Spoke types according to the source

#### VPC spokes

They connect multiple VPCs to each other, even if they are in projects of the same organization or of different organizations.

#### Hybrid spokes

-   **HA VPN** tunnels
-   Cloud Interconnect **VLAN** attachments
-   **Router appliance** spokes

#### What it enables

| Capacity | Description |
| --- | --- |
| **VPC ↔ VPC** | Connect multiple VPC networks (same or different project/organization). |
| **Site-to-cloud** | Connect an external network to a VPC through router appliance VMs. For on-premises ↔ Google Cloud, **no configuration is needed**: when you create a spoke, site-to-cloud connectivity is enabled automatically. |
| **Inter-VPC management** | Use router appliance VMs to manage connectivity between VPC networks. |
| **Site-to-site data transfer** | Use a Google Cloud VPC as a **WAN** to connect external networks, via Cloud VPN tunnels, Interconnect VLAN attachments, or router appliance VMs. |

-   **Routes installed by an NCC hub** are treated as **dynamic routes**.
-   **Router appliance**: install a third-party network virtual appliance (a Compute Engine instance) in GCP and exchange routes with **Cloud Router**.
-   It integrates with **Network Intelligence Center** to monitor, visualize, and test the connectivity of hub-and-spoke architectures (Google Cloud, on-premises, and other clouds).

#### Shared VPC with NCC

The **hub is created in the host project**. Best practice: assign the `networkconnectivity.googleapis.com/spokeAdmin` role to service project administrators.

#### Predefined roles

| Role | Description |
| --- | --- |
| Hub & Spoke Admin  
`roles/networkconnectivity.hubAdmin` | Full control over hub and spoke resources. |
| Hub & Spoke Viewer  
`roles/networkconnectivity.hubViewer` | Read-only access to hubs and spokes. |
| Spoke Admin  
`roles/networkconnectivity.spokeAdmin` | Full control over spokes and read-only access to hubs. |

Roles can be assigned at the project level.

**NCC does not support:** **IPv6** addressing; **BGP communities**; **legacy VPC networks**; **classic Cloud VPN tunnels**. In addition, site-to-site data transfer is **only available in supported regions**.

### Network Service Tiers

They let you choose different network quality levels for **outbound Internet traffic**, optimizing performance or cost: **Premium** or **Standard** (described as “new” in the source; today it is an established tier).

**Premium**Google’s global network · > 100 PoPs · global SLA

**Standard**lower cost · ISP · regional LB

| Criterion | Premium default | Standard |
| --- | --- | --- |
| Traffic path | Within **Google’s global network**, entering/exiting through the **PoP closest** to the user; high-performance routing. | Delivered by **ISP networks** instead of Google’s network; traffic spends little time on Google’s network. |
| Quality | A well-provisioned, low-latency, highly reliable network; global private fiber with **more than 100 PoPs**. Unique to Google Cloud. | Comparable to that of other public cloud providers; lower than Premium. |
| Price | Based on traffic **source and destination**. | Lower; based on the **source** (_source-based_). |
| SLA | Offers a **global SLA**. | **No global SLA**. |
| Load balancing / CDN | **Global load balancer**, Cloud CDN. | Load balancer **limited to regional** (one VIP per region). |
| Priority | **Performance** is the main consideration. | **Cost** is the main consideration. |

#### Decision tree

**What does the project prioritize?**global performance vs cost

**Performance / global SLA / global LB / CDN**→ Premium

**Lowest cost, users in a single region, regional LB**→ Standard

The **Premium tier is the project-level default**; you change it on the _Network Service Tiers_ page in the console. The tier can also be set per resource (e.g., per external IP).

\# Ampliación (no verificado en el MCP): nivel por defecto del proyecto y de una IP
gcloud compute project-info update --default-network-tier=STANDARD
gcloud compute addresses create my-ip --region=europe-west1 --network-tier=STANDARD

“Minimize egress traffic cost; users don’t need global performance” → **Standard**. “Global HTTP(S) load balancer with a single anycast IP, global SLA” → **Premium**. Standard only allows regional load balancing (per the source); extension LB capabilities per tier have expanded over time: check them in the current documentation.

### Service Directory

A **single** place to **publish, discover, and connect** to services consistently and reliably, **regardless of the environment**. It supports services on **GCP, multicloud, and on-premises** and scales to **thousands of services and endpoints for a single project**.

📣

#### Publish

Register services and their endpoints.

🔍

#### Discover

Query a central registry, no matter where the service lives.

🔌

#### Connect

Consistent resolution across GCP, multicloud, and on-prem.

extension Resource model: **namespace → service → endpoint** (with metadata), queryable via API or DNS (Cloud DNS zones backed by Service Directory). Not verified in the MCP.

### When to use which?

| Requirement in the question | Service | Key point |
| --- | --- | --- |
| Accelerate global static content, reduce origin load | Cloud CDN + external Application LB | Cache keys, `Cache-Control`, invalidation |
| On-premises/other-cloud origin behind CDN | Internet NEG + external Application LB | External Application LB only |
| Microservices mesh with managed traffic control | Cloud Service Mesh (formerly Traffic Director) | Global managed control plane |
| VMs without an external IP that need to reach the Internet | Cloud NAT (on top of Cloud Router) | Outbound only; TCP/UDP/ICMP |
| Many VPCs and sites with centralized routing | Network Connectivity Center | Hub and spokes; no IPv6 or BGP communities |
| Transit between sites using Google’s network | NCC site-to-site data transfer | Supported regions only |
| Global performance and global SLA / lowest cost | Premium Tier / Standard Tier | Premium by default |
| Multi-environment service registration and discovery | Service Directory | Thousands of endpoints per project |

### Self-assessment (network engineering scenarios)

**A VM without an external IP in a subnet with Cloud NAT intermittently loses outbound packets at peak hours. Where do you look and what do you suspect?**

Enable/check the **Error**\-type **Cloud NAT logs** in Logs Explorer (Cloud NAT Gateway resource): packets are dropped when **no port is available**. Suspect port/NAT IP exhaustion; with automatic allocation the number of IPs scales, with manual you must add IPs. (extension also adjust minimum ports per VM or use dynamic port allocation.)
**A partner only allows traffic from known IPs, and your private VMs go out through Cloud NAT with automatic IPs. What do you change?**

Switch to **manual NAT IP allocation** with reserved external addresses and give them to the partner. If you later remove an IP, connections are cut instantly unless you **drain** it first.
**The content of your backend in a bucket is still served from cache after you update it, and you can’t wait for the TTL (3600 s). What do you do?**

Issue a **cache invalidation** on the url-map: `gcloud compute url-maps invalidate-cdn-cache <lb> --path "/ruta/archivo"` (or `/ruta/*` / `/*`). Going forward, use appropriate `Cache-Control` or custom cache keys.
**Your company has three VPCs in different organizations, two interconnects, and one HA VPN, and wants centralized route exchange. What do you design and which limitations would you check?**

A **Network Connectivity Center hub** with **VPC spokes** for the VPCs and **hybrid spokes** for the VLAN attachments and HA VPN tunnels. Check that you don’t use **IPv6**, **BGP communities**, **classic VPN**, or legacy networks (not supported) and that site-to-site is in a **supported region**. Hub routes are treated as dynamic. If the hub lives in a Shared VPC, create it in the **host project**.
**A global application needs low latency and a global SLA; another low-cost internal application lives in a single region. Which network tier do you assign to each?**

The first: **Premium** (Google’s global network, global load balancer, global SLA). The second: **Standard** (lower cost, ISP routing, regional LB).
**You want to migrate your ISTIOD-managed mesh on GKE. Which control plane do you use?**

You want to migrate your `ISTIOD`\-managed mesh on GKE. Which control plane do you use?

The **TRAFFIC\_DIRECTOR** implementation of **Cloud Service Mesh**: the old managed `ISTIOD` control plane and the in-cluster one are deprecated as of Sep 28, 2026.

07

## Network Intelligence Center, monitoring, and troubleshooting

The tools to view, test, and diagnose the Google Cloud network before and after it fails. It is the core of objective 5 of the PNE exam (manage, monitor, and troubleshoot networks).

Corrections to the source: the original announces “6 features” but describes **5** (Network Topology, Connectivity Tests, Firewall Insights, Performance Dashboard, Network Analyzer); the 5 are covered here. “Overly permissive _role_ insights” is actually _rule_ insights (rules, not roles). Minor typos were fixed (“pro” → “por”, “revisado” → “revisando”).

### Network Intelligence Center (NIC)

A single console to provide **visibility**, **audit**, **monitor**, and **troubleshoot** the GCP network, with the goal of **preventing outages and performance problems before they happen**.

*The five NIC modules described in the source and how they relate to the analyzed network.*

🗺️

#### Network Topology

A view of the network as a **graph**. Useful for exploring configurations and resolving incidents quickly.

-   Select _network entities_ and filter
-   Communication lines with **bandwidth** info
-   Expand/collapse hierarchies
-   Select **time ranges**

Limit It does not show traffic to/from some managed services: App Engine Memcache, Filestore, Memorystore, Cloud SQL, and partner and marketplace solutions.

🧪

#### Connectivity Tests

Diagnoses connectivity problems **within Google Cloud** or between Google Cloud and an **external IP** (on-premises or another cloud). It helps **isolate whether the issue is in Google Cloud or outside it**.

-   It is the tool used by Google Cloud support teams
-   Example from the source: you can’t log in to a Compute Engine Linux VM

upd It simulates a packet’s path and, on supported paths, also verifies the data plane.

🔥

#### Firewall Insights

Reports on the **usage** of firewall rules and their impact on the VPC. It exposes misconfigurations and identifies rules that could be stricter.

-   Identify rule misconfigurations
-   Identify security attacks
-   Optimize rules and strengthen security boundaries

⏱️

#### Performance Dashboard

**Real-time** metrics of **latency** and **dropped packets** between **zones** where there are VMs. It lets you see where packets are being lost and whether the problem is the network.

-   _Workers_ on the **physical hosts** that run the VMs
-   They inject and receive **probe packets** over the same network as real traffic
-   They use no VM resources; VMs never see this traffic

🔬

#### Network Analyzer

-   Automatically monitors the VPC config and detects errors and **suboptimal** configurations
-   Gives insights into topologies, firewalls, routes, dependencies, and connectivity to services/applications
-   Identifies failures, gives the **root cause**, and suggests fixes
-   Runs **continuously**, triggered by real-time configuration changes

📊

#### Cloud Monitoring

With Google Cloud's monitoring tool you create **metrics and alerts** so you get notified of a failure (VPN, Interconnect, load balancers, flow logs…).

#### Firewall Insights: if no results appear

#### 1 · No logging

**Logging** was not enabled on the firewall rules; it is required.

#### 2 · Option turned off

"**Overly permissive rule insights**" must be enabled: it is **disabled by default**.

#### 3 · ICMP traffic

**ICMP traffic is not included** in the analysis: there will be no logs.

**Overly permissive rule insights**: detect _allow_ rules that are **unused**, _allow_ rules with **unused attributes**, and _allow_ rules whose attributes may be **defined too broadly**.

To see details you must enable **firewall rule logs**. If you want to avoid storage costs, you can **disable the metadata fields** when you expand the log details.

upd **VPC firewall rules** are in practice being replaced by **Cloud NGFW policies** (hierarchical, global/regional network). Firewall Insights remains the tool for detecting **shadowed rules** and overly permissive ones. Network Analyzer is now described as continuous detection of misconfigurations with root cause and recommendations.

### Network monitoring and troubleshooting

According to **DORA** (_DevOps Research and Assessment_; the source spells it out as "DevOps Resource and Assessment"), monitoring is "the process of collecting, analyzing, and using information to track applications and infrastructure to guide business decisions." It is a **key capability** because it gives insight into systems and work.

#### Layered troubleshooting flow extension

Diagnose from the bottom up and rule out layers with the right tool. The NIC tools come from the source; the layer order is a practical exam guide.

**1 · Is it Google Cloud or external?**Connectivity Test to/from the external IP. If the simulated path in GCP is correct, the fault is outside (on-prem / another cloud).

**2 · Physical layer / hybrid link**Status of VPN tunnels, VLAN attachments, and Interconnect; Cloud Router BGP sessions (alerts in Cloud Monitoring). Performance Dashboard for latency/loss between zones.

**3 · Addressing and routes**Correct subnet, non-overlapping ranges, route table, and _next hop_ (Network Analyzer and Connectivity Test point to the applied route).

**4 · Firewall**Ingress/egress rule that blocks (Connectivity Test names the rule). Firewall Insights + rule logs to see actual usage and shadowed or loose rules.

**5 · Network services: DNS, NAT, load balancer**Name resolution, Cloud NAT, _health check_ and backend status; load balancer logs.

**6 · Application and VM**Service listening on the port, guest OS/firewall, VM metrics and logs.

#### Symptom → tool

| Symptom / need | Tool | Why |
| --- | --- | --- |
| I can't log in (SSH) to a Linux VM | **Connectivity Test** | Shows whether a route or a firewall rule drops the packet. |
| Is the fault in Google Cloud or on-premises? | **Connectivity Test** | Isolates which side the issue is on. |
| I want to see how my resources connect and how much traffic flows | **Network Topology** | Graph with communication lines and bandwidth. |
| Packet loss or latency between zones | **Performance Dashboard** | Probes on the physical hosts; tells you whether it is a network problem. |
| Unused or overly broad firewall rules | **Firewall Insights** | Usage metrics and _overly permissive rule insights_. |
| Continuously detect misconfigurations and their root cause | **Network Analyzer** | Continuous analysis triggered by config changes. |
| Alert me when something fails | **Cloud Monitoring** (metrics and alerts) | Automatic notification. |

**Exam rules.** "Trouble connecting / isolate whether it is GCP or external" → **Connectivity Test**. "Packet loss / latency between zones" → **Performance Dashboard**. "Unused or overly permissive firewall rules" → **Firewall Insights** (with logging on!). "Misconfiguration automatically detected with a recommendation" → **Network Analyzer**. "Traffic from Cloud SQL, Memorystore, or Filestore doesn't appear" → it is a **Network Topology limitation**, not a network fault.

### When to use what

| I need… | Use | Keep in mind |
| --- | --- | --- |
| A one-off, on-demand test of a path | Connectivity Tests | Simulation; also covers external destinations. |
| Permanent monitoring of the configuration | Network Analyzer | Runs on its own and suggests the fix. |
| Transport quality (latency/loss) | Performance Dashboard | Between zones with VMs; uses no VM resources. |
| Firewall hygiene | Firewall Insights | Requires logs and enabling overly permissive. |
| Global view and bandwidth | Network Topology | Doesn't show some managed services. |
| Alert the team | Cloud Monitoring | Metrics + alerting policies. |

### Self-assessment

**Administrators can't SSH into a Compute Engine Linux VM, and you don't know whether a rule, a route, or the corporate network is blocking it. What do you do first?**

Run a **Connectivity Test** (source: the administrator's IP or VM; destination: the VM; TCP/22). It shows at which hop or rule the packet is dropped and helps isolate whether the problem is in Google Cloud or outside (this is the source's own example).
**You enabled Firewall Insights and no results appear about permissive rules. List the three most likely causes.**

(1) The rules don't have **logging** enabled; (2) the **Overly permissive rule insights** option isn't enabled (off by default); (3) you are looking at **ICMP** traffic, which isn't included in the analysis.
**Users notice slowness between two VMs in different zones. You need to know whether the cause is Google's network or your application. Which module do you use?**

**Performance Dashboard**: it shows latency and packet loss between zones, measured with probes on the physical hosts, on the same network as real traffic. If the metrics are normal, the problem is probably in the application or the VM.
**You want to be alerted when a configuration change leaves a service without connectivity, with the cause and how to fix it. Which tool?**

**Network Analyzer**: it runs continuously, reacts to configuration changes in real time, identifies the root cause, and recommends a fix. Metric-based alerts (e.g., a tunnel down) are created with Cloud Monitoring.
**In Network Topology you don't see traffic between your cluster and Cloud SQL. Is it a network fault?**

Not necessarily: Network Topology **doesn't show traffic to or from some managed services** (App Engine Memcache, Filestore, Memorystore, Cloud SQL, and partner/marketplace solutions). Verify connectivity with a Connectivity Test.

08

## GKE networking

How GKE assigns IPs to nodes, pods, and services, how the control plane is protected, and what fails when addresses run out. A common PNE exam question.

Corrections to the source: the section "Create a cluster that uses a custom subnet" is **empty**; it is completed below and marked extension (not verified in this review against the official documentation). "pro nodo" → "por nodo" and "alías" → "alias" are fixed, and the format of the gcloud flags is unified. In the source, "--create-subnetwork name=my-subnet-1" is valid as is.

### VPC-native vs. route-based cluster

They differ in **how traffic is routed from one pod to another**: with **alias IPs** → **VPC-native**; with **Google Cloud routes** → **route-based**.

*VPC-native (secondary ranges + alias IPs) versus route-based (a /24 per node and one route per node).*

| Aspect | VPC-native alias IP | Route-based route-based |
| --- | --- | --- |
| Pod ↔ pod routing | Alias IPs | Google Cloud routes |
| Ranges | One range for pods and **another** for services (subnet secondary ranges) | **A single** range for pods and services |
| Pod IPs per node | Configurable (_max pods per node_) | Each node is assigned a **/24** for its pods |
| Configuration | More **adjustable** and flexible | More rigid |
| How to recognize it | Alias IP ranges in the subnet | Route `next hop` = name of a cluster node |

**Exam rule.** "Secondary ranges / alias IPs / configurable max pods per node" → **VPC-native**. "The route's _next hop_ is a cluster node" → **route-based**. To configure "max pods per node" you need **VPC-native**. extension New clusters are created VPC-native by default and it is the recommended model.

### IP ranges with control plane access

Applies to two different cases: creating a cluster with an **automatic** subnet or with a **custom** subnet.

#### Case 1 · GKE creates the subnet automatically

🌐

#### Node subnet

With **Private Google Access** enabled.

🧩

#### Two secondary ranges

One for **pods** and one for **services**.

🎛️

#### Control plane range

An internal IP range (_optional in Autopilot_). It is **permanent** and must be **unique in the VPC**.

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

`--enable-master-authorized-networks` restricts access to the **public endpoint** to the authorized ranges. Only these will have access to the control plane:

**Primary range**of the new subnet (nodes)

**Secondary range**used for pods

**Authorized ranges**(e.g., 203.0.113.0/29)

#### Case 2 · Custom subnet extension

The source leaves this section empty. General idea (not verified in this review): you first create the subnet with its **secondary ranges** (pods and services) and specify them when creating the cluster; the `--master-ipv4-cidr` range is still required for the control plane, unique in the VPC, and Private Google Access must be enabled on the subnet if the nodes are private.

\# Ampliación (no verificada): clúster VPC-native en subred existente
gcloud container clusters create my-cluster \\
  --enable-ip-alias \\
  --network my-vpc --subnetwork my-subnet \\
  --cluster-secondary-range-name pods-range \\
  --services-secondary-range-name services-range \\
  --enable-private-nodes --master-ipv4-cidr 172.16.0.16/28

### GKE and Cloud Armor

To protect an application deployed on GKE with Cloud Armor, when choosing the **target** you must indicate that it is a **GKE Ingress**. Then you create a **BackendConfig** object that references the policy:

apiVersion: cloud.google.com/v1
kind: BackendConfig
metadata:
  name: my-backendconfig
spec:
  securityPolicy:
    name: "cloud-armor-policy-name"

extension The BackendConfig is attached to the Service through the `cloud.google.com/backend-config` annotation; the GKE external Ingress creates an Application Load Balancer, which is where Cloud Armor is applied.

upd Cloud Armor now has two tiers: **Standard** and **Enterprise** (formerly "Managed Protection Plus"; Annual and Paygo options).

### Max pods per node (GKE Standard)

This value determines the **size of the IP address ranges assigned to nodes**. Pods on a node receive addresses from that node's CIDR range. GKE uses this number to decide whether there is capacity to schedule a pod, and it counts only the pods assigned to the node that have not yet terminated.

#### VPC-native only

You can only configure max pods per node on VPC-native clusters.

#### Address limit

Node creation is limited by the number of addresses available in the pod range.

#### System pods

When you lower the maximum, it counts workload pods **and system pods**.

-   It is set when you **create the cluster** or a **node pool**; it **can't be changed** afterward.
-   If you run out of pod IPs, you can add extra ranges with **multiple non-contiguous pod CIDRs**.
-   In `gcloud`: `--default-max-pods-per-node`. **Maximum 256**; if omitted, the default is **110**.

| Max pods per node | Pod CIDR reserved per node extension |
| --- | --- |
| 8 | /28 |
| 16 | /27 |
| 32 | /26 |
| 64 | /25 |
| 110 (default) | /24 |
| 256 | /23 |

Rule of thumb not verified in this review: GKE reserves roughly **double** the addresses of the max pods to ease pod churn. Source reference: the "flexible-pod-cidr" documentation (CIDR ranges for clusters) at cloud.google.com/kubernetes-engine.

Sizing: max nodes ≈ pod range size ÷ CIDR per node. Lowering pods per node allows **more nodes** with the same range, but leaves fewer pods per node (remember the system pods).

### Troubleshooting GKE

⏳

#### VPC-native cluster stuck in "provisioning"

If the cluster stays in the provisioning state for a long time, the cause is that **there aren't enough IP addresses in the pod range**.

-   Check the size of the secondary pod range and the max pods per node
-   Expand with additional non-contiguous pod CIDRs

🛡️

#### Security breach: limit communication between pods

You must configure a **network policy (NetworkPolicy)** on the GKE cluster.

-   extension Requires network policy enforcement (Calico) or Dataplane V2 to be enabled

### When to use what

| Need | Choose |
| --- | --- |
| Separate ranges for pods and services, and adjustable pods per node | **VPC-native** cluster (alias IP) |
| Restrict who can reach the control plane's public endpoint | `--enable-master-authorized-networks` + `--master-authorized-networks` |
| Nodes without public IPs, control plane with an internal range | `--enable-private-nodes` + `--master-ipv4-cidr` |
| Apply Cloud Armor to a GKE service | **Ingress** + **BackendConfig** (`securityPolicy`) |
| Isolate pods after a security incident | **NetworkPolicy** |
| More nodes with the same pod range | Lower `--default-max-pods-per-node` (at creation) or add non-contiguous pod CIDRs |

**Pitfalls.** (1) Max pods per node: **can't be changed** after the cluster/node pool is created; default **110**, max **256**. (2) The control plane range is **permanent and unique** in the VPC. (3) Cluster stuck in provisioning = **missing pod IPs**. (4) Route-based: **/24 per node** and a single range for pods+services.

### Self-assessment

**When you create a VPC-native cluster, it stays in "provisioning" for a long time. What is the most likely cause, and how do you mitigate it?**

There are **not enough IPs in the pod address range**. Mitigation: use a larger pod range, reduce the max pods per node at creation, or add extra pod ranges using multiple non-contiguous pod CIDRs.
**A node pool was created with the default max pods per node and now you want to lower it. Can you change it?**

No: the value **can't be changed** after the cluster or node pool is created. You would have to create a new node pool with the desired value (`--default-max-pods-per-node`; default 110, maximum 256). It is also only configurable on VPC-native clusters.
**You have to protect an application on GKE with Cloud Armor. Which resources do you create?**

The Cloud Armor policy with the **GKE Ingress** target type and a **BackendConfig** object with `spec.securityPolicy.name` pointing to the policy.
**Because of a security breach, you must stop pods from communicating freely with each other. What do you configure?**

A **network policy (NetworkPolicy)** on the GKE cluster to limit communication between pods.
**When you list the VPC routes you see routes whose next hop is the name of several nodes in a GKE cluster. What type of cluster is it, and what does that imply for the pods?**

When you list the VPC routes you see routes whose _next hop_ is the name of several nodes in a GKE cluster. What type of cluster is it, and what does that imply for the pods?

It is a **route-based** cluster: each node gets a **/24** range for its pods and the cluster uses a single range for pods and services. A VPC-native cluster would use alias IPs, with one range for pods and another for services.
**Your private cluster must be manageable from the office (203.0.113.0/29) but not from the internet. What do you do?**

Enable **control plane authorized networks**: `gcloud container clusters update … --enable-master-authorized-networks --master-authorized-networks 203.0.113.0/29`. Only the subnet's primary range, the secondary pod range, and the authorized ranges will have access to the control plane.

09

## Appendix: legacy networks, observability, and vocabulary

Loose pieces that the exam uses as distractors or as troubleshooting detail: legacy networks, IP forwarding, logs, health check ranges, signed URLs, Golden Signals, and the acronym glossary.

**Corrections to the source:** "PerKit" → **PerfKit** Benchmarker, "Jija2" → **Jinja2**, "dónd ey" → "dónde y", "par ayudar" → "para ayudar", "habilita" → "habilitar", and the extra space in "los backends". The empty vocabulary definitions (MTU, WAN, SD-WAN, BGP, TLS, PoP) are completed below and marked extension.

### Legacy networks

**Deprecated:** they can no longer be created and many new Google Cloud features don't support them. Best practice: use **VPC networks**. (Not verified against official documentation in this guide: treat as general knowledge, "don't create new networks of this type.")

| Aspect | Legacy network ❌ | VPC network ✅ |
| --- | --- | --- |
| Creation | Can no longer be created | Can be created |
| IP range | A single global range, not divisible into subnets | Divided into subnets |
| Subnets | No regional subnets | Zero or more subnets in each region |
| Network tools | Some features unavailable | All Google Cloud network tools |

If the question describes a network with **a single global range and no subnets** and asks to use modern features → **migrate to a VPC** (there is no "create another legacy" option).

### IP forwarding

🔀

#### Default: disabled

The VM drops packets whose source/destination isn't its own IP.

⚙️

#### Instance level

Set per VM; according to the source it can be enabled after creation by editing its properties.

🧭

#### Typical use

extension Network appliances (NVA, firewall, router) acting as the next hop of a route.

\# ampliación: habilitar al crear la VM
gcloud compute instances create nva-1 --zone=europe-west1-b --can-ip-forward

**Not verified:** the official documentation indicates that `canIpForward` is normally set at **creation**; the source says it can be edited afterward. Check the current behavior before treating it as valid in an exam or in production.

### Cloud Audit Logs and Cloud Logging

**Cloud Audit Logs**: visibility into **who did what, when, and where** for all user activity in GCP. It integrates with popular SIEM tools.

#### Cloud Logging log categories

☁️

#### Platform Logs

Platform logs: written by Google Cloud services.

🧱

#### Component Logs

Like platform logs, but generated by Google software components running on your systems.

🔐

#### Security Logs

They answer "who did what, where, and when?"

-   Cloud Audit Logs
-   Access Transparency

✍️

#### User-written Logs

Written by your applications and services.

-   Ops Agent / Agent Log
-   Cloud Logging API
-   Cloud Logging and client libraries

🌍

#### Multicloud & Hybrid-cloud logs

Logs from other cloud providers and hybrid clouds.

### Health checks

For them to work you must create an **ingress (allow)** firewall rule that lets traffic from Google's probe systems reach the backends. Without it, the backends are marked **unhealthy**.

| Probe source ranges |
| --- |
| `35.191.0.0/16` |
| `130.211.0.0/22` |
| `209.85.152.0/22` |
| `209.85.204.0/22` |

*Without the ingress rule, the backends show as unhealthy even if the application works.*

**Not verified:** the source's list groups the 4 ranges. Depending on the load balancer type, Google documents different subsets (e.g., `35.191.0.0/16` and `130.211.0.0/22` for most; the `209.85.*` ranges for external passthrough). Confirm the exact range for your load balancer in the current documentation.

### Create a signed URL for a bucket

**1 · Create a signed request key**The bucket must have Cloud CDN access enabled (backend bucket).

**2 · Add the key**Associate the created key with the bucket.

**3 · Grant permissions to the Cloud CDN service account\***Role: `objectViewer`.

**4 · Generate the signed URL**Only with gcloud (not available in the console): `gcloud compute sign-url`.

\# ampliación: ejemplo orientativo de los 4 pasos (sustituye valores)
head -c 16 /dev/urandom | base64 | tr +/ -\_ | tr -d '\\n' > key.txt
gcloud compute backend-buckets add-signed-url-key BACKEND\_BUCKET --key-name=KEY --key-file=key.txt
gcloud storage buckets add-iam-policy-binding gs://BUCKET \\
  --member=serviceAccount:service-PROJECT\_NUMBER@cloud-cdn-fill.iam.gserviceaccount.com \\
  --role=roles/storage.objectViewer
gcloud compute sign-url "https://DOMINIO/objeto" --key-name=KEY --key-file=key.txt --expires-in=30m

\*The Cloud CDN service account **doesn't appear** in the project's list of service accounts: it is owned by Cloud CDN, not by the project. Reference: [cloud.google.com/cdn/docs/using-signed-urls](https://cloud.google.com/cdn/docs/using-signed-urls). The command example is an extension and is not verified against the current CLI version.

### PerfKit Benchmarker

📊

#### PerfKit Benchmarker

**Open-source tool created by Google** that makes network performance tasks and tests (benchmarks) easier and faster. See its documentation and the one on **best practices for VPC network design**.

### Observability signals: Four Golden Signals

Four signals that measure the **performance and reliability** of systems.

⏱️

#### Latency

How long a part of the system takes to return a result. It directly affects user experience; a change can indicate emerging problems or measure improvements.

**How it is measured:**

-   Page load latency
-   No. of requests waiting for a thread
-   Query duration
-   Time to first response
-   Time to finish returning data

🚦

#### Traffic

How many requests reach the system. Historical trends help with **capacity planning** and computing infrastructure spend.

**How it is measured:**

-   HTTP/S requests
-   Static vs. dynamic
-   Network I/Os
-   Concurrent sessions
-   Transactions and retries per second
-   Active requests and connections
-   IOPS written/read

📈

#### Saturation

Current demand: how full the service is, focusing on the **most constrained resources**.

**How it is measured:**

-   % of memory, thread pool, cache, disk, and CPU
-   Disk and memory quota
-   Available connections
-   No. of users in the system

❌

#### Errors

Events that measure failures or other incidents: incorrect results or unwanted behavior. They can point to configuration or capacity problems, or **SLO violations**.

**How they are measured:**

-   Incorrect responses or content
-   HTTP 400/500 codes
-   Failed requests, exceptions, stack traces
-   Servers failing health checks
-   Dropped connections

| Symptom in the question | Signal | Example network metric |
| --- | --- | --- |
| "Pages take longer to load" | Latency | Time to first response |
| "Plan capacity / cost" | Traffic | Requests/s, active connections |
| "Nearly out of resources / quota" | Saturation | % CPU, available connections |
| "5xx errors rise / health checks fail" | Errors | 500 codes, failed requests |

Memorize **L-T-S-E**: Latency, Traffic, Saturation, Errors. Failed health checks count as **errors**; the % usage of a constrained resource is **saturation**.

### Vocabulary (visual glossary)

📏

#### MTU

**Maximum Transmission Unit**.

extension Maximum packet size without fragmentation; in a VPC the default value is 1460 bytes and it is configurable.

📄

#### TFTP

**Trivial File Transfer Protocol**: a basic version of FTP for transferring small files. It uses **UDP port 69**. In Google Cloud it is used behind a **network load balancer**.

🌐

#### WAN

**Wide Area Network**.

extension A network that connects geographically distant sites (e.g., on-prem ↔ cloud).

🛰️

#### SD-WAN

**Software-Defined Wide Area Network**.

extension Software-managed WAN that chooses the best link; in GCP it integrates, e.g., with NCC router appliances.

🧭

#### BGP

**Border Gateway Protocol**.

extension Dynamic routing protocol that Cloud Router uses to exchange routes with Interconnect and VPN.

🔒

#### TLS

**Transport Layer Security**.

extension Transport encryption; proxy load balancers can terminate it (SSL offload).

📍

#### PoP

**Point of Presence**.

extension Google's point of presence at the edge where it connects with providers and ISPs (peering, Interconnect, CDN).

🧩

#### Deployment Manager

GCP service for automating infrastructure deployment through code. Templates with **Jinja2** and **Python**.

updated Support discontinued on Apr 1, 2026; replaced by **Infrastructure Manager** (Terraform).

Deployment Manager: data from the sister guide (PCA), verified there; not re-verified for this PNE guide. In new network IaC exercises, use **Terraform / Infrastructure Manager**.

### When to use what

| Need | Choose |
| --- | --- |
| Who did what, when, and where | Cloud Audit Logs (Security Logs) |
| Your app's logs on a VM | Ops Agent (User-written Logs) |
| "Unhealthy" backends after creating the load balancer | Ingress allow firewall rule for probe ranges |
| Temporary access to private content via CDN | Signed URL (`gcloud compute sign-url`) |
| Measure network performance in a repeatable way | PerfKit Benchmarker |
| A VM must route third-party traffic (appliance) | IP forwarding on the instance |
| Network without subnets, one global range | Legacy: migrate to VPC |

### Self-assessment

**You just created a load balancer and all backends show as unhealthy, but the app responds fine over its internal IP. What do you check first?**

That an **ingress (allow)** firewall rule exists for Google's probe ranges (`35.191.0.0/16`, `130.211.0.0/22`; and the `209.85.*` ranges depending on the load balancer type) to the health check port. Without it, the probes don't get through.
**A VM acts as a firewall appliance and is the next hop of a route, but it drops transit traffic. What is missing?**

Enable **IP forwarding** on the instance (disabled by default; set at the VM level). Without it, the VM drops packets that aren't for its own IP.
**A customer has a legacy network with a single global range and wants to segment by region. Is it possible?**

No: legacy networks don't support regional subnets and can no longer be created. You must migrate to a **VPC network**, which supports zero or more subnets per region.
**When generating a signed URL for a backend bucket you get a 403 even though the signature is correct. Which step of the procedure is probably missing?**

Grant the **Cloud CDN service account** the `objectViewer` role on the bucket. That account is owned by Cloud CDN and doesn't appear in the project's list of service accounts, so you must grant it by its identifier.
**Users report slowness and you see that health checks fail on several servers and 5xx errors rise. Which Golden Signals does this indicate?**

**Errors** (5xx, servers failing health checks) and, as a consequence, probably **latency**. Also check **saturation** (CPU, available connections) as the root cause.
**You need to generate a signed URL from the Google Cloud console. How?**

You can't: only with `gcloud compute sign-url` (or libraries/your own signing). The console doesn't offer this option.

10

## Final cheat sheet: quick network decisions

Last-minute review: question keywords → network decision.

### Keywords → service

| If the prompt says… | Think of… | Ch. |
| --- | --- | --- |
| Resolve on-prem names from the VPC | Cloud DNS forwarding zone | 02 |
| Resolve VPC names from on-prem | Inbound DNS server policy | 02 |
| Several VPCs must query the same on-prem servers | DNS peering zone (no transitive forwarding) | 02 |
| Same name, different answer inside and outside | Split horizon DNS | 02 |
| Global HTTP/S with a single anycast IP and URL map | Global external Application Load Balancer | 03 |
| TCP with edge termination and SSL offload | Proxy Network Load Balancer | 03 |
| Preserve source IP, UDP, or non-TCP protocols | Passthrough Network Load Balancer | 03 |
| The same session always goes to the same backend | Session affinity (cookie / client IP) | 03 |
| High bandwidth and predictable latency to on-prem | Dedicated Interconnect | 04 |
| No presence in a Google colocation facility | Partner Interconnect (L2 or L3) | 04 |
| IPsec encryption over the internet with a 99.99% SLA | HA VPN (2 tunnels/interface) | 04 |
| Dynamic routes between VPC and on-prem | Cloud Router (BGP) | 04 |
| Filtering by FQDN, geolocation, or threats | Cloud NGFW Standard | 05 |
| Intrusion prevention, URL filtering, TLS inspection | Cloud NGFW Enterprise | 05 |
| Only detect threats (no blocking) | Cloud IDS | 01 |
| Prevent exfiltration from managed services | VPC Service Controls | 05 |
| WAF and DDoS mitigation at the edge | Cloud Armor (Enterprise for advanced protection) | 05 |
| VMs without a public IP with outbound internet access | Cloud NAT | 06 |
| Connect many VPCs and sites in hub-and-spoke | Network Connectivity Center | 06 |
| Cache static content close to the user | Cloud CDN | 06 |
| Verify whether A reaches B and why not | Connectivity Tests (Network Intelligence Center) | 07 |
| Unused or overly permissive firewall rules | Firewall Insights | 07 |
| Pods with VPC-routable IPs | VPC-native GKE cluster (alias IP) | 08 |

### Layered diagnostic tree

**1 · Is there a route?**Connectivity Tests, route table, Cloud Router, and BGP advertisements

**2 · Does the firewall allow it?**Policies, implied rules, Firewall Insights, rule logging

**3 · Does the name resolve?**Zones, forwarding, peering, metadata 169.254.169.254

**4 · Is the backend healthy?**Health checks, load balancer logs, affinity, and capacity

**5 · Is it the network or the application?**Performance Dashboard, Monitoring, Trace, Golden Signals

### Golden rules

#### 🛡️ Security

-   Prefer firewall policies over VPC rules.
-   Secure tags instead of fixed IPs.
-   Test VPC-SC in dry run mode before enforcing.

#### 🧱 Availability

-   Two tunnels per interface in HA VPN.
-   Four connections for Interconnect's 99.99%.
-   Global load balancers to withstand regional failures.

#### 💰 Cost and performance

-   Premium Tier for the best global performance.
-   Cloud CDN to reduce egress and latency.
-   Size subnet, pod, and NAT IP ranges generously.

### Changes from the original notes

| Notes | Today |
| --- | --- |
| Cloud Armor Managed Protection Plus | Cloud Armor Enterprise (Annual or Paygo) |
| Traffic Director / Anthos Service Mesh | Cloud Service Mesh |
| VPC firewall rules | Cloud NGFW (Essentials, Standard, Enterprise) with hierarchical and network policies |
| HTTP(S) LB, TCP/SSL proxy, internal LB | Application, Proxy Network, and Passthrough Network Load Balancer |
| NCC with two spoke types | VPC spokes, producer VPC, NCC Gateway, and hybrid spokes |
| Affinity: client IP, generated cookie… | STRONG\_COOKIE\_AFFINITY is added; the classic load balancer supports only three options |
| Deployment Manager | Infrastructure Manager (Terraform) |

### Final self-assessment

**Two VPCs need to resolve names from an on-prem DNS connected only to the first. How?**

An authorized **forwarding** zone in the VPC that has the connection and a **peering** zone in the second one pointing to the first: Cloud DNS doesn't route transitively toward forwarding targets.
**You need 99.99% availability with Dedicated Interconnect in one region. What is the minimum you deploy?**

**Four connections** spread across two combinations of facility and edge availability domain within the same metro, with four VLAN attachments.
**The Partner Interconnect provider manages BGP for you. Which type is it, and what limitation does it have?**

**Layer 3**. You can pre-activate the attachment, but MED values aren't passed, so you can't prioritize routes with them.
**You want to block malware and filter full URLs on outbound VM traffic.**

**Cloud NGFW Enterprise** (IDPS, antimalware sandbox, URL filtering with TLS inspection). Cloud IDS alone only detects.
**An app behind a classic load balancer needs header-based affinity. Is it possible?**

No: the classic Application LB supports only **NONE, CLIENT\_IP, and GENERATED\_COOKIE**. Header-based affinity requires a modern global or regional Application LB.

### Sources and next steps

-   [Official PCNE exam guide](https://cloud.google.com/learn/certification/guides/cloud-network-engineer)
-   [Choosing a load balancer](https://docs.cloud.google.com/load-balancing/docs/choosing-load-balancer) · [Cloud NGFW](https://docs.cloud.google.com/firewall/docs/about-firewalls)
-   [Network Intelligence Center](https://docs.cloud.google.com/network-intelligence-center/docs/overview) · [Cloud Interconnect SLA](https://docs.cloud.google.com/network-connectivity/docs/interconnect/sla)
