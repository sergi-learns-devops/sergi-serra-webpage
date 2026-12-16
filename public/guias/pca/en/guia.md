# Visual guide · Google Cloud Professional Cloud Architect

PROFESSIONAL CLOUD ARCHITECT

# Visual Guide · Google Cloud Professional Cloud Architect

An up-to-date visual summary of the syllabus, built from your notes and cross-checked against the official Google Cloud documentation. Each chapter ends with exam-style scenario questions.

**2 h**duration

**50–60**multiple-choice / multiple-select questions

**2**case studies (20–30% of the exam)

**USD 200**registration fee

00

## The exam and how to use this guide

What the PCA tests today, which case studies exist, and how this guide is organized.

Exam facts cross-checked against the [official certification page](https://cloud.google.com/learn/certification/guides/professional-cloud-architect) (duration, format, fee, case studies, and the Well-Architected Framework). The original notes did not include this section.

### What the exam tests

The Professional Cloud Architect designs, develops, and manages secure, scalable, efficient, cost-effective, highly available solutions that meet business objectives. You are expected to know cloud strategy, solution design, workload migration, deployment and orchestration, optimization, and open source technologies, in legacy, multicloud, or hybrid environments.

📐

#### 1\. Designing and planning the architecture

Business and technical requirements, networking, storage and compute, migration. ~30% of the exam

🧰

#### 2\. Managing and provisioning the infrastructure

Networking, storage, compute, IaC.

🛡️

#### 3\. Designing for security and compliance

IAM, data protection, perimeters, regulations.

📊

#### 4\. Analyzing and optimizing processes

Technical and business processes, costs, resilience.

🚀

#### 5\. Managing implementations

CI/CD, deployment strategies, advising developers.

🔭

#### 6\. Operational and solution excellence

Observability, reliability, SRE, incident response.

Only the weight of section 1 (~30%) is confirmed in the official renewal guide; the weights of the other five sections have not been verified, so they are not shown.

### Reference framework: Well-Architected Framework

Google expects familiarity with its **Well-Architected Framework**; its pillars permeate the questions. When you hesitate between two answers, choose the one that best balances these six pillars with the requirement in the question.

**⚙️ Operational excellence**automate, observe

**🔒 Security**least privilege, encryption

**🧱 Reliability**HA, DR, SLOs

**⚡ Performance**scale, latency

**💰 Cost**FinOps, right-sizing

**🌱 Sustainability**resource efficiency

### Case studies

Each exam includes **2 cases** (20–30% of the questions), shown in a split screen. They are drawn from these four:

#### EHR Healthcare

Healthcare: electronic health records, compliance, and sensitive data.

#### Altostrat Media

Media with generative AI.

#### Cymbal Retail

Growing online retail, massive catalog, generative AI.

#### KnightMotives Automotive

Automotive sector with AI integration.

Read the official case studies before the exam and, for each one, extract: business requirements, technical requirements, constraints (regulation, budget, existing on-prem), and which services in this guide fit.

### Guide map

| Chapters | Topic | Exam areas |
| --- | --- | --- |
| 01–02 | Resource hierarchy, billing, IAM, service accounts, auditing | 1, 3 |
| 03–04 | Storage and databases | 1, 2, 4 |
| 05 | Networking and hybrid connectivity | 1, 2, 3 |
| 06–08 | Compute, GKE, serverless, and operations | 1, 2, 6 |
| 09–13 | Data, CI/CD, AI, APIs, deployments, SRE | 4, 5, 6 |
| 14 | Final cheat sheet: decision trees and glossary | all |

### How to read the callouts

Typical exam rule or trap.

What has changed compared with the original notes (verified against official documentation).

Shortcut to remember or decide.

Common mistake or important limitation.

upd marks content that has been expanded or corrected compared with the original document. Anything marked as an "extension" comes from general exam knowledge and has not always been verified with the MCP; confirm it in the official documentation.

01

## GCP fundamentals, resource hierarchy, and billing

How everything is organized in Google Cloud (Organization → Folders → Projects → Resources), how policy is inherited, and how you pay. The basis of almost every IAM and governance question on the PCA exam.

### About Google Cloud Platform (GCP)

These are cloud computing services that Google itself uses for its own services (Gmail, Maps, among others).

All GCP services provide tools that comply with the **PCI DSS** standard for protecting customers' payment card information.

🌍

#### 34 regions

Geographic locations

🏢

#### 101 zones

Within the regions

📡

#### 147 edge locations

Edge locations

🗺️

#### +200 countries and territories

Availability

Source of the figures: June 14, 2022.

The numbers of regions, zones, and edge locations are those from the original document (Jun 2022) and grow over time; they have not been re-verified. For the exam, the concept matters (region > zone > edge), not the exact number.

### Set up a cloud solution environment: the resource hierarchy

GCP has a **resource hierarchy** to organize and manage entities hierarchically. It is divided as follows:

-   Organization
-   Folders
-   Projects
-   Resources

This hierarchical organization lets you set **access control policies** and identity and access management (**IAM**).

*The effective policy on a resource = the resource's own policy ∪ the policy inherited from its parent resources.*

#### Tree with policy inheritance

🏢 Organization Policy X

⬇ inherits X

📁 Folder X (inherited) \+ Y (own)

⬇ inherits X + Y

📦 Project X Y \+ Z (own)

⬇ inherits X + Y + Z

🖥️ Compute Engine (VM)

📨 Pub/Sub topic

🪣 Cloud Storage bucket

🎯

#### Purpose of the hierarchy

-   Provides an **ownership hierarchy**: a resource's lifecycle is tied to its immediate parent.
-   Provides **attachment points and inheritance** for access control and organization policies.
-   Every resource, except the organization node, has a parent.

➕

#### Effective policy

It is the **union** of the policy set on the resource and the policy inherited from its parent resources. Inheritance is **transitive**.

Organization policies are applied to resources.

**Inheritance = union, downward only.** A permission granted at a higher level cannot be removed at a lower level with an IAM "allow" policy (the union only adds). That is why you grant it at the lowest possible level (least privilege).

**Extension (general knowledge, not in the original document):** **Organization Policy** (constraints such as `constraints/compute.requireOsLogin` or restricting resource locations) defines _what can be done_ (guardrails), while IAM defines _who can do it_. Both are inherited through the hierarchy. IAM "deny" policies and tags also exist as a modern complement.

### What is an organization?

It is the **root node** of the GCP resource hierarchy. It is the parent resource of folders and projects. It is closely tied to a **Google Workspace** or **Cloud Identity** account. When a user with a Google Workspace or Cloud Identity account creates a project, an organization resource is automatically provisioned for them.

👑

#### Organization roles

-   **Organization Administrator**: control over all cloud resources; useful for auditing.
-   **Project Creator**: controls project creation; control over who can create projects.

🛠️

#### Resource Manager administrator roles

-   **Admin**: full control over all resources.
-   **Viewer**: view access to all resources.

### What is a folder resource?

They are an additional grouping mechanism and provide **isolation boundaries between projects**. They are considered _sub-organizations_ within the organization. They are used to differentiate legal entities, departments, and teams within a company.

-   Folders allow **delegation of administrative rights**.
-   They act as an **inheritance point** for IAM and organization policies.

🔧

#### Admin

Full control over folders.

➕

#### Creator

Browses the hierarchy and creates folders.

👁️

#### Viewer

Sees folders and projects under a resource.

### What is a project in GCP?

It can be considered the **basic organizing entity**. It consists of settings, permissions, and other metadata. Resources in the same project can work together, subject to region and zone rules. **A project cannot access the resources of another**, unless a **Shared VPC** or **VPC peering** is used. Projects can be **migrated to another organization**.

#### All projects consist of:

🆔

#### Two identifiers

-   **Project ID**: globally unique identifier assigned by GCP.
-   **Project number**: assigned automatically on creation; read-only.

✏️

#### Display name

Mutable (can be changed).

🔄

#### Lifecycle state

-   `ACTIVE`
-   `LIFECYCLE_STATE_UNSPECIFIED`
-   `DELETE_REQUESTED`
-   `DELETE_IN_PROGRESS`

🏷️

#### Labels

To filter projects.

🕒

#### Creation time

Project timestamp.

| Identifier | Assigned by | Changes? | Unique? |
| --- | --- | --- | --- |
| **Project ID** | GCP (global) | No | Yes, globally |
| **Project number** | Automatic on creation | No (read-only) | Yes |
| **Display name** | The user | Yes (mutable) | Not necessarily |

#### Create, delete, and recover a project

**Create**Main menu → IAM → Manage Resources

**Delete**The project moves to DELETE\_REQUESTED

**Recover (≤ 30 days)**IAM → Manage Resources → Resources Pending Deletion

-   A project must have **at least one user**. You can add as many users as you want and assign them several permissions.
-   To manage permissions properly you can use **Cloud Identity** (you must own a domain): an Identity as a Service (IDaaS) product and enterprise mobility management.

🧰

#### Resource Manager administrator roles (project)

-   **Creator**: creates new projects (automatic owner) and migrates new projects into the organization.
-   **Deleter**: deletes projects.

🔑

#### Basic roles within projects

-   **Owner**: full access to all resources.
-   **Editor**: edit access to most resources.
-   **Viewer**: read access to most resources.
-   **Browser**: read access to browse the project hierarchy (folder, organization, and IAM policy). It does **not** allow viewing the project's resources.

#### Comparison of basic roles

| Basic role | Scope | View resources | Edit resources | Full access |
| --- | --- | --- | --- | --- |
| **Owner** | All resources | ✅ | ✅ | ✅ full access |
| **Editor** | Most resources | ✅ | ✅ (edit access to most) | ❌ |
| **Viewer** | Most resources | ✅ (read) | ❌ | ❌ |
| **Browser** | Project hierarchy (folder, organization, IAM policy) | ❌ cannot see resources | ❌ | ❌ |

**Least privilege:** basic roles (Owner/Editor/Viewer) are very broad and affect all services in the project. On the exam, if the question asks for "granular access" or "only what is needed" → **predefined roles** (or custom), not basic ones. And avoid assigning `roles/editor` to default service accounts.

### APIs in projects

In projects we can enable **APIs**: programmatic interfaces to GCP services that let you automate workflows using a programming language.

\# Eliminar un proyecto de GCP
gcloud projects delete <project\_id>

\# Listar las API habilitadas en un proyecto
\# 1) conocer el Project ID
gcloud projects list
\# 2) listar los servicios habilitados
gcloud services list --project <project\_id>

The original document writes `gcloud project list`; the correct CLI command is `gcloud projects list` (plural), as shown above.

### What is a resource?

They are the fundamental components that make up all Google Cloud services. A resource can be: **Compute Engine virtual machines**, **Pub/Sub topics**, or **Cloud Storage buckets**.

### Billing account (Cloud Billing)

Defines **who pays** for a given set of Google Cloud resources. To use the services you need a valid billing account and you must **link it to your projects**. A billing account is also required to pay for usage of the **Google Maps Platform** APIs.

💳 Billing account

⬇ linked to

📦 Project 1

📦 Project 2

📦 Project N

#### Flow: create and link a billing account

**1\. Create**Main menu → Billing → Manage Billing Accounts

**2\. Select project**Choose the project to link

**3\. Link**Main menu → Billing → "Link a billing account"

**4\. Choose account**In the dropdown, the new account created for that project

⏸️

#### Disable billing

Billing → "Account management" → three dots to the right of the project → **"Disable billing"** → confirm again.

🔒

#### Close a billing account

Button of the same name on the previous screen, in the top margin. Spending on associated services will stop and be moved to the parent account.

### How to create a budget

First, the billing account must have the permissions: `billing.budgets.create`, `billing.budgets.get`, and `billing.budgets.list`.

**1\. Permissions**billing.budgets.create / get / list

**2\. Console → Billing**Open the billing section

**3\. "Budgets and Alerts"**Create a new budget

**4\. (Optional) Export**"Billing export" → BigQuery

You can also export billing to a **BigQuery** database, where the data is collected, sorted, and filtered for later analysis. It is enabled under "Billing export" in the billing section.

"Analyze cost by project/label with SQL" → **billing export to BigQuery**. "Notify when spending reaches a threshold" → **budget + alerts** (alerts do not stop spending on their own).

### Billing-related roles

Assign the role to the user/group at the organization level: `roles/billing.admin`.

| Role | Description | Operating level |
| --- | --- | --- |
| `roles/billing.creator` | Billing account creator | Organization / billing account |
| `roles/billing.admin` | Billing account administrator (**cannot create** accounts) | Organization / billing account |
| `roles/billing.costsManager` | Billing account costs manager | Organization / billing account |
| `roles/billing.viewer` | Billing account viewer | Organization / billing account |
| `roles/billing.user` | Billing account user | Organization / billing account |
| `roles/billing.projectManager` | Billing account manager | Organization, folder, **or project** |

The **first 5** roles operate at the organization or billing account level. The **last** one can operate at the organization, folder, or project level.

**Role vs. permission.** Don't confuse them: **Role** → `roles/billing.admin`; **Permission** → `billing.accounts.get`. Permissions are defined using the plural (`billing.accounts…`); a role is identified by the `roles/` prefix.

### When to use what

| If the question says… | Choose… |
| --- | --- |
| Group by department/legal entity and delegate administration | **Folders** |
| Apply a policy to the whole company | **Organization** (root node) |
| Control who can create projects | **Project Creator** role (organization) |
| Connect resources in different projects | **Shared VPC** or **VPC peering** |
| Analyze spending with SQL | **Billing export to BigQuery** |
| Who can create billing accounts | `roles/billing.creator` (`billing.admin` cannot) |
| Recover a deleted project | Within **≤ 30 days** from "Resources Pending Deletion" |

### Self-assessment

**One IAM policy is granted on a folder and a different one on the child project. What is the effective policy on a VM in the project?**

The **union** of the resource's policy, the project's policy, and the policy inherited from the folder and the organization. Inheritance is transitive and only flows down the hierarchy.
**A department needs autonomy to manage its projects, but the company wants to keep common policies. Which resource do you use?**

One **folder** per department: it allows delegating administrative rights and serves as an inheritance point for IAM and organization policies.
**A project was deleted by mistake 10 days ago. Can it be recovered?**

Yes, up to **30 days** from IAM → Manage Resources → Resources Pending Deletion. After that, no.
**Which role does a user need to create billing accounts, and which one CANNOT do it?**

`roles/billing.creator` creates accounts; `roles/billing.admin` manages them but **cannot create them**.
**An auditor must be able to browse the hierarchy and see the IAM policy, but not see the project's resources. Which basic role fits?**

**Browser**: read access to browse the hierarchy (including folder, organization, and IAM policy), without seeing the resources.

02

## Cloud IAM, SSO, Audit Logs, and service accounts

Who can do what on which resource: role and member types, synchronization with the corporate directory, auditing, and application identity management. A recurring topic on the PCA exam.

### Cloud IAM: identity and access management

Lets you create and manage permissions for Google Cloud resources. It **unifies access control** for GCP services in a single system and presents a consistent set of operations. It lets administrators decide who is authorized to use certain resources, with complete control and visibility to manage them centrally.

*An IAM policy binds members to roles on a specific resource in the hierarchy.*

**Principle of least privilege:** best practice in Cloud IAM → grant the **necessary and sufficient** permissions to perform the activities within the company. If the question says "only what is essential" or "avoid unwanted access" → predefined/custom roles at the lowest possible level, and to **groups**, not individual users.

### Cloud IAM roles

There are **three types** of roles:

🧱

#### Basic roles

They apply to **all Google Cloud services** in a project and affect all resources in the project. Fixed access levels: **owner, editor, and viewer**.

There is also the **Billing Administrator**: manages billing and adds/removes administrators without permissions to manage project resources.

Each project can have several owners, editors, viewers, and billing administrators.

📋

#### Predefined roles

They let you specify **where they can be applied**. They give members granular access to specific resources and prevent unwanted access to others.

They are a **collection of permissions** with finer detail for particular services.

🧩

#### Custom roles

They define a **precise set of permissions**.

Example: limit a Compute Engine operator so they can **start and stop** instances but **not modify them**.

| Role type | Granularity | Who maintains it | When to use it |
| --- | --- | --- | --- |
| **Basic** | Coarse (whole project) | Google | Testing/small environments; avoid in production |
| **Predefined** | Fine, per service | Google | Default option for least privilege |
| **Custom** | Exact (you choose the permissions) | You | When no predefined role fits |

### IAM members

Who can do what on GCP resources. There are **5 types** of members:

👤

#### Google Account

Anyone who interacts with GCP. It can be any email address associated with Google (gmail.com or other domains).

👥

#### Google Groups

A named collection of Google Accounts and service accounts; each group has a unique email address. Useful for applying a policy to a collection of users. **Google best practice** and consistent with least privilege.

🌐

#### Google Workspace domains

They represent the organization's Internet domain name. When a new user is created, an account is associated with that domain.

🪪

#### Cloud Identity domains

Lets you manage users in groups through the Google Admin console, but they do not pay for or receive Google Workspace collaboration products.

🤖

#### Service accounts

It belongs to the **application**, not to an individual. When running code, that account is specified. You can create as many as you need to represent the logical components of the application.

**Note:** you cannot use Cloud IAM to **create or manage** your users or groups (that is done with Cloud Identity / Google Workspace).

**Groups:** "many users with the same permissions" or "frequent staff turnover" → grant the role to a **Google group** and manage group membership.

#### gcloud commands for IAM

\# Copiar un rol de IAM a un proyecto diferente
gcloud iam roles copy --source <rol-existente> --destination=<role-id> --dest-project=<dest-project-id>

\# Actualizar un rol de IAM
gcloud iam roles update <roles/role> --project=<project-id> --permissions=permission1,permission2

\# Crear un rol personalizado de IAM
gcloud iam roles create <custom-role> --project=<project\_id> --title=<role-name> --description=<role description> --permissions=permission1,permission2

**Extension (general knowledge, not in the original document):** **Workload Identity Federation** lets external workloads (AWS, Azure, GitHub Actions, OIDC/SAML) access GCP with short-lived credentials **without creating or downloading service account keys**. For the exam: "avoid downloadable SA keys" → Workload Identity Federation (outside GCP) or the service account attached to the resource / Workload Identity in GKE (inside GCP).

### Different corporate directory? Google Cloud Directory Sync (GCDS)

To synchronize the user directory with GCP you use **Google Cloud Directory Sync**, keeping the same sign-in data. It provides **scheduled one-way synchronization**: changes made in GCP **do not affect** the Active Directory or LDAP tree.

### Single Sign-On (SSO)

GCP offers single sign-on. If the user trying to sign in to Google is registered in the system, Google grants access; otherwise, it asks for the credentials. This lets you **revoke access to GCP**.

-   SSO is equivalent to authentication by **federation via SAML 2.0**: the most effective and secure method for provisioning users to Cloud Identity.
-   You can use **Cloud Identity** to configure SAML SSO.
-   If SAML2 is not supported, a third-party solution (**ADFS, Ping, or Okta**) is recommended.

*Top: provisioning with GCDS. Bottom: federated authentication (SSO) via SAML 2.0.*

| Need | Solution |
| --- | --- |
| Copy users/groups from AD or LDAP to Google | **GCDS** (one-way, scheduled) |
| Have users use their corporate credentials | **SSO via SAML 2.0 federation** with Cloud Identity |
| The IdP does not support SAML 2.0 | Third-party solution: **ADFS, Ping, or Okta** |
| Revoke GCP access when an employee leaves | Remove the user in the IdP/directory (SSO propagates it) |

"The company already has AD and doesn't want to manage users twice" → **GCDS** (sync) + **SAML SSO** (authentication). GCDS does **not** sync back to AD.

### Google Cloud Audit Logs

They answer "**who did what, where, and when?**" on Google Cloud resources. They help security, audit, and compliance teams. They provide the same transparency into administrative activity and data access as in on-premises environments, and help the Google Cloud Support team troubleshoot problems with your account.

#### Types of audit logs

| Type | What it contains | Example / notes |
| --- | --- | --- |
| **Admin Activity** | API calls and other actions that **modify the configuration or metadata** of resources. | When users create VM instances or IAM permissions. |
| **Data Access** | API calls that **read the configuration or metadata**, and user-driven calls that create, modify, or read user-provided data. | Reads of data and metadata. |
| **System Events** | GCP actions that **modify the configuration** of resources. | They are generated by **Google systems**; they are not driven by a direct user action. |
| **Policy Denied** | Recorded when a GCP service **denies access** to a user or service account for violating a security policy. | The policies are determined by **VPC Service Controls**, which send these logs to Cloud Logging. They are generated by default and you are **charged for storage**. They **cannot be disabled**, but you can use **exclusion filters** to keep them from being ingested and stored. |

🔎

#### Where to view them

GCP console → "Operations" section → **Logging**.

📊

#### Simplified view

**"Activity"** tab on the GCP page.

"Who deleted the VM / changed an IAM permission" → **Admin Activity**. "Who read data from a bucket/table" → **Data Access**. "Access denied by VPC Service Controls" → **Policy Denied** (cannot be disabled; exclude with filters).

### Managing service accounts

They provide an **identity for server-to-server interactions**. They are identified by an email address.

#### Types of service accounts

🛠️

#### User-created

You create as many as you need and assign them to any VM instance.

Predefined roles

⚙️

#### Default

Created automatically per project, with an automatically generated name and email and the **editor role**. E.g.: the Compute Engine or App Engine service account.

Basic and predefined (roles/editor)

🏭

#### Google-managed

They run internal Google processes on your behalf. E.g.: running a Cloud Run container with access to any Pub/Sub topic. They are **not listed** on the "Service accounts" page.

Basic (roles/editor)

Service account roles can be assigned to groups or users.

| Service account type | Permissions | Visible on the page? |
| --- | --- | --- |
| User-created | Predefined roles | Yes |
| Default | Basic and predefined roles (roles/editor) | Yes |
| Google-managed | Basic roles (roles/editor) | No |

Default accounts receive `roles/editor`, a very broad role. For production, create your own service accounts with minimal predefined roles.

#### How do they authenticate? With keys

☁️

#### GCP-managed keys

-   **Cannot be downloaded**.
-   They rotate automatically at most every **2 weeks**.

📥

#### User-managed keys

-   The user creates and rotates the keys.
-   **Can be downloaded**.
-   The user is **solely responsible** for their management and security.

If the question stresses "credential security" → prefer **GCP-managed** keys (not downloadable, automatic rotation) or, better, **Workload Identity Federation** (extension) with no keys. Downloadable keys are the risk.

#### Recover a deleted service account

They can be deleted and recovered in case of accidental deletion, if they meet **both** criteria:

⏳

#### Less than 30 days

It was deleted less than 30 days ago. After that, it is permanently removed.

🔤

#### No namesake

No other service account with the same name exists. If one matches the new account, the original cannot be recovered.

To recover it you must provide its **numeric ID** (21 digits, uniquely identifies the account). Example: if you delete an account and create another with the same name, the second will have a completely different numeric ID.

**1\. Logs Explorer**Cloud Logging → Logs Explorer

**2\. Query**`resource.type="service_account" resource.labels.email_id="SERVICE_ACCOUNT_EMAIL" "DeleteServiceAccount"`

**3\. Find the numeric ID**Look for the 21-digit ID in the log entry

**4\. Run gcloud**`gcloud beta iam service-accounts undelete <ACCOUNT_ID>`

\# Consulta del Explorador de registros
resource.type="service\_account" resource.labels.email\_id="SERVICE\_ACCOUNT\_EMAIL" "DeleteServiceAccount"

\# Recuperar la cuenta de servicio (ID numérico de 21 dígitos)
gcloud beta iam service-accounts undelete <ACCOUNT\_ID>

### Organization Policy and governance Extension

**Extension (general exam knowledge, not in the original document):** **Organization Policy Service** enforces _constraints_ that are inheritable through the hierarchy, e.g. restricting allowed regions, or forbidding the creation of service account keys or external IPs on VMs. It complements IAM: IAM = who; Organization Policy = what is allowed for everyone, even owners.

### When to use what

| If the question says… | Choose… |
| --- | --- |
| Minimum permissions for a specific service | **Predefined** role |
| No predefined role fits (e.g. only start/stop VMs) | **Custom** role |
| Apply permissions to many people | **Google group** |
| Identity for an application/VM | **Service account** |
| Sync AD/LDAP with Google | **GCDS** |
| Log in with corporate credentials | **SAML 2.0 SSO** |
| Audit who modified configuration | Audit Logs **Admin Activity** |
| Service account key security | **GCP-managed** keys / Workload Identity Federation |

### Self-assessment

**An operations team must be able to start and stop Compute Engine VMs but not modify them. No predefined role allows exactly that. What do you do?**

Create a **custom role** with only the start/stop permissions (`gcloud iam roles create …`) and assign it to a Google **group**.
**The company has on-premises Active Directory and wants employees to use their current credentials in GCP without changes in Google modifying AD. Solution?**

**GCDS** (scheduled one-way synchronization from AD/LDAP) plus **SSO with SAML 2.0 federation** in Cloud Identity. If the IdP does not support SAML2: ADFS, Ping, or Okta.
**You need to know who created a VM instance and who changed an IAM permission last week. Which log do you check?**

**Admin Activity audit logs**, in Logging under "Operations".
**A service account was deleted by mistake 12 days ago, and another one with the same name was created afterward. Can you recover the original?**

**No**: even though it is within 30 days, another account with the same name exists. Recovery requires < 30 days **and** no namesake account; you also need the numeric ID (21 digits).
**An application outside GCP needs to access Cloud Storage. The security team forbids downloading service account keys. What do you recommend?**

**Workload Identity Federation** (extension): short-lived credentials through federation with the external identity provider, with no user-managed downloadable keys.

03

## Storage resources

Block (disks), file (Filestore), and object (Cloud Storage): knowing which to choose, and how to move data to them, is an almost sure question on the exam.

**Databases** also store data, but their key is the access software (chapter 04). Here we talk about "simple" storage, without worrying about the structure of a DB.

🧱

#### Block

Persistent Disk, Hyperdisk, Local SSD.

-   Attached to a VM / GKE
-   High performance

📁

#### File

Filestore (NAS).

-   File system shared over the network

🪣

#### Object

Cloud Storage (buckets).

-   Any amount of data
-   Global access via API

### Persistent Disk

High-performance **block** storage attached directly to individual **Compute Engine** or **GKE** instances. HDD or SSD disks with a maximum capacity of up to **64 TB**.

📈

#### Scales without downtime

Add storage with no downtime.

🔒

#### Automatic encryption

Data security by default.

👥

#### Multi-reader

Share data between several instances without affecting group cost or performance.

🔌

#### Independent volumes

They are not co-located with the instance: you can detach or move them and keep the data even if you delete the VM.

Persistent Disk performance **scales automatically with size**: you can resize existing disks or add more disks to an instance to meet performance and space requirements.

#### Disk types

| Type | Backing | Use case |
| --- | --- | --- |
| `pd-standard` | Standard HDD | Big data and large sequential workloads. |
| `pd-balanced` | SSD | Balances performance and cost. Standard enterprise applications. **Best price per GB**. |
| `pd-ssd` | SSD | Scale-out analytics, DBs, and persistent cache. Performance-sensitive workloads. |
| `pd-extreme` | SSD | Consistently high performance, random access, and massive processing. High-end DBs (SAP HANA, Oracle). Lets you **provision the IOPS** you want. |

Performance/cost ladder: **standard (HDD) → balanced → ssd → extreme**. "Best price per GB / standard enterprise apps" → `pd-balanced`. "SAP HANA / Oracle, provisioned IOPS" → `pd-extreme` (or Hyperdisk Extreme, see below).

#### Machine type compatibility

#### Zonal: "standard" types

The first types in the list (the source says "the first 4"; standard, balanced, and ssd) are supported on **all** machine types.

#### pd-extreme (zonal)

-   n2-standard with 64 or more vCPUs
-   n2-highmem-64 and n2-highmem-80
-   m1-megamem-06
-   m2-ultramem-208 and m2-ultramem-416

#### Regional disks

Supported machine types: **N1, N2, N2D, E2**.

#### Resizing

-   You can resize the disk **once the VM is shut down** (according to the source).
-   It can be resized both **attached** to a VM and **unattached**.
-   You can only **increase** the size (never reduce it).

#### Snapshots

**Disk in use**can be attached to a running VM

**Incremental snapshot**copies only the changes

**Stored**multiple copies, multiple locations, automatic checksums

**Restore**to a new disk

**Hyperdisk** (extension; not in the original document): it is the **next-generation** disk family. `pd-*` still exists, but Hyperdisk performance (IOPS/throughput) is configured **independently of size**.

| Hyperdisk update | Key idea |
| --- | --- |
| **Balanced** | The recommended one for most: enterprise apps, boot disks, Postgres/MySQL. Up to 160,000 IOPS / 2,400 MiB/s. |
| **Balanced High Availability** | Replicates across **2 zones**, RPO 0. |
| **Extreme** | Up to 350,000 IOPS. SAP HANA, demanding SQL Server/Oracle. |
| **Throughput** | Scale-out analytics, Hadoop/Spark/Kafka, "cold" data. IOPS derived from throughput. |
| **ML** | HPC/AI: massive reads of the same volume by up to 2,500 instances. |

### Local SSD (high-performance ephemeral storage)

Disks **physically attached to the server** hosting the instance: higher performance, very high IOPS, and low latency compared with other block options. Data is encrypted with an **ephemeral encryption key**. Data persists only until the instance is stopped or deleted.

💽

#### 375 GB

Size of each local SSD disk.

🗃️

#### Up to 24 partitions

**9 TB** total per instance.

🧩

#### Logical volume

You can format several local SSDs and mount them as a single logical volume.

#### ✅ Data DOES persist

-   Guest OS reboot.
-   Live-migrating instance going through host maintenance.
-   Host error (according to the source's list, "if the host system experiences a host error").

#### ❌ Data does NOT persist

-   Guest OS shutdown or forcing the instance to stop.
-   **Preemptible** instance that is preempted.
-   Instance configured to **stop** on host maintenance events.
-   Host system error (the source lists it here too).
-   Misconfigured local SSD that becomes unreachable.
-   The project's billing is disabled.

The source lists "host error" in **both** lists (persists / does not persist). On the exam, reason with the safe rule: local SSD = **ephemeral**; don't store anything on it that you can't regenerate.

**Uses:** temporary storage for _media rendering_, data analysis, cache, and processing space.

"Maximum IOPS / minimum latency, temporary data or cache" → **local SSD**. "Data must outlive the VM" → persistent disk.

### Cloud Storage (object storage)

Objects in **buckets**, for companies of all sizes. Stores any amount of data and retrieves it whenever you want. Its **API is enabled by default**.

#### Bucket names

#### 🌍 Globally unique

Unique name across all of Google Cloud.

#### 🔤 Characters

Only lowercase letters, numbers, and special characters.

#### 🔚 Start and end

Must start and end with a letter or a number.

#### Location types

*More geographic coverage = more redundancy/availability; a single region = lower local latency.*

#### Access control

#### 🎯 Uniform (uniform bucket-level access)

Uniform access to all objects through **bucket-level permissions only (IAM)**.

#### 🔬 Fine-grained

Access per individual object with **ACLs** (the source writes "LCA") **in addition to** bucket-level IAM.

"Simplify and audit permissions consistently" → **uniform** access (IAM). "Different permissions per object" → **fine-grained** (ACL).

#### Cloud Shell commands

The source uses `gsutil`. Today **`gcloud storage`** is recommended; `gsutil` is legacy and, after March 2027, will no longer be bundled with the gcloud CLI (only via PyPI).

| Operation | Source (`gsutil`, legacy) | Current (`gcloud storage`) |
| --- | --- | --- |
| Create bucket (default values) | `gsutil mb gs://nombre-bucket` | `gcloud storage buckets create gs://nombre-bucket` |
| List objects | `gsutil ls` | `gcloud storage ls` |
| Bucket size | `gsutil du gs://nombre-bucket` | `gcloud storage du gs://nombre-bucket` |
| Delete bucket and contents | `gsutil rm -r gs://nombre-bucket` | `gcloud storage rm -r gs://nombre-bucket` |
| Copy (upload/download) | `gsutil cp` | `gcloud storage cp` |

\# Crear bucket con valores personalizados (fuente, gsutil)
gsutil mb -p <id-proyecto> -c <clase-storage> -l <localizacion> -b on gs://nombre-bucket
\# -b on = tipo de control de acceso (uniforme)

\# Equivalente actual (ampliación: nombres de flags de gcloud storage)
gcloud storage buckets create gs://nombre-bucket \\
  --project=<id-proyecto> --default-storage-class=<clase-storage> \\
  --location=<localizacion> --uniform-bucket-level-access

#### Cloud Storage FUSE (gcsfuse)

**FUSE**FileSystem in Userspace

**Open source adapter**mounts buckets as a file system on Linux or macOS

**File semantics**apps upload/download objects with standard operations

**Where**anywhere with connectivity to Cloud Storage

Cloud Storage FUSE is **not** an NFS or CIFS file system on the backend. If you need a real NAS with POSIX/NFS semantics → Filestore.

### Storage classes

From "hot" to "cold": the colder the class, the lower the storage cost but the **longer the minimum duration** (deleting earlier = early deletion charge).

**Standard**0 days · active data

**Nearline**30 days · ~once a month

**Coldline**90 days · ~once a quarter

**Archive**365 days · ≤ once a year

| Class | Minimum duration | Typical access | Uses |
| --- | --- | --- | --- |
| **Standard** | — | Frequent ("hot") or short periods; worldwide access | Web content, video streaming, interactive workloads, data for mobile apps and video games, binaries/object data, unstructured data. |
| **Nearline** | 30 days | Infrequent, on average once a month | Backups, multimedia content, data archiving, Disaster Recovery. Slightly lower availability than Standard. |
| **Coldline** | 90 days | At most once a quarter | Reading or modifying data once per quarter, backups. |
| **Archive** | 365 days | At least once a year | Most durable and lowest cost: cold data or backups, Disaster Recovery. |

#### Traits common to all classes

-   Unlimited storage, **no minimum object size**
-   Worldwide access and locations around the world

-   Low latency
-   Annual durability of **99.999999999%** (11 nines)

-   Geo-redundancy if the data is in dual-region or multi-region

#### Changing the class

-   Changing the bucket's default class **only affects the bucket and new objects**; objects already stored keep their class.
-   To change existing ones: rewrite them from Cloud Shell.

\# Fuente (gsutil)
gsutil rewrite -s <clase-storage> gs://nombre-bucket/objeto
gsutil rewrite -s <clase-storage> gs://nombre-bucket/\*\*   \# todos los objetos del bucket

\# Equivalente actual (ampliación)
gcloud storage objects update --storage-class=<clase-storage> gs://nombre-bucket/\*\*

**Additional classes (legacy, not configurable from the console):** Multi-Regional Storage (= Standard, only for multi-region or dual-region), Regional Storage (= Standard, only for regions), and Durable Reduced Availability (DRA).

### Autoclass

Automatically moves each object to the right class based on its **access pattern**: data that isn't accessed moves to colder classes (savings) and data that is accessed goes back to Standard (optimizing future access). With Autoclass enabled there are **no early deletion, retrieval, or class-change transaction charges**.

**New / rewritten object**always starts in **Standard**, even if the request indicates another class

**No access**moves down to colder classes

**Read (GET)**goes back to **Standard**

Transition details (verified): Standard → **Nearline** after 30 days without access → **Coldline** at 90 → **Archive** at 365. The terminal class is configurable (Nearline by default, or Archive). There is a **per-object management fee**. Objects **smaller than 128 KiB are not managed** (the source says 128 KB and a date of March 6, 2023).

"Unpredictable/unknown access patterns and I want to save without manual rules" → **Autoclass**. "Known, stable pattern (e.g. delete after 90 days)" → **Lifecycle**.

### Lifecycle, versioning, encryption, retention, and soft delete

#### Lifecycle

-   It is configured in the bucket's **"lifecycle"** tab by creating a rule. Changes can take **24 hours** to take effect.
-   Each configuration contains a set of rules with these actions:

#### Delete

Deletes the object when it meets all the conditions. **Deleted objects cannot be recovered.**

#### SetStorageClass

Changes the object's class when it meets the conditions.

#### AbortIncompleteMultipartUpload

Aborts incomplete multipart uploads and deletes their parts.

Priority between rules: the **Delete** action takes priority over any **SetStorageClass**; among class changes, the one that moves to the **lowest-price** class wins.

\# Fuente: solo admite ficheros JSON
gsutil lifecycle set <path-json-file.json> gs://mybucket

\# Equivalente actual (ampliación)
gcloud storage buckets update gs://mybucket --lifecycle-file=<path-json-file.json>

To **monitor** the effect of lifecycle on specific objects: **access logs** and the **expiration time metadata** (_Expiration time_).

#### Object Versioning

-   Enabled per bucket to keep earlier versions of an object.
-   It does **not protect** the data if the entire bucket is deleted.
-   **Increases** storage costs: mitigated with lifecycle (change the class of objects older than X days, delete objects older than a date, keep only the X most recent versions).

#### Encryption

#### CMEK

**Customer-Managed Encryption Keys**: you create and manage your keys through **Cloud KMS**.

#### CSEK

**Customer-Supplied Encryption Keys**: you create and manage your keys yourself; defined in the **boto** configuration.

#### HTTP status codes

**2xx**successful requests

**3xx**require redirection

**4xx / 5xx**failed or erroneous requests

#### Retention policies and locking (immutable storage)

**Retention policy**objects can only be deleted/replaced once their age exceeds the period

**Retroactive**applies to existing and new objects

**Lock**the policy can no longer be deleted and its period can no longer be reduced

"Regulatory compliance / WORM / nobody, not even an admin, can delete before X years" → **retention policy + lock**. Locking is **irreversible**.

#### Soft delete

Introduced in **March 2024**, it applies to new and existing buckets with a default protection of **7 days**. It can be configured from **7 to 90 days** or disabled entirely.

**You delete the object**

**"Soft deleted" state**invisible in the bucket except when listing/restoring

**Retention**cannot be modified; the metadata of the latest version is protected

**End of period**permanent deletion

### Filestore (file storage)

**Fully managed, high-performance** file storage, **NAS** type (network-attached).

| Tier | Capacity | Notes |
| --- | --- | --- |
| **Standard / BASIC\_HDD** (HDD) | 1 to 64 TB |  |
| **Premium / BASIC\_SSD** (SSD) | 2.5 to 64 TB |  |
| **ENTERPRISE** | 1 to 10 TB | Mission-critical applications (SAP). **Regional** availability. Requires requesting and getting approval for an Enterprise quota increase (initial quota 0). |
| **HIGH\_SCALE\_SSD** | 10 to 100 TB | Highest performance (massive-scale SSD). |

"Lift-and-shift of an app that needs an NFS file system shared by several VMs" → **Filestore**. Don't confuse it with Cloud Storage FUSE.

### Cloud Storage for Firebase

📸

#### Powerful, simple, and cost-effective object storage

Built for Google scale, designed for **app developers** who store and serve **user-generated content** (photos, videos).

### How to get data into Cloud Storage

*Volume and available bandwidth decide the method.*

#### Transfer tools (console, JSON API, command line)

They upload data directly from a computer to Cloud Storage; used for small transfers, up to a few terabytes. Maximum **5 TB per file**; if larger, use another option. According to the documentation cited by the source, the CLI is recommended for transfers of **less than 1 TB** from on-premises or from another Cloud Storage region.

| Operation | Source (`gsutil`) | Current (`gcloud storage`, extension) |
| --- | --- | --- |
| Sync a directory | `gsutil rsync <dir-local> gs://mybucket/folder` | `gcloud storage rsync <dir-local> gs://mybucket/folder` |
| Upload | `gsutil cp <dir-local> gs://mybucket/folder` | `gcloud storage cp ...` |
| Don't overwrite existing files | `gsutil cp -n gs://my-bucket/*.txt .` | `gcloud storage cp --no-clobber ...` |
| Parallel copy (multi-thread/multi-process) | `gsutil -m cp -r <directory> gs://mybucket` | `gcloud storage cp -r ...` (parallelizes by default) |
| Move | `gsutil mv <dir-local> gs://mybucket` (or the reverse) | `gcloud storage mv ...` |
| Rename prefix | `gsutil mv gs://mybucket/oldprefix gs://mybucket/newprefix` | `gcloud storage mv ...` |

#### Parallel composite uploads

Strategy for large files: the file is split into **up to 32 chunks**. Ideal when network and disk speed are the limiting factors.

#### Considerations

-   Use **Standard**: other classes have early deletion fees (the temporary chunks are deleted).
-   Do **not** use on buckets with a **retention policy**.
-   They come **disabled** by default.

#### `gsutil cp` parameters

-   `parallel_composite_upload_threshold`: minimum total file size to perform a composite upload.
-   `parallel_composite_upload_component_size`: maximum size of each temporary object.

Performance diagnostics: `gsutil perfdiag`.

#### Storage Transfer Service

Secure, low-cost transfers from **on-premises** or other clouds (**AWS S3 and Azure**). Restrictions:

#### < 1 billion

files per transfer ("less than a billion").

#### ≤ 100 agents

per transfer project.

#### \> 1 Mbps

bandwidth limit above 1 Mbps.

#### Transfer Appliance

**Physical** box for migrating large volumes when **there is little bandwidth**: secure, fast transfer. Two versions: **TA40 (40 TB)** and **TA300 (300 TB)**. Recommended for workloads of **10 TB or more**.

The source states that `gsutil` and Storage Transfer Service are good options for copying from on-premises or from another cloud provider.

#### BigQuery Data Transfer Service

Automates data movement **into BigQuery** on a scheduled, managed basis: once the transfer is configured, it loads the data automatically at the frequency you define.

### Which storage do I choose?

What do you need to store?

⬇

🧱 Disk for a VM? → **BLOCK**

📁 Shared file system (NFS)? → **FILE**

🪣 Objects/blobs via API, unlimited scale? → **OBJECT**

⬇

Data must persist → **PD / Hyperdisk**  
Temporary, max IOPS → **Local SSD**

**Filestore**  
(BASIC, ENTERPRISE, HIGH\_SCALE)

**Cloud Storage**  
\+ class / Autoclass

| Scenario | Choose | Why |
| --- | --- | --- |
| Boot disk / DB on a VM | Persistent Disk (`pd-balanced` / `pd-ssd`) or Hyperdisk Balanced | Block, persistent, resizable. |
| SAP HANA / Oracle with provisioned IOPS | `pd-extreme` / Hyperdisk Extreme | Configurable IOPS. |
| Cache, rendering, temporary processing space | Local SSD (375 GB × up to 24 = 9 TB) | Minimum latency; ephemeral. |
| Several VMs reading the same disk | Persistent disk in multi-reader mode | No impact on cost/performance. |
| Shared NFS folder (NAS) | Filestore | Managed file system. |
| Web content, video, backups, unstructured data, user photos | Cloud Storage (or Firebase Storage for apps) | Objects, unlimited scale, global access. |
| Monthly / quarterly / yearly backups | Nearline / Coldline / Archive | Depending on access frequency and minimum duration. |
| Unpredictable access | Autoclass | Changes class automatically. |
| Regulatory immutability | Retention + lock | Cannot be reduced or deleted. |
| Mount a bucket as a folder on Linux/macOS | Cloud Storage FUSE | File semantics over objects (not NFS). |

**Quick rules:** (1) Block ≠ object: a PD only attaches to VMs/GKE; Cloud Storage is accessed via API. (2) Data that must outlive the VM → never local SSD. (3) ≥ 10 TB and low bandwidth → Transfer Appliance. (4) From AWS S3/Azure → Storage Transfer Service. (5) Scheduled load into BigQuery → BigQuery Data Transfer Service. (6) Backups/DR → Nearline or colder depending on frequency.

### Self-assessment

**A video rendering app needs the lowest possible latency for intermediate files that are regenerated on every job. Which storage?**

**Local SSD**: very high IOPS and low latency, physically on the host (375 GB per disk, up to 24 = 9 TB). It is ephemeral, but the intermediates can be regenerated. A persistent disk would be slower and unnecessary.
**A company uploads 400 TB from its data center over a 100 Mbps link and needs to migrate it soon. Recommended option?**

**Transfer Appliance** (TA300, 300 TB; recommended from 10 TB and with low bandwidth). Gsutil or Storage Transfer Service would take too long because of the bandwidth. With more than one unit depending on the volume.
**A regulation requires that records cannot be deleted for 7 years, not even by an administrator. What do you configure on the bucket?**

A 7-year **retention policy** and **lock it**. Once locked, it cannot be removed and its period cannot be reduced. It is applied retroactively to existing and new objects.
**The objects in a bucket have unpredictable access patterns and you don't want to manage rules or pay early deletion fees. What do you do?**

Enable **Autoclass**: objects start in Standard, move down to colder classes if not accessed, and return to Standard when read. There are no early deletion or retrieval charges (there is a per-object management fee; objects < 128 KiB are not managed).
**Several Linux VMs must share a managed NFS file system for a legacy app. Which service?**

**Filestore** (NAS). Cloud Storage FUSE mounts buckets but is **not** NFS/CIFS on the backend; a persistent disk is block storage, not a shared network file system (except in read-only multi-reader mode).

04

## Databases in Google Cloud

Managed services for data that doesn't go in buckets: choosing well among Cloud SQL, Spanner, Bigtable, Firestore, Memorystore, and BigQuery is one of the most frequent decisions on the PCA exam.

Databases are used as the structure for data that is not stored in buckets. GCP offers a **managed** service for each type of workload.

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

Documents, key-value.

FirestoreCloud Bigtable

### Bare Metal Solution for Oracle

**Relational** database for migrating Oracle workloads to GCP through **lift-and-shift**. Reliable, certified, secure, high-performance, fully managed infrastructure on a low-latency network.

#### Used for

-   Legacy applications.
-   Data center retirement.

#### Key idea

Oracle is not redesigned: it is moved as is, without refactoring.

### Cloud SQL

**Fully managed** database service to set up, maintain, and administer relational databases on GCP. A good choice for databases that run on **a single server**; the user chooses the machine type and disk type.

🐬

#### MySQL

Versions 5.6, **5.7 (default)**, and 8.0.

🐘

#### PostgreSQL

Versions 9.6, 10, 11, 12, **13 (default)**, and 14.

🪟

#### SQL Server

Versions 2017 and 2019 (Web, Express, Enterprise, and Standard).

#### Capabilities and limits (vertical scaling)

#### 96

CPU cores

#### 624+ GB

of RAM

#### 40 000

IOPS

#### 30 TB

of storage

-   Automatic data encryption.
-   Seamless **vertical** scalability as data grows.
-   Read replicas and cross-region support.

**Used for:** ERPCRME-commerce and WebSaaS applications

Connecting to a database:

\# Conectar a una instancia de Cloud SQL
gcloud sql connect <mi\_instancia> --user=root

#### What is a Cloud SQL instance?

Each Cloud SQL instance runs on a Google Cloud instance (VM). The database is stored on a **persistent disk** and a **static IP address** is provided to ensure a persistent connection between the application and the instance.

*HA: standby VM in another zone, same region and identical configuration. Read replicas scale reads.*

#### High availability (HA)

The **HA** option provides a standby VM in **another zone** with a configuration identical to the original. When configuring it you can select a primary and a secondary zone.

-   Default zones: `ANY` for the primary zone and `ANY` (different from the primary) for the secondary.
-   If both primary and secondary zones are specified, they must be **different**.
-   When enabling HA you need a second instance configured as a **failover replica** in the **same region**, but in a **different zone**.

#### Backups and recovery

Cloud SQL supports automated backups and **point-in-time recovery** (PITR). For PITR you must enable on the instance:

**1\. Automatic backups**automatic backup

**2\. Binary logging**binary log (binary registry)

**3\. PITR**point-in-time recovery

#### SQL Server across multiple zones

Within Cloud SQL you can create MS SQL Server instances. For a multi-zone high availability solution you must use:

-   Windows Server Failover Clustering.
-   SQL Server AlwaysOn Availability Groups.

If the question says "relational database in **a single region**, MySQL/PostgreSQL/SQL Server, minimal change" → **Cloud SQL**. HA = failover replica in **another zone of the same region**; protection against a region failure = cross-region replica. PITR requires automatic backups + binary logging.

### Cloud Spanner

Fully managed **relational** database with **unlimited scaling**, **strong consistency**, and availability of up to **99.999%**. Supports **horizontal** scalability across regions.

#### Performance

-   Up to **2,000 QPS** per node.
-   Shards automatically based on request volume and data size.

#### Security

-   Data encrypted at rest and in transit.
-   Integrated with Cloud Identity for user accounts in applications.
-   Cloud Identity + IAM control authorizations on Spanner resources.

#### Used for

-   Video games.
-   Global financial ledger.
-   Supply chain / inventories.
-   Logistics applications that need accurate information.

"Global transactions", "strong multi-region consistency", "relational horizontal scale", "99.999%" → **Cloud Spanner**. Cloud SQL only scales vertically.

### Cloud Bigtable

Fully managed, scalable **NoSQL** **key-value** database for large analytical and operational workloads, with up to **99.999%** availability.

-   Scales to **billions of rows** and **thousands of columns**: terabytes or even petabytes.
-   Ideal for large amounts of single-keyed data with very low latency.
-   High read and write throughput with latency **under 10 ms**.
-   Integrates with Big Data tools: **Hadoop, Dataflow, and Dataproc**.
-   Command-line interaction with `cbt`.

\# Herramienta de línea de comandos de Bigtable
cbt ls

**Used for:** Financial data analysisIoTMarketing dataGraph dataTime series

#### Supported data types

Treats **all data as raw byte strings**. It only tries to determine the type when you want to increment operations: it must be a **64-bit integer** encoded as an **8-byte big-endian** value.

#### Visualization and operation

Bigtable **cannot** be used directly with Data Studio; the only way is through BigQuery:

**Bigtable → Data Studio**❌ not direct

**Bigtable → BigQuery → Data Studio**✅ correct

To **minimize operational overhead**, create a **multi-cluster** Bigtable instance and use **Bigtable replication** to keep the clusters in sync.

"Millions of IoT events / time series / latency < 10 ms / single key" → **Bigtable**. "High availability with low maintenance" → instance with several clusters and replication.

### Firestore

Formerly known as **Cloud Datastore**. Fully managed, **serverless** **NoSQL document** database with automatic scaling, high performance, and ease of application development.

**Used for:** Mobile, web, and IoT appsReal-time syncOffline sync

-   Provides an **emulator** to emulate the production environment locally, useful for local development and testing.
-   If indexes are missing, they must be created again:

\# Crear índices a partir de un fichero YAML
gcloud datastore indexes create <index-file.yaml>

Firestore best practice: use **batch operations** instead of individual ones for reads, writes, and deletes: they perform several operations with the same overhead as a single one.

### Memorystore

Managed service for **Redis** and **Memcached**: **in-memory** data on customizable nodes. High availability, **99.9% SLA**, and a secure database solution.

#### Capacity

-   Instance scaling up to **300 GB**.
-   Up to **12 Gbps** of network throughput.

#### Used for

-   Caching.
-   Video games and game leaderboards.
-   Social network chats or news feeds.

#### Memorystore for Memcached: service tiers

| Tier | Cost | Capacity |
| --- | --- | --- |
| **Shared** (default) | Free | Best-effort cache |
| **Dedicated** | Per GB per hour of cache size | Fixed capacity allocated exclusively to your application |

Cache pattern: store the result under a **single key** so queries are served from the cache and not directly from the DB. The **dedicated tier** is recommended, with the key built from the **query hash**.

"Reduce DB read load", "cache", "sub-millisecond latency", "game leaderboards" → **Memorystore**.

### Firebase

**Real-time** sync **NoSQL** database that stores data as **JSON documents**. It lets you store, sync, and query app data at global scale. **Serverless** architecture.

**Used for:** Chat and messaging appsAd optimization based on user behaviorMobile sign-ins

#### Other NoSQL databases available on GCP

#### MongoDB Atlas

Global cloud database service for modern applications.

#### Google Cloud Partners

Managed open source partner solutions: MongoDB, Datastax, Redis Labs, and Neo4j.

### BigQuery

Fully managed, **serverless** **enterprise data warehouse** with built-in machine learning. It runs SQL queries over large volumes of data without managing infrastructure: **terabytes in seconds and petabytes in minutes**. It separates the compute engine from storage (more flexibility). Designed annual durability of **99.999999999% (11 nines)**.

\# BigQuery usa su propia CLI: bq (no gcloud)
bq head <dataset.tabla>
bq query --dry-run 'SELECT ...'

#### Predefined IAM roles

| Role | Allows |
| --- | --- |
| `dataViewer` | List projects and tables; get table data and metadata. Allows running queries. |
| `dataEditor` | Same as dataViewer + create and modify tables and datasets. |
| `dataOwner` | Similar to dataEditor, but can also create, modify, and delete datasets. |
| `metadataViewer` | List tables, projects, and datasets. |
| `user` | List projects and tables, view metadata, create datasets, and create jobs. |
| `jobUser` | List projects and create jobs and queries. |
| `admin` | All operations on BigQuery resources. |

#### Costs and best practices

-   You are billed for **stored data** and for **data scanned** when answering queries.
-   To avoid overspending, optimize queries so they return only the information you need.
-   To see the structure or a data sample: **Preview** or `bq head` (no query cost).
-   `--dry-run` returns an estimate of the number of bytes read if the query were run.

Never use `SELECT *` to "peek" at a table: use Preview, `bq head`, or `--dry-run`.

#### Data loading, views, and partitions

-   Load formats: **CSV, JSON, Avro, ORC, and Parquet**.
-   Loading local files: limit of **10 MB** or **16,000 rows**; to exceed it, use the command line.
-   Creating a view requires the `bigquery.datasets.create` permission.
-   Creating partitioned tables requires: `bigquery.tables.create`, `bigquery.tables.updateData`, and `bigquery.tables.getData` (to access the data you write to the table).
-   **Data expiration**: create a date/time-partitioned table with an expiration value; when the partition expires, the data is deleted.

#### Auditing without exposing PII

Auditors must not see PII in admin activity logs. There is a dashboard with access to historical BigQuery logs and, on request, to Cloud Logging admin activity logs. Solution: **enable Logging export to BigQuery** and use **ACLs and views** to limit the data shared with the auditor.

#### Workflow for real-time analytics

**Cloud Pub/Sub**collects sensor data

**Dataflow**data analysis

**BigQuery**stores the results

#### BigQuery Data Transfer Service

Specialized service for loading data from other cloud services, such as **Google Ads** and **Google Ads Managers**; also from other cloud storage services such as **AWS S3**. It lets you schedule the automation and management of recurring loads from AWS S3 to BigQuery. Required permissions:

-   `bigquery.transfers.update`
-   `bigquery.datasets.update`

"Petabyte-scale SQL analytics, serverless, data warehouse, BI" → **BigQuery**. "Recurring loads from SaaS/AWS S3 with no code" → **Data Transfer Service**. "Sensor streaming to analytics" → Pub/Sub → Dataflow → BigQuery.

### Which type of DB should I use?

*Simplified decision tree: follow the questions from top to bottom.*

#### OLTP

On-Line Transaction Processing: **Cloud SQL** and **Cloud Spanner**.

#### OLAP

On-Line Analytical Processing: **BigQuery**.

#### NoSQL

**Firestore** and **Cloud Bigtable**.

#### Comparison table

| Service | Type | Scale | Consistency / availability | Use cases |
| --- | --- | --- | --- | --- |
| **Bare Metal (Oracle)** | Relational | Dedicated hardware | Managed, low-latency network | Legacy apps, data center exit |
| **Cloud SQL** | Relational (OLTP) | Vertical: 96 vCPU, 624+ GB RAM, 30 TB, 40,000 IOPS; read replicas | HA with failover replica in another zone | ERP, CRM, e-commerce/Web, SaaS |
| **Cloud Spanner** | Relational (OLTP) | Unlimited horizontal, multi-region; 2,000 QPS/node | Strong consistency; 99.999% | Video games, global financial ledger, inventory, logistics |
| **Cloud Bigtable** | NoSQL key-value | Billions of rows; TB–PB | < 10 ms; 99.999% | Financial, IoT, marketing, graphs, time series |
| **Firestore** | NoSQL documents | Autoscaling, serverless | Real-time and offline sync | Mobile, web, IoT apps |
| **Firebase** | Real-time NoSQL JSON | Global, serverless | Real-time sync | Chat, ads, mobile login |
| **Memorystore** | In-memory cache (Redis/Memcached) | Up to 300 GB; 12 Gbps | 99.9% SLA | Cache, leaderboards, feeds, chats |
| **BigQuery** | Analytics (OLAP, data warehouse) | TB in seconds, PB in minutes; serverless | 11 nines durability | BI, analytics, ML, real-time analytics |

### Extensions New

These services do not appear in the original document; they are general PCA exam knowledge (not verified with the MCP in this guide).

Extension

#### AlloyDB for PostgreSQL

Managed, high-performance PostgreSQL-compatible database for demanding transactional and analytical workloads. An alternative to Cloud SQL for PostgreSQL when you need more performance and availability.

Extension

#### Datastream

Serverless **CDC** (change data capture) and near-real-time replication service from operational databases (e.g., Oracle, MySQL, PostgreSQL) to BigQuery or Cloud Storage.

Extension

#### Database Migration Service (DMS)

Migrates databases to Cloud SQL or AlloyDB with minimal downtime (continuous migration). Ideal for "migrate on-premises MySQL/PostgreSQL with minimal downtime".

**Source**On-premises / other cloud DB

**DMS**continuous migration

**Cloud SQL / AlloyDB**managed target

**Datastream**CDC → BigQuery

### When to use what (exam rules)

| If the question says… | Choose |
| --- | --- |
| Global transactions, strong consistency, relational horizontal scale | Cloud Spanner |
| Existing MySQL/PostgreSQL/SQL Server application, single server, minimal change | Cloud SQL |
| Migrate Oracle as is, exit a data center | Bare Metal Solution |
| IoT, time series, low latency < 10 ms, petabytes per key | Bigtable |
| Mobile/web app, documents, offline/real-time sync | Firestore / Firebase |
| Cache, reduce DB load, game leaderboards | Memorystore |
| Data warehouse, analytical SQL over PB, serverless | BigQuery |
| Migrate a DB with minimal downtime / replicate changes to BigQuery | DMS / Datastream |

Classic trap: choosing Cloud SQL for "global scale with consistency". Cloud SQL scales vertically and lives in one region; that is what Spanner is for. And Bigtable is **not** a transactional relational database, nor does it connect directly to Data Studio.

### Self-assessment

**A financial company needs a relational transaction ledger that is consistent across several regions with 99.999% availability. Which service?**

**Cloud Spanner**: relational, strong consistency, horizontal scaling across regions, and up to 99.999%. Cloud SQL only scales vertically.
**Millions of IoT sensors send time series with latency < 10 ms, and analysts want to view them in Data Studio. Which architecture?**

Store in **Bigtable** and connect **Bigtable → BigQuery → Data Studio**, because Data Studio does not connect directly to Bigtable.
**You want to enable point-in-time recovery on a Cloud SQL instance. What must you enable?**

**Automated backups** and **binary logging**. Without both, there is no PITR.
**You need to reduce BigQuery cost and know how much data a query will scan before running it.**

Use `bq query --dry-run` (estimates bytes read) and query only the columns you need; to see sample data, use Preview or `bq head`.
**A web app keeps running the same heavy queries against the DB. How do you reduce the load?**

Use **Memorystore** (Memcached dedicated tier or Redis) as a cache, with a key generated from the **query hash**.

05

## Network resources

VPC, firewall, load balancing, DNS, CDN, hybrid connectivity, and perimeter security: the most important resources for everything else to work, and a block that is heavily tested on the PCA exam.

It is a complex topic, but easy to deploy within GCP. Chapter map:

🧱

#### Foundation

VPC, subnets, firewall, Shared VPC, VPC Peering, IAP.

⚖️

#### Delivery

Cloud Load Balancing, Cloud CDN, Cloud DNS, Traffic Director.

🔗

#### Hybrid

Peering, Interconnect, Cloud VPN, Cloud Router, NCC.

🛡️

#### Security

Cloud IDS, Cloud Armor, VPC Service Controls, Cloud NAT.

### Cloud IDS — Intrusion Detection System

🕵️

#### Cloud intrusion detection system

Managed service that helps detect certain **malware, spyware, command-and-control attacks**, and other network-based threats.

It works by creating a **peered network with mirrored VMs** (mirrored traffic).

### Cloud DNS

**Global, resilient, high-performance** Domain Name System (DNS) service that publishes your domain names to the global DNS in a cost-effective way. It is a hierarchical, distributed DB that lets you store IP addresses and other data and look them up by name. You publish zones and records **without the burden of managing your own DNS servers and software**.

🌍

#### Public zone

Visible to the **public Internet**.

🔒

#### Private zone (managed)

Visible only from **one or more VPC networks** that you specify.

"Resolve internal names only within the VPC" → **private zone**. "Publish the website's domain to the Internet" → **public zone**.

### Cloud Load Balancing

Managed, **software-defined** service that lets you place GCP resources behind **a single IP address** that is accessible externally or internally to the VPC network. It distributes traffic across multiple instances of your application, reducing the risk of performance issues. It serves content as close as possible to users and can respond to **more than one million queries per second**.

*Global load balancing: a single anycast IP, backends in several regions, and a URL map that routes HTTPS requests to backend services or buckets.*

#### Load balancer types

| Scope | Type | What it does / when |
| --- | --- | --- |
| Global | External HTTP(S) | For HTTP(S) traffic. The most common load balancer for a typical web application. |
| SSL Proxy | Reverse proxy that distributes SSL traffic from the Internet to VMs in your VPC. Designed for traffic that is **not HTTP(S)**. |
| TCP Proxy | Reverse proxy that distributes TCP traffic from the Internet to VMs in the VPC. For TCP on specific well-known ports, such as SMTP (25). |
| Regional | Regional TCP/UDP (external) | Regional **pass-through** load balancer. Distributes external traffic across VMs in the same region. |
| Internal HTTP(S) | Proxy-based Layer 7; runs and scales services behind an **internal IP**. Distributes HTTP/HTTPS to backends on GCE and GKE. |
| Internal TCP/UDP | Regional, built on the **Andromeda** network virtualization stack. Distributes traffic across internal VMs in the same region within a VPC. |

🌐

#### Global vs regional

-   **Global**: backends in several regions, users reach the same applications and content through a single **anycast** IP; IPv4 and IPv6.
-   **Regional**: backends in one region; **IPv4** only; uses the **Standard** Network Service Tier.

↔️

#### Internal vs external

-   **Internal**: distributes traffic to instances within GCP.
-   **External**: distributes Internet traffic to the VPC; requires the **Premium** Network Service Tier.

#### More details

-   **IPv6** on proxy load balancers: Global External HTTPS LB, External SSL Proxy LB, and External TCP Proxy LB.
-   **URL maps** (on external LBs —global, regional, and classic— and internal): a set of rules that route incoming HTTPS requests to specific backend services or buckets. A minimal URL map matches all incoming request paths.

#### Decision tree: which load balancer?

Internet (external) or VPC-internal traffic?

⬇

External (Premium)

⬇

HTTP(S)?

⬇

Yes → External HTTP(S) (global)

No → SSL or TCP with backends in several regions? → SSL Proxy / TCP Proxy (global)

No, one region, pass-through → Regional TCP/UDP

Internal

⬇

Layer 7 (HTTP/HTTPS)?

⬇

Yes → Internal HTTP(S)

No (TCP/UDP) → Internal TCP/UDP

"One IP, users worldwide, web" → **global external HTTP(S)** (anycast, Premium). "Non-HTTP traffic encrypted with SSL" → **SSL Proxy**. "SMTP or other specific TCP" → **TCP Proxy**. "Single region / cheap tier" → regional + **Standard** tier. "Microservices with internal IP" → **internal**.

extension Google has reorganized the lineup (application and network load balancers, external/internal, regional/global/classic, and pass-through vs proxy). The document's classification is still valid for exam reasoning; treat the exact names such as "Application Load Balancer" (Layer 7) and "Network Load Balancer" (Layer 4) as modern equivalents.

### GCP network peering services

Also known as _peering_: the procedure of interconnecting two separate networks so they exchange traffic (e.g., GCP resources with a company's private network or a data center). Two main solutions:

🔌

#### Direct Peering — direct traffic exchange

Creates a **dedicated connection** between a private network and **Google's edge network**.

Google Workspace only It is not used to access GCP compute resources.

🏢

#### Carrier Peering — through providers

Through a service provider (e.g., **Verizon**). Access Google applications through enterprise network services that connect your infrastructure to Google.

-   Higher availability and lower latency.
-   It is commonly used for security, to expose only part of the network to the public Internet when accessing GCP resources.

Direct/Carrier Peering is **not** the same as **VPC Peering** (between two VPCs, see below) or Interconnect.

### Google Cloud hybrid connectivity

*Three paths from the on-premises network to the VPC: Dedicated Interconnect (physical), Partner Interconnect (through a provider), and Cloud VPN (IPsec over the Internet). Cloud Router exchanges routes using BGP.*

#### Cloud Interconnect

Offers **enterprise-grade** connections to GCP through Google services.

🧵

#### Dedicated Interconnect — dedicated interconnection

-   **Dedicated physical connection** between Google and your on-premises network.
-   Transfers **large amounts of data**; it can be more cost-effective than paying for more bandwidth on the public Internet.
-   **99.99% SLA** availability.
-   Default attachment capacity of **10 Gbps**; maximum of **20 Gbps or 50 Gbps**. Used to solve latency problems.
-   **Disaster Recovery**: use Dedicated Interconnect with **Cloud VPN HA** as a backup in case the first one fails.

🤝

#### Partner Interconnect — Google Partner Interconnect

-   Connectivity between your on-premises network and your VPC through a **supported service provider**.
-   Providers already have physical connections to Google's network that they offer to their customers.
-   After establishing connectivity with the provider, you request a partner interconnect from them; once it is provisioned, you pass traffic between your networks through the provider's network.

#### Cloud VPN

Networking service that secures traffic between GCP (VPC) and another connection endpoint through an **IPsec** connection. One VPN gateway **encrypts** the traffic between the two networks and the other **decrypts** it; it ensures that data coming from the public Internet is secure before reaching GCP. It also lets you connect two Cloud VPN instances to each other. It supports **ECMP** as long as the tunnel is available.

🧓

#### Classic VPN 99.9%

-   A single interface and a single external IP.
-   Tunnels with dynamic (BGP) or static (route-based or policy-based) routing.
-   **99.9%** SLA.

from the original Note: certain features will stop being available from **March 31, 2022**.

🚀

#### High availability (HA) VPN 99.99%

-   Securely connects your on-premises network to a VPC using IPsec **in a single region**.
-   **99.99%** SLA (with two interfaces and two external IPs).

**Basic components to deploy a VPN:** Cloud VPN Gateway · Cloud Router · Peer Gateway.

#### Comparison table: HA VPN vs classic VPN

| Feature | High availability VPN | Classic VPN |
| --- | --- | --- |
| SLA | **99.99%** when configured with two interfaces and two external IP addresses. | **99.9%**. |
| External IP and forwarding rule creation | External IP addresses are created from a pool; **does not require forwarding rules**. | External IP addresses and forwarding rules must be created. |
| Routing options | Dynamic routing (BGP). | Static routing. Dynamic routing (BGP). |
| Two tunnels from one Cloud VPN gateway to the same peer gateway | Supported | Not supported |
| API resources | `vpn-gateway` resource | `target-vpn-gateway` resource |

#### When to use what (hybrid connectivity)

| If the question says… | Choose | Why |
| --- | --- | --- |
| Large data volumes, low latency, 99.99%, your own physical connection | Dedicated Interconnect | Physical Google↔on-premises connection; 10 Gbps attachments by default. |
| Interconnection without reaching a Google point of presence | Partner Interconnect | Done through a provider with an existing connection to Google. |
| Fast IPsec encryption, low cost, moderate traffic | Cloud VPN (HA) | IPsec tunnel over the Internet; HA offers 99.99%. |
| Backup (DR) for an Interconnect | Cloud VPN HA | The document recommends it in case the first one fails. |
| Google Workspace apps only | Direct Peering | Not suitable for GCP compute resources. |

**VPN vs Interconnect:** VPN = encrypted (IPsec) over the **public Internet**, quick to set up and cheap; Interconnect = **dedicated/private** connection, more bandwidth and lower latency. If it requires a **99.99% SLA** with VPN → **HA VPN** (two interfaces and two external IPs), not classic (99.9%). For DR of a Dedicated Interconnect → **Cloud VPN HA**.

extension 99.99% availability on Interconnect requires a redundant topology (several connections in different edge availability zones / metros), not a single connection: always design with redundancy. This detail is not included in the original document.

### Cloud Router

**Fully distributed and managed** GCP service that uses the **Border Gateway Protocol (BGP)**; it programs custom dynamic routes and scales with your traffic. It works for legacy networks and VPCs. It exchanges routes dynamically between your VPC and your on-premises network: prefix and next-hop changes are propagated automatically, **with no static routes**.

**Dedicated Interconnect**BGP

**Partner Interconnect**BGP

**HA VPN**BGP

**Router appliance**part of Network Connectivity Center

Cloud Router can **block SYN floods**. \*Half-open attack: a type of DDoS that tries to make a server unavailable to legitimate traffic by consuming all of its network resources.

### Cloud VPC — Virtual Private Cloud

Virtual version of a physical network, implemented inside Google's production network using **Andromeda**. Projects can contain multiple VPC networks. New projects start with a **default** network with one subnet in each region. It provides network connectivity to GCE, GKE, and others.

🌍

#### VPC = global resource

A VPC spans all regions.

📍

#### Subnet = regional resource

A subnet can only be created in one region (each subnet belongs to a region). Subnets in the same VPC are interconnected with each other.

🧮

#### IP range

Each subnet controls the IP range of its instances. Minimum for a primary or secondary range: **8 IPs (/29)**.

#### Auto mode vs custom mode

🤖

#### Auto mode VPC

Automatically creates subnets in **every region**.

🛠️

#### Custom mode VPC

Starts with **no subnets**: full control. You can create more than one subnet per region.

"Full control of addressing / avoid overlaps with on-prem" → **custom mode**. The _default_ (auto) network is not recommended for production.

#### Subnets

-   **Private Google Access**: lets VMs with **only a private IP** reach the public IP of Google services and APIs; traffic leaves through the default route (`0.0.0.0/0`).
-   Valid private IPv4 ranges (RFC 1918): `10.0.0.0/8` · `172.16.0.0/12` · `192.168.0.0/16`.
-   You can **expand** a subnet's range; the new prefix length must be **smaller** than the original.

\# Expandir el rango IP de una subred
gcloud compute networks subnets expand-ip-range <my-subnet> --region=region --prefix-length=X

The document writes `gcloud compute network subnets …` with a long dash; the real subcommand syntax is `networks subnets` with `--region`.

#### Shared VPC

Host project (hosts the common VPC network)

⬇ Internal IPs

Service project 1

Service project 2

Service project N

-   Connects resources from several projects to a common VPC network so they can communicate securely and efficiently using internal IPs.
-   Connects projects **within the same organization** (same folder or different ones).
-   You must designate a **host project** and attach one or more **service projects** to it.
-   Useful for **isolating permissions and access** to resources.

#### VPC Peering

**Internal IP** connectivity between two VPC networks, regardless of whether they are in the same project or organization. Traffic stays within Google's network and is **not routed over the Internet**.

Same organization, several projects, centralized network administration → **Shared VPC**. Two independent VPCs (even from different organizations) that must talk over internal IP → **VPC Peering**.

extension VPC peering is **not transitive**: if A↔B and B↔C, A cannot reach C. Also, subnets with overlapping IP ranges cannot be peered. General exam knowledge, not included in the document.

#### Cloud Firewall — VPC firewall rules

They apply to a project and a specific network. They allow or deny connections to or from VMs according to your configuration. Enabled rules are always enforced and protect instances regardless of configuration and operating system, **even if they have not started**.

-   Each rule applies to **either incoming or outgoing** connections, but not both.
-   They support IPv4; IPv6 as well in VPCs with the protocol enabled. They are specified in CIDR notation (e.g., `192.168.1.0/24`).
-   Each rule contains IPv4 **or** IPv6 ranges, not both.
-   Action: **allow** or **deny**; they take effect whenever they apply.
-   When creating the rule you must select a VPC network (the configuration is tied to it), even if it applies at the instance level.
-   They do not reassemble fragmented TCP packets: the rule applies only to the **first fragment**, which contains the TCP header.
-   You can use **network tags** and firewall rules to segment traffic.

#### Maximum stateful connections

| Instance machine type | Maximum number of stateful connections |
| --- | --- |
| Shared-core machines | 130.000 |
| Instances with 1 to 8 virtual CPUs | 130,000 connections per vCPU |
| Instances with more than 8 virtual CPUs | 1,040,000 connections in total |

#### Default rules

| Name | Direction | Priority | Source ranges | Action | Protocol and ports | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `default-allow-internal` | ingress | 65534 | 10.128.0.0/9 | allow | tcp: 0-65535  
udp: 0-65535 | Allows incoming connections to VMs from other VMs in the same VPC. |
| `default-allow-ssh` | ingress | 65534 | 0.0.0.0/0 | allow | tcp: 22 | Allows SSH, SCP, or SFTP connections. |
| `default-allow-rdp` | ingress | 65534 | 0.0.0.0/0 | allow | tcp: 3389 | Allows Microsoft RDP connections. |
| `default-allow-icmp` | ingress | 65535 | 0.0.0.0/0 | allow | icmp | Allows use of the ping tool. |

Lower priority number = **higher priority** (0 is the highest). Default rules (65534/65535) have the lowest priority, so any rule of yours overrides them. All ingress is implicitly denied unless a rule allows it.

#### Identity-Aware Proxy — IAP

🪪

#### IAP — global service

-   **Central authorization** layer for operations accessed over HTTPS.
-   Used for **TCP forwarding**: an encrypted tunnel to forward **SSH, RDP**, and other traffic to VMs.
-   Lets you connect to Linux/Windows instances **without an external IP** (SSH/RDP through IAP).
-   IAP proxies connect to the VM's **primary internal IP on nic0**.

"Administer VMs without an external IP, bastion, or VPN" → **IAP TCP forwarding**.

### Serverless VPC Access

Connects directly to the VPC from serverless environments: **Cloud Run, App Engine, and Cloud Functions**. The environment sends requests to the VPC using **internal DNS and internal IPs**.

🙈

#### Benefit 1

Requests to the VPC are **never exposed to the Internet**.

⚡

#### Benefit 2

It can have **lower latency** than the Internet.

### VPC Service Controls

*The VPC Service Controls perimeter protects managed services: they are accessed only from inside the corporate network/authorized perimeter.*

-   They mitigate the risk of **data theft (exfiltration)** in GCP services such as **Cloud Storage and BigQuery**.
-   They create **perimeters** that protect resources and data of the services you explicitly specify.
-   Clients inside a perimeter with private access to resources cannot reach unauthorized resources outside the perimeter.
-   Resources can be accessed only while inside the corporate network.

"Prevent data exfiltration from BigQuery/Cloud Storage even with valid credentials" → **VPC Service Controls** (IAM alone is not enough).

### Cloud CDN — Content Delivery Network

Uses **Google's global edge network** to deliver content closer to users and speed up sites and applications. It works with **external HTTP(S) load balancing**, which provides the frontend IPs and ports and the backends that respond. Backends are also called **origin servers**.

#### Instance group

#### Zonal NEGs

Network endpoint groups.

#### Serverless NEGs

App Engine, Cloud Run, or Cloud Functions services.

#### Internet NEGs

For external backends.

#### Cloud Storage buckets

#### Best practices to optimize the cache hit ratio

-   Cache **static** content using the cache control header (`Cache-Control`).
-   Do **not** cache user-specific content.
-   Use **custom cache keys** so Cloud CDN does not needlessly fragment the cache: they let you omit or include any combination of protocol, host, and query string.

### Traffic Director

**Managed** control plane for application networking. It enables global, highly available services with advanced application networking capabilities, such as **traffic management and observability**. It supports the **service mesh** and other patterns; for example, running microservices in a global service mesh.

extension Traffic Director is now part of **Cloud Service Mesh** (the current name of Anthos Service Mesh), which provides the managed service mesh control plane based on Istio/Envoy. In modern questions, "managed service mesh" → **Cloud Service Mesh**.

### Cloud Armor

Protects your infrastructure and applications from **Layer 3 or Layer 4 DDoS** attacks, **Layer 7** volumetric attacks, and other application-targeted attacks. It uses Google's global network to **detect and absorb** attacks and filter traffic with user-configurable **security policies**.

🛡️

#### Cloud Armor Managed Protection Plus

Managed application protection subscription that combines **Cloud Armor WAF** and **DDoS Protection** with additional services and capabilities.

"DDoS / WAF / block IPs or countries at the load balancer" → **Cloud Armor** (attached to backend services of the external LB).

### Cloud NAT

**Managed, distributed, software-defined** network address translation service. It lets resources **without an external IP** create **outbound** connections to the Internet.

-   GCE instances without external IP addresses.
-   GKE private clusters.
-   Cloud Run instances through Serverless VPC Access.
-   Cloud Functions instances through Serverless VPC Access.
-   App Engine standard environment instances through Serverless VPC Access.

"Private VMs that need to reach the Internet (updates) with no public IP and without allowing inbound connections" → **Cloud NAT**.

### Network Connectivity Center

Connectivity product with a **hub-and-spoke** architecture for managing hybrid connectivity. Each connectivity resource is a **spoke** attached to a central resource, the **hub**.

Hub

⬇ ⬆

Spoke: VPN

Spoke: Interconnect

Spoke: router appliance (SD-WAN)

Spoke: VPC

Includes the **router appliance**: you install a third-party network virtual appliance in GCP and exchange routes with Cloud Router. It allows you to:

-   Connect a network outside GCP with a third-party SD-WAN router or another virtual appliance.
-   Use Google's network as a **WAN** to connect sites outside GCP.
-   Monitor a project's traffic with a third-party firewall.
-   Use a third-party virtual router to connect VPC networks to each other.

### Network Intelligence Center

A single console to manage visibility, monitoring, and troubleshooting of the GCP network. **4 features**:

🗺️

#### Network Topology

🧪

#### Connectivity Tests

🔥

#### Firewall Insights

Firewall recommendations\*

📈

#### Performance Dashboard

\*To see details you must enable **logging** for the firewall rules. To avoid storage costs, you can disable the metadata fields by expanding the log details.

### Network Service Tiers

They let you select different network quality levels (tiers) for **outbound traffic to the Internet**.

⭐

#### Premium

Required by **global external** load balancers; anycast IP; traffic travels over Google's global network.

💲

#### Standard

Used by **regional** load balancing (IPv4 only).

### Service Directory

A single place to **publish, discover, and connect** to services consistently and reliably, regardless of the environment. It supports services on **GCP, multicloud, and on-premises** and scales to **thousands of services and endpoints** for a single project.

### Exam extensions

extension **Private Service Connect (PSC)**: exposes services (from Google, third parties, or your own) as an **endpoint with an internal IP** inside your VPC, without VPC Peering or public IPs, and without IP range overlap issues. It is the modern way to consume/publish services privately, and it replaces many uses of Private Service Access/service peering. General exam content, not included in the original document.

extension **Cloud Service Mesh** (formerly Anthos Service Mesh, which used Traffic Director as its control plane): managed service mesh with mTLS, traffic management, and observability across microservices.

### Summary: when to use what

| Need | Service |
| --- | --- |
| Detect malware / network threats through mirrored traffic | Cloud IDS |
| Public or internal DNS (private zone) | Cloud DNS |
| One global IP for a website | External HTTP(S) LB + Cloud CDN + Cloud Armor |
| Join projects in an organization into a common network | Shared VPC |
| Join two VPCs over internal IP | VPC Peering |
| Access VMs without an external IP over SSH/RDP | IAP |
| Serverless → internal VPC resources | Serverless VPC Access |
| Prevent exfiltration from BigQuery / Cloud Storage | VPC Service Controls |
| Internet egress without an external IP | Cloud NAT |
| Hybrid hub-and-spoke / SD-WAN | Network Connectivity Center |
| Network diagnostics and topology | Network Intelligence Center |
| Multi-environment service registration and discovery | Service Directory |
| Global service mesh | Traffic Director → Cloud Service Mesh |

### Self-assessment

**Your company needs to connect its data center to GCP with a 99.99% SLA using IPsec tunnels over the Internet. Which option do you choose?**

**HA VPN** configured with two interfaces and two external IP addresses (99.99%). Classic VPN only offers 99.9%.
**You have a Dedicated Interconnect and want a disaster recovery plan in case it fails. What do you add?**

**Cloud VPN HA** as a backup, as the document recommends. Cloud Router with BGP exchanges routes dynamically.
**A global web application has backends in several regions and users must reach it with a single IP. Which load balancer and which network tier?**

**Global external HTTP(S)** with an anycast IP, which requires the **Premium** Network Service Tier. Regional balancing would use Standard and IPv4 only.
**Several teams in the same organization, each with its own project, must share a network with internal IPs and separate permissions. Shared VPC or VPC Peering?**

**Shared VPC**: one host project and several service projects within the same organization; it isolates permissions and access. VPC Peering connects two independent VPCs.
**You want to prevent BigQuery and Cloud Storage data from leaving the corporate network even if someone has valid credentials. What do you use?**

**VPC Service Controls**: service perimeters that mitigate data exfiltration from managed services.

06

## Compute resources: Compute Engine and compute platforms

VMs, instance groups, templates, low-cost VMs, IaC, and hybrid solutions (VMware, Bare Metal, Distributed Cloud). It is the basis of almost every "choose the compute type and optimize cost" question.

### Compute overview on GCP

🖥️

#### Compute Engine (GCE)

VMs on Google's infrastructure (IaaS).

☸️

#### GKE

Containers orchestrated with Kubernetes (ch. 07).

🧩

#### App Engine

Serverless PaaS for web apps (ch. 08).

🚀

#### Cloud Run / Functions

Serverless containers and functions (ch. 08).

🧮

#### Pricing calculator

[cloud.google.com/products/calculator](https://cloud.google.com/products/calculator?hl=es) to estimate costs before deploying.

🤖

#### Recommender

Recommendations and insights per product, generated using heuristics, machine learning, and current usage. It uses **Cloud Monitoring metrics from the last 8 days**.

-   Example: it detects an underutilized VM and recommends **resizing the machine** to save money.

### Google Compute Engine (GCE)

Secure, customizable compute service for creating and running VMs. No upfront investment; thousands of vCPUs with fast, consistent performance.

🔌

#### Maximum NICs

**8 NICs per instance**. It also depends on the **machine type** and the **number of vCPUs**.

🖼️

#### Images

Google public Linux and Windows images, custom images (created or imported), and **Container-Optimized OS** for deploying Docker containers.

🧱

#### Machine types

Predefined or **custom**: you choose vCPU, RAM, and storage.

-   **Per-second billing** (1-minute minimum).
-   Discounts based on VM uptime (can be **25-30%**).
-   The disk can be **resized while running**.
-   No external IP + you need Internet (e.g., security patches) → enable **Private Google Access** on the instance's **subnet**.

#### Expanding the file system after enlarging the disk

| File system | Command |
| --- | --- |
| `ext4` | `sudo resize2fs /dev/device_name` |
| `xfs` | `sudo xfs_growfs mount_dir` |

#### Startup and shutdown scripts

#### ▶ Startup script

-   Copies the commands to the VM.
-   Sets the execution permissions.
-   Runs as **root** (Linux) or the **System** account (Windows).

#### ⏹ Shutdown script

-   Runs right before the instance stops or restarts.
-   Runs during the **limited shutdown period** before the VM stops.
-   Same user as the startup script (root / System).

#### Serial console (serial connection)

Used to debug **boot**, **network**, and operational issues. To enable it:

**1**Go to the **Metadata** page

**2**Edit metadata entries

**3**New entry: key `serial-port` = `TRUE`

**4**Save changes

**5**Edit the instance: Remote access → check "Enable connecting to serial ports"

### VM lifecycle

*VM states. REPAIRING: internal error or underlying machine unavailable; if the repair succeeds, the VM returns to one of the previous states.*

| State | Meaning |
| --- | --- |
| **PROVISIONING** | Resources are being allocated to the VM. It is not running yet. |
| **STAGING** | Resources are acquired and the VM is prepared for its first boot. |
| **RUNNING** | The instance is starting up or running. |
| **STOPPING** | It is stopping (request or error). Temporary state; it then enters TERMINATED. |
| **REPAIRING** | Being repaired due to an internal error or because the underlying machine is unavailable (maintenance). It cannot be used. |
| **TERMINATED** | VM stopped (by shutdown or failure). It can be restarted or deleted. |
| **SUSPENDING** | VM in the process of being suspended. |
| **SUSPENDED** | VM suspended. It can be resumed or deleted. |

### Stopping, suspending, or resetting a VM

Suspended or stopped: **no VM charges accrue**, but you **do pay** for attached resources (static IPs, persistent disk data). Ephemeral external IPs are **released** (new ones are assigned on restart); static external IPs are **kept**.

⏹

#### Stop

**ACPI** shutdown signal; waits for the guest OS to shut down → **TERMINATED**.

-   You don't need the VM but you do need its resources: internal IPs, MAC address, and persistent disks.
-   It does not preserve OS memory, device state, or application state.
-   To change properties that require stopping the service.
-   It can be restarted whenever needed.

⏸

#### Suspend

**ACPI S3** suspend signal → **SUSPENDED**.

-   You stop paying core and memory costs; you pay only for storage (cheaper) to preserve the state.
-   You quickly reactivate the OS and application state.
-   It can be resumed when needed.

🔄

#### Reset

**Forced** restart: clears memory and returns the VM to its initial state.

-   Preserves all data on persistent disks.
-   Does not change VM properties.
-   It stays in **RUNNING** during the reset.

### Snapshots

#### What they are

-   **Incremental** copy of zonal or regional persistent disks.
-   Automatic compression; used to restore to a new disk.
-   GCE stores several copies in several locations with checksums.
-   Created while the VM is running; lifecycle independent of the VM.

#### Scope

-   **Global** resources: accessible by any resource in the project.
-   Can be **shared across projects** (via Cloud Shell).

#### Restrictions

-   The storage location of an existing snapshot cannot be changed.
-   At most **once every 10 minutes** per disk; can be extended by requesting an increase of at most **6 requests in 60 minutes**.
-   The data in a snapshot cannot be edited.

**Snapshot 1**Full: all disk data

**Snapshot 2**Only new or modified data since snapshot 1

**Snapshot 3**Only changes since snapshot 2 (no unchanged data from 1 or 2)

When you **delete** a snapshot, it is immediately marked as `DELETED`; the data needed to restore another one moves to the next snapshot, **increasing its size**.

#### Sharing a snapshot across projects

\# 1) Crear la instantánea indicando el proyecto de destino
gcloud compute snapshots create <snapshot\_name> --source-disk <param> --project <project-id-dest>

\# 2) Tras completarla, crear el disco zonal/regional a partir de la instantánea
gcloud compute disks create <disk-name> --source-snapshot <snapshot\_name> --project <project-id-dest>

### OS Patch Management

Applies OS patches to a set of VMs (Windows and Linux).

📊

#### Patch compliance report

Statistics on patch status across Windows and Linux instances, with per-instance recommendations.

🗓️

#### Patch deployment

Automates software and OS patch updates; schedules patching jobs.

-   Create patch **approvals** (which ones to apply).
-   **Flexible scheduling** of when to run.
-   Advanced patch configuration.
-   Job management from a custom location.

### Images, templates, and instance groups

#### Images

Base operating environment of the instance. Once registered, it creates exact replicas of the original disk.

#### Public

Maintained by Google, open source communities, and third parties. Accessible from all projects. **No additional cost**, except for some **premium** images.

#### Custom

Available only in your project; created from boot disks or other images. No instance-level cost, but there is a **charge for image storage**.

**Process** for creating an image for an instance group (managed or unmanaged):

**1**Create a disk snapshot

**2**Create an image from a snapshot/disk/another image

**3**Instance template with the custom image

**4**Create the MIG (or unmanaged group)

**Optional**Autoscaling on the MIG (best practice)

#### Instance templates

-   Resource for creating VMs and **MIGs**; **required to create a MIG**.
-   Defines machine type, boot image or container, labels, startup script, and other properties.
-   Supports **versioning**: if there is a problem, you pick a previous template and deploy it.
-   **Global resource**, not tied to a zone/region; but if it includes zonal resources, it is restricted to that zone.
-   **No charge** for the template; only for the resources it creates.

\# Plantilla con script de inicio
gcloud compute instance-templates create app-template --metadata-from-file startup-script=<script-path>

In the source the name appears as "app template" (with a space); in the CLI the name must be a single identifier, which is why it is written `app-template`.

#### MIG vs unmanaged group

| Feature | Managed group (MIG) | Unmanaged group |
| --- | --- | --- |
| Definition | VMs treated as a single entity, based on a **template** | Set of VMs in **a single zone, VPC, and subnet** |
| Autoscaler | ✅ Yes (scales up/down with demand) | ❌ No; no horizontal scaling |
| Autohealing | ✅ Application-based (health check) | ❌ |
| Coverage | Zonal or **regional** (several zones in a region) | One zone |
| Updates | Automated rolling update | Manual |
| Typical use | Frontends, batch, stateful apps (DBs, DNS, legacy) | Group VMs with individual configuration and apply load balancing to a fleet you manage yourself |
| Recommendation | **✅ Preferred** | **Not** recommended; use MIG instead |

#### Automated MIG services

🛡️

#### High availability

-   Keeps VMs running
-   Application-based autohealing
-   Regional or zonal coverage\*
-   Load balancing

📈

#### Autoscaling

Increases instances with demand and reduces them to lower costs.

🔁

#### Automated updates

Safe rollout of new versions.

💾

#### Stateful workloads

DBs, DNS servers, legacy monolithic apps, or long-running batch jobs with checkpoints.

\***Regional** MIGs offer higher availability than zonal ones: they distribute instances across several zones in a region.

#### Rolling update: maxSurge and maxUnavailable

#### maxSurge

Maximum number of **over-provisioned** instances: how many new instances the MIG can create above its `targetSize` during the update.

Example from the source: targetSize = 5 and maxSurge = 1 → maximum of **6 instances** during the update.

#### maxUnavailable

How many instances can be **unavailable** at the same time during the update (how many go offline to be updated simultaneously).

#### Automatic / proactive update

Applies the changes on its own.

#### Selective / opportunistic

Applied when you start it manually on chosen instances or when new instances are created.

MIGs **do not support configuration files** for deploying VMs. To deploy from a configuration file, use **Deployment Manager** (now discontinued, see below).

**Troubleshooting:** if an autoscaled MIG repeatedly terminates/shuts down instances, **disable the health checks** and **add SSH keys to the project** so you can log in to the instance and fix the issue.

### Preemptible VMs

Affordable compute for **batch and fault-tolerant workloads**. 60%–91% discount Compute Engine can stop them to reclaim capacity. If one is stopped during a job, the job slows down but does not stop completely.

#### Limitations

-   They can be stopped at any time by system events (low probability, varies by day and zone).
-   They stop after **24 hours** of running.
-   Finite resources: not always available.
-   They are not live-migrated to a regular VM nor automatically restarted.
-   **No SLA**.
-   Compute Engine free tier credits do not apply.

#### Preemption process

**1**Notice: **G2 Soft Off** ACPI signal

**2**If it does not stop within **30 s**: **G3 Mechanical Off** ACPI

**3**Instance state → **TERMINATED**

\# Crear una VM interrumpible
gcloud compute instances create <nombre\_vm> --preemptible

\# Mantener el boot disk al interrumpirse (que no se elimine automáticamente)
gcloud compute instances create <instance-name> --preemptible --no-boot-disk-auto-delete

The source writes the second command as `gcloud compute instances <instance-name> –preemptible –no-boot-disk-auto-delete` (it omits the verb). Here it is shown with `create`, which is the syntactically valid form; the flags are those from the source.

**Extension:** **Spot VMs** are the current model that replaces preemptible VMs: same concept of discounted spare capacity, but **without the 24-hour limit**. They still have no SLA and can be reclaimed. For the exam, "fault-tolerant + minimum cost" → Spot/preemptible.

### Shielded VM

🔒

#### Secure Boot

Runs only software verified by the digital signature of all components with UEFI firmware.

🔑

#### Measured Boot + vTPM

**Virtual** Trusted Platform Module for storing keys and other secrets.

🧪

#### Integrity monitoring

Compares boot measurements against a trusted baseline; returns true if they match, false if not.

### Deployment Manager

**Discontinued.** Support ended on **Apr 1, 2026**; new users blocked since **Jun 30, 2026**; it will stop working after **Jun 30, 2027**. Replacement: **Infrastructure Manager (Infra Manager)**, based on **Terraform** (state in Cloud Storage; the `DM Convert` tool helps with migration). For new projects and the current exam, think **Terraform / Infra Manager**.

Infrastructure deployment service that automates the creation and management of resources using templates and configuration files. Templates are **YAML** and must contain three components:

#### `name`

String that identifies the resource in GCP.

#### `type`

Type of resource to deploy.

#### `properties`

Parameters of the type (e.g., zone or disk type).

\# Estructura genérica (ejemplo ilustrativo; el fuente muestra uno para un bucket de Cloud Storage)
resources:
- name: <nombre-del-recurso>
  type: <tipo-de-recurso>
  properties:
    <parametro>: <valor>

#### Commands: `gcloud deployment-manager <comando>`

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

### Sustained use discounts and CUDs

**Sustained use discounts:** applied automatically when you run resources for a significant portion of the month. They apply to:

#### vCPU and memory

-   Predefined and custom general-purpose types
-   Compute-optimized
-   Memory-optimized
-   Sole-tenant nodes

#### 10% premium

The **10%** premium cost of sole-tenant nodes, even if vCPU and memory are already covered by discounts.

#### GPU

GPU devices.

**Extension (CUD):** **Committed Use Discounts** are discounts **in exchange for a commitment** of 1 or 3 years on resources (vCPU/memory) or spend, in return for paying the commitment even if unused. They appear on the exam in contrast to sustained use discounts (automatic, no commitment). Specific percentages vary by machine type and are not detailed in the source.

### Hybrid and specialized solutions

#### VMware Engine

Fully managed service for running the **VMware** platform on GCP: operational continuity, lower TCO, on-demand provisioning, pay-as-you-go, and capacity optimization. It runs natively on GCP physical infrastructure; Google manages the infrastructure, network, and management services. It includes **vSphere, vCenter, vSAN, NSX-T, HCX**, and other tools.

#### Benefits

-   Infrastructure agility
-   Troubleshooting, support, and monitoring
-   Security
-   Hybrid platform
-   Convenient monitoring
-   Lower cost
-   Operational continuity and policy compatibility

#### Use cases

-   Data center retirement or migration to the cloud
-   On-demand capacity scalability
-   Disaster recovery and virtual desktops
-   Power high-performance applications and DBs
-   Unify DevOps across VMware and Google Cloud

#### Bare Metal

Secure environment for specialized workloads on **high-performance physical servers**: third-party virtualization software or applications that require **direct, low-level access** to the server. Managed solution with servers prepared for **HPE or Atos**.

#### Google's responsibility

Core infrastructure, network, physical and network security, hardware monitoring; **low-latency Cloud Interconnect** connection in the customer's environment.

#### Customer's responsibility

Software, applications, and data that are used and stored in the Bare Metal environment.

| Server | CPU cores | vCPU | Sockets | Memory | CPU platform | Ethernet |
| --- | --- | --- | --- | --- | --- | --- |
| **General purpose** |
| `o2-standard-16-metal` | 8 | 16 | 2 | 192 GB | Intel Xeon Gold, 5200 series, 3.8 GHz | 4 × 25 GbE |
| `o2-standard-32-metal` | 16 | 32 | 2 | 384 GB | Intel Xeon Gold, 6200 series, 3.2 GHz | 4 × 25 GbE |
| `o2-standard-48-metal` | 24 | 48 | 2 | 768 GB | Intel Xeon Gold, 6200 series, 3.0 GHz | 4 × 25 GbE |
| `o2-standard-112-metal` | 56 | 112 | 2 | 1.5 TB | Intel Xeon Platinum, 8200 series, 2.7 GHz | 4 × 25 GbE |
| **General purpose with high memory capacity** |
| `o2-highmem-224-metal` | 112 | 224 | 4 | 3 TB | Intel Xeon Platinum, 8200 series, 2.7 GHz | 4 × 25 GbE |
| **Memory-optimized** |
| `o2-ultramem-672-metal` | 336 | 672 | 12 | 18 TB | Intel Xeon Platinum, 8200 series, 2.7 GHz | 6 × 25 GbE |
| `o2-ultramem-896-metal` | 448 | 896 | 16 | 24 TB | Intel Xeon Platinum, 8200 series, 2.7 GHz | 6 × 25 GbE |

**Bare Metal regional availability (per the source)**

| Region | Location |
| --- | --- |
| `asia-northeast1` | Tokyo, Japan, APAC |
| `asia-northeast3` | Seoul, South Korea, APAC |
| `asia-southeast1` | Jurong West, Singapore, APAC |
| `australia-southeast1` | Sydney, Australia, APAC |
| `europe-west2` | London, England, Europe |
| `europe-west3` | Frankfurt, Germany, Europe |
| `europe-west4` | Eemshaven, Netherlands, Europe |
| `europe-west6` | Zurich, Switzerland, Europe |
| `northamerica-northeast1` | Montreal, Quebec, Canada, North America |
| `northamerica-northeast2` | Toronto, Ontario, Canada, North America |
| `southamerica-east1` | Osasco, São Paulo, Brazil, South America |
| `us-central1` | Council Bluffs, Iowa, USA, North America |
| `us-east4` | Ashburn, Virginia, USA, North America |
| `us-west2` | Los Angeles, California, USA, North America |

#### Google Distributed Cloud

Portfolio of fully managed hardware and software solutions that extends Google Cloud infrastructure and services **to the edge and to your data centers**. Ideal for local data processing, edge processing, on-premises modernization, **sovereignty**, strict data security, and privacy requirements. It lets you migrate/modernize apps and process data locally with GCP services (DBs, ML, data analytics, container management, and third-party).

#### Google edge network

#### Edge operator

#### Edge customer

#### Customer data center

📡

#### Distributed Cloud Edge

Fully managed; brings GCP infrastructure and services closer to where data is generated and consumed. It lets telecommunications providers (CSPs) run **5G Core** and **RAN** at the edge.

🏛️

#### Distributed Cloud Hosted

**Does not require connectivity to GCP** to manage infrastructure, services, APIs, or tools; it uses a local control plane managed by Anthos. For **sensitive** workloads and **digital sovereignty**.

**Anthos → GKE Enterprise.** The source says Anthos enables Distributed Cloud; Anthos was rebranded **GKE Enterprise** and its capabilities were folded into GKE or into separate products (Config Sync, Policy Controller, **Cloud Service Mesh**, Google Distributed Cloud). See ch. 07.

### When to use what? (compute)

| Need | GCE | GKE | Cloud Run | App Engine |
| --- | --- | --- | --- | --- |
| Model | IaaS (VM) | Orchestrated containers | Serverless (containers) | Serverless PaaS |
| OS control / custom software / licenses | ✅ Maximum | Medium (Standard nodes) | ❌ | Limited (flexible > standard) |
| Lift & shift of existing apps | ✅ | If they are already containerized | If they are already containerized | ❌ |
| Containerized microservices at scale | Possible, more work | ✅ | ✅ (no cluster to manage) | Possible |
| Scale to zero / no infrastructure to operate | ❌ | Autopilot: partial | ✅ | ✅ |
| Stateful apps, DBs on VMs, legacy | ✅ (stateful MIG) | StatefulSet | ❌ | ❌ |

**Extension (general exam knowledge):** the usual rule is "the most managed option that meets the requirements": Cloud Run / App Engine → GKE Autopilot → GKE Standard → GCE. Supporting table for other needs:

| If the question says… | Choose |
| --- | --- |
| Migrate VMware without refactoring | VMware Engine |
| Physical servers, direct hardware access (e.g., Oracle, HPE/Atos) | Bare Metal |
| Cloud at the edge / on-prem, sovereignty, disconnected from GCP | Distributed Cloud (Edge / Hosted) |
| Fault-tolerant batch, lowest cost | Preemptible / Spot VM |
| Predictable 24x7 usage over 1-3 years | CUD (commitment) |
| Unplanned high usage during the month | Sustained use discount (automatic) |

**Quick rules:**

• "No SLA / max. 24 h / 60-91% discount" → **Preemptible** (Spot has no 24 h limit).

• "Autoscaling, autohealing, rolling update" → **MIG**; an unmanaged group does **not** autoscale.

• "Highest availability" → **regional** MIG (multiple zones).

• "Stopped" → you pay for static IPs and disks; "suspended" → you pay for state storage.

• "Share a snapshot across projects" → `gcloud compute snapshots create … --project` + `disks create --source-snapshot`.

• "Instance template" = **global** resource, versionable, free.

• "Secure boot / vTPM / integrity" → **Shielded VM**.

• "IaC" → **Terraform / Infra Manager** (Deployment Manager is deprecated).

### Self-assessment

**A batch rendering job tolerates interruptions and must cost as little as possible. Which VM do you choose, and what should you know about its lifecycle?**

A **preemptible** (or Spot) VM: 60-91% discount. It stops after 24 h at most (preemptible), has no SLA, and no live migration or automatic restart. On preemption: ACPI G2 Soft Off, then G3 Mechanical Off after 30 s, and it moves to TERMINATED. To keep the boot disk, use `--no-boot-disk-auto-delete`.
**An autoscaled MIG keeps terminating and recreating instances in a loop. How do you investigate?**

Disable the **health checks** (which cause the continuous repair) and add **SSH keys to the project** so you can log in to the instance and diagnose it. You can also enable the serial console (`serial-port=TRUE`) to see boot problems.
**You must update the application in a MIG with no downtime. Which parameters do you use?**

Rolling update with **maxSurge** (extra instances above targetSize; with targetSize 5 and maxSurge 1 it reaches 6) and **maxUnavailable** (instances out of service at the same time). **Proactive** mode applies it automatically; **opportunistic** mode applies it only when instances are created or selected.
**A VM with no external IP needs to download patches from the Internet. What do you configure?**

**Private Google Access** on the instance's **subnet** (for Google APIs/services). For general Internet access you would also need Cloud NAT (see the networking chapter).
**One company wants to move its on-prem vSphere to GCP without rewriting the VMs, and another needs physical HPE servers for an app that requires low-level access. Which services?**

First: **VMware Engine** (vSphere, vCenter, vSAN, NSX-T, HCX on Google infrastructure). Second: **Bare Metal** (HPE/Atos servers in the solution environment, with low-latency Cloud Interconnect; the customer manages software, apps, and data).

07

## Google Kubernetes Engine (GKE)

Google's managed Kubernetes: Autopilot and Standard modes, basic objects, commands, and observability. A key piece of container and microservices architecture questions.

### What is GKE

A managed environment to **deploy, manage, and scale containerized applications** on Google's infrastructure. A GKE cluster groups several machines (Compute Engine instances) and runs open-source **Kubernetes**, which provides the mechanisms to interact with the cluster.

⚖️

#### Load balancing

For GCE instances.

🗂️

#### Node pools

Subsets of nodes within the cluster (node pools).

📈

#### Autoscaling

Of the cluster's node instance count.

⬆️

#### Automatic upgrades

Of the node software.

🩹

#### Auto-repair

Keeps nodes available and healthy.

📊

#### Logging and monitoring

With Google Cloud Operations Suite.

### Operation modes

The level of flexibility, responsibility, and control over the cluster determines the mode.

🛠️

#### Standard

-   Node configuration flexibility and **full control** over cluster management and node infrastructure.
-   You define the production configuration.
-   You pay for the **nodes** you use.

🤖

#### Autopilot

-   Cluster and node infrastructure **managed by Google**.
-   You focus on workloads; you pay only for the **resources needed** to run the apps.
-   Preconfigured with a production-optimized setup.
-   Can be considered a **serverless** option.

| Criterion | Standard | Autopilot |
| --- | --- | --- |
| Who manages nodes | You | Google |
| Control / flexibility | Full | Lower, with best practices already applied |
| Billing | Per node | Per resources requested by workloads |
| Operational effort | Higher | Lower |

### Cluster architecture

*The control plane manages the cluster; the nodes (GCE VMs) grouped into node pools run pods. The control plane's internal components are general Kubernetes knowledge (the source only mentions the cluster, nodes, and pods).*

### Kubernetes definitions

📦

#### Pod

The smallest unit in Kubernetes. Contains **one or more containers**.

🚢

#### Deployment

Controller that matches the current state (_current_) to the desired state (_desired_, YAML file). For **stateless** apps; state can be kept by attaching a **Persistent Volume (PV)** to make it persistent (stateful).

💽

#### StatefulSet

Resource to manage **persistent (stateful)** applications.

👾

#### DaemonSet

Ensures the pod runs on **all nodes**. If a node is added/removed, it adds/removes the pod automatically.

🔐

#### Secret

Secure objects for sensitive data: passwords, OAuth tokens, SSH keys.

⚙️

#### ConfigMap

**Non-confidential** data: configuration files, command-line arguments, environment variables.

**Pods**lowest level

**Deployments**middle level

**Services**highest level

**Abstraction from lowest to highest in GKE:** Pods → Deployments → Services.

#### Common uses of a DaemonSet

-   **Monitoring** daemon on every node.
-   **Log collection** daemon on every node.
-   Cluster **storage** daemon (cluster storage daemon) on every node.

### Features and commands

| Action | Command |
| --- | --- |
| Enable autoscaling on the cluster | `gcloud container clusters update <cluster-name> --enable-autoscaling` |
| Update settings of an existing cluster | `gcloud container clusters update` |
| Resize the nodes | `gcloud container clusters resize <cluster-name> --num-nodes=X` |
| List pods in all namespaces | `kubectl get pods --all-namespaces` |
| Pod information | `kubectl describe pods <pod-name>` |
| List contexts and the clusters that use them | `kubectl config get-contexts` |
| Enable monitoring and logging on an existing cluster | `gcloud container clusters update <cluster-name> --zone=<zone> --monitoring=<parameters> --logging=<parameters> --enable-managed-prometheus` |

\# Autoescalado, redimensionado y observabilidad
gcloud container clusters update <cluster-name> --enable-autoscaling
gcloud container clusters resize <cluster-name> --num-nodes=X
gcloud container clusters update <cluster-name> --zone=<zone> --monitoring=<parameters> --logging=<parameters> --enable-managed-prometheus

\# kubectl
kubectl get pods --all-namespaces
kubectl describe pods <pod-name>
kubectl config get-contexts

#### Rules and limitations

#### Pod not deployed

If a pod has not been deployed there are **no logs**. Check the **pod details** (`kubectl describe pods`) to see the warning messages.

#### GPU

You can add GPUs to **new** node pools. You **cannot** add them to **existing** node pools.

### Logging and Monitoring in GKE

**By default**Cloud Monitoring and Cloud Logging are enabled when the cluster is created

**Result**Monitoring dashboard and logs sent to Cloud Logging

**If not enabled**Logs stay on the worker node and are lost when the pod is deleted → hard troubleshooting

-   To change which metrics and logs are sent: edit the cluster in the **Cloud Logging, Cloud Monitoring, or Managed Service for Prometheus** section.
-   Recommended: **enable Logging when creating** the cluster.
-   Recommended: export Logging with a **sink to GCS** and a **Dataflow** job to import the logs from GCS into **BigQuery**.

**Anthos → GKE Enterprise.** Anthos was rebranded **GKE Enterprise**; its capabilities are now built into GKE or into separate products/features: **Config Sync, Policy Controller, Cloud Service Mesh** (formerly Anthos Service Mesh) and Google Distributed Cloud. Use "Cloud Service Mesh" for what the original document calls Anthos Service Mesh. Cloud Operations metrics are now called **Google Cloud Observability**.

**Extension:** the image registry for GKE should be **Artifact Registry** (Container Registry is deprecated). Progressive delivery: **Cloud Build + Cloud Deploy**. Pod access to Google APIs: **Workload Identity Federation for GKE** (best practice over service account keys).

### When to use what? GCE vs GKE vs Cloud Run vs App Engine

**Extension** (general exam knowledge; the source only describes each service separately).

| If you need… | Choose | Why |
| --- | --- | --- |
| Full OS control, licensed software, VM lift & shift, DBs on VMs | Compute Engine | IaaS; you manage the OS and patches (OS Patch Management) |
| Many containerized microservices, portability, Kubernetes ecosystem, sidecars/DaemonSet, GPU | GKE | Full orchestration; Autopilot reduces operations |
| Stateless HTTP/event container, scale to zero, pay per use, minimal operations | Cloud Run | Serverless containers; preferred option if you don't need Kubernetes |
| Web app with supported runtimes, simple deployment, automatic scaling | App Engine | PaaS; standard or flexible environment |
| Kubernetes without managing nodes | GKE Autopilot | Google manages nodes; you pay for pod resources |
| Kubernetes with custom node configuration | GKE Standard | Full control; you pay for nodes |

**Quick rules:**

• "No node management / serverless Kubernetes" → **Autopilot**. "Full node control" → **Standard**.

• "One pod on every node (logging/monitoring agent)" → **DaemonSet**.

• "Stateful app" → **StatefulSet** (+ Persistent Volume); "stateless" → **Deployment**.

• "Passwords/tokens" → **Secret**; "non-sensitive configuration" → **ConfigMap**.

• "GPU on an existing node pool" → **not possible**; create a new node pool.

• "Pod won't start and there are no logs" → `kubectl describe pods`.

• "GKE logs to BigQuery" → sink to GCS + Dataflow → BigQuery (per the source).

### Self-assessment

**A small team wants to run containers on Kubernetes, paying only for what their pods use and without managing nodes. Which GKE mode?**

**Autopilot**: Google manages the cluster and node infrastructure, with a production-optimized configuration; you pay for the resources the apps need. Standard requires you to manage and pay for the nodes.
**You need to run a log collection agent on every node in the cluster, including nodes added by autoscaling. Which object do you use?**

A **DaemonSet**: it guarantees one pod per node and adds/removes it automatically when a node is added/removed.
**A pod has not been deployed and kubectl logs returns nothing. How do you diagnose it?**

A pod has not been deployed and `kubectl logs` returns nothing. How do you diagnose it?

If the pod was not deployed there are no logs; use `kubectl describe pods <pod-name>` and check the warning messages (events). Also verify that Logging is enabled on the cluster: if not, logs stay only on the worker node and are lost when the pod is deleted.
**You want to add GPUs to the workloads of an existing GKE cluster. How?**

Create a **new node pool** with GPUs; GPUs cannot be added to existing node pools.
**You have a DB that must keep its data across pod restarts. Deployment or StatefulSet?**

**StatefulSet** for persistent (stateful) applications, with Persistent Volumes. A Deployment is used for stateless apps, although it can be made persistent by attaching a PV.

08

## Serverless Resources

App Engine, Cloud Run, and Cloud Functions: you provide the code, Google provides the servers. On the exam you have to choose which one fits based on timeout, containers, events, and scaling.

### Serverless overview

🌐

#### App Engine

PaaS for large-scale web apps. **Standard** and **flexible** environments (can be combined).

Timeout 60 s

📦

#### Cloud Run

Runs **containers** invoked by requests or events. Knative API.

Timeout 60 min

🧩

#### Cloud Functions

FaaS: simple, single-purpose functions triggered by events. Scales to zero.

Max. timeout 10 min

**Cloud Functions**function · event · 10 min

**App Engine**web app · code/Docker · 60 s

**Cloud Run**container · request/event · 60 min

### App Engine

A fully managed, serverless platform for developing and hosting web applications at scale. You can choose from several popular languages, libraries, and frameworks. App Engine handles server provisioning and scaling your application instances on demand.

Lets you run applications in a flexible or standard environment, or even both at once so each service takes advantage of each environment. It is a great fit for applications with a **microservices architecture**, especially if both environments are used.

1️⃣

#### One app per project

-   Each Google Cloud project can contain only **one** App Engine application.
-   Once created, its **region cannot be changed**.
-   For another region you must create a **new project**.

🔀

#### Versions and traffic splitting

-   **60-second** timeout.
-   Percentage-based traffic splitting between 2 or more versions → **A/B testing**.
-   Version control: you can **roll back to a previous version** if there is an error/failure.

#### How to split traffic

#### Cloud Shell

\# Dividir tráfico entre versiones
gcloud app services set-traffic <my-app> --split=<version-number>=weight
\# Ejemplo del fuente
--split=v2=1

#### GCP console

**1**App Engine “Versions” page

**2**Select one or more versions → click “Split traffic”

**3**Choose the splitting method and the % of traffic for each version

In the source, the example `--split=v2=1` is described as “sends all traffic to V1”; by the `versión=peso` syntax, weight 1 (100%) goes to the version indicated (v2).

App Engine is **not available in new regions** (e.g., Madrid) and is expected to become a deprecated service. If you want to use it, Google recommends choosing older regions where it does exist; another recommendation is to **refactor the application to GKE or Cloud Run**.

### Standard vs. Flexible

| Aspect | Standard environment | Flexible environment |
| --- | --- | --- |
| **Where it runs** | Instances in a sandbox (**Sandbox**) with a supported language runtime | **Docker** containers on GCE VMs |
| **Ideal traffic** | Rapid scaling; sudden spikes that require immediate scaling | Consistent traffic, regular fluctuations, or gradual scaling |
| **Languages** | Specific versions: Python 2.7, 3.7 to 3.10 · Java 8, 11, and 17 · Node.js 10, 12, 14, and 16 · PHP 5.5, 7.2, 7.3, and 7.4 · Ruby 2.5, 2.6, 2.7, and 3.0 · Go 1.11 to 1.16 | Python, Java, Node.js, Go, Ruby, PHP, or .NET; custom runtime in Docker or code in other languages |
| **Cost** | Designed to run for free or at very low cost; billing can drop to zero when idle | — |
| **Scaling** | Fine-grained (_fine-grained_) | Gradual |
| **Runtimes** | Google provides and maintains the runtime binaries | You can install **third-party binaries**; use frameworks with native code |
| **Access** | — | You can use **SSH**; the app can **write to local disk**; it accesses project resources on the GCE network |
| **On-prem connectivity** | — | **Recommended** for connecting to an on-premises DB via **Cloud VPN** |

#### ✅ Advantages of Standard vs. Flexible

-   _Scaling is fine-grained._
-   _Google provides and maintains runtime binaries._
-   _Billing can drop to zero if your application is idle._

#### ✅ Advantages of Flexible vs. Standard

-   _You can install third-party binaries._
-   _You can SSH in to your application._
-   _Your application can write to local disk._

#### App Engine commands

\# Administrar despliegues de App Engine
gcloud app

\# Crear una aplicación de App Engine en el proyecto actual
gcloud app create --region=<region>

\# Desplegar código y/o configuración de una aplicación de App Engine
gcloud app deploy

\# Listar las versiones que reciben tráfico (con su porcentaje)
gcloud app versions list --hide-no-traffic

### Cloud Run

A managed compute platform that lets you run **containers** invoked through requests or events. It is a serverless platform. Timeout 60 minutes

-   Implements the **Knative Serving API**, which lets you run serverless workloads on top of Kubernetes → **Cloud Run on GKE**.
-   Lets you create a new version (revision) and configure a **percentage of traffic between revisions**.
-   **Cloud Run for Anthos**: a serverless experience on an Anthos platform; if you already use Anthos, you can easily deploy workloads in hybrid and multi-cloud environments.
-   **What is Anthos?** An application management platform that provides a development and operations experience for on-premises and cloud environments.

Anthos was rebranded **GKE Enterprise**; its capabilities are now built into GKE Standard or offered as separate products (Config Sync, Policy Controller, **Cloud Service Mesh**, Google Distributed Cloud). Use “Cloud Service Mesh” for Anthos Service Mesh.

#### Cloud Run use cases

🌍

#### Web services

-   **Websites**: advanced tech stack that then accesses a DB in Cloud SQL.
-   **REST API backend**.
-   **Internal administration**: documents, spreadsheets, and other custom integrations.

🔄

#### Data processing

-   **Lightweight** data transformation.

🤖

#### Automation

-   Scheduled document generation with **Cloud Scheduler**.
-   Business workflow with **webhooks**: connects operations with an event-driven strategy.

### Cloud Functions FaaS

Function as a Service. A serverless execution environment for building and connecting cloud services: simple, single-purpose functions tied to events emitted from your infrastructure and services. They run in a fully managed environment, with no infrastructure to provision. **Can scale to zero.** Maximum timeout 10 minutes

Cloud Functions was renamed on **Aug 21, 2024** to **Cloud Run functions** (2nd gen = Cloud Run functions; 1st gen = “Cloud Run functions (1st gen)”). Since Feb 2025 they are deployed from Cloud Run (GA). The runtime versions and the 5 event types in the source come from the original document; use them as a conceptual reference.

#### Three components: events → triggers → functions

**Event**An action that occurs in GCP

**Trigger**Specification of how to respond to the event (has an associated function)

**Function**Your code, in a fully managed environment

Cloud Functions does not work with every possible event: it is designed to respond to **5 event types**.

| Event type | Actions / detail |
| --- | --- |
| **Cloud Storage** | Upload, delete, and archive events |
| **Cloud Pub/Sub** | Message publish events |
| **HTTP** | 5 actions: GET, POST, PUT, DELETE, and OPTIONS |
| **Firebase** | Mobile app development platform: DB, remote config, and authentication triggers |
| **Cloud Monitoring and Logging** | When a message is written to Stackdriver Logging, it can be forwarded to Cloud Pub/Sub and from there call a Cloud Function |

💳

#### Billing: pay per use

-   Number of events.
-   Compute time.
-   Network ingress/egress.

⌨️

#### Languages

Functions written with **JavaScript, Python 3, Go, and Java** runtimes.

Can run in any standard environment of: Node.js (10 or 12) · Python (3.7 or 3.8) · Go (1.11 or 1.13) · Java (11).

Cloud Functions removes the burden of managing servers, configuring software, updating frameworks, and patching the OS. Google manages the software and infrastructure; provisioning is automatic in response to events. **The user only adds the code.**

#### Cloud Functions use cases

🔄

#### Data processing / ETL

🪝

#### Webhooks

🔌

#### Basic APIs

📱

#### Mobile backend via Firebase

📡

#### IoT

### Serverless decision tree

*Serverless choice: function (event) → Cloud Functions; container → Cloud Run; web app with managed runtimes → App Engine.*

### When to use what?

| If the question says… | Choose | Why |
| --- | --- | --- |
| React to a file uploaded to Cloud Storage / a Pub/Sub message, lightweight ETL, webhook | **Cloud Functions** | Event-driven FaaS, scales to zero, pay per use |
| Your own Docker container, REST API, tasks up to 60 min, no cluster to manage | **Cloud Run** | Serverless containers, 60 min timeout, traffic splitting by revision |
| Web application with sudden spikes and minimal cost, supported languages | **App Engine Standard** | Sandbox, fine-grained scaling, can bill zero |
| Custom runtime, third-party binaries, local disk, SSH, on-prem DB over Cloud VPN | **App Engine Flexible** | Docker on GCE VMs inside the GCE network |
| Full Kubernetes control / app for new regions without App Engine | **GKE** or **Cloud Run** | Google's recommendation for refactoring |

**Timeouts**: App Engine **60 s** · Cloud Functions **10 min** (max.) · Cloud Run **60 min**.

“An on-premises DB via Cloud VPN” + App Engine → **Flexible**. “Only one App Engine app per project and an immutable region” → new project for another region.

“A/B testing / rollback” → traffic splitting between versions (App Engine) or revisions (Cloud Run).

### Self-assessment

**An App Engine application must connect to an on-premises DB through Cloud VPN. Which environment do you choose?**

The **flexible environment**: it runs in Docker containers on GCE VMs and accesses resources on the GCE network; it is the recommended one for connecting to on-premises via Cloud VPN.
**You want to deploy a project's App Engine app in another region. What do you do?**

Create a **new project**: each project supports only one App Engine application and its region cannot be changed once created.
**A container-based task takes 40 minutes per request and you don't want to manage servers. Cloud Functions, App Engine, or Cloud Run?**

**Cloud Run** (60 min timeout). Cloud Functions tops out at 10 min and App Engine at 60 s.
**You want to roll out a new version of an App Engine app to only 10% of traffic. How?**

Split traffic between versions with `gcloud app services set-traffic <servicio> --split=v1=0.9,v2=0.1` or from “Versions” → “Split traffic” in the console. It enables A/B testing and rollback.
**When an object is uploaded to a bucket you want to generate a thumbnail without permanent servers. What do you use?**

**Cloud Functions** (now Cloud Run functions) with a Cloud Storage trigger: upload event, scales to zero, and pay per use.

08b

## Cloud Operations: monitoring, logs, and metrics

Monitoring, Logging, Error Reporting, Trace, and Profiler answer different questions about your system; the exam expects you to know which one to use and how data is retained and exported.

The Stackdriver → Cloud Operations brand is now **Google Cloud Observability**: Cloud Monitoring, Cloud Logging (with **Log Analytics**), Cloud Trace, Error Reporting, Cloud Profiler, **Managed Service for Prometheus**, and Ops Agent with an OTLP/OpenTelemetry receiver.

### Observability stack: which tool answers which question

*Each Cloud Operations tool answers a different question. Cloud Debugger (live inspection) no longer exists: shut down in 2023.*

| Tool | Question | Key fact |
| --- | --- | --- |
| **Cloud Monitoring** | Performance, uptime, and health? | Metrics, time series, alerts, metrics scope |
| **Cloud Logging** | What events/logs are there? | \_Required (400 d) and \_Default (30 d) buckets, sinks |
| **Error Reporting** | What critical errors are there? | Automatic grouping and immediate notification |
| **Cloud Trace** | Where is the latency? | Cloud Trace Agent role; OpenTelemetry recommended |
| **Cloud Profiler** | What uses CPU/memory? | 30-day data; supports VPC Service Controls |

### Cloud Monitoring

According to **DORA** (DevOps Research and Assessment), monitoring is “the process of collecting, analyzing, and using information to track applications and infrastructure in order to guide business decisions. Monitoring is a key capability because it provides insight into systems and work.”

Collects measurements from your service and from Google Cloud resources, **Amazon Web Services (AWS)**, application instrumentation, and hosted uptime probes. It gives visibility into the performance, uptime, and overall health of cloud applications.

-   **BindPlane**: collects data from more than **150 components** of common applications, on-premises systems, and hybrid clouds (metrics, events, and project metadata, logs, services, systems, agents, custom code, Cassandra, Nginx, Apache Web Server, ElasticSearch…). Included in the GCP project at **no additional cost**.
-   Generates insights through **dashboards**, **metrics explorer** charts, and **automatic alerts**.

🆓

#### Automatic

Free ingestion for more than **100 monitored resources**; more than **1500 metrics** available at no cost.

🔓

#### Open-source standard

**Prometheus** and **OpenTelemetry** to collect metrics on compute workloads.

🛠️

#### Customization

Managed service for Prometheus on **GKE** and **Cloud Ops agent** on Compute Engine.

🔎

#### Visualization in context

Visualizations and alerts alongside workloads in Google Cloud.

-   To monitor **Compute Engine instances** you must **install an agent**. It can be installed during instance creation. **Ops Agent** is based on the **OpenTelemetry** standard.
-   For **GKE**: best practice = **Google Managed Prometheus (GMP)**, part of Cloud Monitoring; workload and cluster metrics are available as Prometheus data.

#### Typical architecture: 3 layers

**1 · Collection**GKE, GCE, App Engine, etc.

**2 · Storage**Stores and routes data; the Cloud Monitoring API helps triage metrics for detailed analysis

**3 · Analysis and visualization**Dashboards · uptime checks · alerting policies

#### Metrics

Measurements are called **metrics**. They follow a pattern: properties of an entity, time ranges, and a numeric value. **Labels** can be attached (useful for querying or filtering).

#### Time series (Time Series)

A set of timestamped metrics collected at intervals (every second, every minute…). Each series is associated with a monitored entity. It includes **4 pieces** of information:

#### 1 · metric

-   **Metric-label**: combination of label values.
-   **Metric type**: available labels and what the points represent.

#### 2 · resource

Resource-label and information about the resource where the metrics are collected.

#### 3 · metricKind and valueType

How to interpret the values; `valueType` is the data type of the measurement.

#### 4 · points

Array of timestamped values.

#### Metrics from multiple projects: metrics scope

By default a project only sees the metrics it stores. The **metrics scope** defines the set of GCP projects the current project can access.

**1**Select a host project

**2**Create a new metrics scope

**3**Monitoring → “Settings”

**4**“Add GCP projects” and choose them

### Cloud Logging

A fully managed service to **store\*, search, analyze, monitor, and alert** on GCP and AWS log data and events. Automatic logs built into App Engine, Cloud Run, Compute Engine instances with the logging agent, and GKE.

\*Can be stored and exported to: **Cloud Pub/Sub, Cloud Storage, and BigQuery**.

#### 📥 Collect

-   Cloud events, configuration changes, and customer service data.
-   Logs at multiple levels of the resource hierarchy.

#### 🔍 Analyze

-   Real-time data with **Logs Explorer**.
-   Logs exported to Cloud Storage or BigQuery.

#### 📤 Export

-   Cloud Storage; Pub/Sub for real-time analysis; BigQuery for **SQL** queries.

Includes storage (**log buckets**), the **Logs Explorer**, and an API to read/write entries, query them, and control how they are routed and used.

-   Cloud Logging agent: from the Monitoring page (Linux only); on **Windows**, manual installation. Also when creating the Compute Engine instance, **regardless of the OS**.
-   On **GKE** it is enabled by default on new clusters (CLI or console); the `--enable-cloud-logging` flag configures it automatically.

#### Default retention

**Data access logs**30 days (configurable up to 3650 days = 10 years)

**Admin logs**400 days

**Export (log sink)**Cloud Storage or BigQuery to extend retention

#### Cloud Logging architecture

*Collection → Router (filters) → default buckets or sinks → analysis tools.*

-   **Log Collection**: the source of the logs (Google Cloud services such as GCE, App Engine, GKE, or your own applications).
-   **Log Router**: routes logs to their destination using a combination of **inclusion or exclusion** filters. Optimized for streaming data and reliable buffering; sends to any combination of _sink locations_.
-   By default entries go to one of the default buckets. **Exclusion filters** can prevent this partially or entirely; inclusion + exclusion control which entries end up in each destination and which are ignored.

#### Default buckets

For each project Cloud Logging automatically creates **two buckets**, `_Required` and `_Default`, and sinks with the same names.

|  | \_Required | \_Default |
| --- | --- | --- |
| **Content** | **Admin Activity, System Event**, and **Transparency Access** audit logs | All other ingested logs, except those in the \_Required bucket |
| **Retention** | **400 days**, cannot be changed | **30 days**, unless a custom retention rule is set |
| **Cost** | Not charged | Standard Cloud Logging pricing |
| **Deletion** | Cannot be deleted | Cannot be deleted, but you can **disable the log sink** that routes to it |

#### Log Sinks

Destinations where logs are stored when they are not in the default locations. Use cases: long-term log storage, SQL querying, and access control. They can be created in **projects, organizations, folders, and billing accounts**.

#### Log buckets

Buckets designed to store logs.

#### Pub/Sub topics

Route to other services: third-party solutions or systems with custom code.

#### BigQuery

Store and analyze; logs are dumped into a dataset.

#### Cloud Storage

Log storage in a bucket.

#### Splunk

Integrate with an existing Splunk-based system.

#### Other projects

Access control over a subset of entries.

#### Log analysis

-   **Logs Explorer**: optimized for troubleshooting (e.g., _log streaming_). Used to build queries; you can create **exclusions** to filter out unwanted entries, with **immediate effect**.
-   **Error Reporting**: reacts to critical errors with notifications and automatic grouping.
-   **Log Analytics**: extends the tools with _ad hoc_ log analysis.

#### Available log types

| Type | What it is |
| --- | --- |
| **Platform logs** | Written by Google Cloud services; help debug and understand the services you use |
| **Component logs** | Like platform logs, but generated by Google software components running on your systems |
| **Security logs** | Answer “who did what, when, and where?” |
| **Cloud Audit Logs** | Administrative activities and accesses on Google Cloud resources. Requires the **Logging/Logs Viewer** or **Project/Viewer** role. **400-day** retention, no cost |
| **Access Transparency** | Actions by **Google personnel** when accessing your content |
| **User-written logs** | Written by your own apps and services, via **Ops Agent**, the **Cloud Logging API**, or client libraries |

#### Aggregation levels (Aggregation Levels)

Organization-level sink  
aggregates at the organization level (child folders and projects)

⬇

Folder-level sink  
at the folder level (child folders or projects)

⬇

Project-level sink  
all logs of a specific project

### Error Reporting

Aggregates and displays errors produced in cloud services. From a centralized interface you can find new or top errors. You can create **alerts** for new errors.

⚡

#### Real time

Errors processed and displayed in **seconds**.

🔎

#### Quick view

Page with error details.

🔔

#### Instant notification

Alerts you instantly when a new error **cannot be grouped** with existing ones.

#### How to enable it

-   Enable the **Error Reporting API**.
-   In your code: install the **client libraries** and the **Error Reporting Writer** role.
-   **App Engine (Flexible and Standard), Cloud Run, Cloud Functions, and Apps Script**: enabled automatically.
-   **GKE**: add the `cloud-platform` scope (cloud-platform access scope) when creating the cluster.
-   **Compute Engine**: the service account must have the Error Reporting Writer role.
-   **Outside Google Cloud**: provide the project ID and service account credentials.

### Cloud Debugger Shut down

It let you inspect the state of an application at any code location, without stopping or slowing it and without adding logging statements. It worked in testing, development, and production, and added **less than 10 ms** of latency to the request only when capturing the state.

**Cloud Debugger was shut down on May 31, 2023.** Alternative: open-source Snapshot Debugger (archived on Sep 7, 2023). It is no longer on the exam.

### Cloud Trace

A **distributed tracing** system that collects application latency data and displays it in the console in near real time. It collects from App Engine, Compute Engine instances, and GKE. It automatically analyzes all traces to generate detailed latency reports, show degradations, and continuously detect recent performance changes.

#### Automatic tracing

-   **App Engine standard**: Java 8, Python 2.5, and PHP 5 apps don't need client libraries for URI requests.
-   **Cloud Functions and Cloud Run**: latency of incoming and outgoing HTTP requests is collected automatically.

#### Instrument the app recommended

With Google client libraries or **OpenTelemetry**.

Required role: **Cloud Trace Agent**, which is granted to external systems or to Compute Engine and GKE environments that **don't use the default service account**. Default access: App Engine, Cloud Run, Cloud Functions, GKE\*, and Compute Engine\*.

_\*As long as they use the default service account._

### Cloud Profiler

A **statistical, low-overhead** profiler that continuously collects **memory allocation and CPU usage** from your production apps and maps it to the source code to identify the parts that consume the most resources.

#### Profiling agent

Installed on the VMs that run the application and collects data while it runs.

#### Profiler interface

Shows how CPU and memory statistics correlate with areas of the application.

#### Retention and security

-   Profiles kept for **30 days** (downloadable for long-term storage).
-   Supports **VPC Service Controls**.

### When to use what?

| If the question says… | Choose |
| --- | --- |
| Alert on uptime/CPU/latency or view metrics dashboards | **Cloud Monitoring** |
| Keep logs > 30 days / query with SQL | **Log sink** to Cloud Storage or BigQuery |
| Send logs to Splunk or a third-party system | **Log sink** to Pub/Sub |
| Centralize logs from the whole organization | **Organization-level sink** (or folder) |
| Notify about new, grouped application errors | **Error Reporting** |
| A microservice is slow; which call is it? | **Cloud Trace** |
| Which function uses CPU/memory in production? | **Cloud Profiler** |
| Who did what in the project? | **Cloud Audit Logs** |
| Monitor a GKE cluster with Prometheus | **Google Managed Prometheus** |

**Retention**: \_Required **400 d** (cannot be changed, free, cannot be deleted) · \_Default **30 d** · Data access **30 d** (up to 3650 d) · Admin logs **400 d** · Profiler **30 d**.

To view metrics from multiple projects → **metrics scope** (host project). To extend retention or query with SQL → **sink to Cloud Storage/BigQuery**.

Trap: Compute Engine instances **need an agent** (Ops Agent); on GKE, Logging is enabled by default on new clusters.

### Self-assessment

**An audit requires keeping data access logs for 5 years and querying them with SQL. What do you do?**

Create a **log sink** to **BigQuery** (SQL querying); alternatively Cloud Storage for cheap archiving. By default data access logs are kept for 30 days and can be configured up to 3650 days.
**You want to centralize in one project the logs of all the projects in a folder. What configuration?**

A **folder-level log sink** (aggregates the logs of child folders and projects) to the central destination; at the organization level if it covers the whole company.
**Can you reduce the 400-day retention of the _Required bucket or delete it?**

Can you reduce the 400-day retention of the \_Required bucket or delete it?

No: its retention cannot be changed and it cannot be deleted (it is not charged). For **\_Default** (30 d) you can customize the retention or disable its sink, but you can't delete it either.
**A monitoring project must show metrics from 10 production projects. How?**

Choose a host project and create a **metrics scope**; in Monitoring → Settings → “Add GCP projects”.
**An API is slow and you suspect it depends on several microservices. Which tool locates where the time is lost, and which one identifies the function that consumes CPU?**

**Cloud Trace** (distributed latency tracing) to locate the slow call and **Cloud Profiler** (CPU and memory by code) for the expensive function.

09

## Data analytics

Pub/Sub, Cloud Tasks, Dataproc, Dataflow, Dataprep, Datalab, and Composer: how data is moved, transformed, and orchestrated. On the exam you almost always have to pick the right tool.

### Data pipeline: streaming and batch

*Streaming: Apps → Pub/Sub → Dataflow → BigQuery/Bigtable. Batch: Cloud Storage → Dataflow or Dataproc → destination. Composer orchestrates it.*

### 📨 Pub/Sub

**Global** resource. Lets services communicate **asynchronously**, with latencies of around **100 milliseconds**. Used in data integration pipelines and streaming analytics to transfer and distribute data.

Builds systems of event producers and consumers, called **publishers** and **subscribers**. They communicate asynchronously through event streaming, instead of synchronous remote procedure calls (RPC).

**Publisher**publishes an event

**Topic**distributes

**Subscription**1 per consumer

**Subscriber**processes the event

#### Use cases

👆

Ingesting user interaction and server events

⚡

Real-time event distribution

🔁

Replicating data across databases

🧵

Parallel processing and workflows

🚌

Enterprise event bus

📡

Streaming data from applications, services, or IoT devices

🗃️

Refreshing distributed caches

⚖️

Load balancing for reliability

Used to run **Cloud Functions triggers** (now Cloud Run functions). Supports **implicit invocation**.

#### Pub/Sub service types

| Service | When | Characteristics |
| --- | --- | --- |
| **Pub/Sub** | Default choice for most users and applications | Reliability and the broadest set of integrations. Guarantees **synchronous data replication to at least two zones**. |
| **Pub/Sub Lite** | Standalone messaging service built for a **lower cost** | Lower reliability. **Zonal** topics (a single zone) or **regional** topics (replicate data to a second zone **asynchronously**). |

expansion · not verified in the MCP Google has announced that Pub/Sub Lite is deprecated (shutdown scheduled for 2026): for exams and new designs, use standard Pub/Sub. The original document presents it as a current option.

#### Pub/Sub commands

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

The source document writes these two commands as `gcloud pubsub topics list subscriptions` and `gcloud pubsub topics detach-subscriptions`; the usual CLI syntax uses hyphens (`list-subscriptions`, `detach-subscription`), which is what is shown above.

### ✅ Cloud Tasks

Fully managed service for managing the **execution, dispatch, and delivery** of a large number of distributed tasks. Tasks can run on **App Engine** or on any **arbitrary HTTP endpoint**.

#### Cloud Tasks

-   **Explicit invocation**: the publisher has full control over execution
-   **Regional** availability

#### Pub/Sub

-   **Implicit invocation**: the publisher doesn't know who consumes
-   **Global** resource

### ⚙️ Dataproc

Managed **Spark and Hadoop** service for batch processing, querying, streaming, and machine learning. By automating Dataproc you can create clusters, manage them easily, and **save money by turning them off when they're not needed**.

Unique advantages over the competition for clusters of **3 to 100 nodes**:

💰

#### Low cost

Priced at only 1 cent per vCPU in the cluster per hour. Can include preemptible instances.

⏱️

#### Speed

Clusters start, scale, and shut down in **90 seconds or less** on average.

🔌

#### Integrated

BigQuery, Cloud Storage, Cloud Bigtable, Cloud Logging, and Monitoring.

🧰

#### Managed

No administrator or special software needed.

🚚

#### Simple and familiar

Easy to move existing projects without redeveloping them.

#### Dataproc commands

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

Managed service that runs a wide variety of data processing patterns. Based on **Apache Beam** (open source; **Python and Java** languages). Used to transform and enrich **stream** (real-time) and **batch** (historical) data with the same reliability and expressiveness. Lets you build **ETL from scratch** in pipelines.

📈

Streaming analytics

🧠

Real-time artificial intelligence

🌡️

Sensor and log data processing

#### Dataflow commands

\# Administrar recursos de Dataflow
gcloud dataflow
\# Listar todos los jobs de Dataflow
gcloud dataflow jobs list
\# Ejecutar un job de Dataflow desde una ruta específica
gcloud dataflow jobs run

### 🧹 Dataprep

Intelligent data service **operated by Trifacta**: explores, cleans, and prepares structured or unstructured data **visually** for analytics, reporting, and machine learning. It is **serverless** and works at any scale (no infrastructure to manage).

-   The data to explore must be in a **Cloud Storage bucket**.
-   Integrates with **BigTable** and **BigQuery**.

### 📓 Datalab

Interactively explore, visualize, analyze, and transform data with **Python and SQL**. Works with **notebooks**.

According to the documentation cited in the original, Datalab was discontinued on **August 11, 2022**; it is replaced by **Vertex AI Workbench** (and Colab Enterprise). Dataprep is still documented; for modern data preparation: BigQuery data preparation with Gemini and Dataform expansion.

### 🎼 Cloud Composer

**Fully managed workflow orchestration** service built on **Apache Airflow** (open source, runs on **Python**). Avoids the overhead of installing and managing a local Airflow instance.

### When to use what

| Service | Use it when… | Keywords in the question |
| --- | --- | --- |
| **Pub/Sub** | You need decoupled asynchronous messaging, event ingestion | events, IoT, publisher/subscriber, decouple, ~100 ms, global |
| **Cloud Tasks** | You want to explicitly control task execution toward an HTTP/App Engine endpoint | task queue, rate limiting, explicit invocation, regional |
| **Dataproc** | You already have **Spark/Hadoop** jobs and want to migrate them without rewriting | Hadoop, Spark, migrate existing cluster, preemptible instances, 90 s |
| **Dataflow** | New pipeline, **stream and batch** with the same code, serverless | Apache Beam, streaming, ETL, real time, no cluster management |
| **Dataprep** | Clean data **visually** with no code | Trifacta, prepare, clean, wrangling |
| **Composer** | Orchestrate workflows with dependencies between services | Airflow, DAG, workflow, schedule pipelines |
| **Datalab / Workbench** | Interactive exploration with notebooks | notebook, Python, SQL |

“Migrate on-premises Hadoop/Spark with minimal change” → **Dataproc**. “Process streaming and batch with a single model, without managing infrastructure” → **Dataflow**. “Orchestrate several jobs with dependencies” → **Composer**. “Decouple producers and consumers” → **Pub/Sub**; “I decide when and how each task runs” → **Cloud Tasks**.

### Self-assessment

**You have hundreds of Spark jobs on an on-premises Hadoop cluster and want to migrate with minimal effort and save money by shutting down idle clusters. Which service do you choose?**

**Dataproc**: managed Spark/Hadoop, no need to rewrite projects, clusters that start in ~90 s and can be shut down when not in use; supports preemptible instances.
**You need a pipeline that processes IoT sensor events in real time and also reprocesses historical data with the same logic. Which architecture?**

Devices → **Pub/Sub** → **Dataflow** (Apache Beam allows the same code for stream and batch) → BigQuery/Bigtable.
**An application must send tasks to an HTTP endpoint, controlling the pace and retries from the sender. Pub/Sub or Cloud Tasks?**

**Cloud Tasks**: explicit invocation; the publisher has full control over execution. Pub/Sub uses implicit invocation.
**A team of analysts with no programming skills must clean CSV files in Cloud Storage before loading them into BigQuery. What would you use?**

**Dataprep** (Trifacta): visual, serverless preparation; requires the data to be in a Cloud Storage bucket and integrates with BigQuery.

10

## Repositories and CI/CD

From commit to deployed container: Source Repositories, Cloud Build, Artifact Registry, and Container Registry (plus Cloud Deploy as an expansion).

### CI/CD flow on Google Cloud

**1\. Repository**code push / change

**2\. Trigger**Cloud Build detects the event

**3\. Cloud Build**test + container build

**4\. Artifact Registry**stores the image

**5\. Deployment**GKE / Cloud Run / GCE / GAE (Cloud Deploy)

*Typical pipeline: code change → trigger → build/test → image in Artifact Registry → Binary Authorization policy → runtime environment.*

### 📁 Cloud Source Repositories

**Full private Git repositories** hosted on GCP, for collaborative development with version control. Uses the **same Git commands** and **Cloud Storage permissions**. You can create multiple repositories in a single project and **connect an existing GitHub or BitBucket repository**.

**Cloud Source Repositories is in End of Sale**: it is not available to new customers (a future shutdown has been announced with at least 1 year's notice). Alternatives: **Secure Source Manager**, or GitHub/GitLab/Bitbucket via Developer Connect / Cloud Build repositories.

### 🏗️ Cloud Build

**Serverless** CI/CD platform. Runs builds on Google Cloud: imports source code from several repositories or Cloud Storage spaces, runs the build according to your specifications, and produces artifacts such as **Docker containers or Java archives**.

#### Build lifecycle

**Prepare**application code and everything it needs

**Configure**configuration file in YAML or JSON with instructions for Cloud Build

**Submit**the build to Cloud Build

**Run**Cloud Build executes according to the configuration

**Publish**if applicable, artifacts are pushed to Artifact Registry

#### Cloud Build Triggers

Enable **CI/CD automation**. They listen for incoming events (e.g., a new commit to a repository) and automatically run a build; also when there are changes in the repository or source code.

**Trigger**: change in code/repository → fires actions → **test the code, build the container, and store it** in the registry (in the source, Container Registry; today Artifact Registry).

### 📦 Artifact Registry

A single place to store and manage **packages and Docker container images**.

#### Integration

-   Google Cloud CI/CD services or existing tools
-   Stores Cloud Build artifacts
-   Deploys to GKE, Cloud Run, GCE, and App Engine Flexible

#### Security

-   IAM: consistent credentials and access control
-   Secures the software supply chain
-   Container Analysis: metadata and vulnerabilities
-   Binary Authorization: deployment policies
-   Security perimeter with VPC Service Controls

#### Organization

-   Multiple regional repositories in a single GCP project
-   Also stores the trusted dependencies used in deployments and builds

Integrates with Cloud Build and other CI/CD systems. **Extends the capabilities of Container Registry and is the recommended container registry** for Google Cloud.

### 🗂️ Container Registry

Private container image registry that supports the **Docker Image Manifest V2 and OCI** formats. Offers a **subset** of Artifact Registry features.

Note from the original (2/21/2023): the service was still available and supported by the Google Enterprise API; new features only in Artifact Registry, and it would only receive critical security fixes. Check the transition documentation.

**Container Registry is deprecated**: deprecated on May 15, 2023, with writes shut off from **March 18, 2025**. Replacement: **Artifact Registry**. In the current exam, any answer involving an image registry → Artifact Registry.

### 🚀 Expansion: Cloud Deploy

expansion **Cloud Deploy** is the managed **continuous delivery (CD)** service for GKE, Cloud Run, and other targets: you define a _delivery pipeline_ with stages (dev → test → production), promotions, and approvals, and it supports strategies such as canary. Cloud Build does the **C**I; Cloud Deploy does the **C**D. Binary Authorization can enforce policies at deployment (see chapter 13).

### When to use what

| Need | Service |
| --- | --- |
| Private Git repository on GCP (legacy; End of Sale) | Cloud Source Repositories → alternative Secure Source Manager / GitHub |
| Automatically build, test, and create images on commit | Cloud Build + Triggers |
| Store Docker images and packages (Maven, npm…) with IAM and scanning | Artifact Registry |
| Promote releases between environments with approvals | Cloud Deploy expansion |
| Block unsigned/unapproved images | Binary Authorization |

“Automate tests and build on push” → **Cloud Build trigger**. “Recommended container registry” → **Artifact Registry** (not Container Registry). “Only deploy verified images” → **Binary Authorization**. “Serverless CI/CD service” → Cloud Build.

### Self-assessment

**You want every commit to the main branch to run tests, build the image, and store it. What do you configure?**

A **Cloud Build trigger** on the repository with a YAML/JSON configuration file; the resulting image is published to **Artifact Registry**.
**Your company used Container Registry and must comply with Google's current recommendation. What do you do?**

Migrate to **Artifact Registry**: it is the recommended registry, extends Container Registry, and supports IAM, Container Analysis, Binary Authorization, and VPC Service Controls.
**Your code is already on GitHub. Do you need to migrate it to Cloud Source Repositories to use Cloud Build?**

No: Cloud Build can import code from several repositories, and Cloud Source Repositories lets you connect GitHub/BitBucket. Also, CSR is in End of Sale.
**Which service can prevent an image that hasn't gone through the CI pipeline from being deployed to GKE?**

**Binary Authorization**: enforces a policy that allows or blocks deployment based on attestations/policy.

11

## AI/ML and APIs

AI products for data scientists and developers, and API management with Cloud Endpoints. Complemented by Vertex AI, Gemini, and Apigee as an expansion.

### AI products available on Google Cloud

🔬

#### AI for data scientists

-   **Vertex AI** / **Explainable AI**
-   **Vertex AI Workbench**

🧑‍💻

#### AI for developers

-   AutoML
-   Cloud APIs (Reference)
-   Cloud Natural Language
-   Dialogflow
-   Vision AI

### 🔍 Explainable AI

Tools and frameworks for **interpreting and understanding machine learning models**. Helps you understand model results in **regression and classification** tasks.

### 👁️ Vision AI

Extract valuable information from images with **AutoML Vision**, or use **pretrained Vision API models** to detect emotions, read text, and more.

### 🔌 APIs on Google Cloud

-   Google APIs use a **versioning scheme** to avoid breaking changes.
-   Interfaces must provide a **major version number**. If an API introduces a breaking change, it must **increase its version** so that code doesn't suddenly fail.
-   A new major version **must not depend on a previous major version** of the same API. An API can depend on other APIs; a **stable** version must depend only on **stable** versions of other APIs.

### 🛡️ Cloud Endpoints

API management system that helps you **secure, monitor, analyze, and set quotas** on APIs using the same infrastructure Google uses for its own. After deploying an API, you can use the **Cloud Endpoints Portal** to create a developer portal.

**Client**app / developer

**Cloud Endpoints**authentication · quotas · monitoring

**Your API**hosted backend

Three options depending on where the API is hosted and the communication protocol:

#### Cloud Endpoints for OpenAPI

REST APIs described with OpenAPI (the original writes “OpenAI”; that is a typo).

#### Cloud Endpoints for gRPC

APIs that use the gRPC protocol.

#### Cloud Endpoints for the App Engine standard environment

APIs hosted on App Engine standard.

### ✨ Expansion: Vertex AI, Gemini, and Apigee

expansion

#### Vertex AI

Unified ML/AI platform: training, AutoML, model deployment, Workbench, Explainable AI, and Model Garden.

expansion

#### Gemini

Google's family of generative models, accessible from Vertex AI for text, image, and multimodal use (generative AI).

expansion

#### Apigee

Enterprise-grade API management (portal, monetization, advanced policies, analytics). Cloud Endpoints is the lightweight option for protecting and measuring your own APIs.

expansion General exam knowledge, not taken from the original document: if the question mentions **managed generative AI** → Vertex AI/Gemini; **API management with monetization and an enterprise portal** → Apigee.

### When to use what

| Need | Product |
| --- | --- |
| Understand why a model makes a given prediction | Explainable AI |
| Detect objects, text, or emotions in images | Vision AI (pretrained Vision API or AutoML Vision with your own data) |
| Chatbots/conversational agents | Dialogflow |
| Text analysis, sentiment, entities | Cloud Natural Language |
| Train models without ML expertise | AutoML |
| Authenticate, enforce quotas, and monitor your API (OpenAPI/gRPC/GAE) | Cloud Endpoints |
| Enterprise API program with portal, monetization, and advanced analytics | Apigee expansion |

“Black-box model, the regulator asks for justification of decisions” → **Explainable AI**. “Protect and limit use of your own API on GKE/GAE” → **Cloud Endpoints**. “Avoid breaking clients when changing an API” → **new major version** that doesn't depend on the previous one.

### Self-assessment

**An insurance company must justify to regulators why its classification model rejects certain applications. Which tool do you use?**

**Explainable AI**: helps you interpret and understand the results of regression and classification models.
**You want to detect text and emotions in photos without training any model. What do you choose?**

The **pretrained Vision API models** (Vision AI). AutoML Vision only if you need a model trained on your own images.
**You want to secure, monitor, and set quotas on a gRPC API hosted on GKE. Which service?**

**Cloud Endpoints for gRPC**; it also provides a developer portal.
**You're about to introduce a breaking change in a public API. How do you keep clients from failing?**

Publish a **new major version** (the old version stays active). The new one must not depend on the old one, and a stable version must depend only on stable versions of other APIs.

12

## Deployment and testing strategies

How to roll out a new version with the least risk (recreate, rolling, blue/green) and how to test it with real users (canary, A/B, shadow).

### Software deployment strategies

♻️

#### Recreate

You shut down the current version of the application and launch the new one.

🔄

#### Rolling update

You replace the current version by **gradually** rolling out the new one.

🔵🟢

#### Blue-Green

You launch the new version **alongside** the current one. After the necessary testing, **traffic is switched** to the new one.

*Recreate = downtime; Rolling = gradual; Blue/Green = two environments and a traffic switch.*

### Application testing strategies

🐤

#### Canary

**Partial** rollout of the new version to a **subset of users** to evaluate its performance against the baseline deployment.

🧪

#### A/B

You roll out the new version to a subset of users **defined by specific conditions** (e.g., geolocation) to test a theory or hypothesis.

👥

#### Shadow (parallel)

You test the new version by **mirroring the traffic** of the current one, **without affecting** user requests.

*Canary exposes real users to a small %. Shadow exposes no one: it only copies the traffic.*

### Comparison

| Strategy | Type | User risk | Rollback | Resource cost |
| --- | --- | --- | --- | --- |
| Recreate | Deployment | High (downtime) | Redeploy the previous version | Low |
| Rolling update | Deployment | Medium (versions coexist) | Gradual/slow | Low-medium |
| Blue-Green | Deployment | Low | Immediate (switch traffic) | High (double environment) |
| Canary | Testing | Low (subset) | Remove the canary | Medium |
| A/B | Testing | Condition-controlled | Remove the variant | Medium |
| Shadow | Testing | None (doesn't respond) | Not applicable | Medium-high (doubles load) |

expansion On GCP you can implement them with: **MIG** (rolling update), **App Engine/Cloud Run** (traffic splitting by version/revision), **GKE** (Deployments), and **Cloud Deploy** (managed canary/blue-green).

“Zero downtime and instant rollback” → **blue/green**. “Test with a small percentage of real users” → **canary**. “Test with real load without impacting users” → **shadow**. “Test a hypothesis by segment (geolocation)” → **A/B**. “Acceptable to stop the application” → recreate.

### Self-assessment

**A company wants to validate a new version with real production load without any user receiving its response. Which strategy?**

**Shadow test**: the current version's traffic is mirrored to the new one without affecting user requests.
**You need to be able to roll back instantly if the new version fails, and temporarily doubling the infrastructure cost is acceptable. What do you choose?**

**Blue-Green**: both versions coexist and the change is a traffic switch (rollback is going back to the previous environment).
**You want to release the version to 5% of users and compare its performance with the current one before expanding. What is this called?**

**Canary test**: partial rollout to a subset of users against a baseline deployment.
**Marketing wants to test a hypothesis only with users from a specific country. Which test?**

**A/B test**: a subset of users defined by specific conditions, such as geolocation.

13

## Appendix, SRE, and best practices

Glossary, Cloud Shell commands, signed URLs, Filestore, Cloud Service Mesh, Binary Authorization, Recommender, Golden Signals, and SLI/SLO/SLA.

### Concepts and acronyms

| Term | Meaning |
| --- | --- |
| **PCI DSS** | Payment Card Industry Data Security Standard: data security standard for the payment card industry, developed by a committee of the major card companies. |
| **HIPAA** | A set of U.S. federal regulatory standards that outline the use and disclosure of protected health information. |
| **OAuth 2.0** | Industry-standard protocol for delegated authorization, so that third parties can call APIs or other services. |
| **DLP** | Data Loss Prevention: data cleansing/sanitization → _de-identify the data with Cloud Data Loss Prevention API_. |
| **Sustained Use Discounts** | Discounts for sustained use. |
| **Committed Use Discounts** | Discount for committed use. |
| **Post Mortem** | Analysis to understand what failed or could have gone wrong. Always includes a log analysis. |
| **COTS** | Commercial Off-The-Shelf: research to decide between **build vs. buy** for a solution. |
| **ETL** | Extract, Transform and Load: data integration that combines data from multiple sources, often to build a data warehouse: data is extracted from the source, transformed into a storable format, and loaded into a data warehouse or other system. |
| **ACPI** | Advanced Configuration and Power Interface: standard that controls how the BIOS works and provides advanced power management and energy saving. |
| **CSP** | Cloud Services Platform: companies that set up public or private clouds or offer on-demand cloud computing elements, helping to reduce costs. |
| **BGP** | Border Gateway Protocol. |
| **URL map** | \= URL Map. |
| **NEG** | Network Endpoint Group: configuration object that specifies a group of endpoints or backend services. Use case: deploying container services; distributing traffic in a fine-grained way to apps on backend instances; backends of some load balancers and of **Traffic Director**. More information: [cloud.google.com/load-balancing/docs/negs](https://cloud.google.com/load-balancing/docs/negs). |

### Vertical vs. horizontal scaling

⬆️

#### Vertical (scale up)

Replace the hardware with a more powerful machine: more storage, memory, processor, etc.

↔️

#### Horizontal

Join several servers or nodes to work as one (cluster); the load is distributed. When performance suffers, nodes are added. Requires a primary/master server to manage the cluster; the rest are slaves or workers.

### 🧯 Resilience: chaos engineering

To test the resilience of the architecture, **validate and document the behavior of each stage** when it:

Shows **intermittent errors**

**Blocks access** to the service's dependencies

**Blocks all** network communications

**Terminates hosts**

In short: introduce **“chaos”** into the system to cause random termination of resources.

### 🖥️ Cloud Shell commands

To install a tool in Cloud Shell so that it's available in all sessions, install it in `~/bin`.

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

### 🔏 Sign URLs in Cloud Storage from Cloud Shell

To secure the objects in a bucket you can **sign the URL**:

**1**Create a service account and generate a key in JSON format

**2**Assign it the **Viewer** role in Cloud Storage

**3**Run the command from Cloud Shell

\# Comando del documento original; -d indica cuánto tiempo estará disponible la URL firmada
gsutil signurl -d <duración> <ubicación\_fichero\_json> gs://<nombre\_bucket>/<objeto>
\# Equivalente con gcloud storage
gcloud storage sign-url --duration=<duración> --private-key-file=<ubicación\_fichero\_json> gs://<nombre\_bucket>/<objeto>

`gsutil` is legacy: **gcloud storage** is recommended, and after March 2027 gsutil will no longer be bundled with the gcloud CLI (PyPI only). The equivalent of `signurl` is `gcloud storage sign-url` (duration and key options depend on the gcloud version; check `--help`).

### 🗄️ Mount a Filestore instance on a GCE instance

With a Filestore instance you can give Linux servers access to the file server. First you need the NFS utility:

\# Instalar el cliente NFS
sudo apt-get install nfs-common
\# Montar la instancia de Filestore
sudo mount <punto\_activación> <directorio\_montaje>

### 🕸️ Anthos Service Mesh → Cloud Service Mesh

**Fully managed, Istio-based** service mesh. Its pages in Google Cloud provide metrics, diagrams, and charts to observe behavior: monitor the overall health of services, or drill down into a service to set an **SLO** or troubleshoot.

Anthos was rebranded as **GKE Enterprise**; its capabilities have been integrated into standard GKE or offered as separate products (Config Sync, Policy Controller, Cloud Service Mesh, Google Distributed Cloud). Use the term **Cloud Service Mesh** for “Anthos Service Mesh.”

### 🔐 Binary Authorization

**Software supply chain** security for container-based applications. Lets you configure a **policy** that is enforced when you try to deploy an image on supported platforms; it **allows or blocks** the deployment based on the policy. Integrations mentioned:

-   Artifact Registry / Container Registry
-   Container Analysis
-   Google Cloud Deploy

**Testing**test cluster

**Staging**staging

**Production**only images that meet the policy

In container-based development, images can be deployed to a **succession of clusters** (testing, staging, update).

### 💡 Recommender

Service that provides **recommendations and insights** for using Google Cloud resources. They are **per product or service** and are generated using **heuristic methods, machine learning, and current resource usage**. Example: the **VM instance rightsizing** recommender, whose recommendations appear **24 hours after creation**.

### 🌟 Observability signals: Four Golden Signals

⏳

#### Latency

How long it takes a part of the system to return a result. It directly affects the user experience; a change can indicate problems or measure improvements.

**How it's measured:** page load, number of requests waiting for a thread, query duration, time to first response and until the data is fully returned.

🚗

#### Traffic

How many requests reach the system. The historical trend is used for capacity planning; key when estimating infrastructure spend.

**How it's measured:** HTTP req/s, static vs. dynamic, network I/O, concurrent sessions, transactions/s, retries/s, active requests, IOPS written/read, and active connections.

🧪

#### Saturation

Current demand: how full the service is. Focuses on the most constrained resources.

**How it's measured:** % of memory, thread pool, cache, disk, and CPU; disk and memory quota; available connections; number of users in the system.

🚨

#### Errors

Events that measure system failures or other incidents that cause an incorrect or unexpected result. They can indicate configuration or capacity problems, or SLO violations.

**How it's measured:** incorrect responses or content, HTTP 400/500 codes, failed requests, exceptions, stack traces, servers with failed health checks, and dropped connections.

Current observability brand: **Google Cloud Observability** (Cloud Monitoring, Cloud Logging with Log Analytics, Cloud Trace, Error Reporting, Cloud Profiler, Managed Service for Prometheus, Ops Agent with OTLP/OpenTelemetry receiver).

### 📏 Service levels: SLI, SLO, SLA

**SLI**Service Level Indicator: carefully chosen monitoring metric that measures one aspect of reliability

**SLO**Service Level Objective: SLI + reliability target. Preferably **S.M.A.R.T.**

**SLA**Service Level Agreement: commitment to customers on maximum downtime, and what happens if it is breached

-   **S.M.A.R.T.** = Specific, Measurable, Achievable, Relevant, Time-Bound. SLOs must be specific and based on measurable, achievable indicators.
-   **SLA**: describes the minimum level of service promised and the consequences of breaking the promise.

expansion **Error budget** = 100% − SLO. For example, a 99.9% SLO leaves 0.1% of “allowed” unavailability. While budget remains, changes can be released; if it runs out, reliability takes priority over new features. The internal SLO must be stricter than the contractual SLA.

### When to use what

| Scenario | Tool / concept |
| --- | --- |
| Temporarily share a private object | Signed URL (service account with JSON + Viewer role) |
| Share a file system between Linux VMs | Filestore + `nfs-common` + `mount` |
| Observe, secure, and manage traffic between microservices | Cloud Service Mesh (formerly Anthos Service Mesh; based on Istio) |
| Block unauthorized images | Binary Authorization |
| Reduce costs of oversized VMs | Recommender (rightsizing) |
| Anonymize sensitive data | Cloud DLP API (de-identify) |
| Validate resilience | Chaos engineering: intermittent failures, blocking, terminating hosts |
| Measure service health | Golden Signals; SLI → SLO → SLA |

“Measurable internal reliability target” → **SLO**. “Contractual commitment with penalty” → **SLA**. “Metric that measures the aspect” → **SLI**. The four Golden Signals: **latency, traffic, errors, saturation**. “Allow or block image deployment based on policy” → **Binary Authorization**. VM rightsizing recommendations appear 24 h after creation.

### Self-assessment

**An external customer must download a private file within 1 hour without a Google account. How?**

With a **signed URL**: service account with a JSON key and the Viewer role in Cloud Storage, and the duration parameter (`-d` in `gsutil signurl`; today `gcloud storage sign-url`).
**What distinguishes an SLO from an SLA, and what do you do when the error budget runs out?**

The SLO is the internal target (SLI + target, S.M.A.R.T.); the SLA is the commitment to the customer and its consequences. If the error budget runs out (SLO %, expansion), changes are frozen and reliability takes priority.
**The security team requires that only images that have gone through the pipeline be deployed to GKE. Which service do you use?**

**Binary Authorization**, with a policy enforced at deployment and attestations; integrated with Artifact Registry, Container Analysis, and Cloud Deploy.
**What are the four golden signals, and which would you use for capacity planning?**

Latency, traffic, saturation, and errors. For capacity planning you use the historical trend of **traffic** (and the saturation of the most constrained resources).
**You want to mount a Filestore volume on a Compute Engine Linux VM. What steps?**

Install the NFS client (`sudo apt-get install nfs-common`) and run `sudo mount <punto_activación> <directorio_montaje>`.

14

## Final cheat sheet: quick decisions

Last-minute review: keywords in the question → recommended service.

### Keywords → service

| If the question says… | Think of… | Chapter |
| --- | --- | --- |
| Global relational transactions, strong multi-region consistency | Cloud Spanner | 04 |
| Managed relational MySQL/PostgreSQL/SQL Server, single region | Cloud SQL | 04 |
| Time series / IoT, billions of rows, low latency | Bigtable | 04 |
| SQL analytics over petabytes | BigQuery | 04 |
| In-memory cache, sessions, leaderboards | Memorystore | 04 |
| Documents, real-time mobile/web | Firestore | 04 |
| Shared NFS files | Filestore | 03 |
| Rarely accessed backups, once a year | Cloud Storage Archive | 03 |
| Unknown / changing access pattern | Cloud Storage with Autoclass | 03 |
| Maximum-performance temporary disk, disposable data | Local SSD | 03 |
| Private connection, high bandwidth, and stable latency on-prem ↔ GCP | Cloud Interconnect (Dedicated/Partner) | 05 |
| Fast encrypted connection over the Internet, 99.99% SLA | HA VPN | 05 |
| WAF rules, DDoS mitigation | Cloud Armor | 05 |
| Prevent data exfiltration from managed services | VPC Service Controls | 05 |
| VM without a public IP that reaches the Internet | Cloud NAT | 05 |
| Containers without managing infrastructure, HTTP, scale to zero | Cloud Run | 08 |
| Full Kubernetes control without managing nodes | GKE Autopilot | 07 |
| Fault-tolerant, low-cost workload | Spot / preemptible VM | 06 |
| Decoupled asynchronous events, message ingestion | Pub/Sub | 09 |
| Managed batch/streaming pipeline (Apache Beam) | Dataflow | 09 |
| Migrate existing Hadoop/Spark | Dataproc | 09 |
| Orchestrate workflows (Airflow) | Cloud Composer | 09 |
| Container images and packages | Artifact Registry | 10 |
| Who did what, where, and when | Cloud Audit Logs | 02 |
| Application to application without user keys | Service account | 02 |

### Golden rules

#### 🔐 Security

-   Least privilege, predefined roles before basic ones.
-   Grant permissions to groups, not users.
-   Avoid downloadable service account keys.

#### 🧱 Reliability

-   Multi-zone by default; multi-region if the RTO/RPO requires it.
-   Ephemeral, stateless instances behind a MIG.
-   Define SLIs/SLOs before alerting.

#### 💰 Costs

-   Choose the storage class by access pattern.
-   Spot for fault-tolerant workloads.
-   Budgets, alerts, and billing export to BigQuery.

### Changes from the original notes

| Notes | Today |
| --- | --- |
| `gsutil` | `gcloud storage` (gsutil leaves the gcloud CLI after Mar 2027) |
| Deployment Manager | Infrastructure Manager (Terraform); DM unsupported since Apr 1, 2026 and shut down on Jun 30, 2027 |
| Container Registry | Artifact Registry |
| Cloud Debugger | Shut down on May 31, 2023 |
| Cloud Source Repositories | End of Sale; use Secure Source Manager or external Git |
| Cloud Functions | Cloud Run functions (Aug 2024) |
| Anthos | GKE Enterprise / Cloud Service Mesh |
| Stackdriver / Cloud Operations | Google Cloud Observability |
| pd-extreme, pd-ssd… | Hyperdisk (Balanced, Extreme, Throughput, ML, Balanced HA) |

### Quick glossary

#### RTO

Maximum tolerable time to restore the service.

#### RPO

Maximum tolerable data loss, measured in time.

#### SLI / SLO / SLA

Measured indicator / internal target / contractual commitment.

#### IOPS

Read/write operations per second.

#### IaC

Infrastructure as code (Terraform, Infra Manager).

#### CMEK

Customer-managed encryption key (Cloud KMS).

### Final self-assessment

**An app needs consistent SQL transactions between Europe and the U.S. with low read latency. Which database?**

**Cloud Spanner** in a multi-region configuration: it is relational, with global strong consistency. Cloud SQL doesn't scale writes across regions.
**You want to reduce data costs with unpredictable access without managing lifecycle rules.**

**Autoclass** on the bucket: moves objects between classes based on access and avoids retrieval and early deletion charges on those objects.
**An auditor asks who deleted a VM. What do you query?**

The **Admin Activity Cloud Audit Logs** (always on) in Cloud Logging.
**Your on-prem application needs a stable 10 Gbps to GCP.**

**Dedicated Interconnect** (or Partner Interconnect if you're not in a Google colocation facility). A VPN doesn't guarantee that bandwidth.
**You're migrating a deployment pipeline that used Container Registry and Deployment Manager. What do you replace them with?**

**Artifact Registry** for images and **Infrastructure Manager** (Terraform) for infrastructure as code.

### Sources and next steps

-   [Official PCA exam guide](https://cloud.google.com/learn/certification/guides/professional-cloud-architect)
-   [Google Cloud Well-Architected Framework](https://cloud.google.com/architecture/framework)
-   [Deployment Manager deprecation notice](https://docs.cloud.google.com/deployment-manager/docs/deprecations)
-   [Autoclass](https://docs.cloud.google.com/storage/docs/autoclass) · [Hyperdisk](https://docs.cloud.google.com/compute/docs/disks/hyperdisks) · [gsutil → gcloud storage](https://docs.cloud.google.com/storage/docs/gsutil-transition-to-gcloud)
