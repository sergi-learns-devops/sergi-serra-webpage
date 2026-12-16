# 可视化指南 · Google Cloud Professional Cloud Architect

PROFESSIONAL CLOUD ARCHITECT

# 可视化指南 · Google Cloud Professional Cloud Architect

基于你的笔记整理、并对照 Google Cloud 官方文档核实的最新可视化知识总览。每章末尾都附有考试风格的场景题。

**2 小时**考试时长

**50–60**道单选 / 多选题

**2 个**案例分析（占考试的 20–30 %）

**200 美元**报名费

00

## 考试概览与本指南的使用方法

PCA 目前考查什么、有哪些案例分析，以及本指南如何分章。

考试信息已对照[认证官方页面](https://cloud.google.com/learn/certification/guides/professional-cloud-architect)核实（时长、形式、费用、案例分析和 Well-Architected 框架）。原始笔记不包含这一部分。

### 考试考查什么

Professional Cloud Architect 负责设计、开发和管理安全、可扩展、高效、经济且高可用的解决方案，以满足业务目标。你需要了解云战略、解决方案设计、工作负载迁移、部署与编排、优化以及开源技术，涵盖传统、多云或混合环境。

📐

#### 1\. 设计和规划架构

业务和技术需求、网络、存储与计算、迁移。约占考试 30 %

🧰

#### 2\. 管理和预配基础设施

网络、存储、计算、IaC。

🛡️

#### 3\. 设计安全与合规

IAM、数据保护、边界、法规。

📊

#### 4\. 分析和优化流程

技术与业务流程、成本、弹性。

🚀

#### 5\. 管理实施

CI/CD、部署策略、为开发者提供建议。

🔭

#### 6\. 运营与解决方案卓越

可观测性、可靠性、SRE、事件响应。

只有第 1 部分的占比（约 30 %）在官方续证指南中得到确认；其余五个部分的占比尚未核实，因此不予显示。

### 参考框架：Well-Architected Framework

Google 要求考生熟悉其 **Well-Architected Framework**；其支柱贯穿各类题目。当你在两个答案之间犹豫时，请选择最能在这六大支柱与题干要求之间取得平衡的那个。

**⚙️ 运营卓越**自动化、可观测

**🔒 安全**最小权限、加密

**🧱 可靠性**HA、DR、SLO

**⚡ 性能**扩缩、延迟

**💰 成本**FinOps、合理使用

**🌱 可持续性**资源效率

### 案例分析

每次考试包含 **2 个**案例（占 20–30 % 的题目），以分屏方式显示。案例选自以下四个：

#### EHR Healthcare

医疗：电子病历、合规与敏感数据。

#### Altostrat Media

采用生成式 AI 的媒体公司。

#### Cymbal Retail

快速增长的在线零售、海量商品目录、生成式 AI。

#### KnightMotives Automotive

集成 AI 的汽车行业。

考前请阅读官方案例分析，并为每个案例提炼：业务需求、技术需求、限制条件（法规、预算、现有本地环境），以及本指南中适用的服务。

### 指南地图

| 章节 | 主题 | 考试领域 |
| --- | --- | --- |
| 01–02 | 资源层次结构、结算、IAM、服务账号、审计 | 1, 3 |
| 03–04 | 存储与数据库 | 1, 2, 4 |
| 05 | 网络与混合连接 | 1, 2, 3 |
| 06–08 | 计算、GKE、无服务器与运维 | 1, 2, 6 |
| 09–13 | 数据、CI/CD、AI、API、部署、SRE | 4, 5, 6 |
| 14 | 终极速查表：决策树与术语表 | 全部 |

### 如何阅读提示框

考试中的典型规则或陷阱。

与原始笔记相比有所变化的内容（已对照官方文档核实）。

便于记忆或决策的捷径。

常见错误或重要限制。

upd 表示相对原始文档扩充或修正的内容。标记为“扩展”的内容来自考试的通用知识，不一定已通过 MCP 核实；请在官方文档中确认。

01

## GCP 基础、资源层次结构与结算

Google Cloud 中一切是如何组织的（组织 → 文件夹 → 项目 → 资源）、政策如何继承，以及如何付费。这是 PCA 考试中几乎所有 IAM 与治理题目的基础。

### 关于 Google Cloud Platform (GCP)

这是 Google 自己用于其服务（Gmail、Maps 等）的云计算服务。

GCP 的所有服务都提供符合 **PCI DSS** 标准的工具，用于保护客户的支付卡信息。

🌍

#### 34 个区域

地理位置

🏢

#### 101 个可用区

位于区域内部

📡

#### 147 个网络边缘位置

Edge locations

🗺️

#### 200 多个国家和地区

可用性

数据来源日期：2022 年 6 月 14 日。

区域、可用区和 edge locations 的数量来自原始文档（2022 年 6 月），且会随时间增长；尚未重新核实。考试重点是概念（区域 > 可用区 > 边缘），而不是确切数字。

### 配置云解决方案环境：资源层次结构

GCP 中存在一个**资源层次结构**，用于以层级方式组织和管理各类实体。它分为：

-   组织
-   文件夹
-   项目
-   资源

这种层级结构可用于设置**访问控制政策**以及身份和访问管理（**IAM**）。

*资源上的有效政策 = 资源自身的政策 ∪ 从其父级资源继承的政策。*

#### 带政策继承的层级树

🏢 组织 政策 X

⬇ 继承 X

📁 文件夹 X（继承） \+ Y（自有）

⬇ 继承 X + Y

📦 项目 X Y \+ Z（自有）

⬇ 继承 X + Y + Z

🖥️ Compute Engine（虚拟机）

📨 Pub/Sub 主题

🪣 Cloud Storage 存储桶

🎯

#### 层次结构的目的

-   提供**所有权层次结构**：资源的生命周期与其直接上级绑定。
-   为访问控制和组织政策提供**连接点和继承机制**。
-   除组织节点外，所有资源都有一个上级元素。

➕

#### 有效政策

是在资源上设置的政策与从其父级资源继承的政策的**并集**。继承具有**传递性**。

组织政策按资源应用。

**继承 = 并集，只向下传递。**在较高层级授予的权限，无法通过 IAM“allow”在较低层级撤销（并集只会增加）。因此应在尽可能低的层级授权（最小权限）。

**扩展（通用知识，原始文档中没有）：****Organization Policy**（例如 `constraints/compute.requireOsLogin` 这样的约束，或限制资源位置）定义_可以做什么_（护栏），而 IAM 定义_谁可以做_。两者都通过层次结构继承。此外还有 IAM“deny”政策和标记（tags），作为现代的补充手段。

### 什么是组织？

它是 GCP 资源层次结构中的**根节点**，是文件夹和项目的父级资源。它与 **Google Workspace** 或 **Cloud Identity** 账号紧密关联。当拥有 Google Workspace 或 Cloud Identity 账号的用户创建项目时，系统会自动为其预配一个组织资源。

👑

#### 组织角色

-   **组织管理员**：控制所有云资源；适合用于审计。
-   **项目创建者**：控制项目的创建；即控制谁可以创建项目。

🛠️

#### 资源管理员角色

-   **管理员**：完全控制所有资源。
-   **查看者**：可查看所有资源。

### 什么是文件夹资源？

它们是额外的分组机制，构成**项目之间的隔离边界**。可视为组织内部的_子组织_。用于区分公司内部的法律实体、部门和团队。

-   文件夹支持**委派管理权限**。
-   它们充当 IAM 和组织政策的**继承点**。

🔧

#### 管理员

完全控制文件夹。

➕

#### 创建者

浏览层次结构并创建文件夹。

👁️

#### 查看者

查看某个资源下的文件夹和项目。

### 什么是 GCP 中的项目？

可将其视为**基本的组织实体**。它由配置、权限和其他元数据组成。同一项目中的资源可以协同工作，但需遵守区域和可用区规则。**一个项目无法访问另一个项目的资源**，除非使用**共享 VPC** 或 **VPC 网络对等互连（VPC peering）**。项目可以**迁移到其他组织**。

#### 所有项目都包含：

🆔

#### 两个标识符

-   **项目 ID**：由 GCP 分配的全局唯一标识符。
-   **项目编号**：创建时自动分配；只读。

✏️

#### 显示名称

可变（可以更改）。

🔄

#### 生命周期状态

-   `ACTIVE`
-   `LIFECYCLE_STATE_UNSPECIFIED`
-   `DELETE_REQUESTED`
-   `DELETE_IN_PROGRESS`

🏷️

#### 标签

用于筛选项目。

🕒

#### 创建时间

项目的时间戳。

| 标识符 | 由谁分配 | 是否可变？ | 是否唯一？ |
| --- | --- | --- | --- |
| **项目 ID** | GCP（全局） | 否 | 是，全局唯一 |
| **项目编号** | 创建时自动分配 | 否（只读） | 是 |
| **显示名称** | 用户 | 是（可变） | 不一定 |

#### 创建、删除和恢复项目

**创建**主菜单 → IAM → Manage Resources

**删除**项目变为 DELETE\_REQUESTED

**恢复（≤ 30 天）**IAM → Manage Resources → Resources Pending Deletion

-   一个项目中**至少要有一名用户**。可以添加任意数量的用户，并为其分配多种权限。
-   要正确管理权限，可以使用 **Cloud Identity**（必须拥有一个域名）：它是一种身份即服务（IDaaS）和企业移动性管理产品。

🧰

#### 资源管理员角色（项目）

-   **创建者**：创建新项目（自动成为所有者），并将新项目迁移到组织中。
-   **删除者**：删除项目。

🔑

#### 项目内的基本角色

-   **Owner / 所有者**：对所有资源拥有完全访问权限。
-   **Editor**：可编辑对大多数资源的访问。
-   **Viewer**：对大多数资源拥有读取权限。
-   **Browser / 浏览者**：只读，用于浏览项目层次结构（文件夹、组织和 IAM 政策）。**不能**查看项目资源。

#### 基本角色对比

| 基本角色 | 范围 | 查看资源 | 编辑资源 | 完全访问 |
| --- | --- | --- | --- | --- |
| **Owner**（所有者） | 所有资源 | ✅ | ✅ | ✅ 完全访问 |
| **Editor** | 大多数资源 | ✅ | ✅（可编辑对大多数资源的访问） | ❌ |
| **Viewer** | 大多数资源 | ✅（只读） | ❌ | ❌ |
| **Browser**（浏览者） | 项目层次结构（文件夹、组织、IAM 政策） | ❌ 看不到资源 | ❌ | ❌ |

**最小权限：**基本角色（Owner/Editor/Viewer）范围很广，会影响项目中的所有服务。在考试中，如果题干要求“精细访问”或“仅限必要权限”→ 选**预定义角色**（或自定义角色），而不是基本角色。并且避免将 `roles/editor` 授予默认服务账号。

### 项目中的 API

在项目中可以启用 **API**：它们是 GCP 服务的编程接口，可通过编程语言实现工作流自动化。

\# Eliminar un proyecto de GCP
gcloud projects delete <project\_id>

\# Listar las API habilitadas en un proyecto
\# 1) conocer el Project ID
gcloud projects list
\# 2) listar los servicios habilitados
gcloud services list --project <project\_id>

原始文档写的是 `gcloud project list`；正确的 CLI 命令是 `gcloud projects list`（复数形式），如上所示。

### 什么是资源？

它们是构成所有 Google Cloud 服务的基本组件。资源可以是：**Compute Engine 虚拟机**、**Pub/Sub 主题**或 **Cloud Storage 存储桶（buckets）**。

### 结算账号（Cloud Billing）

定义**由谁付费**使用某组 Google Cloud 资源。要使用这些服务，必须拥有有效的结算账号并将其**关联到项目**。使用 **Google Maps Platform** 的 API 同样需要结算账号来付费。

💳 结算账号

⬇ 关联到

📦 项目 1

📦 项目 2

📦 项目 N

#### 流程：创建并关联结算账号

**1\. 创建**主菜单 → Billing → Manage Billing Accounts

**2\. 选择项目**选择要关联的项目

**3\. 关联**主菜单 → Billing → “关联结算账号”

**4\. 选择账号**在下拉列表中选择为该项目新建的账号

⏸️

#### 停用结算

结算 → “账号管理” → 项目右侧的三个点 → **“停用结算”** → 再次确认。

🔒

#### 关闭结算账号

上一界面顶部边缘有同名按钮。关联服务产生的费用将停止，并转到主账号。

### 如何创建预算

首先，结算账号必须具备以下权限：`billing.budgets.create`、`billing.budgets.get` 和 `billing.budgets.list`。

**1\. 权限**billing.budgets.create / get / list

**2\. 控制台 → 结算**打开结算部分

**3\. “预算和提醒”**创建新预算

**4.（可选）导出**“结算导出” → BigQuery

还可以将结算数据导出到 **BigQuery** 数据库，在其中收集、整理和筛选数据以便后续分析。在结算部分的“结算导出”中启用。

“用 SQL 按项目/标签分析成本” → **将结算数据导出到 BigQuery**。“支出达到阈值时发出通知” → **预算 + 提醒**（提醒本身不会停止支出）。

### 与结算相关的角色

在组织级别为用户/组分配角色：`roles/billing.admin`。

| 角色 | 说明 | 操作级别 |
| --- | --- | --- |
| `roles/billing.creator` | 结算账号创建者 | 组织 / 结算账号 |
| `roles/billing.admin` | 结算账号管理员（**不能创建**账号） | 组织 / 结算账号 |
| `roles/billing.costsManager` | 结算账号成本管理员 | 组织 / 结算账号 |
| `roles/billing.viewer` | 结算账号查看者 | 组织 / 结算账号 |
| `roles/billing.user` | 结算账号用户 | 组织 / 结算账号 |
| `roles/billing.projectManager` | 结算账号管理员 | 组织、文件夹**或项目** |

**前 5 个**角色在组织或结算账号级别操作。**最后一个**可在组织、文件夹或项目级别操作。

**角色与权限。**不要混淆：**角色** → `roles/billing.admin`；**权限** → `billing.accounts.get`。权限使用复数形式定义（`billing.accounts…`）；角色以前缀 `roles/` 标识。

### 何时使用什么

| 如果题干说…… | 选择…… |
| --- | --- |
| 按部门/法律实体分组并委派管理 | **文件夹** |
| 对整个公司应用一项政策 | **组织**（根节点） |
| 控制谁可以创建项目 | **项目创建者**角色（组织级） |
| 让不同项目的资源互相通信 | **共享 VPC** 或 **VPC peering** |
| 用 SQL 分析支出 | **将结算数据导出到 BigQuery** |
| 谁可以创建结算账号 | `roles/billing.creator`（`billing.admin` 不能） |
| 恢复已删除的项目 | 自“Resources Pending Deletion”起 **≤ 30 天**内 |

### 自测

**在文件夹上授予了一项 IAM 政策，在其子项目上授予了另一项不同的政策。项目中某台虚拟机的有效政策是什么？**

资源政策、项目政策以及从文件夹和组织继承的政策的**并集**。继承具有传递性，且只沿层次结构向下传递。
**某部门需要自主管理其项目，但公司希望保持统一的政策。你会使用哪种资源？**

为每个部门设置一个**文件夹**：可以委派管理权限，并作为 IAM 和组织政策的继承点。
**10 天前误删了一个项目。还能恢复吗？**

可以，在 **30 天**内通过 IAM → Manage Resources → Resources Pending Deletion 恢复。超过该期限则无法恢复。
**需要创建结算账号的用户应使用哪个角色？哪个角色不能创建？**

`roles/billing.creator` 可创建账号；`roles/billing.admin` 可管理账号，但**不能创建**。
**审计员需要能够浏览层次结构并查看 IAM 政策，但不能查看项目资源。哪个基本角色合适？**

**Browser（浏览者）**：只读，可浏览层次结构（包括文件夹、组织和 IAM 政策），但看不到资源。

02

## Cloud IAM、SSO、Audit Logs 与服务账号

谁可以对哪个资源做什么：角色和成员类型、与企业目录同步、审计，以及应用身份管理。这是 PCA 考试的高频主题。

### Cloud IAM：访问和身份管理

用于创建和管理 Google Cloud 资源的权限。它将 GCP 服务的**访问控制统一**到一个系统中，并提供一致的操作集。管理员可以决定谁有权使用特定资源，并拥有完整的控制和可见性，实现集中管理。

*IAM 政策将成员与角色绑定到层次结构中的某个具体资源上。*

**最小权限原则：**Cloud IAM 的最佳实践 → 仅分配履行企业内职责**必要且足够**的权限。如果题干说“仅限必要”或“避免不需要的访问”→ 在尽可能低的层级使用预定义/自定义角色，并授予**组**，而不是单个用户。

### Cloud IAM 的功能或角色

角色有**三种类型**：

🧱

#### 基本角色

适用于项目中 Google Cloud 的**所有服务**，并影响项目中的所有资源。访问级别固定：**所有者、编辑者和查看者**。

此外还有**结算管理员**：管理结算并添加/删除管理员，但无权管理项目资源。

每个项目可以有多个所有者、编辑者、查看者和结算管理员。

📋

#### 预定义角色

可以指定**适用范围**。让成员对特定资源拥有精细访问权限，并避免对其他资源的不必要访问。

它们是针对特定服务、粒度更细的**权限集合**。

🧩

#### 自定义角色

定义**一组精确的权限**。

示例：限制 Compute Engine 操作员只能**启动和停止**实例，而**不能修改**实例。

| 角色类型 | 粒度 | 由谁维护 | 何时使用 |
| --- | --- | --- | --- |
| **基本** | 粗粒度（整个项目） | Google | 测试/小型环境；避免用于生产 |
| **预定义** | 细粒度，按服务 | Google | 实现最小权限的默认选择 |
| **自定义** | 精确（由你选择权限） | 你 | 没有任何预定义角色合适时 |

### IAM 成员

谁可以对 GCP 资源做什么。成员有 **5 种类型**：

👤

#### Google 账号

任何与 GCP 交互的人。可以是与 Google 关联的任何电子邮件地址（gmail.com 或其他域名）。

👥

#### Google 群组

由 Google 账号和服务账号组成的具名集合；每个群组有唯一的电子邮件地址。便于对一批用户应用同一政策。这是 **Google 推荐的最佳实践**，也符合最小权限。

🌐

#### Google Workspace 域

代表组织的互联网域名。创建新用户时，会将账号与该域关联。

🪪

#### Cloud Identity 域

可通过 Google 管理控制台按组管理用户，但不会付费或获得 Google Workspace 的协作产品。

🤖

#### 服务账号

属于**应用**，而非个人。运行代码时需指定该账号。可以根据需要创建任意数量，用来代表应用的各个逻辑组件。

**注意：**不能使用 Cloud IAM 来**创建或管理**用户或群组（这需要通过 Cloud Identity / Google Workspace 完成）。

**群组：**“许多用户拥有相同权限”或“人员频繁轮换”→ 将角色授予 **Google 群组**，并管理群组成员。

#### IAM 的 gcloud 命令

\# Copiar un rol de IAM a un proyecto diferente
gcloud iam roles copy --source <rol-existente> --destination=<role-id> --dest-project=<dest-project-id>

\# Actualizar un rol de IAM
gcloud iam roles update <roles/role> --project=<project-id> --permissions=permission1,permission2

\# Crear un rol personalizado de IAM
gcloud iam roles create <custom-role> --project=<project\_id> --title=<role-name> --description=<role description> --permissions=permission1,permission2

**扩展（通用知识，原始文档中没有）：****Workload Identity Federation** 允许外部工作负载（AWS、Azure、GitHub Actions、OIDC/SAML）使用短期凭据访问 GCP，**无需创建或下载服务账号密钥**。考试要点：“避免可下载的 SA 密钥”→ Workload Identity Federation（GCP 之外），或附加到资源的服务账号 / GKE 中的 Workload Identity（GCP 之内）。

### 企业目录不同？Google Cloud Directory Sync (GCDS)

要将用户目录与 GCP 同步，可使用 **Google Cloud Directory Sync**，并保持相同的登录数据。它提供**按计划的单向同步**：在 GCP 中所做的更改**不会影响** Active Directory 或 LDAP 目录树。

### 单点登录（SSO）

GCP 提供单点登录。如果尝试登录 Google 的用户已在系统中注册，Google 会授予访问权限；否则会要求输入访问凭据。这样可以**撤销对 GCP 的访问**。

-   SSO 相当于通过 **SAML 2.0 联合**进行身份验证：这是向 Cloud Identity 预配用户最有效、最安全的方法。
-   可以使用 **Cloud Identity** 配置 SAML SSO。
-   如果不支持 SAML2，建议使用第三方方案（**ADFS、Ping 或 Okta**）。

*上图：使用 GCDS 预配。下图：通过 SAML 2.0 进行联合身份验证（SSO）。*

| 需求 | 解决方案 |
| --- | --- |
| 将 AD 或 LDAP 中的用户/群组复制到 Google | **GCDS**（单向，按计划） |
| 让用户使用其企业凭据 | 与 Cloud Identity 的 **SAML 2.0 联合 SSO** |
| IdP 不支持 SAML 2.0 | 第三方方案：**ADFS、Ping 或 Okta** |
| 员工离职时撤销其对 GCP 的访问 | 在 IdP/目录中删除该用户（SSO 会传播此变更） |

“公司已有 AD，不想重复管理用户”→ **GCDS**（同步）+ **SAML SSO**（身份验证）。GCDS **不会**反向同步回 AD。

### Google Cloud Audit Logs（审计日志）

回答 Google Cloud 资源上“**谁在何时何地做了什么？**”。有助于安全、审计和合规团队。在管理活动和数据访问方面，提供与本地环境相同的透明度，并帮助 Google Cloud 支持团队排查您账号的问题。

#### 审计日志类型

| 类型 | 包含内容 | 示例 / 说明 |
| --- | --- | --- |
| **管理员活动** | **修改资源配置或元数据**的 API 调用和其他操作。 | 例如用户创建虚拟机实例或 IAM 权限时。 |
| **数据访问** | **读取配置或元数据**的 API 调用，以及由用户驱动、创建、修改或读取用户提供数据的调用。 | 对数据和元数据的读取。 |
| **系统事件** | **修改资源配置**的 GCP 操作。 | 由 **Google 系统**生成；并非由用户的直接操作触发。 |
| **政策拒绝** | 当 GCP 服务因违反安全政策而**拒绝**用户或服务账号的访问时记录。 | 这些政策由 **VPC Service Controls** 确定，它会将这些日志发送到 Cloud Logging。默认生成，且**存储需要付费**。**无法停用**，但可以使用**排除过滤器**避免其被传输和存储。 |

🔎

#### 在哪里查看

GCP 控制台 → “运维”部分 → **Logging**。

📊

#### 简化面板

GCP 页面中的**“活动”**标签页。

“谁删除了虚拟机 / 更改了 IAM 权限”→ **Admin Activity**。“谁读取了存储桶/表中的数据”→ **Data Access**。“VPC Service Controls 拒绝了访问”→ **Policy Denied**（无法停用；用过滤器排除）。

### 服务账号（Service Account）管理

为**服务器之间的交互提供身份**。通过电子邮件地址标识。

#### 服务账号类型

🛠️

#### 用户创建的

可按需创建任意数量，并分配给任何虚拟机实例。

预定义角色

⚙️

#### 默认的

每个项目自动创建，名称和电子邮件自动生成，并拥有**编辑者角色**。例如：Compute Engine 或 App Engine 的服务账号。

基本和预定义（roles/editor）

🏭

#### 由 Google 管理的

代表您运行 Google 的内部进程。例如：运行可访问任意 Pub/Sub 主题的 Cloud Run 容器。**不会**列在“服务账号”页面中。

基本（roles/editor）

服务账号的角色可以分配给群组或用户。

| 服务账号类型 | 权限 | 页面中是否可见？ |
| --- | --- | --- |
| 用户创建 | 预定义角色 | 是 |
| 默认 | 基本和预定义角色（roles/editor） | 是 |
| Google 管理 | 基本角色（roles/editor） | 否 |

默认账号会获得 `roles/editor`，这是一个范围非常广的角色。在生产环境中，请创建自己的服务账号并使用最小的预定义角色。

#### 如何进行身份验证？使用密钥

☁️

#### GCP 管理的密钥

-   **无法下载**。
-   最长每 **2 周**自动轮换。

📥

#### 用户管理的密钥

-   由用户创建并轮换密钥。
-   **可以下载**。
-   用户对其管理和安全**负全部责任**。

如果题干强调“凭据安全”→ 优先选择 **GCP 管理的**密钥（不可下载、自动轮换），或者更好的是无需密钥的 **Workload Identity Federation**（扩展）。可下载的密钥才是风险。

#### 恢复已删除的服务账号

如果同时满足**两个**条件，则可在意外删除后恢复：

⏳

#### 不足 30 天

删除时间不足 30 天。超过该期限将被永久删除。

🔤

#### 无同名账号

不存在同名的其他服务账号。如果与新账号同名，则无法恢复原账号。

恢复时必须提供其**数字 ID**（21 位，唯一标识该账号）。示例：如果删除一个账号后又创建了同名账号，第二个账号的数字 ID 将完全不同。

**1\. 日志浏览器**Cloud Logging → Logs Explorer

**2\. 查询**`resource.type="service_account" resource.labels.email_id="SERVICE_ACCOUNT_EMAIL" "DeleteServiceAccount"`

**3\. 找到数字 ID**在日志条目中查找 21 位 ID

**4\. 运行 gcloud**`gcloud beta iam service-accounts undelete <ACCOUNT_ID>`

\# Consulta del Explorador de registros
resource.type="service\_account" resource.labels.email\_id="SERVICE\_ACCOUNT\_EMAIL" "DeleteServiceAccount"

\# Recuperar la cuenta de servicio (ID numérico de 21 dígitos)
gcloud beta iam service-accounts undelete <ACCOUNT\_ID>

### Organization Policy 与治理 扩展

**扩展（考试通用知识，原始文档中没有）：****Organization Policy Service** 应用可在层次结构中继承的_约束_（constraints），例如限制允许使用的区域、禁止创建服务账号密钥或为虚拟机分配外部 IP。它是 IAM 的补充：IAM = 谁；Organization Policy = 对所有人（包括所有者）允许什么。

### 何时使用什么

| 如果题干说…… | 选择…… |
| --- | --- |
| 针对特定服务的最小权限 | **预定义**角色 |
| 没有合适的预定义角色（例如只需启动/停止虚拟机） | **自定义**角色 |
| 向许多人授予权限 | **Google 群组** |
| 应用/虚拟机的身份 | **服务账号** |
| 将 AD/LDAP 与 Google 同步 | **GCDS** |
| 使用企业凭据登录 | **SSO SAML 2.0** |
| 审计谁修改了配置 | Audit Logs **Admin Activity** |
| 服务账号密钥的安全性 | **GCP 管理的**密钥 / Workload Identity Federation |

### 自测

**运维团队必须能够启动和停止 Compute Engine 虚拟机，但不能修改它们。没有任何预定义角色恰好满足该要求。你该怎么做？**

创建仅包含启动/停止权限的**自定义角色**（`gcloud iam roles create …`），并将其分配给一个 Google **群组**。
**公司有本地 Active Directory，希望员工在 GCP 中使用现有凭据，并且 Google 中的更改不得修改 AD。解决方案是什么？**

**GCDS**（从 AD/LDAP 按计划单向同步）加上 Cloud Identity 中的 **SAML 2.0 联合 SSO**。如果 IdP 不支持 SAML2：使用 ADFS、Ping 或 Okta。
**你需要知道上周是谁创建了虚拟机实例、谁更改了 IAM 权限。应查询哪种日志？**

**管理员活动审计日志**（Admin Activity），位于“运维”下的 Logging 中。
**12 天前误删了一个服务账号，之后又创建了同名账号。你能恢复原账号吗？**

**不能**：虽然在 30 天内，但已存在同名账号。恢复要求 < 30 天**并且**不存在同名账号；此外还需要数字 ID（21 位）。
**GCP 之外的应用需要访问 Cloud Storage。安全团队禁止下载服务账号密钥。你推荐什么？**

**Workload Identity Federation**（扩展）：通过与外部身份提供商联合获得短期凭据，无需用户管理的可下载密钥。

03

## 存储资源

块（磁盘）、文件（Filestore）和对象（Cloud Storage）：知道如何选择，以及如何将数据迁移过去，几乎必然是考试题目。

**数据库**同样存储数据，但其关键在于访问软件（第 04 章）。这里讨论的是“简单”存储，不涉及数据库的结构。

🧱

#### 块

Persistent Disk、Hyperdisk、本地 SSD。

-   挂载到虚拟机 / GKE
-   高性能

📁

#### 文件

Filestore（NAS）。

-   通过网络共享的文件系统

🪣

#### 对象

Cloud Storage（存储桶）。

-   可存储任意数量的数据
-   通过 API 全球访问

### 持久性磁盘（Persistent Disk）

高性能**块**存储，直接连接到单个 **Compute Engine** 或 **GKE** 实例。HDD 或 SSD 磁盘，最大容量可达 **64 TB**。

📈

#### 无需停机扩容

无停机时间添加存储。

🔒

#### 自动加密

默认保障数据安全。

👥

#### 多读取者

在多个实例之间共享数据，不影响成本或整体性能。

🔌

#### 独立卷

它们与实例不在同一位置：可以断开或移动，即使删除虚拟机也能保留数据。

持久性磁盘的性能**会随大小自动扩展**：可以调整现有磁盘大小，或为实例添加更多磁盘，以满足性能和空间需求。

#### 磁盘类型

| 类型 | 底层介质 | 用途 |
| --- | --- | --- |
| `pd-standard` | 标准 HDD | 大数据和大型顺序工作负载。 |
| `pd-balanced` | SSD | 在性能和成本之间取得平衡。标准企业应用。**每 GB 价格最优**。 |
| `pd-ssd` | SSD | 横向扩展分析、数据库和持久缓存。对性能敏感的工作负载。 |
| `pd-extreme` | SSD | 持续高性能、随机访问和大规模处理。高端数据库（SAP HANA、Oracle）。可**预配所需的 IOPS**。 |

性能/成本阶梯：**standard (HDD) → balanced → ssd → extreme**。“每 GB 价格最优 / 标准企业应用”→ `pd-balanced`。“SAP HANA / Oracle，预配 IOPS”→ `pd-extreme`（或 Hyperdisk Extreme，见下文）。

#### 与机器类型的兼容性

#### 可用区级：“标准”类型

列表中的前几种类型（原文写“前 4 种”；standard、balanced 和 ssd）支持**所有**机器类型。

#### pd-extreme（可用区级）

-   64 个或更多 vCPU 的 n2-standard
-   n2-highmem-64 和 n2-highmem-80
-   m1-megamem-06
-   m2-ultramem-208 和 m2-ultramem-416

#### 区域级磁盘

支持的机器类型：**N1、N2、N2D、E2**。

#### 调整大小

-   可以在**虚拟机关机后**调整磁盘大小（依据原文）。
-   无论磁盘是**已挂载**到虚拟机还是**未挂载**，都可以调整大小。
-   只能**增大**容量（不能缩小）。

#### Snapshots（快照）

**磁盘使用中**可挂载到正在运行的虚拟机

**增量快照**只复制变化的部分

**存储**多份副本、多个位置、自动校验和

**恢复**到新磁盘

**Hyperdisk**（扩展；原始文档中没有）：**新一代**磁盘系列。`pd-*` 仍然存在，但 Hyperdisk 的性能（IOPS/吞吐量）可**独立于容量**进行配置。

| Hyperdisk 更新 | 核心要点 |
| --- | --- |
| **Balanced** | 大多数场景的推荐选择：企业应用、启动盘、Postgres/MySQL。最高 160 000 IOPS / 2 400 MiB/s。 |
| **Balanced High Availability** | 在 **2 个可用区**间复制，RPO 0。 |
| **Extreme** | 最高 350 000 IOPS。适用于 SAP HANA、要求苛刻的 SQL Server/Oracle。 |
| **Throughput** | 横向扩展分析、Hadoop/Spark/Kafka、“冷”数据。IOPS 由吞吐量推导。 |
| **ML** | HPC/AI：最多 2 500 个实例对同一卷进行大规模读取。 |

### 本地 SSD（高性能临时存储）

**物理连接到承载实例的服务器**的磁盘：与其他块存储选项相比，性能更高、IOPS 极高、延迟低。数据使用**临时加密密钥**加密。数据仅在实例停止或删除之前保留。

💽

#### 375 GB

每个本地 SSD 磁盘的大小。

🗃️

#### 最多 24 个分区

每个实例总计 **9 TB**。

🧩

#### 逻辑卷

可以格式化多个本地 SSD 并将其挂载为单个逻辑卷。

#### ✅ 数据会保留

-   客户机操作系统重启。
-   带实时迁移的实例经历主机维护。
-   主机错误（依据原文列表：“如果托管系统发生主机错误”）。

#### ❌ 数据不会保留

-   客户机操作系统关机或强制停止实例。
-   **抢占式（preemptible）**实例被中断。
-   配置为在主机维护事件中**停止**的实例。
-   主机系统错误（原文在此处也列出了它）。
-   配置错误的本地 SSD 变得无法访问。
-   项目的结算被停用。

原文在**两个**列表（保留 / 不保留）中都列出了“主机错误”。考试时请遵循安全规则：本地 SSD = **临时**存储，不要在其中保存无法重新生成的内容。

**用途：**用于_媒体渲染_、数据分析、缓存和处理空间的临时存储。

“最高 IOPS / 最低延迟，临时数据或缓存”→ **本地 SSD**。“数据必须在虚拟机之后继续存在”→ 持久性磁盘。

### Cloud Storage（对象存储）

将对象存放在**存储桶（buckets）**中，适用于各种规模的企业。可存储任意数量的数据，并随时检索。其 **API 默认已启用**。

#### 存储桶名称

#### 🌍 全局唯一

在整个 Google Cloud 中名称唯一。

#### 🔤 字符

仅限小写字母、数字和特殊字符。

#### 🔚 开头和结尾

必须以字母或数字开头和结尾。

#### 位置类型

*地理覆盖越广 = 冗余/可用性越高；单一区域 = 本地延迟更低。*

#### 访问控制

#### 🎯 统一（uniform bucket-level access）

通过**仅限存储桶级别的权限（IAM）**统一访问所有对象。

#### 🔬 精细（fine-grained）

除存储桶级别的 IAM **之外**，还可通过 **ACL**（原文写作“LCA”）按单个对象控制访问。

“简化并一致地审计权限”→ **统一**访问（IAM）。“每个对象使用不同权限”→ **精细**（ACL）。

#### Cloud Shell 命令

原文使用 `gsutil`。现在推荐使用 **`gcloud storage`**；`gsutil` 是旧版工具，2027 年 3 月之后将不再随 gcloud CLI 一起提供（仅可通过 PyPI 获取）。

| 操作 | 原文（`gsutil`，旧版） | 当前（`gcloud storage`） |
| --- | --- | --- |
| 创建存储桶（默认值） | `gsutil mb gs://nombre-bucket` | `gcloud storage buckets create gs://nombre-bucket` |
| 列出对象 | `gsutil ls` | `gcloud storage ls` |
| 存储桶大小 | `gsutil du gs://nombre-bucket` | `gcloud storage du gs://nombre-bucket` |
| 删除存储桶及其内容 | `gsutil rm -r gs://nombre-bucket` | `gcloud storage rm -r gs://nombre-bucket` |
| 复制（上传/下载） | `gsutil cp` | `gcloud storage cp` |

\# Crear bucket con valores personalizados (fuente, gsutil)
gsutil mb -p <id-proyecto> -c <clase-storage> -l <localizacion> -b on gs://nombre-bucket
\# -b on = tipo de control de acceso (uniforme)

\# Equivalente actual (ampliación: nombres de flags de gcloud storage)
gcloud storage buckets create gs://nombre-bucket \\
  --project=<id-proyecto> --default-storage-class=<clase-storage> \\
  --location=<localizacion> --uniform-bucket-level-access

#### Cloud Storage FUSE (gcsfuse)

**FUSE**FileSystem in Userspace

**开源适配器**在 Linux 或 macOS 上将存储桶挂载为文件系统

**文件语义**应用使用标准操作上传/下载对象

**在哪里**任何能连接到 Cloud Storage 的地方

Cloud Storage FUSE 的后端**不是** NFS 或 CIFS 文件系统。如果需要具备 POSIX/NFS 语义的真正 NAS → Filestore。

### 存储类别

从“热”到“冷”：越冷，存储成本越低，但**最短存储时长越长**（提前删除 = 提前删除费用）。

**Standard**0 天 · 活跃数据

**Nearline**30 天 · 约每月 1 次

**Coldline**90 天 · 约每季度 1 次

**Archive**365 天 · 每年 ≤ 1 次

| 类别 | 最短存储时长 | 典型访问频率 | 用途 |
| --- | --- | --- | --- |
| **Standard** | — | 频繁访问（“活跃”）或短期；全球访问 | 网站内容、视频流、交互式工作负载、移动应用和游戏数据、二进制/对象数据、非结构化数据。 |
| **Nearline** | 30 天 | 不频繁，平均每月一次 | 备份、多媒体内容、数据归档、Disaster Recovery。可用性略低于 Standard。 |
| **Coldline** | 90 天 | 至多每季度一次 | 每季度读取或修改一次数据、备份。 |
| **Archive** | 365 天 | 至少每年一次 | 最持久、成本最低：冷数据或备份、Disaster Recovery。 |

#### 所有类别的共同特点

-   存储容量无限，**对象没有最小大小**
-   全球访问，位置遍布世界各地

-   低延迟
-   年度持久性为 **99.999999999 %**（11 个 9）

-   若数据位于双区域或多区域，则具备地理冗余

#### 更改类别

-   更改存储桶的默认类别**只影响该存储桶和新对象**；已存储的对象保持其原有类别。
-   要更改现有对象：在 Cloud Shell 中重写它们。

\# Fuente (gsutil)
gsutil rewrite -s <clase-storage> gs://nombre-bucket/objeto
gsutil rewrite -s <clase-storage> gs://nombre-bucket/\*\*   \# todos los objetos del bucket

\# Equivalente actual (ampliación)
gcloud storage objects update --storage-class=<clase-storage> gs://nombre-bucket/\*\*

**其他类别（旧版，无法在控制台中配置）：**Multi-Regional Storage（= Standard，仅用于多区域或双区域）、Regional Storage（= Standard，仅用于区域）和 Durable Reduced Availability (DRA)。

### Autoclass

根据每个对象的**访问模式**自动将其移动到合适的类别：无人访问的数据转入冷类别（节省成本），被访问的数据则回到 Standard（优化未来访问）。启用 Autoclass 后，**没有提前删除、检索或类别更改事务的费用**。

**新建 / 重写的对象**始终从 **Standard** 开始，即使请求中指定了其他类别

**无访问**降到更冷的类别

**读取（GET）**回到 **Standard**

转换细节（已核实）：Standard → 30 天无访问转 **Nearline** → 90 天转 **Coldline** → 365 天转 **Archive**。终端类别可配置（默认 Nearline，或 Archive）。会收取**每个对象的管理费**。**小于 128 KiB 的对象不受管理**（原文写 128 KB，日期为 2023 年 3 月 6 日）。

“访问模式不可预测/未知，希望无需手动规则就能节省成本”→ **Autoclass**。“已知且稳定的模式（例如 90 天后删除）”→ **Lifecycle**。

### 生命周期、版本控制、加密、保留和软删除

#### Lifecycle（生命周期）

-   在存储桶的**“生命周期（lifecycle）”**标签页中创建规则来配置。更改可能需要 **24 小时**才能生效。
-   每项配置包含一组规则，其操作如下：

#### Delete

当对象满足所有条件时删除。**已删除的对象无法恢复。**

#### SetStorageClass

当对象满足条件时更改其类别。

#### AbortIncompleteMultipartUpload

中止未完成的分段上传并删除其分段。

规则间的优先级：**Delete** 操作优先于任何 **SetStorageClass**；在类别更改之间，转到**价格最低**类别的规则优先。

\# Fuente: solo admite ficheros JSON
gsutil lifecycle set <path-json-file.json> gs://mybucket

\# Equivalente actual (ampliación)
gcloud storage buckets update gs://mybucket --lifecycle-file=<path-json-file.json>

要**监控**生命周期对具体对象的影响：使用**访问日志**和**过期时间元数据**（_Expiration time_）。

#### 版本控制（Object Versioning）

-   按存储桶启用，用于保留对象的历史版本。
-   如果整个存储桶被删除，它**不会保护**数据。
-   **会增加**存储成本：可通过 lifecycle 缓解（将存放超过 X 天的对象更改类别、删除早于某日期的对象、只保留最近的 X 个版本）。

#### 加密

#### CMEK

**Customer-Managed Encryption Keys**：通过 **Cloud KMS** 创建并管理你的密钥。

#### CSEK

**Customer-Supplied Encryption Keys**：由你自己创建并管理密钥；在 **boto** 配置中定义。

#### HTTP 状态码

**2xx**请求成功

**3xx**需要重定向

**4xx / 5xx**请求失败或出错

#### 保留政策与锁定（不可变存储）

**保留政策**对象只有在其存在时间超过保留期后才能被删除/替换

**可追溯**适用于现有对象和新对象

**锁定（lock）**之后无法再删除该政策或缩短其期限

“合规 / WORM / 在 X 年之前任何人（包括管理员）都不能删除”→ **保留政策 + 锁定**。锁定是**不可逆的**。

#### 软删除（非永久删除）

于 **2024 年 3 月**推出，适用于新建和现有存储桶，默认保护期为 **7 天**。可配置为 **7 至 90 天**，也可完全停用。

**删除对象**

**“soft deleted”状态**在存储桶中不可见，仅在列出/恢复时可见

**保留**不可修改；最新版本的元数据受到保护

**期限结束**永久删除

### Filestore（文件存储）

**完全托管的高性能**文件存储，属于 **NAS**（网络附加存储）类型。

| 层级 | 容量 | 说明 |
| --- | --- | --- |
| **Standard / BASIC\_HDD**（HDD） | 1 至 64 TB |  |
| **Premium / BASIC\_SSD**（SSD） | 2.5 至 64 TB |  |
| **ENTERPRISE** | 1 至 10 TB | 关键业务应用（SAP）。**区域级**可用性。需要申请并获得 Enterprise 配额提升的批准（初始配额为 0）。 |
| **HIGH\_SCALE\_SSD** | 10 至 100 TB | 最高性能（大规模 SSD）。 |

“需要由多台虚拟机共享 NFS 文件系统的应用进行 lift-and-shift”→ **Filestore**。不要与 Cloud Storage FUSE 混淆。

### Firebase 的 Cloud Storage

📸

#### 强大、简单且经济高效的对象存储

基于 Google 的扩展能力构建，面向存储和分发**用户生成内容**（照片、视频）的**应用开发者**。

### 如何将数据传入 Cloud Storage

*数据量和可用带宽决定采用哪种方法。*

#### 传输工具（控制台、JSON API、命令行）

直接从计算机将数据上传到 Cloud Storage；用于小规模传输，最多几 TB。每个文件最大 **5 TB**；超过则需其他方式。根据原文引用的文档，对于从本地或另一个 Cloud Storage 区域传输**小于 1 TB** 的数据，推荐使用 CLI。

| 操作 | 原文（`gsutil`） | 当前（`gcloud storage`，扩展） |
| --- | --- | --- |
| 同步目录 | `gsutil rsync <dir-local> gs://mybucket/folder` | `gcloud storage rsync <dir-local> gs://mybucket/folder` |
| 上传 | `gsutil cp <dir-local> gs://mybucket/folder` | `gcloud storage cp ...` |
| 不覆盖现有文件 | `gsutil cp -n gs://my-bucket/*.txt .` | `gcloud storage cp --no-clobber ...` |
| 并行复制（多线程/多进程） | `gsutil -m cp -r <directory> gs://mybucket` | `gcloud storage cp -r ...`（默认并行） |
| 移动 | `gsutil mv <dir-local> gs://mybucket`（或反向） | `gcloud storage mv ...` |
| 重命名前缀 | `gsutil mv gs://mybucket/oldprefix gs://mybucket/newprefix` | `gcloud storage mv ...` |

#### 并行复合上传（parallel composite uploads）

大文件策略：将文件**最多拆分为 32 个分片**。当网络和磁盘速度是限制因素时非常理想。

#### 注意事项

-   使用 **Standard**：其他类别有提前删除费用（临时分片会被删除）。
-   **不要**在设有**保留政策**的存储桶中使用。
-   默认**处于停用**状态。

#### `gsutil cp` 的参数

-   `parallel_composite_upload_threshold`：执行复合上传所需的文件最小总大小。
-   `parallel_composite_upload_component_size`：每个临时对象的最大大小。

性能诊断：`gsutil perfdiag`。

#### Storage Transfer Service（存储传输服务）

从**本地**或其他云（**AWS S3 和 Azure**）进行安全、低成本的传输。限制：

#### < 10 亿

每次传输的文件数（“少于十亿”）。

#### ≤ 100 个代理

每个传输项目。

#### \> 1 Mbps

带宽限制高于 1 Mbps。

#### Transfer Appliance

**物理**设备，用于在**带宽不足**时迁移大量数据：安全且快速的传输。有两种版本：**TA40（40 TB）**和 **TA300（300 TB）**。建议用于 **10 TB 或以上**的数据。

原文指出，`gsutil` 和 Storage Transfer Service 是从本地或其他云服务商复制数据的好选择。

#### BigQuery Data Transfer Service

以定时、托管的方式自动将数据移入 **BigQuery**：配置好传输后，会按设定的频率自动加载数据。

### 我该选择哪种存储？

你需要存储什么？

⬇

🧱 虚拟机的磁盘？ → **块**

📁 共享文件系统（NFS）？ → **文件**

🪣 通过 API 访问的对象/blob，无限扩展？ → **对象**

⬇

数据必须持久保存 → **PD / Hyperdisk**  
临时、最高 IOPS → **本地 SSD**

**Filestore**  
（BASIC、ENTERPRISE、HIGH\_SCALE）

**Cloud Storage**  
\+ 类别 / Autoclass

| 场景 | 选择 | 原因 |
| --- | --- | --- |
| 虚拟机上的启动盘 / 数据库 | Persistent Disk（`pd-balanced` / `pd-ssd`）或 Hyperdisk Balanced | 块存储，持久，可调整大小。 |
| 预配 IOPS 的 SAP HANA / Oracle | `pd-extreme` / Hyperdisk Extreme | IOPS 可配置。 |
| 缓存、渲染、临时处理空间 | 本地 SSD（375 GB × 最多 24 = 9 TB） | 延迟最低；临时存储。 |
| 多台虚拟机读取同一个磁盘 | 多读取者模式的持久性磁盘 | 不影响成本/性能。 |
| NFS 共享文件夹（NAS） | Filestore | 托管文件系统。 |
| 网站内容、视频、备份、非结构化数据、用户照片 | Cloud Storage（应用可用 Firebase Storage） | 对象存储，无限扩展，全球访问。 |
| 每月 / 每季度 / 每年备份 | Nearline / Coldline / Archive | 取决于访问频率和最短存储时长。 |
| 访问不可预测 | Autoclass | 自动更改类别。 |
| 监管要求的不可变性 | 保留 + 锁定 | 无法缩短或删除。 |
| 在 Linux/macOS 上将存储桶挂载为文件夹 | Cloud Storage FUSE | 在对象之上提供文件语义（不是 NFS）。 |

**快速规则：**（1）块 ≠ 对象：PD 只能挂载到虚拟机/GKE；Cloud Storage 通过 API 访问。（2）必须在虚拟机结束后继续保留的数据 → 绝不使用本地 SSD。（3）≥ 10 TB 且带宽低 → Transfer Appliance。（4）来自 AWS S3/Azure → Storage Transfer Service。（5）定时加载到 BigQuery → BigQuery Data Transfer Service。（6）备份/DR → 根据频率选择 Nearline 或更冷的类别。

### 自测

**一个视频渲染应用需要为每个作业都会重新生成的中间文件提供尽可能低的延迟。应使用哪种存储？**

**本地 SSD**：IOPS 极高、延迟低，物理上位于主机（每个磁盘 375 GB，最多 24 个 = 9 TB）。它是临时的，但中间文件可以重新生成。持久性磁盘会更慢，且没有必要。
**一家公司通过 100 Mbps 链路从其数据中心上传 400 TB，需要尽快完成迁移。推荐哪种方案？**

**Transfer Appliance**（TA300，300 TB；建议用于 10 TB 起且带宽较低的场景）。受带宽限制，gsutil 或 Storage Transfer Service 耗时过长。根据数据量可能需要多台设备。
**法规要求日志在 7 年内不得被删除，即使是管理员也不行。你应在存储桶上配置什么？**

设置一个 7 年的**保留政策**并将其**锁定**（lock）。一旦锁定，就无法删除该政策或缩短期限。它会追溯应用于现有对象和新对象。
**存储桶中对象的访问模式不可预测，你既不想管理规则，也不想支付提前删除费用。你该怎么做？**

启用 **Autoclass**：对象从 Standard 开始，无访问时降到冷类别，被读取时回到 Standard。没有提前删除或检索费用（但有每个对象的管理费；对象 < 128 KiB 不受管理）。
**多台 Linux 虚拟机需要为一个遗留应用共享托管的 NFS 文件系统。应使用哪个服务？**

**Filestore**（NAS）。Cloud Storage FUSE 可以挂载存储桶，但其后端**不是** NFS/CIFS；持久性磁盘是块存储，而非共享的网络文件系统（只读多读取者模式除外）。

04

## Google Cloud 中的数据库

用于不存放在存储桶中的数据的托管服务：在 Cloud SQL、Spanner、Bigtable、Firestore、Memorystore 和 BigQuery 之间做出正确选择，是 PCA 考试中最常见的决策之一。

数据库用作不存储在存储桶中的数据的结构。GCP 针对每种类型的工作负载都提供**托管**服务。

🏦

#### OLTP

联机事务处理（On-Line Transaction Processing）。

Cloud SQLCloud Spanner

📊

#### OLAP

联机分析处理（On-Line Analytical Processing）。

BigQuery

📦

#### NoSQL

文档、键值。

FirestoreCloud Bigtable

### 面向 Oracle 的 Bare Metal 解决方案

**关系型**数据库，用于通过 **lift-and-shift** 将 Oracle 工作负载迁移到 GCP。基础设施可靠、经过认证、安全、高性能，并在低延迟网络中完全托管。

#### 用于

-   旧版应用（legacy）。
-   退役数据中心。

#### 核心要点

Oracle 不会重新设计：原样迁移，不做重构。

### Cloud SQL

**完全托管**的数据库服务，用于在 GCP 上配置、维护和管理关系型数据库。适合运行在**单台服务器**上的数据库；由用户选择机器类型和磁盘类型。

🐬

#### MySQL

版本 5.6、**5.7（默认）**和 8.0。

🐘

#### PostgreSQL

版本 9.6、10、11、12、**13（默认）**和 14。

🪟

#### SQL Server

版本 2017 和 2019（Web、Express、Enterprise 和 Standard）。

#### 能力与限制（纵向扩展）

#### 96

CPU 核心

#### 624+ GB

内存

#### 40 000

IOPS

#### 30 TB

存储

-   数据自动加密。
-   随着数据增长，可无缝进行**纵向**扩展。
-   只读副本和跨区域支持。

**用于：**ERPCRM电子商务和 WebSaaS 应用

连接到数据库：

\# Conectar a una instancia de Cloud SQL
gcloud sql connect <mi\_instancia> --user=root

#### 什么是 Cloud SQL 实例？

每个 Cloud SQL 实例都运行在一个 Google Cloud 实例（虚拟机）上。数据库存储在**持久性磁盘**上，并提供一个**静态 IP 地址**，以确保应用与实例之间的连接持久稳定。

*HA：在同一区域的另一个可用区中有一台配置相同的待命虚拟机。只读副本用于扩展读取能力。*

#### 高可用性（HA）

**HA** 选项会在**另一个可用区**提供一台配置与原实例相同的待命虚拟机。配置时可选择主可用区和辅助可用区。

-   默认可用区：主可用区为 `ANY`，辅助可用区为 `ANY`（与主可用区不同）。
-   如果同时指定主可用区和辅助可用区，二者必须**不同**。
-   启用 HA 时，需要在**同一区域**但**不同可用区**配置第二个实例作为 **failover replica**。

#### 备份与恢复

Cloud SQL 支持自动备份和**时间点恢复**（Point-in-time recovery，PITR）。要使用 PITR，必须在实例上启用：

**1\. 自动备份**automatic backup

**2\. 二进制日志**binary log (binary registry)

**3\. PITR**时间点恢复

#### 多可用区的 SQL Server

在 Cloud SQL 中可以创建 MS SQL Server 实例。要实现跨多个可用区的高可用性解决方案，应使用：

-   Windows Server Failover Clustering。
-   SQL Server AlwaysOn Availability Groups。

如果题干说“**单一区域**内的关系型数据库、MySQL/PostgreSQL/SQL Server、改动最小”→ **Cloud SQL**。HA = 在**同一区域的另一个可用区**部署 failover replica；防范区域故障 = 跨区域副本。PITR 需要自动备份 + 二进制日志。

### Cloud Spanner

完全托管的**关系型**数据库，具备**无限扩展**、**强一致性**，可用性高达 **99.999 %**。支持跨区域的**横向**扩展。

#### 性能

-   每个节点最高 **2000 QPS**。
-   根据请求数量和数据大小自动分片（sharding）。

#### 安全

-   数据在静态和传输中均已加密。
-   与 Cloud Identity 集成，用于应用中的用户账号。
-   Cloud Identity + IAM 控制对 Spanner 资源的授权。

#### 用于

-   游戏。
-   全球金融账本。
-   供应链 / 库存。
-   需要精确信息的物流应用。

“全球事务”、“多区域强一致性”、“关系型横向扩展”、“99.999 %”→ **Cloud Spanner**。Cloud SQL 只能纵向扩展。

### Cloud Bigtable

可扩缩、全代管的 **NoSQL** **键值**数据库，适用于大型分析和运营工作负载，可用性高达 **99.999%**。

-   可扩展到**数十亿行**和**数千列**：TB 甚至 PB 级数据。
-   非常适合以单一键存储海量数据并要求极低延迟的场景。
-   读写性能高，延迟**低于 10 毫秒**。
-   可与大数据工具集成：**Hadoop、Dataflow 和 Dataproc**。
-   通过命令行 `cbt` 进行交互。

\# Herramienta de línea de comandos de Bigtable
cbt ls

**适用于：** 金融数据分析IoT营销数据图数据时间序列

#### 支持的数据类型

将**所有数据视为原始字节字符串**。仅在执行递增（increment）操作时才会尝试判断类型：该值必须是以 **8 字节大端序（big-endian）**编码的 **64 位整数**。

#### 可视化与操作

Bigtable **不能**直接与 Data Studio 配合使用；唯一途径是通过 BigQuery：

**Bigtable → Data Studio**❌ 不能直连

**Bigtable → BigQuery → Data Studio**✅ 正确

为**尽量减少运维负担**，请在 Bigtable 实例中创建**多集群**，并使用 **Bigtable 复制**来同步各集群。

“数百万 IoT 事件 / 时间序列 / 延迟 < 10 毫秒 / 单一键” → **Bigtable**。“高可用且维护量小” → 多集群实例加复制。

### Firestore

前身为 **Cloud Datastore**。**NoSQL 文档**数据库，**无服务器（serverless）**、全代管，可自动扩缩、性能高，便于应用开发。

**适用于：** 移动、Web 和 IoT 应用实时同步离线同步

-   提供**模拟器**，可在本地模拟生产环境，便于本地开发和测试。
-   如果缺少索引，必须重新创建：

\# Crear índices a partir de un fichero YAML
gcloud datastore indexes create <index-file.yaml>

Firestore 最佳实践：读取、写入和删除时使用**批量操作**（batch）而非单个操作：多个操作的开销与单个操作相同。

### Memorystore

**Redis** 和 **Memcached** 的代管服务：数据存储在可自定义节点的**内存**中。高可用，**SLA 为 99.9%**，是安全的数据库解决方案。

#### 容量

-   实例可扩展至 **300 GB**。
-   网络吞吐量最高 **12 Gbps**。

#### 用于

-   缓存。
-   游戏和游戏排行榜。
-   社交网络聊天或新闻动态。

#### Memorystore for Memcached：服务层级

| 层级 | 费用 | 容量 |
| --- | --- | --- |
| **共享**（默认） | 免费 | “尽力而为”（best effort）缓存 |
| **专用** | 按缓存大小每 GB 每小时计费 | 固定容量，专门分配给应用 |

缓存模式：将结果保存在**单个键**下，使查询从缓存而不是直接从数据库获取。建议使用**专用层级**，并根据**查询的哈希值**生成键。

“降低数据库读取负载”、“缓存”、“亚毫秒级延迟”、“游戏排行榜” → **Memorystore**。

### Firebase

**NoSQL** **实时**同步数据库，以 **JSON 文档**形式存储数据。可在全球范围内存储、同步和查询应用数据。**无服务器（serverless）**架构。

**适用于：** 聊天和消息应用根据用户行为优化广告移动端登录

#### GCP 上的其他 NoSQL 数据库

#### MongoDB Atlas

面向现代应用的全球云数据库服务。

#### Google Cloud Partners

开源合作伙伴的代管解决方案：MongoDB、Datastax、Redis Labs 和 Neo4j。

### BigQuery

全代管、**无服务器（serverless）**、内置机器学习的**企业数据仓库**。无需管理基础设施即可对海量数据执行 SQL 查询：**TB 级数据只需数秒，PB 级数据只需数分钟**。计算引擎与存储分离（更灵活）。设计年度持久性为 **99.999999999%（11 个 9）**。

\# BigQuery usa su propia CLI: bq (no gcloud)
bq head <dataset.tabla>
bq query --dry-run 'SELECT ...'

#### 预定义 IAM 角色

| 角色 | 允许 |
| --- | --- |
| `dataViewer` | 列出项目和表；获取表数据和元数据。可执行查询（query）。 |
| `dataEditor` | 与 dataViewer 相同，另可创建和修改表及数据集（dataset）。 |
| `dataOwner` | 与 dataEditor 类似，另可创建、修改和删除数据集。 |
| `metadataViewer` | 列出表、项目和数据集。 |
| `user` | 列出项目和表、查看元数据、创建数据集并创建作业（job）。 |
| `jobUser` | 列出项目并创建作业（job）和查询（query）。 |
| `admin` | 对 BigQuery 资源执行所有操作。 |

#### 费用与最佳实践

-   按**存储的信息**以及响应查询时**扫描的数据**计费。
-   为避免超支，请优化查询，使其只返回所需信息。
-   要查看结构或数据示例：使用**预览**（Preview）或 `bq head`（无查询费用）。
-   `--dry-run` 会返回查询执行时将读取的字节数估算值。

切勿用 `SELECT *` 来“看看”表：请使用 Preview、`bq head` 或 `--dry-run`。

#### 数据加载、视图和分区

-   加载格式：**CSV、JSON、Avro、ORC 和 Parquet**。
-   加载本地文件：限制为 **10 MB** 或 **16,000 行**；超出时请使用命令行。
-   创建视图需要 `bigquery.datasets.create` 权限。
-   创建分区表需要：`bigquery.tables.create`、`bigquery.tables.updateData` 和 `bigquery.tables.getData`（用于访问你写入表中的数据）。
-   **数据过期**：创建按日期/时间分区并设置过期值的表；分区过期后，数据将被删除。

#### 在不暴露 PII 的情况下进行审计

审计人员不得查看管理员活动日志中的 PII 数据。有一个信息中心可访问 BigQuery 的历史日志，并可按需访问 Cloud Logging 的管理员活动日志。解决方案：**启用 Logging 到 BigQuery 的导出**，并使用 **ACL 和视图**限定与审计人员共享的数据。

#### 实时分析工作流

**Cloud Pub/Sub**收集传感器信息

**Dataflow**数据分析

**BigQuery**保存结果

#### BigQuery Data Transfer Service

专用服务，用于从其他云服务（如 **Google Ads** 和 **Google Ads Managers**）以及其他云存储服务（如 **AWS S3**）加载信息。可以安排并管理从 AWS S3 到 BigQuery 的定期加载自动化。所需权限：

-   `bigquery.transfers.update`
-   `bigquery.datasets.update`

“PB 级 SQL 分析、无服务器、数据仓库、BI” → **BigQuery**。“无需代码，从 SaaS/AWS S3 定期加载” → **Data Transfer Service**。“传感器流式数据到分析” → Pub/Sub → Dataflow → BigQuery。

### 我应该使用哪种类型的数据库？

*简化决策树：按从上到下的顺序依次回答问题。*

#### OLTP

联机事务处理（On-Line Transaction Processing）：**Cloud SQL** 和 **Cloud Spanner**。

#### OLAP

联机分析处理（On-Line Analytical Processing）：**BigQuery**。

#### NoSQL

**Firestore** 和 **Cloud Bigtable**。

#### 对比表

| 服务 | 类型 | 规模 | 一致性 / 可用性 | 使用场景 |
| --- | --- | --- | --- | --- |
| **Bare Metal (Oracle)** | 关系型 | 专用硬件 | 代管，低延迟网络 | 旧应用、数据中心退役 |
| **Cloud SQL** | 关系型（OLTP） | 垂直扩展：96 vCPU、624+ GB 内存、30 TB、40,000 IOPS；只读副本 | HA：在另一个可用区设置故障切换副本 | ERP、CRM、电子商务/Web、SaaS |
| **Cloud Spanner** | 关系型（OLTP） | 无限水平扩展，多区域；每节点 2000 QPS | 强一致性；99.999% | 游戏、全球金融账本、库存、物流 |
| **Cloud Bigtable** | NoSQL 键值 | 数十亿行；TB–PB | < 10 毫秒；99.999% | 金融、IoT、营销、图、时间序列 |
| **Firestore** | NoSQL 文档 | 自动扩缩，无服务器 | 实时和离线同步 | 移动、Web、IoT 应用 |
| **Firebase** | NoSQL 实时 JSON | 全球，无服务器 | 实时同步 | 聊天、广告、移动登录 |
| **Memorystore** | 内存缓存（Redis/Memcached） | 最高 300 GB；12 Gbps | SLA 99.9% | 缓存、排行榜、动态、聊天 |
| **BigQuery** | 分析型（OLAP、数据仓库） | TB 级数秒，PB 级数分钟；无服务器 | 持久性 11 个 9 | BI、分析、ML、实时分析 |

### 扩展内容 新增

这些服务未出现在原始文档中；属于 PCA 考试的通用知识（本指南中未通过 MCP 验证）。

扩展

#### AlloyDB for PostgreSQL

兼容 PostgreSQL 的高性能代管数据库，适用于要求苛刻的事务型和分析型工作负载。当需要更高性能和可用性时，可作为 Cloud SQL for PostgreSQL 的替代方案。

扩展

#### Datastream

无服务器的 **CDC**（变更数据捕获，change data capture）服务，可将运营数据库（如 Oracle、MySQL、PostgreSQL）近乎实时地复制到 BigQuery 或 Cloud Storage。

扩展

#### Database Migration Service (DMS)

以最短停机时间（持续迁移）将数据库迁移到 Cloud SQL 或 AlloyDB。适用于“以最短停机时间迁移本地 MySQL/PostgreSQL”。

**源端**本地 / 其他云数据库

**DMS**持续迁移

**Cloud SQL / AlloyDB**代管目标端

**Datastream**CDC → BigQuery

### 何时用什么（考试规则）

| 如果题干说…… | 选择 |
| --- | --- |
| 全球事务、强一致性、关系型水平扩展 | Cloud Spanner |
| 现有 MySQL/PostgreSQL/SQL Server 应用，单台服务器，改动最小 | Cloud SQL |
| 原样迁移 Oracle，退役数据中心 | Bare Metal Solution |
| IoT、时间序列、低延迟 < 10 毫秒、每个键 PB 级数据 | Bigtable |
| 移动/Web 应用、文档、离线/实时同步 | Firestore / Firebase |
| 缓存、降低数据库负载、游戏排行榜 | Memorystore |
| 数据仓库、PB 级分析型 SQL、无服务器 | BigQuery |
| 以最短停机时间迁移数据库 / 将变更复制到 BigQuery | DMS / Datastream |

典型陷阱：为“具备一致性的全球规模”选择 Cloud SQL。Cloud SQL 垂直扩展且只在单个区域内；这种场景应选 Spanner。另外，Bigtable **不是**事务型关系数据库，也不能直连 Data Studio。

### 自测

**一家金融公司需要一个跨多个区域、可用性达 99.999% 的一致性关系型交易账本。应选哪个服务？**

**Cloud Spanner**：关系型、强一致性、跨区域水平扩展，可用性最高达 99.999%。Cloud SQL 只能垂直扩展。
**数百万个 IoT 传感器发送时间序列数据，延迟 < 10 毫秒，分析人员希望在 Data Studio 中查看。应采用什么架构？**

存储在 **Bigtable** 中，并连接 **Bigtable → BigQuery → Data Studio**，因为 Data Studio 不能直接连接 Bigtable。
**你想在 Cloud SQL 实例上启用时间点恢复。必须启用什么？**

**自动备份**和**二进制日志**。缺少其中任何一项都无法实现 PITR。
**你需要降低 BigQuery 的费用，并在执行查询之前了解它将扫描多少数据。**

使用 `bq query --dry-run`（估算读取的字节数），并且只查询所需的列；要查看示例数据，请使用 Preview 或 `bq head`。
**某个 Web 应用持续向数据库发出相同的重型查询。如何降低负载？**

使用 **Memorystore**（Memcached 专用层级或 Redis）作为缓存，并使用由**查询哈希值**生成的键。

05

## 网络资源

VPC、防火墙、负载均衡、DNS、CDN、混合连接和边界安全：这些是让其余一切正常运行的最重要资源，也是 PCA 考试中被频繁考查的部分。

这是一个复杂的主题，但在 GCP 中部署很容易。本章概览：

🧱

#### 基础

VPC、子网、防火墙、Shared VPC、VPC Peering、IAP。

⚖️

#### 交付

Cloud Load Balancing、Cloud CDN、Cloud DNS、Traffic Director。

🔗

#### 混合

Peering、Interconnect、Cloud VPN、Cloud Router、NCC。

🛡️

#### 安全

Cloud IDS、Cloud Armor、VPC Service Controls、Cloud NAT。

### Cloud IDS — 入侵检测系统（Intrusion Detection System）

🕵️

#### 云入侵检测系统

代管服务，可帮助检测某些**恶意软件、间谍软件、命令与控制攻击**以及其他基于网络的威胁。

其工作方式是创建一个带有**复制虚拟机的互联网络**（镜像流量）。

### Cloud DNS

**全球性、高弹性、高性能**的域名系统（DNS）服务，以经济高效的方式在全球 DNS 中发布你的域名。它是一个分布式分层数据库，可存储 IP 地址和其他数据并按名称查找。你可以发布区域和记录，**无需承担管理自有 DNS 服务器和软件的负担**。

🌍

#### 公共区域

对**公共互联网**可见。

🔒

#### 专用区域（代管）

仅对你指定的**一个或多个 VPC 网络**可见。

"仅在 VPC 内部解析内部名称" → **专用区域**。"将网站域名发布到互联网" → **公共区域**。

### Cloud Load Balancing

代管的**软件定义**服务，可将 GCP 资源置于**单个 IP 地址**之后，该地址可供 VPC 网络从外部或内部访问。它在应用的多个实例之间分配流量，降低出现性能问题的风险。它将内容尽可能靠近用户交付，每秒可响应**超过一百万次查询**。

*全局负载均衡：单个 anycast IP、多区域后端，以及将 HTTPS 请求路由到后端服务或存储桶的网址映射。*

#### 负载均衡器类型

| 范围 | 类型 | 功能 / 使用时机 |
| --- | --- | --- |
| 全局 | 外部 HTTP(S) | 用于 HTTP(S) 流量。典型 Web 应用最常用的负载均衡器。 |
| SSL 代理 | 反向代理，将来自互联网的 SSL 流量分发到 VPC 中的虚拟机。专为**非 HTTP(S)** 流量设计。 |
| TCP 代理 | 反向代理，将来自互联网的 TCP 流量分发到 VPC 中的虚拟机。适用于特定已知端口上的 TCP，例如 SMTP (25)。 |
| 区域 | 区域 TCP/UDP（外部） | 区域**直通**（pass-through）负载均衡器。在同一区域内的虚拟机之间分发外部流量。 |
| 内部 HTTP(S) | 基于代理的第 7 层负载均衡器；在**内部 IP** 之后运行并扩缩服务。将 HTTP/HTTPS 流量分发到 GCE 和 GKE 中的后端。 |
| 内部 TCP/UDP | 区域级，基于 **Andromeda** 网络虚拟化堆栈构建。在 VPC 中同一区域的内部虚拟机之间分发流量。 |

🌐

#### 全局与区域

-   **全局**：后端位于多个区域，用户通过单个 **anycast** IP 访问相同的应用和内容；支持 IPv4 和 IPv6。
-   **区域**：后端位于单个区域；仅支持 **IPv4**；使用**标准**网络服务层级。

↔️

#### 内部与外部

-   **内部**：将流量分发到 GCP 内部的实例。
-   **外部**：将来自互联网的流量分发到 VPC；需要网络服务层级中的 **Premium** 层级。

#### 更多详情

-   代理负载均衡器中的 **IPv6**：全局外部 HTTPS LB、外部 SSL 代理 LB 和外部 TCP 代理 LB。
-   **网址映射**（适用于外部 LB——全局、区域和经典——以及内部 LB）：一组将传入 HTTPS 请求路由到特定后端服务或存储桶的规则。最简网址映射会匹配所有传入请求路径。

#### 决策树：选哪种负载均衡器？

互联网（外部）流量还是 VPC 内部流量？

⬇

外部（Premium）

⬇

是 HTTP(S) 吗？

⬇

是 → 外部 HTTP(S)（全局）

否 → 是 SSL 或 TCP 且后端位于多个区域？ → SSL 代理 / TCP 代理（全局）

否，单个区域，直通 → 区域 TCP/UDP

内部

⬇

第 7 层（HTTP/HTTPS）？

⬇

是 → 内部 HTTP(S)

否（TCP/UDP）→ 内部 TCP/UDP

"单个 IP、全球用户、Web" → **全局外部 HTTP(S)**（anycast、Premium）。"使用 SSL 加密的非 HTTP 流量" → **SSL 代理**。"SMTP 或其他特定 TCP" → **TCP 代理**。"仅限单个区域 / 低价" → 区域 + **标准**层级。"使用内部 IP 的微服务" → **内部**。

扩展 Google 重新整理了产品系列（应用负载均衡器和网络负载均衡器、外部/内部、区域/全局/经典，以及直通与代理）。原文档中的分类对考试推理仍然有效；请将“Application Load Balancer”（第 7 层）和“Network Load Balancer”（第 4 层）等确切名称视为现代对应名称。

### GCP 网络对等服务（peering）

也称为 _peering_：将两个独立网络互联以交换流量的过程（例如，将 GCP 资源与公司专用网络或数据中心互联）。两种主要方案：

🔌

#### Direct Peering — 直接流量交换

在专用网络与 **Google 边缘网络**之间建立**专用连接**。

仅限 Google Workspace 不用于访问 GCP 计算资源。

🏢

#### Carrier Peering — 通过服务提供商

通过服务提供商（例如 **Verizon**）。访问 Google 应用，获取将你的基础设施与 Google 相连的企业网络服务。

-   可用性更高，延迟更低。
-   通常出于安全考虑使用，在访问 GCP 资源时仅将部分网络暴露给公共互联网。

Direct/Carrier Peering **不同于** **VPC Peering**（两个 VPC 之间，见下文），也不同于 Interconnect。

### Google Cloud 混合连接

*从本地网络到 VPC 的三条路径：Dedicated Interconnect（物理）、Partner Interconnect（经由提供商）和 Cloud VPN（通过互联网的 IPsec）。Cloud Router 通过 BGP 交换路由。*

#### Cloud Interconnect

通过 Google 服务提供到 GCP 的**企业级**连接。

🧵

#### Dedicated Interconnect — 专用互联

-   Google 与你的本地网络之间的**专用物理连接**。
-   传输**大量数据**；可能比在公共互联网上购买更多带宽更具成本效益。
-   可用性 **SLA 为 99.99%**。
-   默认连接容量为 **10 Gbps**；最高 **20 Gbps 或 50 Gbps**。用于解决延迟问题。
-   **灾难恢复（Disaster Recovery）**：将 Dedicated Interconnect 与 **Cloud VPN HA** 配合使用，作为前者故障时的备份。

🤝

#### Partner Interconnect — Google Partner Interconnect

-   通过**受支持的服务提供商**在本地网络与 VPC 之间建立连接。
-   这些提供商已经拥有到 Google 网络的物理连接，并将其提供给客户。
-   与提供商建立连接后，你向其申请合作伙伴互联；预配完成后，你的网络之间的流量将通过提供商的网络传输。

#### Cloud VPN

通过 **IPsec** 连接保护 GCP (VPC) 与另一个连接点之间流量的网络服务。一个 VPN 网关对两个网络之间的流量进行**加密**，另一个则进行**解密**；确保来自公共互联网的数据在到达 GCP 之前是安全的。它还可以将两个 Cloud VPN 实例相互连接。只要隧道可用，即可使用 **ECMP**。

🧓

#### 经典 VPN 99.9%

-   单个接口和单个外部 IP。
-   隧道使用动态路由（BGP）或静态路由（基于路由或基于策略）。
-   **99.9%** 的 SLA。

原文档数据 注意：自 **2022 年 3 月 31 日**起，某些功能将不再可用。

🚀

#### 高可用性（HA）VPN 99.99%

-   通过 IPsec **在单个区域内**将本地网络安全地连接到 VPC。
-   **99.99%** 的 SLA（使用两个接口和两个外部 IP）。

**部署 VPN 的基本组件：**Cloud VPN 网关 · Cloud Router · 对等网关。

#### 对比表：HA VPN 与经典 VPN

| 功能 | 高可用性 VPN | 经典 VPN |
| --- | --- | --- |
| SLA | 配置两个接口和两个外部 IP 地址时为 **99.99%**。 | **99.9%**。 |
| 创建外部 IP 和转发规则 | 外部 IP 地址从地址池中创建；**无需转发规则**。 | 必须创建外部 IP 地址和转发规则。 |
| 路由选项 | 动态路由 (BGP)。 | 静态路由。动态路由 (BGP)。 |
| 从一个 Cloud VPN 网关到同一个对等网关的两条隧道 | 支持 | 不支持 |
| API 资源 | `vpn-gateway` 资源 | `target-vpn-gateway` 资源 |

#### 何时用什么（混合连接）

| 如果题干说…… | 选择 | 原因 |
| --- | --- | --- |
| 大数据量、低延迟、99.99%、自有物理连接 | Dedicated Interconnect | Google 与本地网络之间的物理连接；连接默认 10 Gbps。 |
| 无法到达 Google 接入点（point of presence）时的互联 | Partner Interconnect | 通过已与 Google 建立连接的提供商实现。 |
| 快速 IPsec 加密、低成本、中等流量 | Cloud VPN (HA) | 通过互联网的 IPsec 隧道；HA 提供 99.99%。 |
| Interconnect 的备份（DR） | Cloud VPN HA | 原文档建议在第一条连接故障时使用。 |
| 仅限 Google Workspace 应用 | Direct Peering | 不适用于 GCP 计算资源。 |

**VPN 与 Interconnect：**VPN = 通过**公共互联网**加密（IPsec），部署快、成本低；Interconnect = **专用/私有**连接，带宽更大、延迟更低。如果 VPN 要求 **SLA 99.99%** → **HA VPN**（两个接口和两个外部 IP），而不是经典 VPN（99.9%）。Dedicated Interconnect 的 DR → **Cloud VPN HA**。

扩展 Interconnect 要达到 99.99% 的可用性，需要冗余拓扑（在边缘/都会区的不同可用区中建立多条连接），而不是单条连接：设计时务必保证冗余。原文档未收录此内容。

### Cloud Router

**完全分布式的代管** GCP 服务，使用**边界网关协议（BGP）**；可编程自定义动态路由，并随流量扩缩。适用于旧版网络和 VPC。在 VPC 与本地网络之间动态交换路由：前缀和下一跳的变更会自动传播，**无需静态路由**。

**Dedicated Interconnect**BGP

**Partner Interconnect**BGP

**HA VPN**BGP

**路由器设备**Network Connectivity Center 的一部分

Cloud Router 可以**阻止 SYN 泛洪**。\*半开攻击：一种 DDoS，通过耗尽服务器的所有网络资源，使其无法处理合法流量。

### Cloud VPC — Virtual Private Cloud

物理网络的虚拟版本，通过 **Andromeda** 在 Google 的生产网络中实现。项目可以包含多个 VPC 网络。新项目默认带有一个 **default** 网络，每个区域各有一个子网。为 GCE、GKE 等提供网络连接。

🌍

#### VPC = 全局资源

一个 VPC 跨越所有区域。

📍

#### 子网 = 区域资源

每个子网只属于一个区域，只能在一个区域中创建。同一 VPC 中的子网彼此互联。

🧮

#### IP 范围

每个子网控制其实例的 IP 范围。主要或辅助范围至少为 **8 个 IP（/29）**。

#### 自动模式与自定义模式

🤖

#### 自动模式 VPC

自动在**每个区域**创建子网。

🛠️

#### 自定义模式 VPC（custom）

起初**没有子网**：完全控制。每个区域可创建多个子网。

"完全控制地址规划 / 避免与本地网络重叠" → **自定义模式**。_default_（自动）网络不建议用于生产环境。

#### 子网

-   **Private Google Access**（私有 Google 访问）：允许**仅有私有 IP** 的虚拟机访问 Google 服务和 API 的公共 IP；流量经默认路由（`0.0.0.0/0`）发出。
-   有效的私有 IPv4 范围（RFC 1918）：`10.0.0.0/8` · `172.16.0.0/12` · `192.168.0.0/16`。
-   可以**扩展**子网范围；新前缀长度必须**小于**原来的长度。

\# Expandir el rango IP de una subred
gcloud compute networks subnets expand-ip-range <my-subnet> --region=region --prefix-length=X

原文档中将 `gcloud compute network subnets …` 写成了长连字符；该子命令的实际语法是带有 `--region` 的 `networks subnets`。

#### Shared VPC（共享 VPC）

宿主项目（托管公共 VPC 网络）

⬇ 内部 IP

服务项目 1

服务项目 2

服务项目 N

-   将多个项目的资源连接到公共 VPC 网络，以便通过内部 IP 安全高效地通信。
-   连接**同一组织内**的项目（同一文件夹或不同文件夹）。
-   你必须指定一个**宿主项目**，并将一个或多个**服务项目**连接到它。
-   有助于**隔离对资源的权限和访问**。

#### VPC Peering

两个 VPC 网络之间通过**内部 IP** 连接，无论它们是否在同一项目或组织中。流量保留在 Google 网络内，**不会绕行互联网**。

同一组织、多个项目、集中式网络管理 → **Shared VPC**。两个独立的 VPC（甚至属于不同组织）需要通过内部 IP 通信 → **VPC Peering**。

扩展 VPC 对等互连**不具有传递性**：如果 A↔B 且 B↔C，A 无法访问 C。此外，IP 范围重叠的子网无法建立对等互连。这是考试通用知识，原文档未收录。

#### Cloud Firewall — VPC 防火墙规则

应用于特定项目和网络。根据你的配置允许或拒绝进出虚拟机的连接。已启用的规则始终生效，无论配置和操作系统如何，都会保护实例，**即使实例尚未启动**。

-   每条规则适用于**入站或出站**连接，但不能同时适用于两者。
-   支持 IPv4；在启用该协议的 VPC 中也支持 IPv6。使用 CIDR 表示法指定（例如 `192.168.1.0/24`）。
-   每条规则包含 IPv4 **或** IPv6 范围，不能同时包含两者。
-   操作：**allow** 或 **deny**；只要适用就始终生效。
-   创建规则时必须选择一个 VPC 网络（配置与其关联），即使规则是在实例级别应用的。
-   不会重组分片的 TCP 数据包：仅适用于包含 TCP 标头的**第一个分片**。
-   可以使用**网络标记（network tags）**和防火墙规则来划分流量。

#### 有状态连接数上限

| 实例机器类型 | 有状态连接数上限 |
| --- | --- |
| 共享核心机器 | 130.000 |
| 具有 1 到 8 个虚拟 CPU 的实例 | 每个 vCPU 130,000 个连接 |
| 超过 8 个虚拟 CPU 的实例 | 总计 1,040,000 个连接 |

#### 默认规则

| 名称 | 方向 | 优先级 | 来源范围 | 操作 | 协议和端口 | 说明 |
| --- | --- | --- | --- | --- | --- | --- |
| `default-allow-internal` | ingress | 65534 | 10.128.0.0/9 | allow | tcp: 0-65535  
udp: 0-65535 | 允许同一 VPC 中其他虚拟机向虚拟机发起入站连接。 |
| `default-allow-ssh` | ingress | 65534 | 0.0.0.0/0 | allow | tcp: 22 | 允许 SSH、SCP 或 SFTP 连接。 |
| `default-allow-rdp` | ingress | 65534 | 0.0.0.0/0 | allow | tcp: 3389 | 允许 Microsoft RDP 连接。 |
| `default-allow-icmp` | ingress | 65535 | 0.0.0.0/0 | allow | icmp | 允许使用 ping 工具。 |

优先级数值越小 = **优先级越高**（0 最高）。默认规则（65534/65535）优先级最低，因此你自己的任何规则都会覆盖它们。除非有规则允许，否则所有入站流量都被隐式拒绝。

#### Identity-Aware Proxy — IAP

🪪

#### IAP — 全局服务

-   针对通过 HTTPS 访问的操作的**集中授权**层。
-   用于 **TCP 转发**：加密隧道，将 **SSH、RDP** 等流量转发到虚拟机。
-   允许你**无需外部 IP** 连接到 Linux/Windows 实例（通过 IAP 进行 SSH/RDP）。
-   IAP 代理连接到虚拟机 **nic0 的主内部 IP**。

"在没有外部 IP、堡垒机或 VPN 的情况下管理虚拟机" → **IAP TCP 转发**。

### Serverless VPC Access — 无服务器 VPC 访问

从无服务器环境（**Cloud Run、App Engine 和 Cloud Functions**）直接连接到 VPC。该环境使用**内部 DNS 和内部 IP** 向 VPC 发送请求。

🙈

#### 优势 1

发往 VPC 的请求**绝不会暴露到互联网**。

⚡

#### 优势 2

延迟可能**低于**经由互联网的方式。

### VPC Service Controls

*VPC Service Controls 边界保护代管服务：只能从企业网络/授权边界内部访问。*

-   降低 GCP 服务（如 **Cloud Storage 和 BigQuery**）中**数据窃取（渗漏）**的风险。
-   创建**边界**，保护你明确指定的服务中的资源和数据。
-   边界内可私有访问资源的客户端无法访问边界外未经授权的资源。
-   只有在企业网络内部才能访问资源。

"即使凭据有效，也要防止 BigQuery/Cloud Storage 数据渗漏" → **VPC Service Controls**（仅靠 IAM 不够）。

### Cloud CDN — 内容分发网络（Content Delivery Network）

也称为内容分发网络。使用 **Google 全球边缘网络**将内容交付到离用户更近的位置，从而加速网站和应用。它与**外部 HTTP(S) 负载均衡**配合使用，后者提供前端端口和 IP 以及负责响应的后端。后端也称为**源服务器**。

#### 实例组

#### 可用区 NEG

网络端点组。

#### 无服务器 NEG

App Engine、Cloud Run 或 Cloud Functions 服务。

#### 互联网 NEG

用于外部后端。

#### Cloud Storage 存储桶

#### 优化缓存命中率（cache hit ratio）的最佳实践

-   缓存**静态**内容，并使用缓存控制标头（`Cache-Control`）。
-   **不要**缓存特定于用户的内容。
-   使用**自定义缓存键**，避免 Cloud CDN 不必要地分割缓存：可以忽略或包含协议、主机和查询字符串的任意组合。

### Traffic Director

用于应用网络的**代管**控制平面。支持具备高级应用网络功能（如**流量管理和可观测性**）的全局高可用服务。支持**服务网格**及其他模式；例如，在全局服务网格中运行微服务。

扩展 Traffic Director 现已成为 **Cloud Service Mesh**（Anthos Service Mesh 的现行名称）的一部分，后者提供基于 Istio/Envoy 的代管服务网格控制平面。在现代题目中，“代管服务网格” → **Cloud Service Mesh**。

### Cloud Armor

保护你的基础设施和应用免受**第 3 层或第 4 层 DDoS** 攻击、**第 7 层**容量耗尽型攻击以及其他针对应用的攻击。利用 Google 全球网络**检测并吸收**攻击，并通过用户可配置的**安全政策**过滤流量。

🛡️

#### Cloud Armor Managed Protection Plus

代管应用保护订阅服务，将 **Cloud Armor WAF** 和 **DDoS 防护**与其他服务和功能相结合。

"DDoS / WAF / 在负载均衡器上屏蔽 IP 或国家/地区" → **Cloud Armor**（与外部 LB 的后端服务关联）。

### Cloud NAT

**代管、分布式、软件定义**的网络地址转换服务。允许**没有外部 IP** 的资源创建到互联网的**出站**连接。

-   没有外部 IP 地址的 GCE 实例。
-   GKE 专用集群。
-   通过 Serverless VPC Access 的 Cloud Run 实例。
-   通过 Serverless VPC Access 的 Cloud Functions 实例。
-   通过 Serverless VPC Access 的 App Engine 标准环境实例。

"私有虚拟机需要访问互联网（更新），但没有公共 IP 且不允许入站连接" → **Cloud NAT**。

### Network Connectivity Center

采用**中心辐射型**（hub-and-spoke）架构的连接产品，用于管理混合连接。每个连接资源都是附加到中心资源（**中心**，hub）的**辐射**（spoke）。

中心（hub）

⬇ ⬆

辐射：VPN

辐射：Interconnect

辐射：路由器设备（SD-WAN）

辐射：VPC

包含**路由器设备**：在 GCP 中安装第三方虚拟网络设备，并与 Cloud Router 交换路由。可实现：

-   将 GCP 外部网络与第三方 SD-WAN 路由器或其他虚拟设备连接。
-   将 Google 网络用作 **WAN**，连接 GCP 之外的站点。
-   使用第三方防火墙监控项目的流量。
-   使用第三方虚拟路由器将 VPC 网络相互连接。

### Network Intelligence Center

用于管理 GCP 网络可见性、监控和问题排查的单一控制台。**4 项功能**：

🗺️

#### 网络拓扑

🧪

#### 连接测试

🔥

#### Firewall Insights

防火墙建议\*

📈

#### 性能信息中心

\*要查看详细信息，必须启用防火墙规则的**日志（logs）**。为避免产生存储费用，可以展开日志详情并停用元数据字段。

### Network Service Tiers

允许为**出站互联网流量**选择不同质量的网络（层级）。

⭐

#### Premium

**全局外部**负载均衡器必需；使用 anycast IP；流量通过 Google 全球网络传输。

💲

#### 标准

用于**区域**负载均衡（仅 IPv4）。

### Service Directory — 服务目录

无论环境如何，都能以一致、可靠的方式**发布、发现并连接**服务的统一位置。支持 **GCP、多云和本地**服务，单个项目可扩展到**数千个服务和端点**。

### 考试扩展内容

扩展 **Private Service Connect (PSC)**：将服务（Google 的、第三方的或自有的）以 VPC 内**内部 IP 端点**的形式公开，无需 VPC Peering 或公共 IP，也不存在范围重叠问题。这是以私有方式使用/发布服务的现代方式，可取代许多 Private Service Access/服务对等互连的用法。属于考试通用内容，原文档未收录。

扩展 **Cloud Service Mesh**（前身为 Anthos Service Mesh，后者使用 Traffic Director 作为控制平面）：代管服务网格，提供 mTLS、流量管理以及微服务之间的可观测性。

### 总结：何时用什么

| 需求 | 服务 |
| --- | --- |
| 通过镜像流量检测恶意软件 / 网络威胁 | Cloud IDS |
| 公共或内部 DNS（专用区域） | Cloud DNS |
| 网站使用一个全局 IP | 外部 HTTP(S) LB + Cloud CDN + Cloud Armor |
| 将组织内的项目合并到一个公共网络 | Shared VPC |
| 通过内部 IP 连接两个 VPC | VPC Peering |
| 通过 SSH/RDP 访问没有外部 IP 的虚拟机 | IAP |
| 无服务器 → VPC 内部资源 | Serverless VPC Access |
| 防止 BigQuery / Cloud Storage 数据渗漏 | VPC Service Controls |
| 无外部 IP 访问互联网 | Cloud NAT |
| 混合中心辐射型 / SD-WAN | Network Connectivity Center |
| 网络诊断和拓扑 | Network Intelligence Center |
| 跨多环境的服务注册与发现 | Service Directory |
| 全局服务网格 | Traffic Director → Cloud Service Mesh |

### 自测

**你的公司需要使用通过互联网的 IPsec 隧道将数据中心连接到 GCP，并要求 SLA 为 99.99%。你选择哪个选项？**

配置两个接口和两个外部 IP 地址的 **HA VPN**（99.99%）。经典 VPN 仅提供 99.9%。
**你有一条 Dedicated Interconnect，并希望在其故障时有灾难恢复方案。应添加什么？**

按照文档建议，添加 **Cloud VPN HA** 作为备份。使用 BGP 的 Cloud Router 会动态交换路由。
**某全球 Web 应用的后端位于多个区域，用户必须通过单个 IP 访问。应选择哪种负载均衡器和哪个网络层级？**

使用 anycast IP 的**全局外部 HTTP(S)**，需要 **Premium** 网络服务层级。区域负载均衡使用标准层级，且仅支持 IPv4。
**同一组织中的多个团队，各自拥有自己的项目，需要共享使用内部 IP 的网络并保持权限分离。应选 Shared VPC 还是 VPC Peering？**

**Shared VPC**：同一组织内一个宿主项目和多个服务项目；隔离权限和访问。VPC Peering 用于连接两个独立的 VPC。
**即使有人拥有有效凭据，你也希望防止 BigQuery 和 Cloud Storage 的数据流出企业网络。你应使用什么？**

**VPC Service Controls**：服务边界，可降低代管服务数据渗漏的风险。

06

## 计算资源：Compute Engine 和计算平台

虚拟机、实例组、模板、低成本虚拟机、IaC 以及混合解决方案（VMware、Bare Metal、Distributed Cloud）。这是几乎所有“选择计算类型并优化成本”类题目的基础。

### GCP 计算概览

🖥️

#### Compute Engine (GCE)

运行在 Google 基础设施上的虚拟机（IaaS）。

☸️

#### GKE

使用 Kubernetes 编排的容器（第 07 章）。

🧩

#### App Engine

面向 Web 应用的无服务器 PaaS（第 08 章）。

🚀

#### Cloud Run / Functions

容器和函数的无服务器服务（第 08 章）。

🧮

#### 价格计算器

部署前可使用 [cloud.google.com/products/calculator](https://cloud.google.com/products/calculator?hl=es) 估算费用。

🤖

#### Recommender

按产品提供的建议和统计信息，由启发式方法、机器学习和当前使用情况生成。使用**过去 8 天的 Cloud Monitoring** 指标。

-   示例：检测到未充分利用的虚拟机，并建议**调整机器大小**以节省费用。

### Google Compute Engine (GCE)

安全且可自定义的计算服务，用于创建和运行虚拟机。无需前期投入；数千个 vCPU，性能快速且稳定。

🔌

#### 最大 NIC 数

**每个实例 8 个 NIC**。此外还取决于**机器类型**和 **vCPU 数量**。

🖼️

#### 映像

Google 提供的公共 Linux 和 Windows 映像、自定义映像（自行创建或导入），以及用于部署 Docker 容器的 **Container-Optimized OS**。

🧱

#### 机器类型

预定义或**自定义**：由你选择 vCPU、内存和存储。

-   **按秒计费**（最短 1 分钟）。
-   根据虚拟机运行时长提供折扣（可达 **25-30%**）。
-   磁盘可以**在线扩容**。
-   没有外部 IP 但需要访问互联网（例如安全补丁）→ 在实例的**子网**中启用 **Private Google Access**。

#### 磁盘扩容后扩展文件系统

| 文件系统 | 命令 |
| --- | --- |
| `ext4` | `sudo resize2fs /dev/device_name` |
| `xfs` | `sudo xfs_growfs mount_dir` |

#### 启动和关机脚本

#### ▶ 启动脚本（Startup script）

-   将命令复制到虚拟机中。
-   设置执行权限。
-   以 **root**（Linux）或 **System** 账号（Windows）运行。

#### ⏹ 关机脚本（Shutdown script）

-   在实例停止或重启之前运行。
-   在虚拟机停止之前的**有限关机时间窗口**内运行。
-   与启动脚本使用相同的用户（root / System）。

#### 串行控制台（serial connection）

用于调试**启动**、**网络**和运行问题。启用方法：

**1**转到**元数据**页面

**2**编辑元数据条目

**3**新增条目：键 `serial-port` = `TRUE`

**4**保存更改

**5**编辑实例：远程访问 → 勾选“启用连接到串行端口”

### 虚拟机生命周期

*虚拟机状态。REPAIRING：内部错误或底层机器不可用；如果修复成功，虚拟机将返回之前的某个状态。*

| 状态 | 含义 |
| --- | --- |
| **PROVISIONING** | 正在为虚拟机分配资源。尚未运行。 |
| **STAGING** | 正在获取资源，虚拟机正为首次启动做准备。 |
| **RUNNING** | 实例正在启动或运行。 |
| **STOPPING** | 正在停止（因请求或错误）。临时状态；之后进入 TERMINATED。 |
| **REPAIRING** | 因内部错误或底层机器不可用（维护）而正在修复。无法使用。 |
| **TERMINATED** | 虚拟机已停止（因停机或故障）。可以重新启动或删除。 |
| **SUSPENDING** | 虚拟机正在挂起。 |
| **SUSPENDED** | 虚拟机已挂起。可以恢复或删除。 |

### 停止、挂起或重置虚拟机

挂起或停止后：**不再产生虚拟机费用**，但**仍需为**所连接的资源付费（静态 IP、永久性磁盘数据）。**临时外部 IP 会被释放**（重启时会分配新的 IP）；**静态外部 IP 会保留**。

⏹

#### 停止

**ACPI** 关机信号；等待客户机操作系统关闭 → **TERMINATED**。

-   你不需要虚拟机，但需要保留其资源：内部 IP、MAC 地址和永久性磁盘。
-   不会保留操作系统内存、设备状态和应用状态。
-   用于更改需要停止服务才能修改的属性。
-   需要时可以重新启动。

⏸

#### 挂起

**ACPI S3** 挂起信号 → **SUSPENDED**。

-   不再支付核心和内存的主要费用；仅支付用于保留状态的存储（更便宜）。
-   可快速恢复操作系统和应用状态。
-   需要时可以恢复。

🔄

#### 重置（reset）

**强制**重启：清除内存并使虚拟机恢复到初始状态。

-   保留永久性磁盘上的所有数据。
-   不会更改虚拟机属性。
-   重置期间保持 **RUNNING** 状态。

### 快照（snapshots）

#### 是什么

-   可用区级或区域级永久性磁盘的**增量**副本。
-   自动压缩；可用于恢复到新磁盘。
-   GCE 会在多个位置保存多个带校验和的副本。
-   可在虚拟机运行时创建；生命周期独立于虚拟机。

#### 范围

-   **全局**资源：项目中的任何资源都可访问。
-   可以**在项目之间共享**（通过 Cloud Shell）。

#### 限制

-   无法更改现有快照的存储位置。
-   每个磁盘最多**每 10 分钟一次**；可申请提高配额，最多 **60 分钟内 6 次请求**。
-   无法编辑快照中的数据。

**快照 1**完整：磁盘上的所有数据

**快照 2**仅包含自快照 1 以来新增或修改的数据

**快照 3**仅包含自快照 2 以来的更改（不含快照 1 或 2 中未更改的数据）

**删除**快照时，它会立即被标记为 `DELETED`；恢复其他快照所需的数据会转移到下一个快照，**使其体积增大**。

#### 在项目之间共享快照

\# 1) Crear la instantánea indicando el proyecto de destino
gcloud compute snapshots create <snapshot\_name> --source-disk <param> --project <project-id-dest>

\# 2) Tras completarla, crear el disco zonal/regional a partir de la instantánea
gcloud compute disks create <disk-name> --source-snapshot <snapshot\_name> --project <project-id-dest>

### OS Patch Management（操作系统补丁管理）

为一组虚拟机（Windows 和 Linux）应用操作系统补丁。

📊

#### 补丁合规性报告

Windows 和 Linux 实例的补丁状态统计信息，并提供针对各实例的建议。

🗓️

#### 补丁部署

自动更新软件和操作系统补丁；可安排应用作业。

-   创建补丁**审批**（决定应用哪些补丁）。
-   **灵活安排**执行时间。
-   高级补丁配置。
-   在自定义位置管理作业。

### 映像、模板和实例组

#### 映像

实例的基础操作系统环境。注册后，可创建与原始磁盘完全相同的副本。

#### 公共

由 Google、开源社区和第三方维护。所有项目均可访问。**无额外费用**，但部分 **premium** 映像除外。

#### 自定义

仅在你的项目中可用；由启动磁盘或其他映像创建。实例级别无费用，但会产生**映像存储费用**。

为实例组（代管或非代管）**创建映像的流程**：

**1**创建磁盘快照

**2**从快照/磁盘/其他映像创建映像

**3**使用自定义映像创建实例模板

**4**创建 MIG（或非代管组）

**可选**在 MIG 中启用自动扩缩（最佳实践）

#### 实例模板（instance templates）

-   用于创建虚拟机和 **MIG** 的资源；**创建 MIG 必须使用它**。
-   定义机器类型、启动映像或容器、标签、启动脚本及其他属性。
-   支持**版本控制**：出现问题时，可选择之前的模板并部署。
-   **全局资源**，不绑定可用区/区域；但如果包含可用区级资源，则仅限于该可用区。
-   模板本身**不收费**；只对其创建的资源收费。

\# Plantilla con script de inicio
gcloud compute instance-templates create app-template --metadata-from-file startup-script=<script-path>

在原文中，名称写作“app template”（带空格）；在 CLI 中名称必须是单一标识符，因此写作 `app-template`。

#### MIG 与非代管组

| 特性 | 代管组（MIG） | 非代管组 |
| --- | --- | --- |
| 定义 | 基于**模板**、作为单一实体处理的虚拟机 | 位于**同一可用区、VPC 和子网**中的一组虚拟机 |
| Autoscaler | ✅ 是（根据需求扩缩） | ❌ 否；无水平扩缩 |
| 自动修复 | ✅ 基于应用（健康检查） | ❌ |
| 覆盖范围 | 可用区级或**区域级**（一个区域内的多个可用区） | 单个可用区 |
| 更新 | 自动滚动更新 | 手动 |
| 典型用途 | 前端、批处理、有状态应用（数据库、DNS、旧系统） | 将配置各异的虚拟机分组，并对由你自己管理的虚拟机集群应用负载均衡 |
| 建议 | **✅ 首选** | 建议**不要使用**，优先选择 MIG |

#### MIG 的自动化服务

🛡️

#### 高可用性

-   保持虚拟机持续运行
-   基于应用的自动修复
-   区域级或可用区级覆盖\*
-   负载均衡

📈

#### 自动扩缩

随需求增加实例，并缩减以降低成本。

🔁

#### 自动更新

安全地部署新版本。

💾

#### 有状态工作负载

数据库、DNS 服务器、旧式单体应用，或带检查点的长时间批处理。

\***区域级** MIG 比可用区级 MIG 可用性更高：它们将实例分布在一个区域内的多个可用区。

#### 滚动更新：maxSurge 和 maxUnavailable

#### maxSurge

**超额预配**实例的最大数量：更新期间，MIG 可以在 `targetSize` 之上额外创建多少个新实例。

原文示例：targetSize = 5 且 maxSurge = 1 → 更新期间最多 **6 个实例**。

#### maxUnavailable

更新期间可同时**不可用**的实例数量（同时下线更新的实例数量）。

#### 自动 / 主动更新

自行应用更改。

#### 选择性 / 机会性（opportunistic）

在选定实例上手动启动更新时，或创建新实例时应用。

MIG **不支持用配置文件**部署虚拟机。要通过配置文件部署，请使用 **Deployment Manager**（现已停用，见下文）。

**故障排查：**如果启用自动扩缩的 MIG 反复终止/关闭实例，请**停用健康检查**并**向项目添加 SSH 密钥**，以便登录实例并解决问题。

### 抢占式虚拟机（Preemptible VM）

经济实惠的计算资源，适用于**批处理和容错型工作负载**。折扣 60%–91% Compute Engine 可能会停止它们以回收容量。如果在作业期间被停止，作业会变慢，但不会完全中断。

#### 限制

-   可能因系统事件随时被停止（概率较低，因日期和可用区而异）。
-   运行 **24 小时**后会被停止。
-   资源有限：并非始终可用。
-   不会实时迁移到普通虚拟机，也不会自动重启。
-   **无 SLA**。
-   Compute Engine 免费层级的额度不适用。

#### 抢占流程

**1**通知：ACPI **G2 Soft Off** 信号

**2**如果 **30 秒**内未停止：ACPI **G3 Mechanical Off**

**3**实例状态 → **TERMINATED**

\# Crear una VM interrumpible
gcloud compute instances create <nombre\_vm> --preemptible

\# Mantener el boot disk al interrumpirse (que no se elimine automáticamente)
gcloud compute instances create <instance-name> --preemptible --no-boot-disk-auto-delete

原文将第二条命令写成 `gcloud compute instances <instance-name> –preemptible –no-boot-disk-auto-delete`（省略了动词）。此处使用 `create` 展示，这是语法上有效的形式；标志与原文一致。

**扩展：****Spot VM** 是取代抢占式虚拟机的当前模型：同样是以折扣价提供闲置容量，但**没有 24 小时限制**。仍然没有 SLA，且可能被回收。考试中，“容错 + 最低成本” → Spot/抢占式。

### Shielded VM（受防护的虚拟机）

🔒

#### Secure Boot

仅运行经过验证的软件，即所有 UEFI 固件组件的数字签名均已验证。

🔑

#### Measured Boot + vTPM

用于存储密钥和其他机密的**虚拟**可信平台模块。

🧪

#### 完整性监控

将启动度量值与可信基准进行比较；匹配则返回 true，否则返回 false。

### Deployment Manager

**已停用。**支持已于 **2026 年 4 月 1 日**结束；自 **2026 年 6 月 30 日**起新用户被禁止使用；**2027 年 6 月 30 日**之后将停止运行。替代品：**Infrastructure Manager（Infra Manager）**，基于 **Terraform**（状态存储在 Cloud Storage 中；`DM Convert` 工具可协助迁移）。在新项目和当前考试中，请优先考虑 **Terraform / Infra Manager**。

基础设施部署服务，使用模板和配置文件自动创建和管理资源。模板为 **YAML** 格式，必须包含三个组成部分：

#### `name`

在 GCP 中标识资源的字符串。

#### `type`

要部署的资源类型。

#### `properties`

该类型的参数（例如可用区或磁盘类型）。

\# Estructura genérica (ejemplo ilustrativo; el fuente muestra uno para un bucket de Cloud Storage)
resources:
- name: <nombre-del-recurso>
  type: <tipo-de-recurso>
  properties:
    <parametro>: <valor>

#### 命令：`gcloud deployment-manager <comando>`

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

### 持续使用折扣和 CUD

**持续使用折扣（sustained use）：**在一个月中大部分时间运行资源时自动适用。适用于：

#### vCPU 和内存

-   通用型预定义和自定义类型
-   计算优化型
-   内存优化型
-   单实例节点

#### 10% 的溢价

单实例节点需支付 **10%** 的溢价，即使 vCPU 和内存已享受折扣。

#### GPU

GPU 设备。

**扩展（CUD）：****Committed Use Discounts**（承诺使用折扣）是针对资源（vCPU/内存）或支出的 1 年或 3 年**承诺**折扣，代价是即使不使用也要支付承诺费用。与持续使用折扣（自动适用、无需承诺）相对，常出现在考试中。具体百分比因机器类型而异，原文未详细说明。

### 混合与专用解决方案

#### VMware Engine

全代管服务，用于在 GCP 上运行 **VMware** 平台：业务连续性、更低的 TCO、按需预配、按使用量付费以及容量优化。原生运行在 GCP 物理基础设施之上；由 Google 管理基础设施、网络和管理服务。包含 **vSphere、vCenter、vSAN、NSX-T、HCX** 及其他工具。

#### 优势

-   基础设施敏捷性
-   故障排查、支持和监控
-   安全
-   混合平台
-   便捷监控
-   成本更低
-   业务连续性和策略兼容性

#### 使用场景

-   将数据中心退役或迁移到云端
-   按需扩展容量
-   灾难恢复和虚拟桌面
-   为高性能应用和数据库提供强力支持
-   在 VMware 和 Google Cloud 上统一 DevOps

#### Bare Metal

面向专用工作负载的安全环境，运行在**高性能物理服务器**上：适用于第三方虚拟化软件，或需要对服务器进行**直接底层访问**的应用。代管解决方案，提供适用于 **HPE 或 Atos** 的服务器。

#### Google 的责任

核心基础设施、网络、物理和网络安全、硬件监控；在客户环境中提供**低延迟 Cloud Interconnect** 连接。

#### 客户的责任

在 Bare Metal 环境中使用和存储的软件、应用和数据。

| 服务器 | CPU 核心 | vCPU | 插槽 | 内存 | CPU 平台 | 以太网 |
| --- | --- | --- | --- | --- | --- | --- |
| **通用型** |
| `o2-standard-16-metal` | 8 | 16 | 2 | 192 GB | Intel Xeon Gold，5200 系列，3.8 GHz | 4 × 25 GbE |
| `o2-standard-32-metal` | 16 | 32 | 2 | 384 GB | Intel Xeon Gold，6200 系列，3.2 GHz | 4 × 25 GbE |
| `o2-standard-48-metal` | 24 | 48 | 2 | 768 GB | Intel Xeon Gold，6200 系列，3.0 GHz | 4 × 25 GbE |
| `o2-standard-112-metal` | 56 | 112 | 2 | 1.5 TB | Intel Xeon Platinum，8200 系列，2.7 GHz | 4 × 25 GbE |
| **大内存通用型** |
| `o2-highmem-224-metal` | 112 | 224 | 4 | 3 TB | Intel Xeon Platinum，8200 系列，2.7 GHz | 4 × 25 GbE |
| **内存优化型** |
| `o2-ultramem-672-metal` | 336 | 672 | 12 | 18 TB | Intel Xeon Platinum，8200 系列，2.7 GHz | 6 × 25 GbE |
| `o2-ultramem-896-metal` | 448 | 896 | 16 | 24 TB | Intel Xeon Platinum，8200 系列，2.7 GHz | 6 × 25 GbE |

**Bare Metal 的区域可用性（依据原文）**

| 区域 | 位置 |
| --- | --- |
| `asia-northeast1` | 日本东京，APAC |
| `asia-northeast3` | 韩国首尔，APAC |
| `asia-southeast1` | 新加坡裕廊西，APAC |
| `australia-southeast1` | 澳大利亚悉尼，APAC |
| `europe-west2` | 英国英格兰伦敦，欧洲 |
| `europe-west3` | 德国法兰克福，欧洲 |
| `europe-west4` | 荷兰埃姆斯港，欧洲 |
| `europe-west6` | 瑞士苏黎世，欧洲 |
| `northamerica-northeast1` | 加拿大魁北克蒙特利尔，北美 |
| `northamerica-northeast2` | 加拿大安大略省多伦多，北美 |
| `southamerica-east1` | 巴西圣保罗奥萨斯库，南美 |
| `us-central1` | 美国爱荷华州康瑟尔布拉夫斯，北美 |
| `us-east4` | 美国弗吉尼亚州阿什本，北美 |
| `us-west2` | 美国加利福尼亚州洛杉矶，北美 |

#### Google Distributed Cloud

全代管的硬件和软件解决方案组合，将 Google Cloud 的基础设施和服务扩展**到边缘和你的数据中心**。非常适合本地数据处理、边缘处理、本地现代化、**主权**、严格的数据安全和隐私要求。可使用 GCP 服务（数据库、ML、数据分析、容器管理及第三方服务）在本地迁移/现代化应用并处理数据。

#### Google 边缘网络

#### 边缘运营商

#### 边缘客户

#### 客户数据中心

📡

#### Distributed Cloud Edge

全代管；将 GCP 基础设施和服务带到数据产生和使用的地方。使电信服务提供商（CSP）能够在边缘运行 **5G Core** 和 **RAN**。

🏛️

#### Distributed Cloud Hosted

管理基础设施、服务、API 或工具**无需连接到 GCP**；使用由 Anthos 管理的本地控制平面。适用于**敏感**工作负载和**数字主权**。

**Anthos → GKE Enterprise。**原文称 Anthos 支持 Distributed Cloud；Anthos 已更名为 **GKE Enterprise**，其功能已并入 GKE 或拆分为独立产品（Config Sync、Policy Controller、**Cloud Service Mesh**、Google Distributed Cloud）。参见第 07 章。

### 何时选用什么？（计算）

| 需求 | GCE | GKE | Cloud Run | App Engine |
| --- | --- | --- | --- | --- |
| 模型 | IaaS（虚拟机） | 容器编排 | 无服务器（容器） | 无服务器 PaaS |
| 操作系统控制 / 定制软件 / 许可证 | ✅ 最高 | 中等（Standard 节点） | ❌ | 有限（flexible > standard） |
| 现有应用的 Lift & shift | ✅ | 已容器化时 | 已容器化时 | ❌ |
| 大规模容器化微服务 | 可行，但工作量更大 | ✅ | ✅（无需管理集群） | 可行 |
| 缩容到零 / 无需运维基础设施 | ❌ | Autopilot：部分支持 | ✅ | ✅ |
| 有状态应用、虚拟机中的数据库、遗留应用 | ✅（有状态 MIG） | StatefulSet | ❌ | ❌ |

**扩展（考试通用知识）：**常见原则是“选择满足需求且托管程度最高的方案”：Cloud Run / App Engine → GKE Autopilot → GKE Standard → GCE。其他需求的辅助表：

| 如果题干说…… | 选择 |
| --- | --- |
| 无需重构即可迁移 VMware | VMware Engine |
| 物理服务器、直接访问硬件（例如 Oracle、HPE/Atos） | Bare Metal |
| 边缘 / 本地云、数据主权、不连接 GCP | Distributed Cloud（Edge / Hosted） |
| 容错的批处理、成本最低 | Preemptible / Spot VM |
| 可预测的 1-3 年 24x7 使用 | CUD（承诺使用折扣） |
| 当月出现未规划的高使用量 | 持续使用折扣（自动） |

**速记规则：**

• “无 SLA / 最长 24 小时 / 60-91% 折扣” → **Preemptible**（Spot 没有 24 小时限制）。

• “自动扩缩、自动修复、滚动更新” → **MIG**；非托管实例组**不**支持自动扩缩。

• “更高可用性” → **区域级** MIG（多个可用区）。

• “已停止”→ 需为静态 IP 和磁盘付费；“已挂起”→ 需为状态存储付费。

• “跨项目共享快照” → `gcloud compute snapshots create … --project` + `disks create --source-snapshot`。

• “实例模板”= **全局**资源，可版本化，免费。

• “安全启动 / vTPM / 完整性” → **Shielded VM**。

• “IaC” → **Terraform / Infra Manager**（Deployment Manager 已停用）。

### 自测

**一个批量渲染作业可容忍中断，且成本必须最低。应选择哪种虚拟机？需要了解其生命周期的哪些要点？**

**preemptible**（或 Spot）虚拟机：折扣 60-91%。最多运行 24 小时（preemptible）后停止，无 SLA，不支持实时迁移和自动重启。被中断时：先发送 ACPI G2 Soft Off，30 秒后 G3 Mechanical Off，状态变为 TERMINATED。要保留启动磁盘，使用 `--no-boot-disk-auto-delete`。
**启用自动扩缩的 MIG 不断终止并重新创建实例。如何排查？**

禁用**健康检查**（它们导致持续修复），并在**项目中添加 SSH 密钥**以登录实例进行诊断。还可以启用串行控制台（`serial-port=TRUE`）查看启动问题。
**需要在不中断服务的情况下更新 MIG 的应用。使用哪些参数？**

使用滚动更新，配合 **maxSurge**（超出 targetSize 的额外实例数；targetSize 为 5 且 maxSurge 为 1 时达到 6）和 **maxUnavailable**（同时不可用的实例数）。**主动（proactive）**模式自动应用更新，**机会性（opportunistic）**模式仅在创建/选择实例时应用。
**没有外部 IP 的虚拟机需要从互联网下载补丁。应如何配置？**

在实例所在**子网**启用 **Private Google Access**（用于访问 Google API/服务）。若要访问一般互联网，还需要 Cloud NAT（参见网络章节）。
**一家公司希望在不重写虚拟机的情况下将本地 vSphere 迁移到 GCP，另一家公司需要 HPE 物理服务器来运行需要底层访问的应用。分别使用哪些服务？**

前者：**VMware Engine**（在 Google 基础设施上运行 vSphere、vCenter、vSAN、NSX-T、HCX）。后者：**Bare Metal**（解决方案环境中的 HPE/Atos 服务器，通过低延迟 Cloud Interconnect 连接；客户管理软件、应用和数据）。

07

## Google Kubernetes Engine (GKE)

Google 托管的 Kubernetes：Autopilot 和 Standard 模式、基本对象、命令和可观测性。容器与微服务架构类题目的关键内容。

### 什么是 GKE

用于在 Google 基础设施上**部署、管理和扩缩容器化应用**的托管环境。一个 GKE 集群由多台机器（Compute Engine 实例）组成，运行开源 **Kubernetes**，由其提供与集群交互的机制。

⚖️

#### 负载均衡

适用于 GCE 实例。

🗂️

#### 节点池

集群内的节点子集（node pools）。

📈

#### 自动扩缩

针对集群的节点实例数量。

⬆️

#### 自动升级

针对节点软件。

🩹

#### 自动修复

保持节点可用且健康。

📊

#### 日志和监控

通过 Google Cloud Operations Suite。

### 运行模式

集群的灵活性、责任和控制程度决定了所选模式。

🛠️

#### Standard

-   节点配置灵活，对集群管理和节点基础设施拥有**完全控制权**。
-   由您定义生产环境配置。
-   按所使用的**节点**付费。

🤖

#### Autopilot

-   集群和节点基础设施由 **Google 管理**。
-   专注于工作负载；仅按运行应用**所需资源**付费。
-   预配置了面向生产优化的配置。
-   可视为一种**无服务器**选项。

| 标准 | Standard | Autopilot |
| --- | --- | --- |
| 谁管理节点 | 你 | Google |
| 控制 / 灵活性 | 完全 | 较低，已应用最佳实践 |
| 计费 | 按节点 | 按工作负载请求的资源 |
| 运维工作量 | 较高 | 较低 |

### 集群架构

*控制平面管理集群；按节点池分组的节点（GCE 虚拟机）运行 Pod。控制平面的内部组件属于 Kubernetes 通用知识（原文只提到集群、节点和 Pod）。*

### Kubernetes 定义

📦

#### Pod

Kubernetes 中最小的单元，包含**一个或多个容器**。

🚢

#### Deployment

使当前状态（_current_）与期望状态（_desired_，YAML 文件）保持一致的控制器。用于**无状态**（stateless）应用；可通过挂载**持久卷（PV）**保存状态，使其持久化（stateful）。

💽

#### StatefulSet

用于管理**持久化（有状态）**应用的资源。

👾

#### DaemonSet

确保 Pod 在**所有节点**上运行。添加/移除节点时，会自动添加/删除对应 Pod。

🔐

#### Secret

用于存放敏感数据的安全对象：密码、OAuth 令牌、SSH 密钥。

⚙️

#### ConfigMap

**非机密**数据：配置文件、命令行参数、环境变量。

**Pods**最低层

**Deployments**中间层

**Services**最高层

**GKE 中从低到高的抽象：**Pods → Deployments → Services。

#### DaemonSet 的常见用途

-   每个节点上的**监控**守护进程。
-   每个节点上的**日志收集**守护进程。
-   每个节点上的集群**存储**守护进程（cluster storage daemon）。

### 功能和命令

| 操作 | 命令 |
| --- | --- |
| 在集群上启用自动扩缩 | `gcloud container clusters update <cluster-name> --enable-autoscaling` |
| 更新现有集群的设置 | `gcloud container clusters update` |
| 调整节点数量 | `gcloud container clusters resize <cluster-name> --num-nodes=X` |
| 列出所有命名空间的 Pod | `kubectl get pods --all-namespaces` |
| 查看 Pod 信息 | `kubectl describe pods <pod-name>` |
| 列出上下文及使用它们的集群 | `kubectl config get-contexts` |
| 在现有集群上启用监控和日志 | `gcloud container clusters update <cluster-name> --zone=<zone> --monitoring=<parameters> --logging=<parameters> --enable-managed-prometheus` |

\# Autoescalado, redimensionado y observabilidad
gcloud container clusters update <cluster-name> --enable-autoscaling
gcloud container clusters resize <cluster-name> --num-nodes=X
gcloud container clusters update <cluster-name> --zone=<zone> --monitoring=<parameters> --logging=<parameters> --enable-managed-prometheus

\# kubectl
kubectl get pods --all-namespaces
kubectl describe pods <pod-name>
kubectl config get-contexts

#### 规则与限制

#### Pod 未部署

如果 Pod 尚未部署，则**没有日志**。查看 **Pod 详情**（`kubectl describe pods`）以获取警告信息。

#### GPU

可以为**新**节点池添加 GPU，但**不能**为**现有**节点池添加。

### GKE 中的日志和监控

**默认**创建集群时会启用 Cloud Monitoring 和 Cloud Logging

**结果**监控面板和日志发送到 Cloud Logging

**未启用时**日志保存在工作节点上，删除 Pod 后即丢失 → 难以排障

-   要修改发送哪些指标和日志：在集群的 **Cloud Logging、Cloud Monitoring 或 Managed Service for Prometheus** 部分进行编辑。
-   建议：在创建集群时**启用 Logging**。
-   建议：使用**到 GCS 的接收器（sink）**导出 Logging，并通过 **Dataflow** 作业将 GCS 中的日志导入 **BigQuery**。

**Anthos → GKE Enterprise。**Anthos 已更名为 **GKE Enterprise**；其功能现已并入 GKE 或拆分为独立产品/功能：**Config Sync、Policy Controller、Cloud Service Mesh**（原 Anthos Service Mesh）和 Google Distributed Cloud。原文档中的 Anthos Service Mesh 请使用“Cloud Service Mesh”。Cloud Operations 指标现称为 **Google Cloud Observability**。

**扩展：**GKE 的镜像仓库应使用 **Artifact Registry**（Container Registry 已弃用）。渐进式部署：**Cloud Build + Cloud Deploy**。Pod 访问 Google API：**Workload Identity Federation for GKE**（优于服务账号密钥的最佳实践）。

### 何时选用什么？GCE、GKE、Cloud Run 与 App Engine

**扩展**（考试通用知识；原文只分别介绍了各项服务）。

| 如果您需要…… | 选择 | 原因 |
| --- | --- | --- |
| 完全控制操作系统、授权软件、虚拟机 lift & shift、虚拟机中的数据库 | Compute Engine | IaaS；由您管理操作系统和补丁（OS Patch Management） |
| 大量容器化微服务、可移植性、Kubernetes 生态、sidecar/DaemonSet、GPU | GKE | 完整编排；Autopilot 减少运维 |
| 无状态的 HTTP/事件容器、缩容到零、按使用付费、运维最少 | Cloud Run | 容器无服务器；不需要 Kubernetes 时的首选 |
| 使用受支持运行时的 Web 应用、部署简单、自动扩缩 | App Engine | PaaS；标准或灵活环境 |
| 无需管理节点的 Kubernetes | GKE Autopilot | Google 管理节点；按 Pod 资源付费 |
| 节点配置可定制的 Kubernetes | GKE Standard | 完全控制；按节点付费 |

**速记规则：**

• “无需管理节点 / 无服务器 Kubernetes” → **Autopilot**。“完全控制节点” → **Standard**。

• “每个节点一个 Pod（日志/监控代理）” → **DaemonSet**。

• “有状态应用” → **StatefulSet**（+ 持久卷）；“无状态” → **Deployment**。

• “密码/令牌” → **Secret**；“非敏感配置” → **ConfigMap**。

• “在现有节点池中添加 GPU” → **不可行**；请创建新节点池。

• “Pod 无法启动且没有日志” → `kubectl describe pods`。

• “GKE 日志到 BigQuery” → 到 GCS 的 sink + Dataflow → BigQuery（依据原文）。

### 自测

**一个小团队希望在 Kubernetes 上运行容器，只为 Pod 实际使用的资源付费，且不管理节点。应选择哪种 GKE 模式？**

**Autopilot**：Google 管理集群和节点基础设施，配置针对生产优化；按应用所需资源付费。Standard 需要自行管理并为节点付费。
**需要在集群的每个节点上运行日志收集代理，包括因自动扩缩新增的节点。应使用哪个对象？**

**DaemonSet**：保证每个节点一个 Pod，并在添加/移除节点时自动添加/删除。
**Pod 尚未部署，kubectl logs 没有返回任何内容。如何诊断？**

Pod 尚未部署，`kubectl logs` 没有返回任何内容。如何诊断？

如果 Pod 未部署就没有日志；使用 `kubectl describe pods <pod-name>` 并查看警告信息（事件）。此外，请确认集群已启用 Logging：否则日志仅保存在工作节点上，删除 Pod 后即丢失。
**想为现有 GKE 集群的工作负载添加 GPU。该怎么做？**

创建带 GPU 的**新节点池**；不能为现有节点池添加 GPU。
**有一个数据库，Pod 重启后必须保留数据。用 Deployment 还是 StatefulSet？**

持久化（有状态）应用使用 **StatefulSet**，配合持久卷。Deployment 用于无状态应用，但挂载 PV 后也可实现持久化。

08

## 无服务器资源

App Engine、Cloud Run 和 Cloud Functions：您提供代码，Google 提供服务器。考试中需要根据超时、容器、事件和扩缩来判断哪个更合适。

### 无服务器概览

🌐

#### App Engine

面向大规模 Web 应用的 PaaS。提供 **standard** 和 **flexible** 环境（可组合使用）。

超时 60 秒

📦

#### Cloud Run

运行由请求或事件调用的**容器**。Knative API。

超时 60 分钟

🧩

#### Cloud Functions

FaaS：由事件触发的简单、单一用途函数。可缩容到零。

超时最长 10 分钟

**Cloud Functions**函数 · 事件 · 10 分钟

**App Engine**Web 应用 · 代码/Docker · 60 秒

**Cloud Run**容器 · 请求/事件 · 60 分钟

### App Engine

完全托管的无服务器平台，用于开发和托管大规模 Web 应用。可在多种常用语言、库和框架中选择。App Engine 负责预配服务器，并按需扩缩应用实例。

可通过灵活环境或标准环境运行应用，甚至两者同时使用，让每个服务发挥各自环境的优势。非常适合**微服务架构**的应用，尤其是同时使用两种环境时。

1️⃣

#### 每个项目一个应用

-   每个 Google Cloud 项目只能包含**一个** App Engine 应用。
-   创建后，**无法更改其区域**。
-   如需其他区域，必须创建**新项目**。

🔀

#### 版本与流量拆分

-   超时 **60 秒**。
-   按百分比在 2 个或更多版本之间拆分流量 → **A/B 测试**。
-   版本控制：出现错误/故障时可以**回滚到之前的版本**。

#### 如何拆分流量

#### Cloud Shell

\# Dividir tráfico entre versiones
gcloud app services set-traffic <my-app> --split=<version-number>=weight
\# Ejemplo del fuente
--split=v2=1

#### GCP 控制台

**1**App Engine“版本”页面

**2**选择一个或多个版本 → 点击“拆分”

**3**选择拆分方式及各版本的流量百分比

原文中示例 `--split=v2=1` 被解释为“将所有流量发送到 V1”；按 `versión=peso` 的语法，权重 1（100%）应分配给所指定的版本（v2）。

App Engine **在新区域不可用**（例如马德里），预计该服务将被停用。Google 建议如需使用，请选择已有该服务的旧区域；另一建议是**将应用重构到 GKE 或 Cloud Run**。

### Standard 与 Flexible

| 方面 | 标准环境 | 灵活环境 |
| --- | --- | --- |
| **运行位置** | 在沙盒（**Sandbox**）中运行实例，使用受支持语言的运行时 | GCE 虚拟机中的 **Docker** 容器 |
| **理想流量** | 快速扩缩；需要立即扩缩的突发峰值 | 流量稳定、有规律波动或逐步增长 |
| **语言** | 特定版本：Python 2.7、3.7 至 3.10 · Java 8、11 和 17 · Node.js 10、12、14 和 16 · PHP 5.5、7.2、7.3 和 7.4 · Ruby 2.5、2.6、2.7 和 3.0 · Go 1.11 至 1.16 | Python、Java、Node.js、Go、Ruby、PHP 或 .NET；Docker 自定义运行时或其他语言的代码 |
| **成本** | 设计为免费或极低成本运行；空闲时计费可降为零 | — |
| **扩缩** | 细粒度（_fine-grained_） | 渐进式 |
| **运行时** | Google 提供并维护运行时二进制文件 | 可以安装**第三方二进制文件**；可使用含原生代码的框架 |
| **访问** | — | 可以通过 **SSH** 登录；应用可以**写入本地磁盘**；可访问 GCE 网络中的项目资源 |
| **本地连接** | — | 通过 **Cloud VPN** 连接本地数据库时**推荐**使用 |

#### ✅ Standard 相对 Flexible 的优势

-   _Scaling is fine-grained._
-   _Google provides and maintains runtime binaries._
-   _Billing can drop to zero if your application is idle._

#### ✅ Flexible 相对 Standard 的优势

-   _You can install third-party binaries._
-   _You can SSH in to your application._
-   _Your application can write to local disk._

#### App Engine 命令

\# Administrar despliegues de App Engine
gcloud app

\# Crear una aplicación de App Engine en el proyecto actual
gcloud app create --region=<region>

\# Desplegar código y/o configuración de una aplicación de App Engine
gcloud app deploy

\# Listar las versiones que reciben tráfico (con su porcentaje)
gcloud app versions list --hide-no-traffic

### Cloud Run

托管的计算平台，可运行通过请求或事件调用的**容器**。这是一个无服务器平台。超时 60 分钟

-   实现了 **Knative Serving API**，可在 Kubernetes 上运行无服务器工作负载 → **Cloud Run on GKE**。
-   可以创建新版本（修订版本），并配置**修订版本之间的流量百分比**。
-   **Cloud Run for Anthos**：基于 Anthos 平台的无服务器体验；如果已在使用 Anthos，可轻松在混合云和多云环境中部署工作负载。
-   **什么是 Anthos？**应用管理平台，为本地和云环境提供统一的开发与运维体验。

Anthos 已更名为 **GKE Enterprise**；其功能现已并入标准 GKE 或拆分为独立产品（Config Sync、Policy Controller、**Cloud Service Mesh**、Google Distributed Cloud）。Anthos Service Mesh 请使用“Cloud Service Mesh”。

#### Cloud Run 的使用场景

🌍

#### Web 服务

-   **网站**：先进的技术栈，再访问 Cloud SQL 中的数据库。
-   **REST API 后端**。
-   **内部管理**：文档、电子表格和其他自定义集成。

🔄

#### 数据处理

-   **轻量级**数据转换。

🤖

#### 自动化

-   通过 **Cloud Scheduler** 定时生成文档。
-   使用 **webhooks** 的企业工作流：将运维与事件驱动策略连接起来。

### Cloud Functions FaaS

Function as a Service。用于构建和连接云服务的无服务器执行环境：简单、单一用途的函数，绑定到基础设施和服务发出的事件。在完全托管的环境中触发，无需预配基础设施。**可缩容到零。**超时最长 10 分钟

Cloud Functions 已于 **2024 年 8 月 21 日**更名为 **Cloud Run functions**（第 2 代 = Cloud Run functions；第 1 代 = “Cloud Run functions (1st gen)”）。自 2025 年 2 月起可从 Cloud Run 部署（GA）。原文中的运行时版本和 5 种事件类型来自原始文档，仅作概念参考。

#### 三个组成部分：事件 → 触发器 → 函数

**事件**GCP 中发生的操作

**触发器**对事件如何响应的定义（关联一个函数）

**函数**您的代码，运行在完全托管的环境中

Cloud Functions 并不处理所有可能的事件：它设计用于响应 **5 种事件类型**。

| 事件类型 | 操作 / 详情 |
| --- | --- |
| **Cloud Storage** | 上传、删除和归档事件 |
| **Cloud Pub/Sub** | 消息发布事件 |
| **HTTP** | 5 种操作：GET、POST、PUT、DELETE 和 OPTIONS |
| **Firebase** | 移动应用开发平台：数据库、远程配置和身份验证触发器 |
| **Cloud Monitoring 和 Logging** | 当消息写入 Stackdriver Logging 时，可转发到 Cloud Pub/Sub，再由其调用 Cloud Function |

💳

#### 计费：按使用付费

-   事件数量。
-   计算时间。
-   网络入站/出站流量（ingress/egress）。

⌨️

#### 语言

使用 **JavaScript、Python 3、Go 和 Java** 运行时编写函数。

可在以下任意标准环境中运行：Node.js（10 或 12）· Python（3.7 或 3.8）· Go（1.11 或 1.13）· Java（11）。

Cloud Functions 免去了管理服务器、配置软件、更新框架和给操作系统打补丁的负担。Google 管理软件和基础设施；预配会随事件自动进行。**用户只需添加代码。**

#### Cloud Functions 的使用场景

🔄

#### 数据处理 / ETL

🪝

#### Webhooks

🔌

#### 基础 API

📱

#### 通过 Firebase 的移动后端

📡

#### IoT

### 无服务器决策树

*无服务器选择：函数（事件）→ Cloud Functions；容器 → Cloud Run；使用托管运行时的 Web 应用 → App Engine。*

### 何时选用什么？

| 如果题干说…… | 选择 | 原因 |
| --- | --- | --- |
| 响应上传到 Cloud Storage 的文件 / Pub/Sub 消息、轻量 ETL、webhook | **Cloud Functions** | 事件驱动的 FaaS，缩容到零，按使用付费 |
| 自有 Docker 容器、REST API、最长 60 分钟的任务、无需管理集群 | **Cloud Run** | 无服务器容器，超时 60 分钟，按修订版本拆分流量 |
| 有突发峰值且成本需最低的 Web 应用，使用受支持的语言 | **App Engine Standard** | 沙盒、细粒度扩缩、计费可为零 |
| 自定义运行时、第三方二进制文件、本地磁盘、SSH、通过 Cloud VPN 访问本地数据库 | **App Engine Flexible** | GCE 网络内 GCE 虚拟机中的 Docker |
| 完全控制 Kubernetes / 应用迁往没有 App Engine 的新区域 | **GKE** 或 **Cloud Run** | Google 推荐的重构方向 |

**超时**：App Engine **60 秒** · Cloud Functions **10 分钟**（最长）· Cloud Run **60 分钟**。

“通过 Cloud VPN 访问本地数据库” + App Engine → **Flexible**。“每个项目只有一个 App Engine 应用，且区域不可更改” → 新建项目以使用其他区域。

“A/B 测试 / 回滚” → 在版本（App Engine）或修订版本（Cloud Run）之间拆分流量。

### 自测

**一个 App Engine 应用必须通过 Cloud VPN 连接本地数据库。应选择哪种环境？**

**灵活环境**：在 GCE 虚拟机上的 Docker 容器中运行，可访问 GCE 网络资源；推荐用于通过 Cloud VPN 连接本地环境。
**想把某个项目的 App Engine 应用部署到另一个区域。该怎么做？**

创建**新项目**：每个项目只允许一个 App Engine 应用，且创建后无法更改其区域。
**一个基于容器的任务每次请求耗时 40 分钟，且不想管理服务器。选 Cloud Functions、App Engine 还是 Cloud Run？**

**Cloud Run**（超时 60 分钟）。Cloud Functions 上限为 10 分钟，App Engine 为 60 秒。
**想只让 10% 的流量使用 App Engine 应用的新版本。如何做？**

使用 `gcloud app services set-traffic <servicio> --split=v1=0.9,v2=0.1` 在版本之间拆分流量，或在控制台中通过“版本”→“拆分”操作。支持 A/B 测试和回滚。
**当对象上传到存储桶时，想生成缩略图，且不想有常驻服务器。使用什么？**

带有 Cloud Storage 触发器的 **Cloud Functions**（现称 Cloud Run functions）：上传事件触发，缩容到零，按使用付费。

08b

## Cloud Operations：监控、日志和指标

Monitoring、Logging、Error Reporting、Trace 和 Profiler 回答的是关于系统的不同问题；考试要求知道该用哪个，以及数据如何保留和导出。

Stackdriver → Cloud Operations 品牌现为 **Google Cloud Observability**：Cloud Monitoring、Cloud Logging（含 **Log Analytics**）、Cloud Trace、Error Reporting、Cloud Profiler、**Managed Service for Prometheus**，以及带 OTLP/OpenTelemetry 接收器的 Ops Agent。

### 可观测性栈：哪个工具回答哪个问题

*Cloud Operations 的每个工具回答不同的问题。Cloud Debugger（实时检查）已不复存在：2023 年关停。*

| 工具 | 问题 | 关键信息 |
| --- | --- | --- |
| **Cloud Monitoring** | 性能、uptime 和状态如何？ | 指标、时间序列、告警、指标范围 |
| **Cloud Logging** | 有哪些事件/日志？ | \_Required（400 天）和 \_Default（30 天）存储桶、sink |
| **Error Reporting** | 有哪些严重错误？ | 自动分组并即时通知 |
| **Cloud Trace** | 延迟出在哪里？ | Cloud Trace Agent 角色；推荐 OpenTelemetry |
| **Cloud Profiler** | 什么在消耗 CPU/内存？ | 数据保留 30 天；兼容 VPC Service Controls |

### Cloud Monitoring

根据 **DORA**（DevOps Resource and Assessment），监控是“收集、分析和使用信息以跟踪应用和基础设施，从而指导业务决策的过程。监控是一项关键能力，因为它能深入洞察系统和工作”。

收集您的服务、Google Cloud 资源、**Amazon Web Services (AWS)**、应用插桩以及托管 uptime 探测的测量数据。提供云端应用的性能、uptime 和整体状态的可见性。

-   **BindPlane**：从 **150 多个**常见应用组件、本地系统和混合云收集数据（指标、事件和项目元数据、日志、服务、系统、代理、自定义代码、Cassandra、Nginx、Apache Web Server、ElasticSearch 等）。包含在 GCP 项目中，**无额外费用**。
-   通过**仪表板（dashboards）**、**指标探索器**图表和**自动告警**生成洞察。

🆓

#### 自动

对 **100 多种受监控资源**免费提取；**1500 多个指标**可免费使用。

🔓

#### 开源标准

使用 **Prometheus** 和 **OpenTelemetry** 收集计算工作负载的指标。

🛠️

#### 自定义

**GKE** 上的托管 Prometheus 服务，以及 Compute Engine 上的 **Cloud Ops 代理**。

🔎

#### 上下文可视化

可视化和告警与 Google Cloud 中的工作负载并列展示。

-   要监控 **Compute Engine 实例**，必须**安装代理**。可在创建实例时安装。**Ops Agent** 基于 **OpenTelemetry** 标准。
-   对于 **GKE**：最佳实践 = **Google Managed Prometheus (GMP)**，属于 Cloud Monitoring；工作负载和集群的指标将作为 Prometheus 数据提供。

#### 典型架构：3 层

**1 · 收集**GKE、GCE、App Engine 等

**2 · 存储**保存并路由数据；Cloud Monitoring API 有助于对指标进行分类以便详细分析

**3 · 分析与可视化**仪表板 · uptime 检查 · 告警政策

#### 指标

这些测量值称为**指标**。它们遵循一种模式：实体的属性、时间范围和数值。可以关联**标签**（便于查询或过滤）。

#### 时间序列（Time Series）

带时间戳记录的一组指标，按间隔（每秒、每分钟……）收集。每个序列与一个监控实体关联。包含**4 部分**信息：

#### 1 · metric

-   **Metric-label**：标签值的组合。
-   **Metric type**：可用标签以及数据点所代表的含义。

#### 2 · resource

Resource-label 以及收集指标的资源信息。

#### 3 · metricKind 和 valueType

如何解释这些值；`valueType` 是测量值的数据类型。

#### 4 · points

带时间戳的值数组。

#### 多项目指标：指标范围

默认情况下，项目只能看到自己存储的指标。**指标范围**定义当前项目可以访问的 GCP 项目集合。

**1**选择一个主项目

**2**创建新的指标范围

**3**Monitoring → “设置”

**4**“添加 GCP 项目”并选择它们

### Cloud Logging

完全托管的服务，用于对 GCP 和 AWS 的日志数据和事件进行**存储\*、搜索、分析、监控和告警**。App Engine、Cloud Run、安装了日志代理的 Compute Engine 实例以及 GKE 内置自动日志。

\*可存储并导出到：**Cloud Pub/Sub、Cloud Storage 和 BigQuery**。

#### 📥 收集

-   云中的事件、配置变更和客户服务数据。
-   资源层次结构各级别的日志。

#### 🔍 分析

-   使用 **Logs Explorer** 分析实时数据。
-   导出到 Cloud Storage 或 BigQuery 的日志。

#### 📤 导出

-   Cloud Storage；Pub/Sub 用于实时分析；BigQuery 用于 **SQL** 查询。

包括存储（**日志存储桶**）、**日志浏览器**，以及用于读/写条目、查询并控制其路由和使用方式的 API。

-   Cloud Logging 代理：可在 Monitoring 页面安装（仅 Linux）；**Windows** 需手动安装。也可在创建 Compute Engine 实例时安装，**无论何种操作系统**。
-   在 **GKE** 中，新集群默认启用（CLI 或控制台）；标志 `--enable-cloud-logging` 会自动配置。

#### 默认保留期

**Data access logs**30 天（可配置至 3650 天 = 10 年）

**Admin logs**400 天

**导出（log sink）**导出到 Cloud Storage 或 BigQuery 以延长保留期

#### Cloud Logging 架构

*Collection → Router（过滤器）→ 默认存储桶或 sink → 分析工具。*

-   **Log Collection**：日志来源（GCE、App Engine、GKE 等 Google Cloud 服务或自有应用）。
-   **Log Router**：通过**包含或排除**过滤器的组合将日志路由到目标位置。针对流式数据和可靠缓冲做了优化；可发送到任意 _sink locations_ 组合。
-   默认情况下，条目会进入某个预定义存储桶。**排除过滤器**可以部分或完全阻止这一点；包含 + 排除共同控制哪些条目进入各目标位置、哪些被忽略。

#### 预定义存储桶

Cloud Logging 会为每个项目自动创建**两个存储桶**：`_Required` 和 `_Default`，以及同名的 sink。

|  | \_Required | \_Default |
| --- | --- | --- |
| **内容** | **Admin Activity、System Event** 和 **Transparency Access** 审计日志 | 除 \_Required 存储桶中的日志外，所有其他已提取的日志 |
| **保留期** | **400 天**，不可修改 | **30 天**，除非有自定义保留规则 |
| **成本** | 不收费 | Cloud Logging 标准价格 |
| **删除** | 不能删除 | 不能删除，但可以**禁用路由到它的 log sink** |

#### Log Sinks（接收器）

当日志不使用默认位置时的存储目标。使用场景：长期存储日志、使用 SQL 查询和访问控制。可在**项目、组织、文件夹和结算账号**中创建。

#### Log buckets

专为存储日志而设计的存储桶。

#### Pub/Sub topics

路由到其他服务：第三方解决方案或自有代码系统。

#### BigQuery

存储和分析；日志写入数据集。

#### Cloud Storage

将日志存储在存储桶中。

#### Splunk

与基于 Splunk 的现有系统集成。

#### 其他项目

对部分条目进行访问控制。

#### 日志分析

-   **Logs Explorer**：针对故障排查优化（例如 _log streaming_）。用于构建查询；可创建**排除项**过滤不需要的条目，**立即生效**。
-   **Error Reporting**：通过通知和自动分组响应严重错误。
-   **Log Analytics**：以 _ad hoc_ 日志分析扩展工具能力。

#### 可用的日志类型

| 类型 | 说明 |
| --- | --- |
| **Platform logs** | 由 Google Cloud 服务写入；有助于调试和了解所使用的服务 |
| **Component logs** | 与平台日志类似，但由运行在您系统中的 Google 软件组件生成 |
| **Security logs** | 回答“谁在何时何地做了什么？” |
| **Cloud Audit Logs** | Google Cloud 资源上的管理活动和访问。需要 **Logging/Logs Viewer** 或 **Project/Viewer** 角色。保留 **400 天**，免费 |
| **Access Transparency** | **Google 人员**访问您内容时的操作 |
| **User-written logs** | 由自有应用和服务通过 **Ops Agent**、**Cloud Logging API** 或客户端库写入 |

#### 聚合级别（Aggregation Levels）

Organization-level sink  
在组织级别聚合（子文件夹和子项目）

⬇

Folder-level sink  
在文件夹级别（子文件夹或子项目）

⬇

Project-level sink  
特定项目的所有日志

### Error Reporting

聚合并显示云服务中产生的错误。通过统一界面可找到新出现或最重要的错误。可为新错误创建**告警**。

⚡

#### 实时

错误在**数秒内**被处理并显示。

🔎

#### 快速查看

显示错误详情的页面。

🔔

#### 即时通知

当新错误**无法与现有错误分组**时立即通知。

#### 如何启用

-   启用 **Error Reporting API**。
-   在代码中：安装**客户端库**并授予 **Error Reporting Writer** 角色。
-   **App Engine（Flexible 和 Standard）、Cloud Run、Cloud Functions 和 Apps Script**：自动启用。
-   **GKE**：创建集群时添加 `cloud-platform` 范围（cloud-platform access scope）。
-   **Compute Engine**：服务账号必须具有 Error Reporting Writer 角色。
-   **Google Cloud 之外**：提供项目 ID 和服务账号凭据。

### Cloud Debugger 已关停

曾可在代码的任意位置检查应用状态，无需停止或减慢应用，也无需添加日志语句。适用于测试、开发和生产，仅在捕获状态时为请求增加**不到 10 ms** 的延迟。

**Cloud Debugger 已于 2023 年 5 月 31 日关停。**替代方案：开源 Snapshot Debugger（2023 年 9 月 7 日归档）。已不在考试范围内。

### Cloud Trace

**分布式跟踪**系统，收集应用的延迟数据，并近乎实时地在控制台中显示。可从 App Engine、Compute Engine 实例和 GKE 收集。自动分析所有跟踪记录，生成详细的延迟报告，显示性能下降，并持续检测近期的性能变化。

#### 自动跟踪

-   **App Engine standard**：Java 8、Python 2.5 和 PHP 5 应用处理 URI 请求时无需客户端库。
-   **Cloud Functions 和 Cloud Run**：自动收集传入和传出 HTTP 请求的延迟。

#### 为应用插桩 推荐

使用 Google 客户端库或 **OpenTelemetry**。

所需角色：**Cloud Trace Agent**，授予外部系统，或**未使用默认服务账号**的 Compute Engine 和 GKE 环境。默认具有访问权限：App Engine、Cloud Run、Cloud Functions、GKE\* 和 Compute Engine\*。

_\*前提是使用默认服务账号。_

### Cloud Profiler

**统计型、低开销**的性能分析器，持续从生产应用中收集**内存分配和 CPU 使用情况**，并映射到源代码，以找出最耗资源的部分。

#### 分析代理

安装在运行应用的虚拟机上，并在应用运行时收集数据。

#### Profiler 界面

显示 CPU 和内存统计数据与应用各部分之间的关联。

#### 保留与安全

-   性能分析数据保留 **30 天**（可下载用于长期存储）。
-   兼容 **VPC Service Controls**。

### 何时选用什么？

| 如果题干说…… | 选择 |
| --- | --- |
| 针对 uptime/CPU/延迟告警，或查看指标仪表板 | **Cloud Monitoring** |
| 保留日志 > 30 天 / 使用 SQL 查询 | **Log sink** 到 Cloud Storage 或 BigQuery |
| 将日志发送到 Splunk 或第三方系统 | **Log sink** 到 Pub/Sub |
| 集中整个组织的日志 | **组织级 sink**（或文件夹级） |
| 通知应用中已分组的新错误 | **Error Reporting** |
| 某个微服务很慢；是哪个调用？ | **Cloud Trace** |
| 生产环境中哪个函数消耗 CPU/内存？ | **Cloud Profiler** |
| 谁在项目中做了什么？ | **Cloud Audit Logs** |
| 使用 Prometheus 监控 GKE 集群 | **Google Managed Prometheus** |

**保留期**：\_Required **400 天**（不可修改、免费、不可删除）· \_Default **30 天** · Data access **30 天**（最长 3650 天）· Admin logs **400 天** · Profiler **30 天**。

要查看多个项目的指标 → **指标范围**（主项目）。要延长保留期或用 SQL 查询 → **sink 到 Cloud Storage/BigQuery**。

陷阱：Compute Engine 实例**需要代理**（Ops Agent）；在 GKE 中，新集群默认启用 Logging。

### 自测

**审计要求将数据访问日志保留 5 年，并能用 SQL 查询。该怎么做？**

创建到 **BigQuery** 的 **log sink**（SQL 查询）；或使用 Cloud Storage 低成本归档。默认情况下 data access logs 保存 30 天，可配置至最长 3650 天。
**想把某个文件夹中所有项目的日志集中到一个项目。应如何配置？**

创建**文件夹级 log sink**（聚合子文件夹和子项目的日志），指向中心目标位置；如果涉及整个公司，则使用组织级。
**可以缩短 _Required 存储桶 400 天的保留期或删除它吗？**

可以缩短 \_Required 存储桶 400 天的保留期或删除它吗？

不可以：其保留期不可修改，也不能删除（不收费）。对于 **\_Default**（30 天），可以自定义保留期或禁用其 sink，但同样不能删除。
**一个监控项目必须显示 10 个生产项目的指标。如何做到？**

选择一个主项目并创建**指标范围**；在 Monitoring → 设置 →“添加 GCP 项目”。
**某个 API 很慢，怀疑依赖多个微服务。哪个工具可定位时间消耗在哪里，哪个可找出消耗 CPU 的函数？**

**Cloud Trace**（分布式延迟跟踪）用于定位慢调用，**Cloud Profiler**（按代码统计 CPU 和内存）用于找出高开销函数。

09

## 数据分析

Pub/Sub、Cloud Tasks、Dataproc、Dataflow、Dataprep、Datalab 和 Composer：数据如何移动、转换和编排。考试中几乎总是要选出正确的工具。

### 数据管道：流式与批处理

*流式：Apps → Pub/Sub → Dataflow → BigQuery/Bigtable。批处理：Cloud Storage → Dataflow 或 Dataproc → 目标。由 Composer 编排。*

### 📨 Pub/Sub

**全局**资源。使服务之间能够**异步**通信，延迟约为 **100 毫秒**。用于数据集成管道和流式分析（streaming），以传输和分发数据。

构建由事件生产者和消费者组成的系统，称为**发布者**和**订阅者**。它们通过事件流异步通信，而不是同步的远程过程调用（RPC）。

**发布者**发布事件

**主题（topic）**分发

**订阅**每个消费者 1 个

**订阅者**处理事件

#### 使用场景

👆

传输用户交互和服务器事件

⚡

实时事件分发

🔁

在数据库之间复制数据

🧵

并行处理和工作流

🚌

企业事件总线

📡

来自应用、服务或 IoT 设备的数据流式传输

🗃️

刷新分布式缓存

⚖️

负载均衡以提高可靠性

用于运行 **Cloud Functions 触发器**（现称 Cloud Run functions）。支持**隐式调用**。

#### Pub/Sub 服务类型

| 服务 | 适用场景 | 特性 |
| --- | --- | --- |
| **Pub/Sub** | 大多数用户和应用的默认选项 | 可靠性高，集成最丰富。保证**至少将数据同步复制到两个可用区**。 |
| **Pub/Sub Lite** | 为**降低成本**而打造的独立消息传递服务 | 可靠性较低。主题分为**可用区级**（仅单个可用区）或**区域级**（以**异步**方式将数据复制到第二个可用区）。 |

扩展 · 未在 MCP 中验证 Google 已宣布 Pub/Sub Lite 弃用（计划于 2026 年关停）：考试和新设计请使用标准 Pub/Sub。原文档仍将其作为有效选项。

#### Pub/Sub 命令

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

原始文档将这两条命令写成 `gcloud pubsub topics list subscriptions` 和 `gcloud pubsub topics detach-subscriptions`；CLI 的常规语法使用连字符（`list-subscriptions`、`detach-subscription`），即上面所示的写法。

### ✅ Cloud Tasks

完全托管的服务，用于管理大量分布式任务的**执行、分派和传递**。任务可在 **App Engine** 或任何**任意 HTTP 端点**上执行。

#### Cloud Tasks

-   **显式调用**：发布者完全控制执行
-   **区域级**可用性

#### Pub/Sub

-   **隐式调用**：发布者不知道谁在消费
-   **全球**资源

### ⚙️ Dataproc

托管的 **Spark 和 Hadoop** 服务，用于批处理、查询、流式处理和机器学习。通过自动化 Dataproc，可以轻松创建和管理集群，并在**不需要时将其关闭以节省费用**。

相比竞争对手，适用于 **3 到 100 个节点**集群的独特优势：

💰

#### 低成本

集群中每个 vCPU 每小时仅 1 美分。可包含可抢占实例。

⏱️

#### 快速

集群的启动、扩缩和关闭平均在 **90 秒或更短时间**内完成。

🔌

#### 集成

BigQuery、Cloud Storage、Cloud Bigtable、Cloud Logging 和 Monitoring。

🧰

#### 托管

无需管理员协助或特殊软件。

🚚

#### 简单且熟悉

无需重新开发即可轻松迁移现有项目。

#### Dataproc 命令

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

托管服务，可运行多种数据处理模式。基于 **Apache Beam**（开源；语言为 **Python 和 Java**）。可以用同样的可靠性和表达能力转换并丰富**流式 / stream**（实时）和**批处理 / batch**（历史）数据。支持在流水线中**从零开发 ETL**。

📈

流式分析

🧠

实时人工智能

🌡️

传感器数据和日志处理

#### Dataflow 命令

\# Administrar recursos de Dataflow
gcloud dataflow
\# Listar todos los jobs de Dataflow
gcloud dataflow jobs list
\# Ejecutar un job de Dataflow desde una ruta específica
gcloud dataflow jobs run

### 🧹 Dataprep

由 **Trifacta 运营**的智能集成数据服务：以**可视化方式**检查、清理和准备结构化或非结构化数据，用于分析、报告和机器学习。它是 **serverless**，可在任意规模下运行（无需管理基础设施）。

-   待检查的数据必须位于 **Cloud Storage 存储桶**中。
-   与 **BigTable** 和 **BigQuery** 集成。

### 📓 Datalab

使用 **Python 和 SQL** 以交互方式探索、可视化、分析和转换数据。基于 **notebook** 工作。

根据原文引用的文档，Datalab 已于 **2022 年 8 月 11 日**停止提供；由 **Vertex AI Workbench**（以及 Colab Enterprise）取代。Dataprep 仍有文档；现代数据准备可使用：BigQuery data preparation 与 Gemini，以及 Dataform 扩展。

### 🎼 Cloud Composer

基于 **Apache Airflow**（开源，使用 **Python** 运行）的**全托管工作流编排**服务。避免了安装和管理本地 Airflow 实例的开销。

### 何时使用什么

| 服务 | 适用场景…… | 题干关键词 |
| --- | --- | --- |
| **Pub/Sub** | 需要解耦的异步消息传递、事件摄取 | 事件、IoT、发布者/订阅者、解耦、约 100 ms、全球 |
| **Cloud Tasks** | 希望显式控制向 HTTP/App Engine 端点执行任务 | 任务队列、速率限制、显式调用、区域级 |
| **Dataproc** | 已有 **Spark/Hadoop** 作业，希望不重写直接迁移 | Hadoop、Spark、迁移现有集群、可抢占实例、90 秒 |
| **Dataflow** | 新建流水线，**流式和批处理**使用同一份代码，serverless | Apache Beam、流式处理、ETL、实时、无需管理集群 |
| **Dataprep** | **可视化**清理数据，无需代码 | Trifacta、准备、清理、数据整理（wrangling） |
| **Composer** | 编排服务之间存在依赖关系的工作流 | Airflow、DAG、工作流、调度流水线 |
| **Datalab / Workbench** | 使用 notebook 进行交互式探索 | notebook、Python、SQL |

“以最小改动迁移本地 Hadoop/Spark” → **Dataproc**。“用单一模型处理流式和批处理数据，无需管理基础设施” → **Dataflow**。“编排存在依赖关系的多个作业” → **Composer**。“解耦生产者和消费者” → **Pub/Sub**；“由我决定每个任务何时以及如何执行” → **Cloud Tasks**。

### 自测

**你在本地 Hadoop 集群上有数百个 Spark 作业，希望以最小的工作量迁移，并通过关闭闲置集群来节省费用。你选择哪个服务？**

**Dataproc**：托管的 Spark/Hadoop，无需重写项目，集群约 90 秒即可启动，不用时可关闭；支持可抢占实例。
**你需要一个流水线，实时处理 IoT 传感器事件，并用同样的逻辑重新处理历史数据。架构是什么？**

设备 → **Pub/Sub** → **Dataflow**（Apache Beam 允许流式和批处理使用同一份代码）→ BigQuery/Bigtable。
**应用需要向 HTTP 端点发送任务，并由发送方控制节奏和重试。选 Pub/Sub 还是 Cloud Tasks？**

**Cloud Tasks**：显式调用；发布者完全控制执行。Pub/Sub 是隐式调用。
**一个不会编程的分析师团队需要在将 Cloud Storage 中的 CSV 文件加载到 BigQuery 之前对其进行清理。你会使用什么？**

**Dataprep**（Trifacta）：可视化准备，serverless；要求数据位于 Cloud Storage 存储桶中，并与 BigQuery 集成。

10

## 代码仓库与 CI/CD

从提交到容器部署：Source Repositories、Cloud Build、Artifact Registry 和 Container Registry（另有 Cloud Deploy 作为扩展）。

### Google Cloud 中的 CI/CD 流程

**1\. 代码仓库**推送 / 代码变更

**2\. 触发器**Cloud Build 检测到事件

**3\. Cloud Build**测试 + 构建容器

**4\. Artifact Registry**存储镜像

**5\. 部署**GKE / Cloud Run / GCE / GAE (Cloud Deploy)

*典型流水线：代码变更 → 触发器 → 构建/测试 → 镜像存入 Artifact Registry → Binary Authorization 政策 → 运行环境。*

### 📁 Cloud Source Repositories

托管在 GCP 中的**完整私有 Git 仓库**，用于带版本控制的协作开发。使用**相同的 Git 命令**和 **Cloud Storage 权限**。可以在同一项目中创建多个仓库，并**关联现有的 GitHub 或 BitBucket 仓库**。

**Cloud Source Repositories 已停止销售（End of Sale）**：不向新客户提供（已宣布未来关停，至少提前 1 年通知）。替代方案：**Secure Source Manager**，或通过 Developer Connect / Cloud Build repositories 使用 GitHub/GitLab/Bitbucket。

### 🏗️ Cloud Build

**无服务器**的 CI/CD 平台。在 Google Cloud 上执行构建：从多个仓库或 Cloud Storage 空间导入源代码，按规范执行构建，并生成 **Docker 容器或 Java 归档文件**等制品。

#### 构建的生命周期

**准备**应用代码及所有必需内容

**配置**YAML 或 JSON 配置文件，包含给 Cloud Build 的指令

**提交**将构建提交到 Cloud Build

**执行**Cloud Build 按配置执行

**发布**如有需要，将制品推送到 Artifact Registry

#### Cloud Build Triggers（触发器）

实现 **CI/CD 自动化**。监听传入事件（例如仓库中的新提交/commit）并自动运行构建；仓库或源代码发生变更时同样如此。

**触发器**：代码/仓库变更 → 触发操作 → **测试代码、构建容器并将其存储**到镜像仓库（原文为 Container Registry；现为 Artifact Registry）。

### 📦 Artifact Registry

用于存储和管理**软件包和 Docker 容器镜像**的统一位置。

#### 集成

-   Google Cloud CI/CD 服务或现有工具
-   存储 Cloud Build 的制品
-   部署到 GKE、Cloud Run、GCE 和 App Engine Flexible

#### 安全

-   IAM：一致的凭据和访问控制
-   保护软件供应链
-   Container Analysis：元数据和漏洞
-   Binary Authorization：部署政策
-   借助 VPC Service Controls 构建安全边界

#### 组织

-   在单个 GCP 项目中创建多个区域级仓库
-   同时存储部署和构建中使用的可信依赖项

与 Cloud Build 及其他 CI/CD 系统集成。**扩展了 Container Registry 的功能，是 Google Cloud 推荐使用的容器注册表**。

### 🗂️ Container Registry

私有容器镜像注册表，支持 **Docker Image Manifest V2 和 OCI** 格式。提供 Artifact Registry 功能的**子集**。

原文说明（2023 年 2 月 21 日）：该服务当时仍可用，并兼容 Google Enterprise API；新功能仅在 Artifact Registry 中提供，且只会收到关键安全修复。建议查阅迁移文档。

**Container Registry 已弃用**：2023 年 5 月 15 日起弃用，并自 **2025 年 3 月 18 日**起关闭写入。替代方案：**Artifact Registry**。在当前考试中，凡涉及镜像注册表的答案 → Artifact Registry。

### 🚀 扩展：Cloud Deploy

扩展 **Cloud Deploy** 是面向 GKE、Cloud Run 及其他目标的托管**持续交付（CD）**服务：定义带阶段（dev → test → 生产）、晋升和审批的_交付流水线_，并支持 canary 等策略。Cloud Build 负责 **C**I；Cloud Deploy 负责 **C**D。Binary Authorization 可在部署时强制执行政策（见第 13 章）。

### 何时使用什么

| 需求 | 服务 |
| --- | --- |
| GCP 中的私有 Git 仓库（历史产品；End of Sale） | Cloud Source Repositories → 替代方案 Secure Source Manager / GitHub |
| 提交时自动编译、测试并构建镜像 | Cloud Build + Triggers |
| 存储 Docker 镜像和软件包（Maven、npm 等），支持 IAM 和扫描 | Artifact Registry |
| 通过审批在各环境之间晋升发布版本 | Cloud Deploy 扩展 |
| 阻止未签名/未获批准的镜像 | Binary Authorization |

“推送时自动化测试和构建” → **Cloud Build trigger**。“推荐的容器注册表” → **Artifact Registry**（而非 Container Registry）。“只部署经过验证的镜像” → **Binary Authorization**。“serverless CI/CD 服务” → Cloud Build。

### 自测

**你希望每次提交到主分支时都运行测试、构建镜像并保存。你需要配置什么？**

在代码仓库上配置一个带 YAML/JSON 配置文件的 **Cloud Build trigger**；生成的镜像发布到 **Artifact Registry**。
**你的公司一直使用 Container Registry，现在必须遵循 Google 当前的建议。你该怎么做？**

迁移到 **Artifact Registry**：它是推荐的注册表，扩展了 Container Registry，并支持 IAM、Container Analysis、Binary Authorization 和 VPC Service Controls。
**代码已经在 GitHub 上。为了使用 Cloud Build，需要把它迁移到 Cloud Source Repositories 吗？**

不需要：Cloud Build 可以从多个仓库导入代码，而且 Cloud Source Repositories 允许关联 GitHub/BitBucket。此外 CSR 已处于 End of Sale。
**哪个服务可以阻止未经过 CI 流水线的镜像部署到 GKE？**

**Binary Authorization**：应用一项政策，根据证明（attestation）/政策允许或阻止部署。

11

## AI/ML 与 API

面向数据科学家和开发者的 AI 产品，以及使用 Cloud Endpoints 的 API 管理。扩展内容补充了 Vertex AI、Gemini 和 Apigee。

### Google Cloud 中提供的 AI 产品

🔬

#### 面向数据科学家的 AI

-   **Vertex AI** / **Explainable AI**
-   **Vertex AI Workbench**

🧑‍💻

#### 面向开发者的 AI

-   AutoML
-   Cloud API (Reference)
-   Cloud Natural Language
-   Dialogflow
-   Vision AI

### 🔍 Explainable AI

用于**解释和理解机器学习模型**的工具和框架。帮助理解模型在**回归和分类**任务中的结果。

### 👁️ Vision AI

使用 **AutoML Vision** 从图像中提取有价值的信息，或使用 **Vision API 预训练模型**检测情绪、识别文字等。

### 🔌 Google Cloud 中的 API

-   Google API 采用**版本控制方案**，以避免破坏性变更（breaking changes）。
-   接口必须提供**主版本号**。如果 API 引入了破坏性变更，必须**提升其版本**，以免代码突然失效。
-   新的主版本**不得依赖同一 API 的旧主版本**。一个 API 可以依赖其他 API；**稳定**版本只能依赖其他 API 的**稳定**版本。

### 🛡️ Cloud Endpoints

API 管理系统，使用 Google 自家 API 所用的同一基础设施，帮助**保护、监控、分析并设置配额**。部署 API 后，可使用 **Cloud Endpoints Portal** 创建开发者门户。

**客户端**应用 / 开发者

**Cloud Endpoints**身份验证 · 配额 · 监控

**你的 API**托管的后端

根据 API 的托管位置和通信协议，有三种选择：

#### 适用于 OpenAPI 的 Cloud Endpoints

使用 OpenAPI 描述的 REST API（原文写成“OpenAI”，属于笔误）。

#### 适用于 gRPC 的 Cloud Endpoints

使用 gRPC 协议的 API。

#### 适用于 App Engine 标准环境的 Cloud Endpoints

托管在 App Engine standard 上的 API。

### ✨ 扩展：Vertex AI、Gemini 和 Apigee

扩展

#### Vertex AI

统一的 ML/AI 平台：训练、AutoML、模型部署、Workbench、Explainable AI 和 Model Garden。

扩展

#### Gemini

Google 的生成式模型系列，可通过 Vertex AI 用于文本、图像和多模态（生成式 AI）。

扩展

#### Apigee

企业级 API 管理（门户、变现、高级政策、分析）。Cloud Endpoints 是保护和度量自有 API 的轻量选项。

扩展 这是考试的通用知识，并非摘自原始文档：如果题干提到**托管的生成式 AI** → Vertex AI/Gemini；提到**带变现和企业门户的 API 管理** → Apigee。

### 何时使用什么

| 需求 | 产品 |
| --- | --- |
| 理解模型为何给出某个预测 | Explainable AI |
| 检测图像中的物体、文字或情绪 | Vision AI（预训练的 Vision API，或使用自有数据的 AutoML Vision） |
| 聊天机器人/对话式代理 | Dialogflow |
| 文本分析、情感、实体 | Cloud Natural Language |
| 没有 ML 经验也能训练模型 | AutoML |
| 对你的 API 进行身份验证、应用配额并监控（OpenAPI/gRPC/GAE） | Cloud Endpoints |
| 带门户、变现和高级分析的企业级 API 计划 | Apigee 扩展 |

“黑盒模型，监管机构要求说明决策依据” → **Explainable AI**。“保护并限制 GKE/GAE 上自有 API 的使用” → **Cloud Endpoints**。“修改 API 时避免破坏客户端” → 发布**新的主版本**，且不依赖旧版本。

### 自测

**一家保险公司必须向监管机构说明其分类模型为何拒绝某些申请。你使用什么工具？**

**Explainable AI**：帮助解释和理解回归与分类模型的结果。
**你想在不训练任何模型的情况下检测照片中的文字和情绪。你选择什么？**

**Vision API 的预训练模型**（Vision AI）。只有在需要用自己的图像训练模型时，才使用 AutoML Vision。
**你想保护、监控并为托管在 GKE 上的 gRPC API 设置配额。使用哪个服务？**

**适用于 gRPC 的 Cloud Endpoints**；还支持开发者门户。
**你要对公共 API 引入不兼容的变更。如何避免客户端出错？**

发布**新的主版本**（旧版本继续运行）。新版本不得依赖旧版本，稳定版本只能依赖其他 API 的稳定版本。

12

## 部署与测试策略

如何以最低风险发布新版本（recreate、rolling、blue/green），以及如何用真实用户进行测试（canary、A/B、shadow）。

### 软件部署策略

♻️

#### Recreate（重建）

终止应用的当前版本，然后启动新版本。

🔄

#### Rolling update（滚动更新）

通过**逐步**发布新版本来替换当前版本。

🔵🟢

#### Blue-Green（蓝绿）

让新版本与当前版本**并行**运行。完成必要测试后，**将流量切换**到新版本。

*Recreate = 停机；Rolling = 逐步；Blue/Green = 两套环境并切换流量。*

### 应用测试策略

🐤

#### Canary

将新版本**部分**发布给**一部分用户**，以对照基准实现评估其性能。

🧪

#### A/B

将新版本发布给**由特定条件定义**的一部分用户（例如地理位置），以验证某个理论或假设。

👥

#### Shadow（并行）

通过**复制当前版本的流量**来测试新版本，**不影响**用户请求。

*Canary 让一小部分真实用户接触新版本。Shadow 不影响任何人：只是复制流量。*

### 对比

| 策略 | 类型 | 用户风险 | 回滚 | 资源成本 |
| --- | --- | --- | --- | --- |
| Recreate | 部署 | 高（有停机） | 重新部署旧版本 | 低 |
| Rolling update | 部署 | 中（多版本共存） | 逐步/较慢 | 低-中 |
| Blue-Green | 部署 | 低 | 即时（切换流量） | 高（双环境） |
| Canary | 测试 | 低（部分用户） | 撤下 canary | 中 |
| A/B | 测试 | 按条件控制 | 撤下该变体 | 中 |
| Shadow | 测试 | 无（不响应） | 不适用 | 中-高（负载翻倍） |

扩展 在 GCP 中可以这样实现：**MIG**（滚动更新）、**App Engine/Cloud Run**（按版本/修订版拆分流量）、**GKE**（Deployments）和 **Cloud Deploy**（托管的 canary/blue-green）。

“零停机并可即时回滚” → **blue/green**。“用一小部分真实用户测试” → **canary**。“用真实负载测试且不影响用户” → **shadow**。“按细分群体（地理位置）验证假设” → **A/B**。“可以接受停止应用” → recreate。

### 自测

**一家公司想用真实生产负载验证新版本，且不让任何用户收到它的响应。应选哪种策略？**

**Shadow test**：将当前版本的流量复制到新版本，不影响用户请求。
**新版本一旦失败，你需要能立即回退，并且可以接受暂时将基础设施成本翻倍。你选择什么？**

**Blue-Green**：两个版本共存，切换只是流量的转换（回滚就是回到之前的环境）。
**你想把新版本发布给 5 % 的用户，并在扩大范围前将其性能与当前版本比较。这叫什么？**

**Canary test**：面向一部分用户的部分发布，并与基准实现对比。
**市场部门想只针对某个国家的用户验证一个假设。用哪种测试？**

**A/B test**：由特定条件（如地理位置）定义的用户子集。

13

## 附录、SRE 与最佳实践

术语表、Cloud Shell 命令、签名 URL、Filestore、Cloud Service Mesh、Binary Authorization、Recommender、Golden Signals 以及 SLI/SLO/SLA。

### 概念与缩略语

| 术语 | 含义 |
| --- | --- |
| **PCI DSS** | Payment Card Industry Data Security Standard：支付卡行业数据安全标准，由主要银行卡公司组成的委员会制定。 |
| **HIPAA** | 美国联邦法规标准系列，规定了受保护健康信息的使用与披露。 |
| **OAuth 2.0** | 业界标准的委托授权协议，使第三方能够调用 API 或其他服务。 |
| **DLP** | Data Loss Prevention：数据清理/脱敏（data sanitization）→ _de-identify the data with Cloud Data Loss Prevention API_。 |
| **Sustained Use Discounts** | 持续使用折扣。 |
| **Committed Use Discounts** | 承诺使用折扣。 |
| **Post Mortem** | 用于了解哪里出了问题或可能出问题的分析。始终包含日志分析。 |
| **COTS** | Commercial Off-The-Shelf：用于在某个方案上**自建还是购买**之间做决策的调研。 |
| **ETL** | Extract, Transform and Load：整合来自多个来源的数据，通常用于构建数据仓库：从源头提取，转换为可存储的格式，再加载到 data warehouse 或其他系统。 |
| **ACPI** | Advanced Configuration and Power Interface：控制 BIOS 运行并提供高级管理和节能的标准。 |
| **CSP** | Cloud Services Platform：部署公有云、私有云，或按需提供云计算要素的公司，有助于降低成本。 |
| **BGP** | Border Gateway Protocol（边界网关协议）。 |
| **URL 映射** | \= URL Map。 |
| **NEG** | Network Endpoint Group（网络端点组）：用于指定一组端点或后端服务的配置对象。典型场景：容器化服务的部署；将流量细粒度地分发到后端实例上的应用；部分负载均衡器和 **Traffic Director** 的后端。更多信息：[cloud.google.com/load-balancing/docs/negs](https://cloud.google.com/load-balancing/docs/negs)。 |

### 纵向扩展与横向扩展

⬆️

#### 纵向（向上）

换用更强大的硬件：更多存储、内存、处理器等。

↔️

#### 横向

将多台服务器或节点组合成一个整体协同工作（集群）；负载被分摊。性能受影响时就增加节点。需要一台主服务器/master 来管理集群；其余为从属节点或 worker。

### 🧯 韧性：混沌工程

为了测试架构的韧性，请在以下情况下**验证并记录每个阶段的行为**：

出现**间歇性错误**

**阻止访问**服务的依赖项

**阻止所有**网络通信

**终止主机**

总之：向系统中引入**“混沌”**，随机终止资源。

### 🖥️ Cloud Shell 命令

若要在 Cloud Shell 中安装工具并使其在所有会话中可用，请将其安装在 `~/bin` 中。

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

### 🔏 在 Cloud Shell 中为 Cloud Storage 签名 URL

为了保护存储桶中的对象，可以对 **URL 进行签名**：

**1**创建服务账号（service account）并生成 JSON 格式的密钥

**2**在 Cloud Storage 中为其分配 **Viewer** 角色

**3**在 Cloud Shell 中运行命令

\# Comando del documento original; -d indica cuánto tiempo estará disponible la URL firmada
gsutil signurl -d <duración> <ubicación\_fichero\_json> gs://<nombre\_bucket>/<objeto>
\# Equivalente con gcloud storage
gcloud storage sign-url --duration=<duración> --private-key-file=<ubicación\_fichero\_json> gs://<nombre\_bucket>/<objeto>

`gsutil` 属于旧版工具：建议使用 **gcloud storage**，且在 2027 年 3 月之后，gsutil 将不再包含在 gcloud CLI 中（仅提供 PyPI 版本）。`signurl` 的对应命令是 `gcloud storage sign-url`（时长和密钥选项因 gcloud 版本而异；请查看 `--help`）。

### 🗄️ 在 GCE 实例中挂载 Filestore 实例

通过 Filestore 实例，可以让 Linux 服务器访问文件服务器。之前需要先安装 NFS 工具：

\# Instalar el cliente NFS
sudo apt-get install nfs-common
\# Montar la instancia de Filestore
sudo mount <punto\_activación> <directorio\_montaje>

### 🕸️ Anthos Service Mesh → Cloud Service Mesh

**基于 Istio 的全托管**服务网格。其在 Google Cloud 中的页面提供指标、图表和曲线来观察行为：监控服务的整体状态，或深入某个服务以设定 **SLO** 或排查问题。

Anthos 已更名为 **GKE Enterprise**；其功能已并入标准 GKE 或作为独立产品提供（Config Sync、Policy Controller、Cloud Service Mesh、Google Distributed Cloud）。请使用 **Cloud Service Mesh** 这一术语来指代“Anthos Service Mesh”。

### 🔐 Binary Authorization（二进制授权）

面向基于容器的应用的**软件供应链**安全。可以配置一项**政策**，在尝试将镜像部署到受支持的平台时强制执行；根据政策**允许或阻止**部署。文中提到的集成：

-   Artifact Registry / Container Registry
-   Container Analysis
-   Google Cloud Deploy

**测试**测试集群

**预发布阶段**staging

**生产**仅限符合政策的镜像

在基于容器的开发中，镜像可以部署到**一系列集群**中（测试、预发布阶段、更新）。

### 💡 Recommender（推荐器）

提供使用 Google Cloud 资源的**建议和统计信息**的服务。建议**按产品或服务**提供，并基于**启发式方法、机器学习和资源的当前使用情况**生成。示例：**VM 实例调整规模**推荐器，其建议在**创建 24 小时后**出现。

### 🌟 可观测性信号：Four Golden Signals

⏳

#### 延迟（latency）

系统某一部分返回结果所需的时间。直接影响用户体验；变化可能表明出现问题，也可用于衡量改进。

**如何衡量：**页面加载、等待线程的请求数、查询时长（query duration）、首次响应时间以及完成数据返回的时间。

🚗

#### 流量（traffic）

到达系统的请求数量。历史趋势可用于容量规划；在计算基础设施支出时至关重要。

**如何衡量：**HTTP req/s、静态与动态、网络 I/O、并发会话、每秒事务数、每秒重试数、活动请求、读写 IOPS 以及活动连接数。

🧪

#### 饱和度（saturation）

当前需求：服务有多满。关注最受限的资源。

**如何衡量：**内存、线程池、缓存、磁盘和 CPU 的百分比；磁盘和内存配额；可用连接数；系统中的用户数。

🚨

#### 错误（errors）

用于衡量系统故障或其他导致错误或意外结果的事件。可能表明配置或容量问题，或违反 SLO。

**如何衡量：**不正确的响应或内容、HTTP 400/500 状态码、失败的请求、异常、stack traces、health check 失败的服务器以及断开的连接。

当前的可观测性品牌：**Google Cloud Observability**（Cloud Monitoring、带 Log Analytics 的 Cloud Logging、Cloud Trace、Error Reporting、Cloud Profiler、Managed Service for Prometheus、带 OTLP/OpenTelemetry 接收器的 Ops Agent）。

### 📏 服务级别：SLI、SLO、SLA

**SLI**Service Level Indicator：精心挑选的监控指标，用于衡量可靠性的某一方面

**SLO**Service Level Objective：SLI + 可靠性目标。最好符合 **S.M.A.R.T.**

**SLA**Service Level Agreement：对客户关于最长停机时间的承诺，以及违约时会发生什么

-   **S.M.A.R.T.** = Specific, Measurable, Achievable, Relevant, Time-Bound。SLO 应当具体，并基于可衡量、可实现的指标。
-   **SLA**：描述所承诺的最低服务水平，以及违背承诺的后果。

扩展 **错误预算（error budget）** = 100 % − SLO。例如，99.9 % 的 SLO 允许 0.1 % 的不可用时间。只要还有预算，就可以发布变更；预算耗尽后，优先保障可靠性而非新功能。内部 SLO 应比合同约定的 SLA 更严格。

### 何时使用什么

| 场景 | 工具 / 概念 |
| --- | --- |
| 临时共享私有对象 | 签名 URL（带 JSON 的服务账号 + Viewer 角色） |
| 在 Linux VM 之间共享文件系统 | Filestore + `nfs-common` + `mount` |
| 观察、保护和管理微服务之间的流量 | Cloud Service Mesh（原 Anthos Service Mesh；基于 Istio） |
| 阻止未经授权的镜像 | Binary Authorization |
| 降低配置过大的 VM 的成本 | Recommender（调整规模） |
| 对敏感数据脱敏 | Cloud DLP API（de-identify） |
| 验证韧性 | 混沌工程：间歇性故障、阻断、终止主机 |
| 衡量服务健康状况 | Golden Signals；SLI → SLO → SLA |

“可衡量的内部可靠性目标” → **SLO**。“带处罚的合同承诺” → **SLA**。“衡量该方面的指标” → **SLI**。四个 Golden Signals：**延迟、流量、错误、饱和度**。“根据政策允许或阻止镜像部署” → **Binary Authorization**。VM 调整规模的建议在创建 24 小时后出现。

### 自测

**一位外部客户需要在没有 Google 账号的情况下，在 1 小时内下载一个私有文件。怎么做？**

使用**签名 URL**：带 JSON 密钥并在 Cloud Storage 中拥有 Viewer 角色的服务账号，再加上时长参数（`gsutil signurl` 中为 `-d`；现为 `gcloud storage sign-url`）。
**SLO 与 SLA 有何区别？错误预算耗尽时应怎么做？**

SLO 是内部目标（SLI + 目标，S.M.A.R.T.）；SLA 是对客户的承诺及其后果。若错误预算耗尽（SLO %，扩展内容），则暂停变更并优先保障可靠性。
**安全团队要求只有通过流水线的镜像才能部署到 GKE。你使用哪个服务？**

**Binary Authorization**，在部署时应用政策并使用证明（attestation）；与 Artifact Registry、Container Analysis 和 Cloud Deploy 集成。
**四个黄金信号是什么？规划容量时会用哪一个？**

延迟、流量、饱和度和错误。规划容量时使用**流量**的历史趋势（以及最受限资源的饱和度）。
**你想在 Compute Engine 的 Linux VM 上挂载 Filestore 卷。步骤是什么？**

安装 NFS 客户端（`sudo apt-get install nfs-common`），然后运行 `sudo mount <punto_activación> <directorio_montaje>`。

14

## 最终速查表：快速决策

最后冲刺复习：题干关键词 → 推荐服务。

### 关键词 → 服务

| 如果题干说…… | 想到…… | 章节 |
| --- | --- | --- |
| 全球关系型事务、多区域强一致性 | Cloud Spanner | 04 |
| 托管的关系型 MySQL/PostgreSQL/SQL Server，单区域 | Cloud SQL | 04 |
| 时间序列 / IoT、数十亿行、低延迟 | Bigtable | 04 |
| PB 级 SQL 分析 | BigQuery | 04 |
| 内存缓存、会话、排行榜 | Memorystore | 04 |
| 文档、移动/Web 实时 | Firestore | 04 |
| NFS 共享文件 | Filestore | 03 |
| 很少访问的备份，每年一次 | Cloud Storage Archive | 03 |
| 访问模式未知 / 多变 | 启用 Autoclass 的 Cloud Storage | 03 |
| 性能最高的临时磁盘，可丢弃数据 | 本地 SSD | 03 |
| 私有连接、高带宽且延迟稳定的本地 ↔ GCP | Cloud Interconnect（Dedicated/Partner） | 05 |
| 通过互联网的快速加密连接，99.99 % SLA | HA VPN | 05 |
| WAF 规则、DDoS 缓解 | Cloud Armor | 05 |
| 防止托管服务的数据渗漏 | VPC Service Controls | 05 |
| 没有公网 IP 但能访问互联网的 VM | Cloud NAT | 05 |
| 无需管理基础设施的容器、HTTP、可缩容到零 | Cloud Run | 08 |
| 完全掌控 Kubernetes 但无需管理节点 | GKE Autopilot | 07 |
| 容错且低成本的工作负载 | Spot / preemptible VM | 06 |
| 解耦的异步事件、消息摄取 | Pub/Sub | 09 |
| 托管的批处理/流式流水线（Apache Beam） | Dataflow | 09 |
| 迁移现有 Hadoop/Spark | Dataproc | 09 |
| 编排工作流（Airflow） | Cloud Composer | 09 |
| 容器镜像和软件包 | Artifact Registry | 10 |
| 谁在何处何时做了什么 | Cloud Audit Logs | 02 |
| 应用到应用，无需用户密钥 | 服务账号（service account） | 02 |

### 黄金法则

#### 🔐 安全

-   最小权限，优先使用预定义角色而非基本角色。
-   将权限授予组，而不是用户。
-   避免可下载的服务账号密钥。

#### 🧱 可靠性

-   默认多可用区；若 RTO/RPO 有要求，则使用多区域。
-   在 MIG 之后使用临时的无状态实例。
-   先定义 SLI/SLO，再设置告警。

#### 💰 成本

-   按访问模式选择存储类别。
-   容错型工作负载使用 Spot。
-   预算、告警，以及将结算数据导出到 BigQuery。

### 与原始笔记相比的变化

| 笔记 | 现在 |
| --- | --- |
| `gsutil` | `gcloud storage`（2027 年 3 月后 gsutil 将从 gcloud CLI 中移除） |
| Deployment Manager | Infrastructure Manager（Terraform）；DM 自 2026 年 4 月 1 日起不再支持，并将于 2027 年 6 月 30 日关停 |
| Container Registry | Artifact Registry |
| Cloud Debugger | 已于 2023 年 5 月 31 日关停 |
| Cloud Source Repositories | End of Sale；请使用 Secure Source Manager 或外部 Git |
| Cloud Functions | Cloud Run functions（2024 年 8 月） |
| Anthos | GKE Enterprise / Cloud Service Mesh |
| Stackdriver / Cloud Operations | Google Cloud Observability |
| pd-extreme、pd-ssd…… | Hyperdisk（Balanced、Extreme、Throughput、ML、Balanced HA） |

### 速查术语表

#### RTO

恢复服务可容忍的最长时间。

#### RPO

可容忍的最大数据丢失量，以时间衡量。

#### SLI / SLO / SLA

所测指标 / 内部目标 / 合同承诺。

#### IOPS

每秒读/写操作数。

#### IaC

基础设施即代码（Terraform、Infra Manager）。

#### CMEK

由客户管理的加密密钥（Cloud KMS）。

### 最终自测

**一个应用需要在欧洲和美国之间实现一致的 SQL 事务，并且读取延迟低。用哪种数据库？**

多区域配置的 **Cloud Spanner**：它是关系型的，具备全球强一致性。Cloud SQL 无法跨区域扩展写入。
**你想为访问不可预测的数据降低成本，而不用管理生命周期规则。**

在存储桶上启用 **Autoclass**：根据访问情况在各类别之间移动对象，并避免这些对象产生检索费用和提前删除费用。
**审计人员想知道是谁删除了一台 VM。你查询什么？**

Cloud Logging 中的 **Cloud Audit Logs 管理员活动日志**（始终启用）。
**你的本地应用需要到 GCP 的稳定 10 Gbps 带宽。**

**Dedicated Interconnect**（如果你不在 Google 的托管机房，则用 Partner Interconnect）。VPN 无法保证这样的带宽。
**你要迁移一条使用 Container Registry 和 Deployment Manager 的部署流水线。用什么替代？**

镜像使用 **Artifact Registry**，基础设施即代码使用 **Infrastructure Manager**（Terraform）。

### 资料来源与后续步骤

-   [PCA 考试官方指南](https://cloud.google.com/learn/certification/guides/professional-cloud-architect)
-   [Google Cloud Well-Architected Framework](https://cloud.google.com/architecture/framework)
-   [Deployment Manager 弃用公告](https://docs.cloud.google.com/deployment-manager/docs/deprecations)
-   [Autoclass](https://docs.cloud.google.com/storage/docs/autoclass) · [Hyperdisk](https://docs.cloud.google.com/compute/docs/disks/hyperdisks) · [gsutil → gcloud storage](https://docs.cloud.google.com/storage/docs/gsutil-transition-to-gcloud)
