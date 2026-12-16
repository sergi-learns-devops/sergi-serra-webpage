# 可视化指南 · Google Cloud Professional Cloud Network Engineer

PROFESSIONAL CLOUD NETWORK ENGINEER

# 可视化指南 · Google Cloud Professional Cloud Network Engineer

Google Cloud 网络知识大纲的可视化最新总结，基于你的笔记整理，并与官方文档核对。每章末尾都附有网络工程场景题。

**2 小时**时长

**50–60**道单选 / 多选题

**200 USD**报名费

**EN · JA**考试语言

00

## 关于考试及本指南的使用方法

PCNE 考查什么、各部分占比如何，以及每一章如何对应。

数据已与[认证官方页面](https://cloud.google.com/learn/certification/guides/cloud-network-engineer)核对：英文**新版考试**自 **2026 年 4 月 24 日**起生效（已重新调整结构，重复内容更少）。你的原始笔记中没有这一部分。

### 考试考查什么

Professional Cloud Network Engineer 负责设计、实施和管理 Google Cloud 的网络基础设施：高可用、可扩展、有弹性且安全的架构。需要精通 VPC、路由、负载均衡、Cloud NAT 和 Cloud DNS；使用 Cloud Interconnect 和 Cloud VPN 的混合云与多云连接；使用 Google Cloud Observability 和 Network Intelligence Center 进行诊断；以及网络安全（Cloud NGFW、VPC 防火墙、Secure Web Proxy、VPC Service Controls 和 Cloud Armor）。

📐

#### 1\. 设计和规划 VPC 网络

拓扑、地址规划、路由、Shared VPC、peering。~21 %（官方）

🧱

#### 2\. 实施 VPC 网络

子网、路由、防火墙、私有服务访问。

🧩

#### 3\. 托管网络服务

Cloud DNS、负载均衡、CDN、NAT。

🔗

#### 4\. 混合云与多云互联

Interconnect、VPN、Cloud Router、NCC。

📡

#### 5\. 管理、监控和排查问题

Network Intelligence Center、日志、指标。

🛡️

#### 6\. 网络安全

Cloud NGFW、VPC-SC、Cloud Armor、Secure Web Proxy。

官方指南中只确认了第 1 部分的占比（约 21 %）。非官方来源显示其余五部分大约为 20 / 16 / 16 / 14 / 13 %；仅供参考，请以现行指南的分配为准。

### 实用信息

| 项目 | 详情 |
| --- | --- |
| 时长 / 形式 | 2 小时 · 50–60 道单选和多选题 |
| 语言 | 英语和日语 |
| 费用 | 200 USD（如适用，另加税费） |
| 建议经验 | 3 年以上行业经验，其中至少 1 年设计和管理 Google Cloud 解决方案的经验 |
| 考试方式 | 在线远程监考或前往考试中心 |
| 先决条件 | 无 |

### 指南地图

**01 VPC**路由、PSA、无服务器访问

**02 DNS**区域、转发、peering

**03 负载均衡**类型、亲和性、NEG

**04 混合云**Interconnect、VPN、BGP

**05 安全**NGFW、VPC-SC、Armor

**06 服务**CDN、NAT、NCC、层级

**07 运维**NIC、监控

**08 GKE**集群网络

**09 附录**术语表、健康检查

**10 速查表**快速决策

### 如何阅读提示框

考试中的典型规则或陷阱。

相对于原始笔记的变化（已通过官方文档核实）。

帮助记忆或决策的捷径。

常见错误或重要限制。

upd 表示相对于原文档扩充或更正的内容。标为“扩展”的内容来自通用知识，尚未与官方文档核对；采信前请先确认。

01

## Cloud VPC、路由与私有访问

VPC 是整个 PNE 考试的基础：子网、路由、网络日志、数据包镜像，以及不经过互联网访问服务的四种方式（PGA、PSC、PSA 和 Serverless VPC Access）。

**本章已应用的原文更正：**使用长破折号的 flag（`–region`、`–prefix-length`）已改写为 `--region` 和 `--prefix-length`；已更正笔误（“trasnsferencia”、“pro múltiples”、“sientan para la cuota” → “cuentan para la cuota”），并补上了“子网路由……仅适用于 Apigee、Cloud SQL 和 Cloud TPU 等生产者”一句中缺失的动词。其余数据保持原样。

### Professional Cloud Network Engineer 的角色

🛠️

#### 职责

-   在 Google Cloud 中实施和管理网络架构。
-   在网络或云团队中工作，与设计基础设施的架构师协作。
-   通过 CLI 或控制台确保实施到位。

🎯

#### 经验

-   至少 1 年 Google Cloud 经验。
-   具备以下方面的实施经验：VPC、混合连接、网络服务、应用与容器网络，以及网络安全。

🧱

#### 为何重要

网络资源是 GCP 中其他所有资源正常运行的关键。这个主题很复杂，但部署起来很容易。

### GCP 数据一览

🌍

#### 34 个区域

📍

#### 101 个可用区

⚡

#### 147 个边缘网络节点

🗺️

#### +200 个国家和地区

这些是 Google 自己在 Gmail、Maps 等产品中使用的云计算服务。GCP 的所有服务都提供符合支付卡数据保护标准 **PCI DSS** 的工具。来源：2022 年 6 月 14 日

这些数字（34 个区域、101 个可用区、147 个 PoP）截至 2022 年 6 月，会随时间增长，未重新核实。考试不需要背诵：重点是 **VPC 网络是全局的**，而**子网是区域性的**。

### Cloud VPC — Virtual Private Cloud

物理网络的虚拟版本，通过 **Andromeda** 在 Google 的生产网络内部实现。为 GCE、GKE 等资源提供连接。一个项目可以包含多个 VPC 网络。新项目会自带一个 `default` 网络，每个区域一个子网；新区域会自动添加。

*VPC 是全局的，子网是区域性的，子网路由在整个 VPC 内本地生效。*

#### 网络模式

| 模式 | 工作方式 | 适用场景 |
| --- | --- | --- |
| **自动** | 在每个区域创建一个子网；IPv4 范围来自固定的预定义集合。**不支持 IPv6。** | 测试和简单的隔离网络。 |
| **自定义（custom）** | 不创建子网：完全控制子网和范围。你选择区域、范围和栈类型（**IPv4、IPv6 或双栈**）。默认不创建防火墙规则，但会创建子网路由和访问互联网的出站路由。 | 生产环境推荐：避免范围重叠（_overlapping_）。 |

-   **默认 MTU：1460 字节。**
-   可以从**自动转换为自定义**；转换是**单向**的（不存在 custom → auto）。
-   转换后，请检查引用自动模式所建子网的 API 调用和 `gcloud` 命令是否为_隐式_引用：它们必须显式指向该子网（例如手动编辑的 Cloud Deployment Manager 模板）。

题干出现“控制 IP 范围 / 避免重叠 / IPv6”→ **自定义模式 VPC**。“改回自动模式”→ **不可能**。建立 peering 或 VPN 的网络不能有重叠的范围。

### GCP 中的子网

📐

#### 基本规则

-   每个子网控制其实例的 IP 范围。
-   它们是**区域性资源**：一个子网，一个区域。
-   同一 VPC 的子网之间互相连通。
-   主范围或辅助范围的最小大小：**8 个 IP (/29)**。
-   有效的 IPv4 范围（RFC 1918）：`10.0.0.0/8`、`172.16.0.0/12`、`192.168.0.0/16`。

🚫

#### 每个子网有 4 个 IP 不可用

GCP 使用主范围的**前两个**和**后两个**地址。

示例：/29 = 8 个 IP → 只有 **4 个可用**。

-   **高可用：**在**另一个区域**创建第二个子网，这样主区域故障时应用仍可用。
-   **Compute Engine 实例：**网络/子网只能在**创建实例之前**指定；之后不能添加或删除子网，只能_更改_。

#### 扩展子网范围

新前缀必须比原前缀**更小**（范围更大）；只能扩大，不能缩小。

\# Ampliar rango de la subred (ej. /24 -> /20)
gcloud compute networks subnets expand-ip-range <my-subnet> --region=<region> --prefix-length=X

对于**自动模式**创建的子网，最多可扩展到的最宽前缀是 **/16**。如果需要更多，请将网络转换为自定义模式。

### GCP 中的路由

定义实例的流量前往 VPC 内部或外部目标时经过的路径。一条路由 = **一个 CIDR 目标前缀 + 唯一一个下一跳**（_next hop_）。路由表在 **VPC 级别**定义；每个实例都有一个了解适用路由的控制器，从 VM 发出的数据包会按路由顺序发往适用路由的下一跳。

#### 路由类型

| 类型 | 目标 | 下一跳 | 说明 |
| --- | --- | --- | --- |
| 系统 访问互联网 | `0.0.0.0/0` (IPv4)、`::/0` (IPv6) | `default-internet-gateway` | 适用于整个 VPC；可以**删除或替换**。 |
| 系统 子网 | 子网范围 | VPC 网络本身（转发到 VM 和内部负载均衡器） | GCP 在子网生命周期内创建、更新和删除它。对整个 VPC 本地生效的路由。 |
| 自定义 静态 | 支持多个目标 | 默认网关、实例、实例的 IP、VPN 隧道或内部直通（passthrough）网络负载均衡器 | 由管理员创建。 |
| 自定义 动态 | 与子网路由和静态路由不冲突的目标 | Cloud Router 上某个 BGP 会话的对端 | 根据 Cloud Router 学到的内容自动添加和删除。 |
| Peering 子网路由 | 通过 VPC Peering 连接的另一个 VPC 中某个子网的范围 | 对等 VPC 中的下一跳 | 子网交换。 |
| Peering 静态/动态 | 对等 VPC 中的静态或动态路由 | 对等 VPC 中的下一跳 | 自定义路由交换（需要导入/导出）。 |

**扩展：**当多条路由匹配时，GCP 按路由顺序处理：首先是**最长前缀匹配**（更具体），长度相同时取**优先级数值更小**者（默认 1000）。子网路由始终优先于与之重叠的自定义路由。

“没有外部 IP 的 VM 无法访问互联网”→ 缺少默认路由、Cloud NAT 或外部 IP。“带某个标记的实例必须经由一台设备出站”→ **静态路由**，_next hop_ 为实例并带网络标记。

### VPC Flow Logs

记录 VM（包括 GKE 节点）收发的网络流的**样本**（据原文约**每 10 个数据包取 1 个**）。用途：监控网络、检测入侵、实时安全分析以及优化费用。

✅

#### 特性

-   属于 **Andromeda** 的一部分。
-   在**子网级别**启用；不会增加延迟，也不会影响性能。
-   仅支持 **TCP 和 UDP** 协议（据原文）。
-   仅适用于 VPC 网络，**不适用于旧版网络**。
-   实时导出：配合 Pub/Sub，可通过流式 API 进行分析。
-   支持过滤器和具有多个网络接口的 VM。
-   同一 GKE 节点上的 pod 之间：需启用集群的_节点内可见性_。

🔥

#### 与防火墙的交互

-   **出站（egress）：**在 egress 规则**之前**采样 → 即使被某条规则拒绝也会出现。
-   **入站（ingress）：**在 ingress 规则**之后**采样 → 如果被拒绝，则**不会出现**。

**源 VM**egress

**Flow Log**在出站防火墙之前采样

**出站防火墙**可能拒绝

**入站防火墙**可能拒绝

**Flow Log**在入站防火墙之后采样

**目标 VM**

可在 **Cloud Logging** 中查看（在 Compute Engine 下按 `vpc_flows` 条目筛选，见 _Log Name_），并可导出到 Cloud Logging 支持导出的任何目标。

“我想知道防火墙正在拦截哪些**入站**流量”→ Flow Logs **不会**显示；请使用 **Firewall Rules Logging**。“发现正在外泄数据的主机”→ Flow Logs。

### Firewall Rules Logging

防火墙规则按配置允许或拒绝进出 VM 的连接；它们**始终处于启用状态**，无论实例的配置、操作系统或是否已启动，都会保护实例。日志可用于审计、验证和分析规则的效果。

-   创建规则时**默认禁用**；可能产生大量日志并**增加 Cloud Logging 的费用**。
-   **隐式规则**没有日志，也无法启用。想查看被拦截的流量：创建一条启用日志的**拒绝规则，其优先级低于其他规则（数字更大）**，紧挨在隐式规则之前，以便获得_命中记录_。
-   仅支持 **TCP 和 UDP** 连接；其他协议请使用 **Packet Mirroring**。
-   旧版网络不支持。

Google 现行指南推荐使用 **Cloud NGFW**（防火墙政策：分层、全局/区域网络政策），而不是传统的 VPC 防火墙规则。按规则记录日志的概念保持不变；将在安全章节中展开。

### 数据包镜像（Packet Mirroring）

克隆 VPC 中所选实例的流量，并转发到收集器进行分析。捕获**全部流量**，包括**负载和报头**；可限定为 ingress、egress 或两者。

镜像发生在 **VM 上，而不是网络中**：会消耗被镜像 VM 的**额外带宽**。

*镜像政策定义源和目标（collector）。*

#### 所需资源

-   指定源和目标的 **Packet Mirroring 政策**。
-   **被镜像的源：**按**子网、网络标记（network tags）或实例名称**选定的 Compute Engine VM。（原文问“它等同于防火墙规则吗？”：**不是**；它只选择要复制哪些流量，不允许也不拒绝任何内容。）
-   **收集器实例**（_collector instances_）：位于**内部负载均衡器**后面的实例组。
-   内部 TCP/UDP/SSL 网络负载均衡器（据原文；现在为：**内部直通 Network Load Balancer**）。

更多信息：[Packet Mirroring（文档）](https://cloud.google.com/vpc/docs/packet-mirroring?hl=es-419)

### Private Google Access (PGA)

允许**仅有内部 IP** 的 VM 通过 Google 生产基础设施访问 Google API 和服务的外部 IP。除非你通过外部连接接入 Google Cloud，否则不会经过公共互联网。它还允许访问 **App Engine** 的外部 IP，包括基于 App Engine 的第三方服务。

-   实例使用默认路由（`0.0.0.0/0`）向 Google API 发送流量。
-   如果将其**停用**，VM 只能在 VPC 内部发送流量。
-   对有外部 IP 的实例**没有影响**。
-   **面向本地主机的 PGA：**通过 Cloud VPN 或 Cloud Interconnect 从本地环境访问 Google API。

#### 要求

📋

#### 必需项

-   在 VPC 中**按子网级别**启用 PGA（旧版网络不支持：它们没有子网）。
-   预先启用将要使用的 Google API（所有 Google Cloud API 和服务均支持）。
-   本地网络通过 **VPN 隧道或 VLAN 连接**与 VPC 相连。
-   本地网络需要有指向 `private.googleapis.com` 或 `restricted.googleapis.com` 范围的路由。
-   如果使用这些域名，需在 **Cloud DNS** 中创建所需记录，并将其关联到相应 IP。

🔢

#### 如果通过 IPv6 访问

-   实例具有 **/96** 的 IPv6 范围。
-   实例上的软件必须发送源地址为这些 IPv6 地址之一的数据包。
-   可能需要更新条目、路由和防火墙规则。

\# Habilitar Private Google Access en una subred (ampliación: comando equivalente a la opción de consola)
gcloud compute networks subnets update <my-subnet> --region=<region> --enable-private-ip-google-access

`restricted.googleapis.com` (199.36.153.4/30) 仅提供对支持 **VPC Service Controls** 的 API 的访问；`private.googleapis.com` (199.36.153.8/30) 则可访问所有 API。_（扩展内容；这些范围未在 MCP 中核实。）_

### 私有访问选项：PGA、PSC、PSA 和 Serverless VPC Access

🔒

#### Private Service Connect (PSC)

使用内部地址连接到 Google、第三方或你自己的服务。你可以使用内部 IP 来使用、提供或发布服务。

☁️

#### Serverless VPC Access

使用内部地址将无服务器产品连接到 VPC（Cloud Run、App Engine 标准环境、Cloud Functions → VPC 的内部 IPv4）。

🤝

#### Private Services Access (PSA)

通过 **VPC Network Peering**，以内部且直接的方式将 VPC 连接到 Google 和第三方服务。

🌐

#### Private Google Access

没有外部 IP 的 VM 通过默认路由访问 Google API 的公共 IP。

**扩展（原文中没有）：**Serverless VPC Access（连接器）仍然有效，但对于新的 Cloud Run 工作负载，Google 推荐使用 **Direct VPC egress**（无需连接器）；更多表格和限制请参阅“服务”一章。未在 MCP 中核实。

### Private Service Connect (PSC)

让**消费者**从自己的 VPC 私有访问托管服务，也让**生产者**在自己的 VPC 中托管这些服务并通过私有连接提供出去。例如：通过 PSC 访问 Cloud SQL → 你是消费者，Google 是生产者。消费者使用**自己的内部 IP**（专用范围），流量不会离开 Google Cloud。

*单向连接：生产者不能向消费者发起连接。*

#### PSC 支持什么

-   托管在已发布 VPC 中的服务：**由 Google 发布**、**由第三方发布**，或**在组织内部**（消费者和生产者可以是同一家公司的两个不同 VPC）。
-   **Google API**，例如 Cloud Storage 或 BigQuery。

#### 与 HTTP(S) Application Load Balancer 结合使用

-   映射 URL，并选择哪些服务对消费者可用。
-   评估请求并将其路由到正确的 VM 或服务。
-   使用**客户管理的 TLS 证书**。
-   从同一区域内的工作负载连接到 Google API 的**区域端点**，从而启用**传输中数据驻留**。

⭐

#### 总体优势

-   除全局外部 HTTP(S) 负载均衡器外，连接均使用**内部 IP**。
-   流量保持在 **Google 骨干网**内：比互联网更安全、更快。
-   配置简单：范围由你提供的内部范围决定，路由表由平台管理。

🧑‍💻

#### 对消费者而言

-   可扩展性强：支持**数千个消费者**。
-   从自己的 VPC 访问生产者 VPC 中的 VM 和服务。
-   控制用于连接托管服务的内部 IP。
-   无需为所使用服务的后端预留范围：从自己子网中选择 IP。

🏭

#### 对生产者而言

-   可以实现**多租户**（许多消费者 VPC）。
-   可按需扩展到任意数量的 VM，无需向消费者索要更多 IP。
-   不会更改基于消费者子网范围的防火墙规则。

**安全：**消费者 VPC 与生产者 VPC 之间的所有通信都必须由**消费者**发起。生产者不能发起。这种单向连接简化了防火墙配置，并降低了由生产者发起的不必要流量的风险。

#### 注意事项

-   不能在所访问已发布服务所在的**同一个 VPC** 中创建 PSC 端点：仅适用于发布在_另一个_ VPC 中的服务。
-   这些 IP 地址会作为全局内部 IP 地址**计入**项目配额。
-   PSC 端点**无法从 peering 的 VPC 访问**：需要在对等项目中创建 PSC 端点。

#### 服务连接政策（_service connection policy_）

**区域性**资源。其字段：

| 字段 | 指定内容 |
| --- | --- |
| 服务类别（_service class_） | 该政策所针对的托管服务类型。 |
| VPC 网络 | 政策的作用范围。 |
| 子网 | PSC 端点的 IP 地址。 |
| 连接数上限 | 生产者可以在该 VPC 和区域中创建的 PSC 连接数上限。 |

更多信息：[Private Service Connect（文档）](https://cloud.google.com/vpc/docs/private-service-connect?hl=es-419)

### Private Service Access (PSA)

与 PSC 一样，允许使用**内部 IPv4** 访问生产者服务，但连接使用 **VPC Network Peering**；因此到生产者的子网路由**无需导入或导出路由**。没有 PSA 时，子网路由仅适用于 **Apigee、Cloud SQL 和 Cloud TPU** 等生产者。消费者和生产者都必须在各自项目中启用 **Service Networking API**。

*PSA 复用 VPC Network Peering（不可传递）；范围在你的 VPC 中预留。*

#### 注意事项

-   要连接**本地（on-premises）**网络，必须向生产者的 VPC **导出路由**。
-   并非所有 Google 服务都受支持。
-   适用与 **VPC Network Peering 相同的限制和配额**。

**扩展：**peering 不可传递；只有当你导出自定义路由（通过 _custom route export_），且生产者在另一端导入它们时，本地环境才能访问生产者。

### Serverless VPC Access

从无服务器环境（**Cloud Run、App Engine 和 Cloud Functions**）直接连接到 VPC，这样它们就能通过**内部 DNS 和内部 IP 地址**发送请求。

🛡️

#### 优势 1

发往 VPC 的请求**绝不会暴露到互联网**。

⏱️

#### 优势 2

延迟低于经由互联网。

### Cloud IDS — Intrusion Detection System

一项托管服务，帮助检测某些**恶意软件、间谍软件、命令与控制攻击**以及其他基于网络的威胁。其工作方式是创建一个带有**镜像 VM** 的对等互联（peered）网络（Packet Mirroring）。

**当前实际情况：**Cloud IDS（Palo Alto Networks 技术）基于 **Packet Mirroring**，将流量镜像到由 Google 管理的对等网络（南北向和东西向流量）。它只负责**检测和告警**：**不会拦截也不会修复**。如需采取行动，请使用 **Cloud NGFW**（Enterprise 层级：IDPS）。

### 何时用什么

| 需求 / 题干 | 选择 | 原因 |
| --- | --- | --- |
| 没有外部 IP 的 VM 必须调用 Cloud Storage/BigQuery | **Private Google Access**（子网） | 无需互联网即可访问 Google 的外部 IP。 |
| 本地环境必须通过 VPN/Interconnect 调用 Google API | **面向本地主机的 PGA** + DNS `private/restricted.googleapis.com` | 路由和 DNS 指向这些范围。 |
| 使用自有 IP 访问第三方/另一个 VPC 发布的服务 | **Private Service Connect** | 使用内部 IP 的端点，单向，且无重叠。 |
| 通过预留范围的私有 IP 访问 Cloud SQL、Apigee 或 Cloud TPU | **Private Service Access** | 通过 Service Networking 管理的 VPC Network Peering。 |
| Cloud Run / App Engine 标准环境 / Cloud Functions 访问 VPC 中的资源 | **Serverless VPC Access** | 使用内部 IP 和 DNS 的连接器。 |
| 分析数据包负载（IDS、取证） | **Packet Mirroring** | 复制报头和负载。 |
| 查看流、计数并发现模式，无需负载 | **VPC Flow Logs** | 按子网对 TCP/UDP 采样，不影响性能。 |
| 审计哪条防火墙规则允许或拒绝了流量 | **Firewall Rules Logging** | 按规则记录（不适用于隐式规则）。 |
| 检测网络中的恶意软件和 C2 | **Cloud IDS** | 托管式检测（不拦截）。 |

**决策规则：**“仅私有 IP + Google API”→ PGA · “使用自有内部 IP 的第三方服务，由消费者决定 IP”→ PSC · “带预留范围 + peering 的 Cloud SQL”→ PSA · “无服务器访问私有资源”→ Serverless VPC Access · “从 peering 的 VPC 使用 PSC”→ 行不通，需在对等 VPC 中创建端点。

### 自测（PNE 场景）

**新子网中一台没有外部 IP 的 VM 无法与 Cloud Storage 通信。默认路由 0.0.0.0/0 存在。你要检查并启用什么？**

检查**该子网**是否启用了 **Private Google Access**（按子网而非按 VPC 设置），API 是否已启用，以及是否有指向 Google 域名的 DNS/路由。没有 PGA、Cloud NAT 或外部 IP，就无法出站。PGA 不影响有外部 IP 的 VM。
**你想把自动 VPC 转换为 custom，之后又想“以防万一”改回 auto。这可行吗？需要检查什么？**

auto → custom 可行，但是**单向**的：custom → auto **不行**。转换后，检查脚本、模板（如 Deployment Manager）以及隐式引用子网的 `gcloud`/API 调用；它们必须改为显式引用。
**子网 10.0.0.0/24 的地址用完了。你用哪个命令？有什么限制？**

`gcloud compute networks subnets expand-ip-range <subred> --region=<r> --prefix-length=X`，其中 X 小于 24（例如 22）。只能扩大。如果子网由**自动**网络创建，最大为 **/16**。该范围不得与 VPC 或已连接网络中的其他子网重叠。
**安全团队想用第三方 IDS 检查一组 VM 流量的负载。Flow Logs 能满足吗？**

不能：Flow Logs 只保存**采样流的元数据**（TCP/UDP）。请使用 **Packet Mirroring**：政策包含源（子网/标记/实例），收集器位于**内部直通负载均衡器**之后。注意被镜像的 VM 会消耗**额外带宽**。如需托管式检测，可使用 **Cloud IDS**（只告警）。
**某客户想把其 VPC 中的服务发布给其他团队的 300 个 VPC，既不向他们索要 IP 范围，也不向他们开放防火墙规则。选 PSA 还是 PSC？如果其中一个消费者 VPC 与另一个 VPC 建立了 peering，会有什么限制？**

**PSC**：生产者/消费者模型，可扩展到数千个消费者，IP 由消费者选择，连接为单向。限制：PSC 端点**无法从 peering 的 VPC 访问**；对等 VPC 必须创建自己的端点。PSA 则需要 peering 和预留范围，并共用 peering 的配额。
**你想在日志中看到被隐式 ingress 规则拒绝的流量。怎么做？**

隐式规则**不支持日志记录**。创建一条**启用日志**且**优先级数值更大**（优先级更低）的 ingress **deny** 规则，使其捕获本会落入隐式规则的流量。对于 TCP/UDP 以外的协议，请使用 Packet Mirroring。

**未在 MCP 中核实：**VPC Flow Logs 的确切采样率（约每 10 个数据包 1 个）以及仅覆盖 TCP/UDP，均按原文保留；区域/可用区数量（2022 年 6 月）；`private/restricted.googleapis.com` 的范围以及 flag `--enable-private-ip-google-access` 属于通用知识的扩展；Serverless VPC Access 与 Direct VPC egress 的现状同样未经核实。

02

## Cloud DNS

公共和私有区域、DNSSEC、split horizon、转发、服务器政策和 DNS peering：混合云名称解析是 PNE 考试中反复出现的问题。

原文更正：“zoan” → 区域，“DNBS” → DNS，“Activer Directory” → Active Directory；“intercambio de tráfico de DNS” = **DNS peering**；`gcloud dns record-sets import` 的默认导入格式是 YAML 记录（BIND 区域文件格式需用 `--zone-file-format` 启用）。编写者新增的内容标记为 扩展 或 已更新。

### 什么是 Cloud DNS

**全局、有弹性、高性能**的 DNS 服务，以经济高效的方式把你的域名发布到全球 DNS，无需自行管理 DNS 服务器或软件。支持发布区域和记录。

🌍

#### 公共区域

对**公共互联网**可见。Cloud DNS 充当权威服务器。

🔒

#### 私有区域

仅对你指定的**一个或多个 VPC 网络**可见。托管只在你的组织内可见的记录。

### Google Cloud 中的 DNS 生态

🏷️

#### 内部 DNS

自动为 Compute Engine 的 **VM 和内部负载均衡器**创建 DNS 名称。

🔎

#### Cloud DNS

低延迟、高可用的 DNS 区域。公共或私有区域的权威服务器。

🗂️

#### Managed Service for Microsoft AD

经过加固（_hardened_）的高可用服务，运行带域控制器的 Microsoft Active Directory。

📣

#### Google 公共 DNS

不属于 Google Cloud：**开放的递归** DNS 解析器。

🧾

#### Cloud Domains

域名注册商（_domain registrar_）：购买、转移和管理域名，提供 API。

### DNSSEC

对域名查询的响应进行身份验证：防止攻击者**篡改或投毒**响应。不会加密，也不提供查询隐私。

要获得完整保护，必须在**三个位置**启用：

**1\. DNS 区域**启用后，Cloud DNS 仅负责创建和轮换密钥（`DNSKEY`），并用 `RRSIG` 对数据签名。

**2\. TLD 注册**必须存在一条 `DS` 记录，用于验证区域的 `DNSKEY`。在**域名注册商**处启用。

**3\. 解析器**使用能够对已签名域名**验证签名**的解析器。

“伪造的 DNS 响应 / 缓存投毒”→ **DNSSEC**。如果题干中漏掉了注册商处的 `DS`，即使区域已签名，信任链也是断开的。

### 支持的记录类型

| 类型 | 说明 | 类型 | 说明 |
| --- | --- | --- | --- |
| `A` | IPv4 地址 | `NAPTR` | 名称分配权威机构指示符 |
| `AAAA` | IPv6 地址 | `NS` | 名称服务器 |
| `ALIAS` | 别名记录 | `PTR` | 指针记录（反向） |
| `CAA` | 证书颁发机构授权 | `SOA` | 起始授权 |
| `CNAME` | 规范名称 | `SPF` | Sender Policy Framework |
| `DNSKEY` | 来自其他运营商的 DNSSEC 密钥，用于安全传输 | `SRV` | 服务定位器 |
| `DS` | 安全委派区域的 DNSSEC 密钥指纹 | `SSHFP` | 供 SSH 客户端使用的 SSH 指纹 |
| `HTTPS` | HTTPS 服务绑定 | `SVCB` | 服务绑定 |
| `IPSECKEY` | IPsec 隧道网关数据和公钥 | `TLSA` | TLS 身份验证 |
| `MX` | 邮件交换 | `TXT` | 文本 |

### Split horizon DNS（水平分割）

为**同一个域名创建两个区域**：一个私有区域供内部网络使用，一个公共区域供互联网使用。名称相同，但**根据查询者不同返回不同的响应**。例如：查询来自开发网络时返回开发版本；来自互联网时返回生产版本。

*Split horizon：同一域名两个区域；私有区域的可见范围仅限于所关联的 VPC。（示例地址。）*

### 转发、服务器政策和 peering

Cloud DNS 提供**转发区域**和**服务器政策**，用于在本地环境与 Google Cloud 之间解析名称，并提供 VPC 之间的**peering 区域**。

| 机制 | 方向 | 用途 |
| --- | --- | --- |
| **转发区域** | VPC → 本地（出站） | 为企业域名查询本地 DNS。首选方案。 |
| **入站服务器政策** | 本地 → VPC | 本地主机查询 Cloud DNS 的私有区域（DNS 内部 IP 和 peering 区域）。 |
| **出站服务器政策** | VPC → 备用服务器 | 将查询发送到_备用名称服务器（alternative name servers）_（例如在本地监控/过滤 DNS）。 |
| **Peering 区域** | VPC A → VPC B | 避免多个 VPC 各自出站转发：由一个 VPC 集中解析。 |

#### 出站转发（转发区域）

*转发查询从 35.199.192.0/19 发出；本地防火墙、DNS 服务器和返回路由都必须允许。*

#### 入站转发（入站服务器政策）

*要让本地环境解析 Google Cloud 的名称，需要入站服务器政策（原文称只能用 gcloud 创建）。*

#### DNS peering

*单向关系，仅有一次传递跳转；不依赖 VPC Network Peering。*

已更新 **转发区域**：目标为**类型 1**（VPC 的子网路由）、**类型 2**（不带网络标记的动态或静态自定义路由；通常是本地）或**类型 3**（互联网）。**标准**路由与**私有**路由；最多 **50 个目标**；转发缓存时长 ≤ 60 秒（或更小的 TTL）。VM 必须使用元数据服务器 `169.254.169.254`。到转发目标**没有传递路由**：请使用 **peering 区域**（单向、仅一次传递跳转、独立于 VPC Network Peering）。

已更新 **限制**：每个网络 1 000 个 peering 区域；UDP 响应最大 1 440 字节；每个 VPC 网络和区域每 10 秒 100 000 次查询；每个 VPC 网络 1 个响应政策 (RPZ)。

### 最佳实践

#### 私有区域

-   **共享 VPC（Shared VPC）**：在**宿主项目**中托管所有私有区域；这样所有服务项目都能访问与共享 VPC 关联的记录。
-   **自动化**记录的创建，让各团队在特定子域名中设置自己的记录。替代方案：在代码仓库中使用 Terraform 描述文件并通过 pull request，在宿主项目中向某个 service account 授予 `roles/dns.admin`。
-   IAM 中遵循**最小权限**：避免使用基本角色（它们的访问范围超出 Cloud DNS）；使用 DNS 专用角色。

已更新 原文以 **Cloud Source Repositories** 和 **Cloud Deployment Manager** 为例：两者均已弃用/退役（Deployment Manager 自 2026 年 4 月起不再支持；Source Repositories 已停止销售）。请使用 Terraform / Infrastructure Manager 以及 GitHub/GitLab/Secure Source Manager。

#### 转发和服务器政策

-   使用**转发区域**查询本地服务器（首选方案）：保留 Compute Engine 的内部名称，公共 IP 无需经过本地服务器多绕一跳即可解析。
-   如果需要在本地**监控或过滤** DNS → 使用**备用名称服务器**。
-   使用**入站服务器政策**，让本地主机查询项目的私有区域（内部 IP 和 peering 区域）。

#### DNS 流量的防火墙和路由

🧱

#### 本地防火墙

接受来自 `35.199.192.0/19` 的 Cloud DNS 查询，端口为 **TCP 和 UDP 53**。

🖥️

#### 本地 DNS 服务器

将其配置为接受来自 `35.199.192.0/19` 范围的请求。

🛣️

#### Cloud Router

添加**路由通告**，通告 `35.199.192.0/19`，使流量能从本地流向转发 IP。

#### 从本地访问 Google Cloud 中的记录

Cloud DNS 只使用转发区域来访问本地 DNS 中的私有记录。反方向则根据你的 DNS 软件有多种选择：

↪️

#### 条件转发 推荐

本地 DNS 将特定区域/子域名转发到 Google Cloud 中的转发 IP。复杂度更低，并可在本地服务器上集中监控所有请求。

📮

#### 委派

如果 GCP 的私有区域是本地区域的**子域名**，用 `NS` 条目进行委派。客户端直接与转发 IP 通信；防火墙必须允许。

🚫

#### 区域传输

Cloud DNS **不支持**：不会与本地 DNS 同步记录。

**向本地服务器做 DNS peering：不推荐。**可能导致返回流量问题：Google Cloud 只接受那些被路由到**发起查询的 VPC** 的 DNS 服务器响应。

### 命令

\# Importar un fichero de zona (registros en YAML) reemplazando todo lo existente
gcloud dns record-sets import <zone-file\_name> --zone=<cloud-dns-zone> --delete-all-existing --replace-origin-ns

\# Importar un fichero en formato de zona BIND
gcloud dns record-sets import <zone-file\_name> --zone-file-format --zone=<cloud-dns-zone>

\# Política de servidor ENTRANTE (on-prem → VPC)
gcloud dns policies create <name> --networks=<vpc-list> --enable-inbound-forwarding

\# Política de servidor SALIENTE (VPC → servidores alternativos)
gcloud dns policies create <name> --networks=<vpc-list> --alternative-name-servers=<alternative-name-servers> --private-alternative-name-servers=<private-alternative-name-servers>

### 何时用什么

| 如果题干说…… | 选择 |
| --- | --- |
| VPC 中的 VM 必须解析托管在本地的 `*.corp.local` | 转发区域（经由 VPN/Interconnect 时为类型 2） |
| 本地服务器必须解析 Cloud DNS 私有区域的名称 | 入站服务器政策 + 本地条件转发 |
| 多个 VPC，到本地只有一个转发点 | 指向带转发区域的中心 VPC 的 peering 区域 |
| 同名，内部 IP 对公共 IP | Split horizon（私有区域 + 公共区域） |
| 在本地检查/过滤全部 DNS | 带备用服务器的出站政策 |
| 防止响应被伪造/投毒 | DNSSEC（区域 + 注册商处的 DS + 验证型解析器） |
| 通过传输方式与本地 DNS 同步区域 | 不可行：使用条件转发或委派 |
| 带私有区域的共享 VPC | 托管在宿主项目中 |

速记规则：**入站** = 本地向 GCP 查询；**出站/转发区域** = GCP 向本地查询；**peering** ≠ VPC Network Peering。关键范围 `35.199.192.0/19`：防火墙 + 本地 DNS + Cloud Router 中的通告。混合解析失败时，检查这三项。

扩展 VPC 中的解析顺序（通用知识，本指南资料中未核实）：如果存在带备用服务器的出站政策，则这些服务器优先；否则选择**后缀匹配最长**的私有区域/转发/peering；然后是内部 DNS，最后是公共 DNS。依赖细节之前请查阅官方文档。

### 自测

**VPC 中的 VM 无法解析 db.corp.example，它托管在通过带 BGP 的 Cloud VPN 连接的本地 DNS 上。转发区域已存在。你要检查什么？**

VPC 中的 VM 无法解析 `db.corp.example`，它托管在通过带 BGP 的 Cloud VPN 连接的本地 DNS 上。转发区域已存在。你要检查什么？

检查本地防火墙和 DNS 是否接受来自 `35.199.192.0/19` 的查询（TCP/UDP 53），以及 Cloud Router 是否通告了该返回路由。还要检查目标是否为类型 2（可通过动态路由到达），以及 VM 是否使用 `169.254.169.254`。
**本地服务器必须解析某个私有区域的 *.gcp.example.com。你要配置什么？**

本地服务器必须解析某个私有区域的 `*.gcp.example.com`。你要配置什么？

在 VPC 中配置带入站转发的 DNS 服务器政策，并在本地 DNS 中配置指向入站转发 IP 的条件转发（如果 `gcp.example.com` 是本地区域的子域名，则使用 `NS` 委派）。Cloud DNS 不支持区域传输。
**十五个 spoke VPC 必须解析本地名称，但不想创建 15 个转发区域。应如何设计？**

一个带转发区域的中心 VPC，以及从这 15 个 VPC 指向它的 peering 区域。记住：peering 是单向的，只有一次传递跳转，并且不能直接指向本地 DNS（返回流量问题）。
**你希望 app.example.com 对 VM 返回内部 IP，对互联网返回公共 IP。怎么做？**

你希望 `app.example.com` 对 VM 返回内部 IP，对互联网返回公共 IP。怎么做？

Split horizon：为 `example.com` 创建公共区域和私有区域，后者关联到内部 VPC。
**区域已用 DNSSEC 签名，但验证型解析器返回 SERVFAIL。最可能的原因是什么？**

通过注册商在 TLD 中缺少（或错误配置）`DS` 记录：没有它就没有信任链。仅在区域中启用 DNSSEC 是不够的，还必须在注册商处启用。

**未核实：**原文称入站政策“只能通过 gcloud 创建”；我没有与现行文档核对（控制台可能已支持）。扩展的解析顺序，以及 Cloud DNS 与 Cloud Domains 在原文之外的用法，同样未核实。

03

## Cloud Load Balancing

多个后端前只有一个 IP：负载均衡器类型、URL 映射、连接排空、会话亲和性、健康检查、日志和 NEG。这是 PNE 考试中“选择正确的负载均衡器”的核心内容。

**原文更正**（明显的笔误和错误）：`CLINET_IP_NO_DESTINATION` → `CLIENT_IP_NO_DESTINATION`；“Netowrk Load Balancerl” → _Network Load Balancer_；“Afinidad de cooke” → _cookie_；“extermos” → _extremos_；“puede varias” → _puede variar_；flag `–port`（长破折号）→ `--port`；“accesible manera externa” → _accesible de manera externa_。数据、限制和命令均予保留。

### 什么是 Cloud Load Balancing？

⚖️

#### 托管的、软件定义的服务

将 GCP 资源置于**单个 IP 地址**之后，可从外部或在 VPC 网络内部访问。

🛡️

#### 降低性能风险

在应用的多个实例之间分配流量，从而减少性能问题。

🚀

#### 靠近用户

尽可能在靠近用户的位置提供内容；每秒可响应**超过一百万次查询**。

### 负载均衡器类型（据原文）

🌍

#### 全局负载均衡（Global Load Balancing）

-   **外部 HTTP(S)**：HTTP(S) 流量；典型网站最常用。唯一支持**主机和路径规则（host and path rules）**\*。
-   **SSL Proxy**：反向代理，将来自互联网的 SSL 流量分发到你 VPC 中的 VM。专为**非 HTTP(S)** 流量设计。
-   **TCP Proxy**：反向代理，针对特定常用端口（如 SMTP 25）上从互联网到 VPC 中 VM 的 TCP 流量。

📍

#### 区域负载均衡（Regional Load Balancing）

-   **外部 TCP/UDP Network Load Balancer**：区域性_直通_（passthrough）；在同一区域的 VM 之间分配外部流量\*\*。
-   **内部 HTTP(S)**：基于代理的第 7 层；在内部 IP 之后运行并扩展服务。向 GCE 和 GKE 中的后端提供 HTTP/HTTPS。
-   **内部 TCP/UDP**：区域性，构建于 **Andromeda** 网络虚拟化栈之上；在 VPC 中同一区域的内部 VM 之间分配流量。

\* 负载均衡器使用这些规则，根据所请求 URL 的**主机和路径**将请求重定向到某个后端服务（例如发往这个或那个实例组）。它还支持将 `HEADER_FIELD` 作为会话亲和性。它是**唯一**可以与 **Cloud CDN** 搭配的类型。  
\*\* 这种负载均衡器**不能将 Internet NEG** 用作后端。

upd **当前分类。**原文中的名称是旧名称。现在的叫法是：**Application Load Balancer**（L7，HTTP/S，代理）、**Proxy Network Load Balancer**（L4 TCP，代理，可选 SSL 卸载）和 **Passthrough Network Load Balancer**（L4，不终止连接，DSR；TCP/UDP/ESP/GRE/ICMP）。**外部 / 内部**模式，以及**全局、区域、跨区域（cross-region）或经典**范围。方案：`EXTERNAL_MANAGED`、`EXTERNAL`、`INTERNAL_MANAGED`、`INTERNAL` 和 `EXTERNAL_PASSTHROUGH`（全局外部直通，Preview）。全局/跨区域的可以承受某个区域的故障；区域性的分布在一个区域的多个可用区中。

### 类型对照表：原文名称 ↔ 当前名称

| 原文中的名称 | 当前名称 | 层 / 模式 | 范围 | 关键说明 |
| --- | --- | --- | --- | --- |
| 外部 HTTP(S) | 外部 Application LB | L7 · 代理 | 全局（也有区域 / 经典） | 主机和路径规则；唯一兼容 Cloud CDN 的类型；IPv4 和 IPv6（全局） |
| SSL Proxy | 外部 Proxy Network LB（带 SSL） | L4 · 代理 | 全局 | 非 HTTP(S) 的 SSL 流量；支持 IPv6 |
| TCP Proxy | 外部 Proxy Network LB | L4 · 代理 | 全局 | 特定 TCP 端口（如 25）；支持 IPv6；亲和性 `NONE` / `CLIENT_IP` |
| 外部 TCP/UDP Network LB | 外部 Passthrough Network LB | L4 · 直通 | 区域 | 同一区域；**不支持 Internet NEG**；如果使用 target pool，则使用旧版健康检查 |
| 内部 HTTP(S) | 内部 Application LB | L7 · 代理 | 区域（也有跨区域） | 内部 IP；GCE 和 GKE 中的后端；支持按报头字段设置亲和性 |
| 内部 TCP/UDP | 内部 Passthrough Network LB | L4 · 直通 | 区域 | 基于 Andromeda；可使用亲和性 `CLIENT_IP_NO_DESTINATION` |
| TCP Proxy（内部） | 内部 Proxy Network LB | L4 · 代理 | 区域 | 出现在原文的日志列表中 |

### 决策树：我该选哪种负载均衡器？

*负载均衡器决策树。该决策树根据原文和当前分类构建（标为“当前”的部分为扩展内容）。*

**1 · 协议**HTTP(S) / TCP-SSL / UDP 及其他

**2 · 来源**互联网（外部）或 VPC（内部）

**3 · 范围**多个区域 → 全局；一个区域 → 区域性

**4 · 附加项**主机/路径、CDN、亲和性、IPv6

### 全局对区域性 · 内部对外部

🌍

#### 全局

当后端位于**多个区域**、用户需要访问相同的应用和内容，并且通过**单个 anycast IP** 提供访问时使用。支持 **IPv4 和 IPv6**。

📍

#### 区域

当后端位于**一个区域**时使用。原文中：仅 IPv4 和**标准网络服务层级（Standard）**。

🏠

#### 内部

将流量分发到 **GCP 内部**的实例。

🌐

#### 外部

将来自**互联网**的流量分发到 GCP 的 VPC。需要网络服务层级中的 **Premium** 层级（据原文）。

**未核实。**原文中“区域性仅 IPv4 / Standard 层级”和“外部需要 Premium”是旧的概括性说法：区域性和经典外部负载均衡器支持 Standard，现在还有更多组合。为备考按原文保留；在设计真实方案之前，请对照现行文档确认。

### 代理负载均衡器上的 IPv6

Google Cloud 在以下代理负载均衡器上支持 IPv6：

#### Global External HTTPS LB

#### External SSL Proxy LB

#### External TCP Proxy LB

### URL 映射

在外部（全局、区域和经典）以及内部 LB 中配置 **URL 映射**：一组规则，将传入的 HTTPS 请求路由到特定的**后端服务或存储桶**。**最简** URL 映射会匹配所有传入请求路径。

HTTPS 请求

⬇

URL 映射（host rule + path rule）

⬇

/api → 后端服务 A (MIG)

/static → backend bucket

其余 → 默认服务

### Draining Connections — 连接排空

**VM 被移除**出实例组

**排空超时**0 – 3600 秒

**进行中的连接**正常结束

**期限结束**关闭剩余连接

确保从实例组中移除 VM 时，正在处理的现有请求有时间完成。_connection draining timeout_ 在**后端服务**上配置（**0 到 3600 秒**）。该过程由负载均衡器在后端服务上执行。

典型场景：“滚动更新或 autoscaling 缩容时，长请求被中断”→ 在后端服务上**增大 connection draining timeout**（最大 3600 秒）。

### Affinity Session — 会话亲和性

控制 LB 如何以可预测的方式为**新连接**选择后端，**前提是健康后端的数量保持不变**。便于将同一用户的多个请求发到同一个后端或端点。Google Cloud 的 LB 提供**尽力而为**（best effort）的亲和性。

| 类型（值） | 职责 | 适用位置 / 条件 |
| --- | --- | --- |
| 不带目标亲和性的客户端 IP  
`CLIENT_IP_NO_DESTINATION` | 相同的客户端源 IP → 同一个后端实例。 | 仅限**内部直通网络负载均衡器**。 |
| 客户端 IP 亲和性  
`CLIENT_IP` | 相同的客户端 IP → 同一个后端实例。 | 所有使用后端服务的 Google Cloud LB。 |
| 生成的 Cookie  
`GENERATED_COOKIE` | LB 在第一个请求时签发一个 cookie；带有该 cookie 的每个请求都发往同一个 VM 或端点。 | Application LB（含经典）。 |
| 报头字段  
`HEADER_FIELD` | 按某个 HTTP 报头的值做哈希。 | **Traffic Director** 和**内部 Application LB**，条件：局部性政策 `RING_HASH` 或 `MAGLEV` 并且后端服务的 `consistentHash` 带有 `httpHeaderName`。 |
| HTTP Cookie  
`HTTP_COOKIE` | 根据指定的 HTTP cookie 路由到 **NEG** 中的 VM 端点；如果客户端未发送，代理会生成并通过 `Set-Cookie` 返回。 | NEG 后端。 |

upd 全局/区域外部和内部 Application LB 的**现行选项**：`NONE`（默认，5 元组哈希）、`CLIENT_IP`、`GENERATED_COOKIE`、`HEADER_FIELD`、`HTTP_COOKIE` 和 `STRONG_COOKIE_AFFINITY`（有状态 cookie）。**经典 Application LB：仅 `NONE`、`CLIENT_IP`、`GENERATED_COOKIE`。**外部 Proxy Network LB：`NONE` 和 `CLIENT_IP`（2 元组哈希）。内部 Passthrough：连接跟踪空闲时间为 **10 分钟到 16 小时**（`connectionTrackingPolicy.idleTimeoutSec`，仅限亲和性低于 5 元组时）。

“用户必须回到同一个后端”→ 会话亲和性。“在 NAT/代理之后，许多用户共用一个 IP”→ 避免 `CLIENT_IP`，改用 cookie。“在内部网络 LB 上忽略目标 IP 的亲和性”→ `CLIENT_IP_NO_DESTINATION`。它是**尽力而为**的：如果健康后端数量变化，亲和性可能丢失。

### 健康检查与负载均衡器

**基于 target pool 的网络负载均衡器**需要**旧版（legacy）健康检查**，即使 target pool 支持 TCP 或 UDP，它们使用的也是 **HTTP** 协议。你必须在实例组的 VM 上运行一个 **HTTP 服务器**，让它们响应检查。

\# Crear un health check heredado (HTTP)
gcloud compute http-health-checks create <name> --check-interval=<check-interval> --healthy-threshold=<healthy-threshold> --port=<port> --timeout=<timeout> --unhealthy-threshold=<unhealthy-threshold>

更多信息：[http-health-checks create 的 Cloud SDK 参考](https://cloud.google.com/sdk/gcloud/reference/compute/http-health-checks/create)。

### Load Balancer Logs

多种 Google Cloud LB 支持使用 **Cloud Monitoring** 和 **Cloud Logging** 来分析和调试用户流量。日志的类型和字段因负载均衡器类型而异。支持：

#### Application LB HTTP/S

内部和外部。

#### Network LB TCP/UDP

内部和外部。

#### SSL Proxy 和 TCP Proxy

外部。

#### TCP Proxy

内部。

-   **Network LB**：_per-connection logging_ 会报告每个连接如何被路由到后端服务。
-   **带 backend bucket 的外部 HTTP/S**：日志**自动启用且无法禁用**（据原文）。
-   日志可以查看，也可以**导出到 Cloud Storage、BigQuery 或 Pub/Sub** 进行分析。

### NEG — Network Endpoint Group

指定**一组端点或后端服务**的配置对象。

-   **实际用例**：部署容器服务；可以对后端实例中的应用进行细粒度的流量分配。
-   用作某些 LB 的后端，也配合 **Traffic Director** 使用。
-   **区域性 NEG 不是有效后端**，不能用于外部 HTTP(S) 应用 LB（据原文）。
-   外部（区域性）Network LB **不支持 Internet NEG**。

更多信息：[cloud.google.com/load-balancing/docs/negs](https://cloud.google.com/load-balancing/docs/negs)

**未核实 / 原文可能不准确。**“区域性 NEG 对外部 HTTP(S) 无效”与无服务器 NEG（区域性）以及可用区/Internet NEG 配合全局外部 Application LB 的常见用法相矛盾。这里保持原文不变；在确定回答之前，请对照 NEG 文档核实。

### 何时用什么

| 如果题干说…… | 选择 | 原因 |
| --- | --- | --- |
| 带 `/api` 和 `/img` 路径、CDN、WAF 的网站 | 全局外部 Application LB | 主机/路径规则，唯一支持 Cloud CDN，IPv6，anycast |
| 非 HTTP 的 SSL 流量，全局 | Proxy Network LB (SSL Proxy) | SSL 终止，L4，anycast IP |
| SMTP 或特定端口上的其他 TCP，全局 | Proxy Network LB (TCP Proxy) | TCP 反向代理 |
| UDP / 保留源 IP / 同一区域 | 外部 Passthrough Network LB | 直通，区域性，不支持 Internet NEG |
| 私有 IP 之后的内部 HTTP(S) 微服务 | 内部 Application LB | L7 代理，GCE 和 GKE |
| VPC 各层之间的内部 TCP/UDP | 内部 Passthrough Network LB | Andromeda；亲和性 `CLIENT_IP_NO_DESTINATION` |
| 按 HTTP 报头设置亲和性 | 带 `RING_HASH` 或 `MAGLEV` 的内部 Application LB / Traffic Director | 需要 `consistentHash` + `httpHeaderName` |

速记：**主机/路径或 Cloud CDN → 外部 HTTP(S)**；**非 HTTP + 全局 → TCP/SSL Proxy**；**UDP 或同一区域 → 直通 Network LB**；**移除 VM 而不中断请求 → connection draining（0–3600 秒）**；**target pool → HTTP 旧版健康检查**。

### 自测（网络工程场景）

**一个 Web 应用的后端位于美国和欧洲，想要一个公共 IP，按 /video 和 /img 路由，并在边缘缓存。选哪种负载均衡器？**

一个 Web 应用的后端位于美国和欧洲，想要一个公共 IP，按 `/video` 和 `/img` 路由，并在边缘缓存。选哪种负载均衡器？

**全局外部 HTTP(S)（外部 Application LB）**：anycast IP、主机/路径规则，并且是唯一可与 Cloud CDN 搭配的类型。
**面向多个区域互联网客户端的 SMTP（25 端口）服务必须通过一个 IP 出口。哪个选项合适？**

**TCP Proxy（全局外部 Proxy Network LB）**：专为 SMTP 25 这类常用端口的 TCP 设计；支持 IPv6。
**MIG 缩容时，持续 20 分钟的下载被中断。你要调整什么，上限是多少？**

后端服务的 **connection draining timeout**，范围 **0 到 3600 秒**；20 分钟 = 1200 秒，在范围之内。
**办公室的用户共用一个 NAT 出口 IP，在使用 CLIENT_IP 时全部落到同一个后端。你要改什么？**

办公室的用户共用一个 NAT 出口 IP，在使用 `CLIENT_IP` 时全部落到同一个后端。你要改什么？

他们共用一个客户端 IP，所以哈希把他们送到同一个后端。使用**生成的 cookie 亲和性**（或在 LB 允许时使用 HTTP cookie / 报头）来区分会话。记住它是尽力而为的。
**一个基于 target pool 的网络 LB 把所有 VM 都标记为不健康，尽管它们接受 TCP。你要检查什么？**

这类 LB 需要 **HTTP 旧版健康检查**：VM 必须运行一个响应检查的 **HTTP 服务器**（`gcloud compute http-health-checks create …`）。TCP 检查不适用。
**你想在内部 LB 上按 HTTP 报头设置亲和性。必须满足哪些条件？**

内部 Application LB（或 Traffic Director），局部性政策为 `RING_HASH` 或 `MAGLEV`，并且后端服务的 `consistentHash` 带有 `httpHeaderName`。

04

## 混合云与多云连接

Peering、Cloud Interconnect（Dedicated、Partner、Cross-Cloud）、Cloud VPN、Cloud Router/BGP 和 IAP：如何选择、如何达到 99,99 %，以及如何路由。这是 PNE 考试的第 4 个目标。

**对原文的更正。**Partner Interconnect 中的“低于 50 Gbps”实际上是 **50 Mbps**；IAP 的 flag 是 `--local-host-port=localhost:<puerto>`（原文写成了“:”）；“activo-activo(activo-pasivo.”以及“pro completo”/“provar”都是笔误。已补全“las rangos IP”，并说明 Classic VPN 和旧版网络已弃用（见更新提示）。

🤝

#### Peering

Direct / Carrier：访问 Google Workspace 和 Google API，**不能**访问 VPC 资源。

🔌

#### Interconnect

Dedicated、Partner 和 Cross-Cloud。私有，不经过互联网。SLA 99,9 % 或 99,99 %。

🔐

#### Cloud VPN

基于互联网的 IPsec。HA VPN 99,99 %；经典 99,9 %。

🧭

#### Cloud Router

托管 BGP：与本地环境交换动态路由。

### Peering 服务（流量互换）

_Peering_ 将两个独立的网络互联，使它们交换流量（例如 GCP 与企业的私有网络或数据中心）。有两种方案：

📡

#### Direct Peering

-   你的私有网络与 Google **边缘网络**之间的专用连接。
-   仅适用于 **Google Workspace 和 Google API**。
-   **不能**用于访问 GCP 的计算资源。

🏢

#### Carrier Peering

-   通过服务提供商（例如 Verizon）。
-   通过企业级网络服务访问 Google 应用；可用性更高，延迟更低。
-   出于安全考虑使用，仅将网络的一部分暴露给公共 Internet。

**补充 / 当前状态：**Direct Peering 和 Carrier Peering 是边缘_对等互连_（peering）选项，不同于 Cloud Interconnect。如果题干要求通过专用连接访问 **VPC 资源**，答案是 Interconnect 或 VPN，而不是 peering。（这些产品的当前状态未在 MCP 中验证；沿用原始资料内容。）

### Cloud Interconnect：产品系列

连接到 GCP 的企业级连接。流量不经过公共 Internet，并且可能比购买更多 Internet 带宽更具成本效益。

| 考试方式 | 是什么 | 容量 | 关键要求 |
| --- | --- | --- | --- |
| **Dedicated Interconnect** | Google 与您的本地网络之间的直接物理连接。 | 10 Gbps 或 100 Gbps 线路（同一连接中不可混用）。最多 8×10 Gbps = 80 Gbps 或 2×100 Gbps = 200 Gbps。VLAN 连接：最多 16 个。 | 您的网络距离 Google 托管设施 ≤ 10 km。 |
| **Partner Interconnect** | 通过与 Google 建立物理连接的服务提供商实现连接。 | 起步为 50 Mbps。 | 您在 Google 托管设施中没有物理接入点。 |
| **Cross-Cloud Interconnect** | Google 与其他云服务商（AWS、Azure、OCI、Alibaba Cloud）之间的专用物理连接。 | 10 Gbps 或 100 Gbps。 | 多云策略。 |

### Dedicated Interconnect

#### 本地端技术要求

-   **单模**光纤
-   **VLAN 802.1Q**
-   **BGP**
-   OSPF **不是**技术要求

#### 容量

-   默认连接容量：10 Gbps（最高 20 或 50 Gbps）。
-   用于解决延迟问题。
-   如果需要 < 10 Gbps → **Partner Interconnect**。

#### 灾难恢复

使用 Dedicated Interconnect，并以 **Cloud VPN HA** 作为备份，以防前者故障。

#### 分步配置

**1\. 申请**在 Google Cloud 控制台中操作。Google 会发送 **LOA-CFA**（授权书和连接设施分配书，Letter of Authorization and Connecting Facility Assignment）；也可以下载。

**2\. 将 LOA-CFA 交给提供商**以便其完成物理连接。

**3\. 测试**Google 发送用于测试各线路光功率的 IP；随后发送用于测试连通性的 IP，并将其应用于 Cloud Router。

**4\. VLAN + BGP**创建 VLAN 连接和 BGP 会话。

**5\. 本地路由器**配置与 Cloud Router 之间的 BGP 会话。

### 高可用拓扑（SLA）

**原始资料的说法及已验证内容。**原始资料描述的 99.99% 为：跨两个都会区的 4 个 VLAN 连接，以及位于两个区域的 2 个 Cloud Router。当前文档区分为：**99.99%** 多区域方案（4 个连接，2 对冗余连接分布在 2 个区域；每对位于同一都会区但处于不同的_边缘可用性域_；4 个 VLAN 连接；VPC 使用**全局**动态路由），或单区域方案（4 个 Dedicated 连接分布在一个都会区的 2 种设施/域组合中，互连组为 `PRODUCTION_CRITICAL`，4 个连接位于该都会区所在区域）。**99.9%**：同一区域内 2 个冗余连接，位于同一都会区的两个边缘可用性域。

*99.99% 多区域：4 个连接（2 对）、4 个 VLAN 连接、位于 2 个区域的 2 个 Cloud Router，以及 VPC 中的全局动态路由。*
*99.9%：同一区域内 2 个冗余连接，位于同一都会区的两个边缘可用性域（EAD）。*

| SLA | 连接 | VLAN 连接 / Cloud Router | 说明 |
| --- | --- | --- | --- |
| 99.99% 多区域 | 4 个（2 对分布在 2 个区域；每对位于一个都会区，且处于不同 EAD） | 4 个连接；2 个区域中至少 2 个 Cloud Router（每个 Cloud Router 2 个连接） | VPC 动态路由 = **全局** |
| 99.99% 单区域 | 4 个 Dedicated 连接，位于一个都会区的 2 种设施/域组合中 | 4 个连接位于该都会区所在区域 | 互连组 `PRODUCTION_CRITICAL` |
| 99,9 % | 2 个冗余连接，位于同一都会区的 2 个 EAD | 单区域 | 这也是 Cross-Cloud Interconnect 的最低要求 |

要达到 **HA VPN** 的 99.99% SLA，承载该 BGP 会话的 Cloud Router **不得**同时管理 Partner Interconnect 连接的会话（见下文）。

#### 经典场景：100 Gbps Interconnect 只有一半性能

在配置好 100 Gbps 的专用互连及其 VLAN 连接后，实际带宽只有一半。原始资料给出的解决方法是：在**与第一个连接相同的区域**创建**第二个 50 Gbps VLAN 连接**，并将本地路由器配置为通告相同 MED 值的路由（这样流量会通过 ECMP 在两个连接之间分担）。

连接容量数据及该解决方法均按原始资料所述；未在 MCP 中验证（**未验证**）。

### Partner Interconnect：第 2 层与第 3 层

通过受支持的服务提供商，在您的本地网络与 VPC 之间提供连接。与提供商建立连接后，您向其申请 Partner 互连，配置完成后即可通过其网络传输流量。最小容量：**50 Mbps**（如果需要更小，请考虑 Cloud VPN）。

| 方面 | 第 2 层 (L2) | 第 3 层 (L3) |
| --- | --- | --- |
| 谁来配置 BGP | **您**：每个 VLAN 连接上，在您的路由器与各 Cloud Router 之间建立 BGP 会话。IP 地址也由您负责。 | 由**提供商**在其路由器与 Cloud Router 之间建立 BGP。您的本地路由器上没有 BGP。 |
| 提供商的角色 | 配置 VLAN 连接，并向您提供 BGP 配置信息。 | Google 和提供商自动完成 BGP 配置。 |
| 连接预激活 | 否 | 是（提供商配置完成后立即激活） |
| MED | 支持：可以设置路由优先级 | **不**传递 MED 值 |
| 适用场景 | 您希望控制 BGP 和路由 | 您不希望流量经过 Internet，也不想管理连接和 BGP 会话 |

“我不想管理 BGP，也不想让流量经过 Internet” → **Partner Interconnect L3**。“我需要用 MED 控制优先级” → **L2**（或 Dedicated）。“我需要 < 50 Mbps” → Cloud VPN。

### Cross-Cloud Interconnect

☁️

#### 支持的服务提供商

-   Amazon Web Services (AWS)
-   Microsoft Azure
-   Oracle Cloud Infrastructure (OCI)
-   Alibaba Cloud

容量：**10 Gbps** 和 **100 Gbps**。

⚠️

#### SLA 与支持

-   至少 **2 个连接**（主用 + 冗余），各自位于某都会区的不同 **EAD** → **99.9%**。
-   Google **不保证**另一服务商的正常运行时间，也不会代您提交支持工单。

**补充：**Cross-Cloud Interconnect 通过外部路由器连接到另一家云服务商；Google 对连接的支持范围到达另一服务商网络为止。

### Interconnect 的安全与权限

🛡️

#### MACsec for Cloud Interconnect

-   **Dedicated：**在 Google 边缘路由器与本地路由器之间加密。
-   **Partner：**在 Google 边缘路由器与提供商边缘路由器之间加密。
-   **不**加密 Google 内部的传输。
-   最佳实践：与 **IPsec 和 TLS** 结合使用。

🔑

#### 权限

遵循**最小权限**原则：创建一个**自定义角色**，包含权限 `compute.interconnect*`。

### Cloud VPN

通过 **IPsec** 保护 VPC 与另一端点之间的流量：一个网关加密，另一个网关解密。它确保来自公共 Internet 的数据在到达 GCP 之前受到保护，也可用于将两个 Cloud VPN 实例相互连接。

-   只要隧道可用，就支持 **ECMP**。
-   远程网关（peer VPN gateway）的推荐 MTU：**1460**。
-   原始资料给出的通用 SLA：**99.9%**（配置正确时，HA VPN 可提升到 99.99%）。
-   组件：**Cloud VPN Gateway**、**Cloud Router**、**Peer Gateway**。

📝

#### 日志

Cloud Logging 仅保留 Cloud VPN 日志 **30 天**。如需更长时间，请将其导出到 **Pub/Sub** 或 **BigQuery**。

📈

#### 监控

要统计已建立的隧道数量，使用指标 `tunnel_established`。

#### 经典 VPN

只有一个接口和一个外部 IP；隧道使用动态路由 (BGP) 或静态路由（基于路由或基于策略）。SLA **99.9%**。

**弃用：**原始资料指出，经典 VPN 的某些功能自 **2022 年 3 月 31 日**起不再可用。请将其视为旧版，优先使用 **HA VPN**（与当前情况的对比未在 MCP 中验证；属于通用知识）。

| 路由类型（经典） | 工作方式 |
| --- | --- |
| **BGP（动态）** | 不能用于连接 Google Cloud 外部的连接；可用于 Compute Engine 实例上的 VPN 网关软件。 |
| **Route-based** | 您指定远程 IP 范围。对于 Google Cloud 一侧，_本地流量选择器_为全部（0.0.0.0/0）。 |
| **Policy-based** | 您指定 Google Cloud 和远程的 IP 范围；系统会生成指向远程范围的静态路由，以 VPN 隧道作为下一跳。 |

VPN 创建后，**流量选择器无法修改**。并且，如果将 VPC 从**自动模式转换为自定义模式**，必须**删除并重新创建** Cloud VPN 隧道。

#### HA VPN

通过 IPsec **在单个区域内**将您的本地网络安全地连接到 VPC。SLA **99.99%**。**仅适用于 BGP**。

*99.99%：网关的每个接口上至少有一条隧道（0↔0、1↔1），且两个网关位于同一区域。*

**99.99% 的已验证要求：**每个 VPC 网络一个 HA VPN 网关（或对端 HA），**两者位于同一区域**；每个网关的**每个接口上至少一条隧道**，接口 0↔0 且 1↔1；不得有 Classic VPN 网关；并且承载该 BGP 会话的 Cloud Router **不得**同时管理 Partner Interconnect 连接的会话。

#### 主动/主动 与 主动/被动

-   默认情况下，HA VPN 为**主动/主动**：各 BGP 会话的路由优先级相同（ECMP）。
-   要切换为**主动/被动**，请修改**通告路由优先级**（_advertised route priority_）；它通过 BGP 属性 **MED**（Multi-Exit Discriminator）传递，并影响最佳路由的选择。
-   优先级：**0–65535**；**0 = 最高**（数值越小优先级越高）。默认值：**100**。
-   优先级可在 **Cloud VPN 隧道**和 **VLAN 连接**上修改；可在 _Routes_ 表中查看。
-   区域到区域的成本：取值介于 **201 和 9999** 之间，取决于距离、延迟等因素；由 Google 自动生成，**无法修改**。

**ASN。**Google Cloud 的 ASN 必须**唯一**（不能被其他 Cloud Router 或本地网络使用）。远程 ASN 必须在**所有本地路由器上相同**：如果不同，流量只会通过一条隧道发送；如果相同，则可以负载均衡（主动/主动）或配置为主动/被动。

**从经典 VPN 迁移到 HA：**现有隧道**无法迁移**，必须重新创建，因为经典 VPN 的路由是静态的，而 HA 的路由是动态的（通过 Cloud Router 学习和通告）。

#### 对比表：HA VPN 与经典 VPN

| 功能 | HA VPN | 经典 VPN |
| --- | --- | --- |
| SLA | 99.99%，两个接口和两个外部 IP | 99,9 % |
| 外部 IP 和转发规则 | 外部 IP 从地址池创建；**不**需要转发规则 | 必须创建外部 IP 和转发规则 |
| 路由 | 动态 (BGP) | 静态和动态 (BGP) |
| 到同一对端网关的两条隧道 | 支持 | 不支持 |
| API 资源 | `vpn-gateway` | `target-vpn-gateway` |

### Cloud Router 与 BGP

分布式、全托管的 GCP 服务，使用 **BGP** 编排自定义**动态路由**，并随流量扩展。原始资料指出它既适用于旧版网络，也适用于 VPC（旧版网络已弃用，见 cap-09）。它在 VPC 与本地网络之间动态交换路由：前缀和下一跳的变化无需静态路由即可传播。

#### Dedicated Interconnect

BGP 服务。

#### Partner Interconnect

BGP 服务。

#### HA VPN

BGP 服务。

#### Router appliance

Network Connectivity Center 的一部分。

原始资料补充说，Cloud Router **可以阻止 SYN 洪水**（半开攻击：一种消耗服务器网络资源的 DDoS）。未验证

#### 考试中的 BGP 概念（补充）

| 项目 | 职责 |
| --- | --- |
| **动态路由模式** | **区域级**：Cloud Router 仅在其所在区域通告/传播。**全局**：通告所有子网，并将学到的路由传播到所有区域，无论位于哪个区域（99.99% 多区域拓扑中必须使用）。 |
| **MED** | 所通告路由的优先级（0 = 最佳）。决定哪条链路/隧道为主用。Partner L3 中不传递。 |
| **自定义通告（Custom advertisements）** | Cloud Router 默认通告 VPC 的子网；您也可以通告自定义范围。 |
| **AS-path 和团体属性（communities）** 补充 | 其他 BGP 属性，用于影响路由选择并为路由打标签。 |
| **ECMP** | 当路由优先级相同时，流量会在可用的隧道/连接之间分担。 |

#### Cloud Router 命令

\# Anunciar una IP personalizada en una sesión BGP existente
gcloud compute routers update-bgp-peer <cloud-router-name> --peer-name=<peer-name> --set-advertisement-ranges=<ip-range/32>

\# Anunciar una IP personalizada en el Cloud Router
gcloud compute routers update <cloud-router-name> --set-advertisement-ranges=<ip-range/32>

### 决策树：Interconnect 还是 VPN？

您需要访问 Workspace/Google API，而不是 VPC 吗？

是 → Direct / Carrier Peering

否 ⬇

是否必须避开公共 Internet，或需要大带宽 / 低延迟？

否 → **Cloud VPN**（HA VPN：99.99%）

是 ⬇

您能到达 Google 托管设施（≤ 10 km）并且需要 ≥ 10 Gbps 吗？

是 → **Dedicated Interconnect**

否 ⬇

您要连接另一个云吗？

是 → **Cross-Cloud Interconnect**

否 → **Partner Interconnect**（L2 控制 BGP / L3 无需 BGP；≥ 50 Mbps）

| 何时用什么 | 选项 |
| --- | --- |
| 快速、便宜、加密、< 3 Gbps、无需硬件 | **HA VPN** |
| < 50 Mbps | **Cloud VPN** |
| ≥ 10 Gbps，位于 Google 托管设施 | **Dedicated Interconnect** |
| 没有托管设施接入点，50 Mbps 起 | **Partner Interconnect** |
| 本地无 BGP，不经过 Internet | **Partner L3** |
| 与 AWS/Azure/OCI/Alibaba 互连 | **Cross-Cloud Interconnect** |
| Interconnect 的灾难恢复 | **HA VPN** 作为备份 |
| 在 Interconnect 上加密 L2 | **MACsec**（+ IPsec/TLS） |

“< 3 Gbps”这一参考值属于考试通用知识（每条隧道的大致容量）；原始资料中没有，也未在 MCP 中验证。

**速记规则：**Interconnect 的“SLA 99.99%” → **4 个 VLAN 连接**、2 个区域中的 2 个 Cloud Router、全局路由；VPN 的 → 带 2 个接口/2 条隧道的 **HA VPN**。“动态路由” → Cloud Router。“ASN 不变” → 记住本地对端上的 ASN 必须相同。“最高优先级” → MED/优先级 **0**。“单模光纤、802.1Q、BGP”（不含 OSPF）→ Dedicated。

### Identity-Aware Proxy (IAP)

GCP 全局服务：用于 HTTPS 操作的**集中授权**层。也用于 **TCP 转发**：为 SSH、RDP 及其他流量建立加密隧道，连接**没有外部 IP** 的虚拟机。IAP 代理连接到虚拟机 **nic0 的主内部 IP**。

#### 方式 1：防火墙规则

-   允许 IAP 的 `35.235.240.0/20` 范围访问 TCP 22 和 3389。
-   为用户授予角色 `roles/iap.tunnelResourceAccessor`（受 IAP 保护的隧道用户）→ 可访问项目中的所有实例。

#### 方式 2：IAP 页面

-   在“SSH 和 TCP 资源”中选择实例 → 侧边栏 → **Add principals**。
-   将角色 `roles/iap.tunnelResourceAccessor` 分配给用户或群组。

\# Iniciar un túnel IAP (puerto de instancia: 22 SSH, 3389 RDP)
gcloud compute start-iap-tunnel <instance-name> <instance-port> --local-host-port=localhost:<local-port> --zone=<zone>

在 Windows 工作站上可以使用 **IAP Desktop** 应用。

### 自测（网络场景）

**您的公司需要 Dedicated Interconnect 达到 99.99% 可用性，且 VPC 跨多个区域。应当部署什么？**

四个连接（两对冗余连接分布在两个区域，每对位于一个都会区且处于不同 EAD）、4 个 VLAN 连接、两个区域中的 Cloud Router（各带 2 个连接），以及 VPC 中的**全局动态路由**，使 Cloud Router 能够通告并传播所有子网，不受区域限制。
**您在 Google 托管设施中没有接入点，不想管理 BGP，也不想经过 Internet，并且需要 200 Mbps。您选择什么？**

**第 3 层 Partner Interconnect**：提供商与 Cloud Router 建立 BGP，本地无需配置 BGP，并且可以预激活连接。（第 2 层则需要您自己管理 BGP。）
**您希望 HA VPN 使用一条隧道作为主用，另一条作为备份。如何实现，使用哪个属性？**

修改**通告路由优先级**（0–65535；越小越好，默认 100）；它以 **MED** 形式传递。优先级相同则为主动/主动（ECMP）。本地路由器上的远程 ASN 必须一致。
**一个 100 Gbps 的 VLAN 连接只能达到一半带宽。资料指出应该怎么做？**

根据原始资料：在同一区域创建第二个 VLAN 连接（50 Gbps），并配置本地路由器通告**相同 MED** 的路由，使流量在两个连接之间分担。未验证
**您需要在不搭建 VPN 的情况下 SSH 到没有外部 IP 的虚拟机。怎么做？**

使用 **IAP TCP 转发**：为 `35.235.240.0/20` 在 TCP 22（RDP 则为 3389）上创建防火墙规则，为用户授予角色 `roles/iap.tunnelResourceAccessor`，并使用 `gcloud compute start-iap-tunnel`；IAP 连接到 nic0 的内部 IP。
**您想加密 Dedicated Interconnect 上您的路由器与 Google 路由器之间的流量。MACsec 够用吗？**

MACsec 加密 Google 边缘路由器与本地路由器之间的链路（Partner 则到提供商的路由器），但**不**加密 Google 内部的传输；为提高安全性，请与 **IPsec 和 TLS** 结合使用。

05

## 网络安全

防火墙（VPC 规则和 Cloud NGFW）、VPC Service Controls、Shared VPC、VPC Peering 和 Cloud Armor：流量控制与边界防护模块，是 PNE 考试目标 6 中考查最多的内容。

**对原始资料的更正**（原始文档未修改）：“upd” → `udp`（位于 `default-allow-internal` 中）；“Clodu Armor” → Cloud Armor；“accesión” → “acción”；“Managed Protection Plus” → **Cloud Armor Enterprise**（见更新说明）。其余数据、数字和命令均与原始资料一致。

🧱

#### 防火墙

VPC 规则和 Cloud NGFW 策略：控制每台虚拟机的入站和出站流量。

🏛️

#### VPC Service Controls

组织级服务边界，用于防止数据渗漏。

🤝

#### Shared VPC / Peering

在项目和组织之间共享或对等互连的网络。

🛡️

#### Cloud Armor

位于 Google 边缘的 WAF 和 DDoS 防护。

### 访问没有公网 IP 的虚拟机：IAP Desktop

如果工作站使用 **Windows**，可以使用 **IAP Desktop** 应用通过 IAP 连接（RDP/SSH）到虚拟机。

### Cloud Firewall — VPC 防火墙规则

应用于**特定项目和网络**。根据您的配置，允许或拒绝**进出**虚拟机实例的连接。**已启用的规则始终生效**：无论实例的配置或操作系统如何，**即使实例尚未启动**，都会保护实例。

📋

#### VPC 规则的特性

-   每条规则只适用于**入站或出站连接，不能同时适用于两者**。
-   始终支持 IPv4；启用该协议的 VPC 支持 **IPv6**。使用 CIDR（例如 `192.168.1.0/24`）。
-   一条规则包含 **IPv4 或 IPv6 范围，不能同时包含两者**。
-   每条规则的操作为 **allow** 或 **deny**；只要规则生效就会起作用。
-   创建时必须选择一个 **VPC 网络**（配置与其关联），即使规则是在实例级别应用的。
-   **不会重组**分片的 TCP 数据包：仅应用于**第一个分片**（包含 TCP 头）。

🏷️

#### 分段

-   可以使用**网络标记（network tags）**和防火墙规则来对流量进行分段。
-   **自动模式**网络：自动在每个区域创建一个子网。
-   **自定义模式**网络：初始没有子网（完全控制）；每个区域可以有**多个子网**。

#### 每个实例的最大有状态连接数

| 机器类型 | 最大有状态连接数 |
| --- | --- |
| 共享核心机器 | 130.000 |
| 1 到 8 个 vCPU 的实例 | 每个 vCPU **130,000** 个连接 |
| 超过 8 个 vCPU 的实例 | 总计 1,040,000 个连接 |

#### 预定义规则（默认网络）

| 规则 | 方向 | 优先级 | 来源 | 操作 | 协议 : 端口 | 说明 |
| --- | --- | --- | --- | --- | --- | --- |
| `default-allow-internal` | ingress | 65534 | 10.128.0.0/9 | allow | tcp: 0-65535, udp: 0-65535 | 来自同一 VPC 中其他虚拟机的入站连接。 |
| `default-allow-ssh` | ingress | 65534 | 0.0.0.0/0 | allow | tcp: 22 | SSH、SCP 或 SFTP。 |
| `default-allow-rdp` | ingress | 65534 | 0.0.0.0/0 | allow | tcp: 3389 | Microsoft RDP。 |
| `default-allow-icmp` | ingress | 65535（据原始资料） | 0.0.0.0/0 | allow | icmp | 允许使用 `ping`。 |

补充（未在 MCP 中验证）：在官方文档中，四条预定义规则的优先级均为 **65534**；**65535** 是**隐式**规则（允许所有出站 / 拒绝所有入站）的优先级。如果题目使用原始资料中的数字，请注意这一区别。数字越小 = 优先级越高。

### Cloud NGFW 与评估顺序 已更新

原始资料只提到“VPC 防火墙规则”。如今的产品是 **Cloud Next Generation Firewall (Cloud NGFW)**。VPC 规则的功能较少：**最佳实践是使用防火墙政策**。

🟢

#### Essentials 免费

-   IP、端口和协议
-   安全标记（secure tags）
-   地址组
-   有状态检查

🟡

#### Standard

-   **FQDN** 对象
-   **地理位置**
-   威胁情报
-   按南北向流量 GiB 计费

🔴

#### Enterprise

-   **IDPS**（入侵防御）
-   反恶意软件沙盒
-   URL 过滤和 TLS 检查
-   按端点 + GiB 计费

#### 政策类型

| 类型 | 范围 | 说明 |
| --- | --- | --- |
| **分层** | 组织 / 文件夹 | 最先评估；使用 `goto_next` 委托（补充）。 |
| **全局网络** | VPC 网络（全局） | 替代/补充 VPC 规则。 |
| **区域网络** | VPC 网络，单个区域 | 用于按区域设置规则。 |
| **区域系统** | 区域 | 由 Google 管理；**仅**可启用/停用日志记录（logging）。 |

#### 评估顺序

**1 · 分层**组织 → 文件夹

**2 · 区域系统**由 Google 管理

**3 · VPC 规则 / 网络政策**按优先级（数字小者优先）

**4 · 隐式**允许出站 · 拒绝入站

*上级政策一旦做出决定（allow/deny）就会终止评估；只有当上级政策委托或不匹配时，才会查询下级政策。*

“VPC 中的规则允许 SSH，但仍然被阻止” → 首先检查**分层政策**（组织/文件夹）：它们**先**被评估。“按国家或域名阻止流量” → **Cloud NGFW Standard**（地理位置 / FQDN）。“检查 TLS、IDPS 或过滤 URL” → **Enterprise**。Cloud IDS 只**检测**；要**阻止**，请使用 NGFW Enterprise。

补充 **Secure Web Proxy**（用于控制出站 Web 流量的托管出站代理）也属于当前考试大纲。

### VPC Service Controls

提升**降低 Google Cloud 服务数据被盗（渗漏）风险**的能力，例如 **Cloud Storage 和 BigQuery**。可创建**边界**，保护您明确指定的服务的资源和数据。边界内通过私有访问使用资源的客户端**无法访问边界外未经授权的资源**。

在**组织级别**（访问政策）创建，**而非项目级别**。

*边界用于隔离项目和服务；桥接允许不同边界之间通信；本地网络通过已授权的 VPN/Interconnect 接入。*

#### 使用场景

-   将 Google Cloud 资源和 VPC 网络隔离在**服务边界**中。
-   通过已授权的 VPN 或 Cloud Interconnect 目标区域的 VPC 网络，**将边界扩展到本地网络**。
-   控制**来自 Internet** 对 Google Cloud 资源的访问。
-   通过**入站和出站规则**保护边界与组织之间的数据交换。
-   通过入站规则，根据客户端属性实现**情境感知**访问。

有一份官方的受支持产品和服务列表；其中突出的是 **Memorystore**。

原始资料称“只有在企业网络内部才能访问资源”。这是一种简化：可以通过**入站规则**（访问级别 / 客户端属性）明确允许来自边界外的访问，其自身的使用场景也说明了这一点。

#### Dry run — 试运行模式

很难预测创建或更改边界的影响。使用 **dry run** 可以创建新边界或修改现有边界，**对环境没有影响**：违反新配置的请求**绝不会被阻止**。

**1 · 以 dry run 创建**新边界或变更

**2 · 分析日志**查找拒绝记录（违规）

**3 · 调整**修正配置

**4 · 应用**切换到 enforced 模式

#### Perimeter bridge — 边界桥接

允许**不同边界**中的项目和服务相互通信。据原始资料，边界桥接**只能在两个项目之间创建**。

未在 MCP 中验证：官方文档将桥接描述为连接**边界**（含成员项目）的资源，并且是双向的；“仅限两个项目”的限制未得到确认。考试中请保留原始资料的说法，但请注意，目前建议使用**入站和出站规则**，而非桥接。

“防止拥有有效凭据的用户将 BigQuery/Storage 存储桶复制到外部项目” → **VPC Service Controls**（IAM 和防火墙无法阻止）。“在不破坏生产环境的情况下测试边界” → **dry run**。“两个边界需要交换数据” → **桥接**（或入站/出站规则）。“在哪个级别创建？” → **组织**。

### Shared VPC

将**多个项目**的资源连接到同一个 VPC 网络，使用该网络的**内部 IP** 安全高效地通信。连接**同一组织**内的项目，无论在同一文件夹还是不同文件夹。适用于**隔离权限**和资源访问。

*一个项目只能是宿主项目或服务项目，不能两者兼任；服务项目只能关联一个宿主项目。*

🏠

#### 宿主项目

VPC 网络及其子网在这里创建。必须将其**启用**为宿主项目：

gcloud compute shared-vpc enable <host-project-id>

🔌

#### 服务项目

任何连接到宿主项目的项目。关联方式：

gcloud compute shared-vpc associated-projects add \\
  --host-project=<host-project-id> <service-project-id>

创建 Shared VPC 需要角色 `roles/compute.xpnAdmin`。

#### 特性

-   一个项目**不能同时是宿主项目和服务项目**；因此，服务项目不能作为其他项目的宿主项目。
-   可以创建**多个宿主项目**，但一个服务项目只能关联**唯一一个宿主项目**。
-   网络、子网、辅助范围、防火墙规则和其他资源都在宿主项目中创建；宿主项目将**选定的子网**（包括辅助范围）共享给服务项目。
-   **留置（lien）**：一种特殊锁，防止意外删除宿主项目；当项目不再用作 Shared VPC 时会自动移除。
-   要限制谁可以手动移除留置，需应用**组织级政策**（影响所有项目，而无需逐个项目设置）。
-   **独立项目**：不参与 Shared VPC。**独立 VPC 网络**：位于独立项目或服务项目中、未共享的网络。

### VPC Peering — VPC 网络之间的对等互连

在两个 VPC 网络之间通过**内部 IP** 连接：同一项目、同一组织的不同项目，或**其他组织**的项目。流量保持在 Google 网络内，**不经过公共 Internet**。提供**低延迟**的内部 IPv4 和 IPv6 连接；适用于 Compute Engine、GKE 和 App Engine 灵活环境。

创建和删除 peering 需要角色 `roles/compute.networkAdmin`。

\# Crear un VPC Peering
gcloud compute networks peering create <peering-name> \\
  --network=<network-name> \\
  --peer-project=<peer-project-id> \\
  --peer-network=<peer-network-name>
\# --peer-project: ID del proyecto que contiene la red a la que conectar
\# --peer-network: nombre de la red con la que se intercambia tráfico

**VPC Peering 不支持重叠（overlapping）的子网。**补充 它也**不具有传递性**：如果 A↔B 且 B↔C，A 无法到达 C。并且 peering 必须从**两侧**创建才会生效。

#### 何时选用：Shared VPC 与 VPC Peering

| 标准 | Shared VPC | VPC Peering |
| --- | --- | --- |
| 范围 | 同一**组织** | 同一组织或**其他组织** |
| 网络 | **一个**共享网络（集中控制） | **两个**独立网络，各自管理 |
| 管理 | 集中在宿主项目（`compute.xpnAdmin`） | 分散管理（`compute.networkAdmin`） |
| IP 范围 | 单一地址空间 | **不能重叠** |
| 典型场景 | 中央网络团队 + 按项目划分的独立应用团队 | 连接不同组织的 VPC 或托管服务 |

### Cloud Armor

保护基础设施和应用免受第 3 层或第 4 层 **DDoS** 攻击、**第 7 层容量耗尽型**攻击以及其他针对应用的攻击。利用 **Google 的全球网络和分布式基础设施**检测并吸收攻击，并通过用户可配置的**安全政策**过滤流量。

**Managed Protection Plus 现在称为 Cloud Armor Enterprise。**原始资料（使用“Managed Protection Plus”）描述的是一种将 WAF 和 DDoS Protection 与附加服务结合的订阅。目前有**两个级别**：**Standard** 和 **Enterprise**。Enterprise 有 **Annual**（12 个月承诺）或 **Paygo** 两种方式；两者都包含 Adaptive Protection、Google Threat Intelligence、高级网络 DDoS 防护和 WAF；**只有 Enterprise Annual** 包含 **DDoS bill protection** 和 **DDoS response support**。

| 容量 | Standard | Enterprise Paygo | Enterprise Annual |
| --- | --- | --- | --- |
| 安全政策 / WAF | ✔ | ✔ | ✔ |
| Adaptive Protection · Threat Intelligence · 高级网络 DDoS 防护 | — | ✔ | ✔ |
| DDoS bill protection · DDoS response support | — | — | ✔ |

注意：简报只验证了 **Enterprise** 包含的内容；Standard 不包含这些高级功能只是推断（未详细验证）。

#### 可用于创建 Cloud Armor 政策的条件

🌐

#### IP

表达式匹配来自某个 **IP 地址**的请求。

🍪

#### Cookie

带有**特定值** Cookie 的请求。

🗺️

#### 区域

来自**特定区域**的请求。

🧭

#### 路径（path）

**URI** 是否匹配某个**正则表达式**。

🔑

#### 标头

**经 Base64 解码**后的 `user-id` 标头值包含特定值。

💉

#### SQLi

针对 **SQL 注入**攻击的一组**预配置**表达式。

“在 HTTP(S) 负载均衡器前阻止恶意 IP、某个国家或 SQLi/XSS 模式” → **Cloud Armor**（附加到后端服务的政策）。“吸收容量耗尽型 DDoS” → Cloud Armor，利用 Google 全球网络。“防范 DDoS 峰值带来的账单” → **Enterprise Annual**。Cloud Armor **不能**取代 VPC 防火墙：一个在边缘/L7 过滤，另一个按虚拟机过滤。

### 何时用什么

| 题干需求 | 选择 |
| --- | --- |
| 允许/拒绝 VPC 中虚拟机之间的端口和 IP | VPC 防火墙规则 / **Cloud NGFW Essentials 政策** |
| 按 **FQDN** 或**地理位置**阻止 | Cloud NGFW **Standard** |
| IDPS、反恶意软件、TLS 检查、URL 过滤 | Cloud NGFW **Enterprise** |
| 适用于整个组织或文件夹的规则 | **分层**防火墙政策 |
| 防止 BigQuery/Storage 数据渗漏 | **VPC Service Controls** |
| 在不阻止流量的情况下测试边界 | **Dry run** |
| 为多个项目提供集中管理的公共网络 | **Shared VPC** |
| 连接两个 VPC（包括其他组织的），且无重叠 | **VPC Peering** |
| 边缘的 WAF 和 L3/L4/L7 DDoS 防护 | **Cloud Armor** |

### 自测（PNE 场景）

**一条优先级为 100 的 VPC 规则允许来自 0.0.0.0/0 的 tcp:22，但 SSH 连接失败。没有其他 VPC 规则会阻止它。您去哪里排查？**

查看**分层防火墙政策**（组织/文件夹）和区域系统政策：它们比 VPC 规则**先**评估。那里的 `deny` 规则优先生效。使用 **Firewall Insights** 或 **Connectivity Tests** 定位阻止流量的规则。
**您想阻止发往某个特定域名（按名称）的出站流量，无需维护 IP 列表，并记录匹配项。您选择什么？**

**Cloud NGFW Standard**：支持 **FQDN** 对象（以及地理位置 / 威胁情报）。Essentials 只使用 IP、端口和协议；Enterprise 增加 IDPS/TLS/URL，此处用不上。
**一位具有有效角色的管理员将存储桶中的数据复制到个人项目。防火墙规则和 IAM 都无法阻止。如何缓解，以及如何在不影响生产环境的情况下测试这一变更？**

创建一个 **VPC Service Controls 边界**（组织级），包含相关项目和服务（Storage/BigQuery）。先以 **dry run** 部署，查看违规日志，调整入站/出站规则，然后再应用该边界。
**两个服务边界需要在各自的一个项目之间共享数据。使用什么资源？**

**perimeter bridge**（边界桥接），允许不同边界的项目/服务之间通信。现代替代方案：**入站和出站规则**。
**一个中央网络团队需要管理子网和防火墙，同时三个团队在各自的项目中部署虚拟机，使用同一网络的内部 IP。应采用什么设计和角色？**

**Shared VPC**：一个宿主项目（使用 `gcloud compute shared-vpc enable` 启用）和三个关联的服务项目。需要 `roles/compute.xpnAdmin`。一个服务项目不能关联到两个宿主项目。
**您需要将自己的 VPC 与另一个组织的 VPC 连接，但两者都使用 10.0.0.0/16。VPC Peering 可行吗？**

**不行**：VPC Peering 不支持重叠子网。必须重新设计地址范围（或使用其他连接方式，如 Private Service Connect 或 NAT）。

未验证：`default-allow-icmp` 的确切优先级（原始资料：65535，文档：65534）、“桥接仅限两个项目”的限制，以及 Cloud Armor Standard 与 Enterprise 的细节差异。防火墙的评估顺序取自已验证的简报。

06

## 托管网络服务

CDN、服务网格、NAT、Network Connectivity Center、Network Service Tiers 和 Service Directory：补全 PNE 考试“配置托管网络服务”目标的各个组件。

**对原始资料的更正。**已将命令中的弯引号规范化（`“…”` → `"…"`），将“VIP (Volatile IP)”更正为 **VIP = Virtual IP**，并修正了小的笔误（_perta_ → 门、_habilitador_ → 已启用、_Pâra_）。负载均衡器的旧名称（“全局或经典外部 HTTP(S)”）按当前分类显示：**全局或经典外部 Application Load Balancer**。

🚀

#### Cloud CDN

位于 Google 边缘的缓存，基于外部 Application LB。

🕸️

#### Cloud Service Mesh

前身为 Traffic Director：用于应用网络的托管控制平面。

🚪

#### Cloud NAT

为没有外部 IP 的资源提供托管的出站 NAT。

🧭

#### Network Connectivity Center

用于混合及 VPC 间连接的中心辐射型（hub-and-spoke）架构。

🎚️

#### Network Service Tiers

面向 Internet 流量的 Premium 与 Standard。

📒

#### Service Directory

用于发布和发现服务的统一注册表。

### Cloud CDN — 内容分发网络

使用 **Google 全球边缘网络**将内容交付到离用户更近的位置，加速网站和应用。与**外部 Application Load Balancer 配合使用**（全局或经典）：负载均衡器提供接收请求的前端端口和 IP，以及响应请求的后端。在 Cloud CDN 中，后端也称为**源服务器**。

*Cloud CDN 在边缘工作：缓存命中可省去回源。*

#### 后端类型（源站）

#### 实例组

Compute Engine 的 MIG / 非托管实例组。

#### 可用区 NEG

可用区网络端点组。

#### 无服务器 NEG

一个或多个 App Engine、Cloud Run 或 Cloud Functions 服务（现为 _Cloud Run functions_）。

#### Internet NEG

外部后端：位于本地或其他云的内容。

#### Cloud Storage 存储桶

由负载均衡器提供的静态内容。

**Internet NEG**（外部后端）仅受**外部 Application LB** 支持。如果题干说“内容托管在本地或其他云，我想使用 Google CDN” → Internet NEG + 外部 Application LB + Cloud CDN。

#### 提高缓存命中率（cache hit ratio）

**缓存静态内容**使用 `Cache-Control` 标头

**不要缓存用户专属内容**个性化内容不进入缓存

**自定义缓存键**避免不必要地分散缓存

**排除 / 包含**协议、主机和查询字符串的任意组合

-   **默认 TTL：3600 s（1 小时）。**
-   要**避免 Cloud CDN 缓存** Cloud Storage 存储桶的内容：设置 `cache-control:private` 并**禁用签名 URL**。

#### 缓存失效

缓存中的对象会一直保留到过期，或被淘汰以腾出空间给新内容。如果需要提前移除，请发出**失效请求**：缓存将忽略该对象或该组对象。共有三种类型：

| 范围 | 命令 |
| --- | --- |
| 单个文件 | `gcloud compute url-maps invalidate-cdn-cache <lb-name> --path "/my-path/file.jpg"` |
| 整个目录 | `gcloud compute url-maps invalidate-cdn-cache <lb-name> --path "/my-path/*"` |
| 全部 | `gcloud compute url-maps invalidate-cdn-cache <lb-name> --path "/*"` |

#### 压缩

-   Cloud CDN 为无法压缩响应的源站提供**动态压缩**。最佳实践：**在源站压缩**，以降低缓存填充成本。
-   如果响应本应被压缩却没有压缩，请检查 Web 服务器：有些服务器会**禁用压缩**，当请求带有 `Via` 标头时（该标头表示请求经过代理转发，外部 Application LB 就是这样做的）。需要覆盖该默认值。

**nginx** 示例（`nginx.conf`，位于 `http` 段内）：

\# Habilita la compresión, incluidas las solicitudes enviadas por un proxy (p. ej. el Application LB externo)
gzip\_proxied any;
\# Agrega un encabezado Vary: Accept-Encoding a las respuestas
gzip\_vary on;

补充 后端缓存模式：`CACHE_ALL_STATIC`（默认）、`USE_ORIGIN_HEADERS` 和 `FORCE_CACHE_ALL`；此外还支持签名 URL 和签名 Cookie 以保护内容。未在 MCP 中验证：属于通用知识。

### Traffic Director → Cloud Service Mesh

已更新 Anthos Service Mesh 和 Traffic Director **已合并为 Cloud Service Mesh**。Traffic Director 的架构是全局的多租户托管控制平面。旧版托管 `ISTIOD` 控制平面和 GKE 中的集群内控制平面**自 2026 年 9 月 28 日起已弃用**：请迁移到 `TRAFFIC_DIRECTOR` 实现。

这是一个用于**应用网络的托管控制平面**。它可以交付**全局且高可用**的服务，具备高级应用网络能力，如**流量管理**和**可观测性**。它有助于应对现代基于服务的部署所面临的挑战，并支持**服务网格**（例如在全局网格中运行微服务）及其他部署模式。

🧠

#### 控制平面

由 Google 管理，全局；您无需运维控制平面。

🔀

#### 流量管理

网格中服务之间的高级路由。

👁️

#### 可观测性

微服务之间流量的可见性。

补充 数据平面代理（sidecar 中的 Envoy 或 gRPC _proxyless_）通过 xDS API 从控制平面获取配置；在 Traffic Director 中使用负载均衡方案 `INTERNAL_SELF_MANAGED`。未在 MCP 中验证。

### Cloud NAT

**托管、分布式、软件定义**的网络地址转换服务。允许**没有外部 IP** 的资源建立到 Internet 的**出站连接**。支持 **TCP、UDP 和 ICMP**。

*仅出站 NAT；发往 Google API IP 的流量不进行转换。*

#### 覆盖的资源（出站连接）

-   **没有外部 IP 的 GCE 实例**：更新、补丁、配置管理……
-   **GKE 私有集群**。
-   **Cloud Run**、**Cloud Functions** 和 **App Engine（标准环境）**，通过**无服务器 VPC 访问通道**（Serverless VPC Access）。

#### 工作方式与优势

-   没有瓶颈（_chokepoints_）：**不依赖单一物理设备**；高度可靠、高效且可扩展。
-   **随网络规模扩展**，无需添加或管理其他 NAT 网关。
-   减少每台虚拟机对公网 IP 的需求，包括**自动扩缩的 MIG**；自动扩展所用 NAT IP 的数量。
-   NAT 网关配置在 **Cloud Router** 上，由其提供**控制平面**并包含 NAT 的参数。
-   仅**出站 NAT**（_outbound_）。**没有入站 NAT**：VPC 外部的主机无法直接访问私有实例，这些实例保持隔离。

#### NAT 的 IP 分配

#### 手动

由您预留地址：当对方按来源 IP 过滤时很有用（在接收端允许 NAT 地址）。

#### 自动

NAT IP 会根据实例数量自动分配和扩展。

在采用**手动**分配的公共 NAT 网关中，减少 NAT IP 时您可以选择：

-   **移除**手动分配的 IP：已建立的 NAT 连接会**立即中断**。
-   手动**排空（drain）**该 IP：现有连接正常结束后再移除。

#### Cloud NAT + Private Google Access

**从不进行 NAT**发往 Google API 和服务外部 IP 的流量：在内部路由

**自动启用**将网关应用于子网范围时，Google 会在该范围启用 Private Google Access

**无法停用**只要有网关为该范围提供 NAT

#### Cloud NAT 日志

Cloud NAT 的网络遥测数据。可在**创建**网关时或**编辑**现有网关时启用。

-   当使用 NAT **创建连接**时，以及**数据包因端口不可用而被丢弃（drop）**时，会生成日志。
-   可记录 NAT 的**连接和/或错误**；仅包含 **TCP 和 UDP 流量**。
-   日志速率上限：每个 vCPU 每秒最多 **50–100 条**。
-   只有**两种类型**会发送到 Cloud Logging：Translation logs Error logs
-   在 **Logs Explorer** 中：按资源 **Cloud NAT Gateway** 过滤，也可按区域或具体网关过滤。

\# Ampliación (no verificado en el MCP): crear pasarela NAT con registros de errores
gcloud compute routers nats create my-nat --router=my-router --region=europe-west1 \\
  --auto-allocate-nat-external-ips --nat-all-subnet-ip-ranges \\
  --enable-logging --log-filter=ERRORS\_ONLY

“没有外部 IP 的虚拟机需要下载补丁” → **Cloud NAT**。“Internet 上的某方必须向虚拟机发起连接” → Cloud NAT **不适用**（没有入站 NAT）：请使用负载均衡器、外部 IP 或协议转发。“因端口不可用而丢包” → 查看 **Error logs**（端口耗尽）；补充 补救措施：增加 NAT IP、提高每台虚拟机的最小端口数，或使用动态端口分配。

### Network Connectivity Center (NCC)

采用**中心辐射型（hub-and-spoke）**架构的连接产品，通过一个逻辑上集中的平台管理混合连接。每个连接资源是一个**辐射（spoke）**；每个辐射连接到一个**中心（hub）**，即中央管理资源。支持**站点间数据传输**。

*中心辐射型：VPC↔VPC、站点到云和站点到站点连接（通过 Google 网络进行站点间数据传输）。*

已更新 原始资料称“两种辐射类型”。如今 NCC 有：**VPC spokes**、**producer VPC spokes**、**NCC Gateway spokes**（安全服务插入，例如第三方 SSE）和 **hybrid spokes**（Interconnect VLAN 连接、HA VPN 隧道、router appliance 虚拟机）。Hub 是**全局逻辑**资源。原始资料还补充说“只支持这两种类型之一，不能同时使用”：与当前文档**未验证**，请在采信前核对。

#### 原始资料中的辐射类型

#### VPC 辐射

将多个 VPC 相互连接，无论它们位于同一组织还是不同组织的项目中。

#### 混合辐射

-   **HA VPN** 隧道
-   Cloud Interconnect 的 **VLAN** 连接
-   **路由器设备**辐射（router appliance）

#### 支持的功能

| 容量 | 说明 |
| --- | --- |
| **VPC ↔ VPC** | 连接多个 VPC 网络（同一或不同项目/组织）。 |
| **Site-to-cloud** | 通过路由器设备虚拟机将外部网络连接到 VPC。对于本地 ↔ Google Cloud，**无需任何配置**：创建辐射时会自动启用 site-to-cloud 连接。 |
| **VPC 间管理** | 使用路由器设备虚拟机管理 VPC 网络之间的连接。 |
| **Site-to-site data transfer** | 将 Google Cloud VPC 用作 **WAN**，通过 Cloud VPN 隧道、Interconnect VLAN 连接或 router appliance 虚拟机连接外部网络。 |

-   NCC hub **安装的路由**被视为**动态路由**。
-   **Router appliance**：在 GCP 中安装第三方虚拟网络设备（Compute Engine 实例），并与 **Cloud Router** 交换路由。
-   与 **Network Intelligence Center** 集成，用于监控、可视化和测试中心辐射型架构（Google Cloud、本地及其他云）的连通性。

#### 共享 VPC 与 NCC

**hub 在宿主项目中创建**。最佳实践：将角色 `networkconnectivity.googleapis.com/spokeAdmin` 授予服务项目管理员。

#### 预定义角色

| 角色 | 说明 |
| --- | --- |
| Hub & Spoke Admin  
`roles/networkconnectivity.hubAdmin` | 对 hub 和辐射资源拥有完全控制权。 |
| Hub & Spoke Viewer  
`roles/networkconnectivity.hubViewer` | 对 hub 和辐射只读。 |
| Spoke Admin  
`roles/networkconnectivity.spokeAdmin` | 对辐射拥有完全控制权，对 hub 只读。 |

这些角色可以在项目级别分配。

**NCC 不支持：****IPv6** 寻址；**BGP 团体属性**；**旧版（legacy）VPC 网络**；**经典 Cloud VPN 隧道**。此外，站点到站点数据传输**仅在受支持的区域可用**。

### Network Service Tiers

允许为**发往 Internet 的出站流量**选择不同的网络质量级别，以优化性能或成本：**Premium** 或 **Standard**（原始资料称其为“新”；如今已是成熟的级别）。

**Premium**Google 全球网络 · > 100 个 PoP · 全局 SLA

**Standard**成本更低 · ISP · 区域 LB

| 标准 | Premium 默认 | Standard |
| --- | --- | --- |
| 流量路径 | 在 **Google 全球网络**内传输，通过离用户**最近的 PoP** 进出；高性能路由。 | 由 **ISP 网络**而非 Google 网络传送；流量在 Google 网络中的路程很短。 |
| 质量 | 网络资源充足、低延迟、非常可靠；全球私有光纤，拥有**超过 100 个 PoP**。Google Cloud 独有。 | 与其他公有云服务商相当；低于 Premium。 |
| 价格 | 基于流量的**来源和目的地**。 | 更低；基于**来源**（_source-based_）。 |
| SLA | 提供**全局 SLA**。 | **没有全局 SLA**。 |
| 负载均衡 / CDN | **全局负载均衡器**、Cloud CDN。 | 负载均衡器**仅限区域级**（每个区域一个 VIP）。 |
| 优先级 | **性能**是首要考虑因素。 | **成本**是首要考虑因素。 |

#### 决策树

**项目优先考虑什么？**全局性能 vs 成本

**性能 / 全局 SLA / 全局 LB / CDN**→ Premium

**成本最低、用户在单一区域、区域 LB**→ Standard

**Premium 是项目级别的默认值**；可在控制台的 _Network Service Tiers_ 页面更改。也可以按资源设置级别（例如按外部 IP）。

\# Ampliación (no verificado en el MCP): nivel por defecto del proyecto y de una IP
gcloud compute project-info update --default-network-tier=STANDARD
gcloud compute addresses create my-ip --region=europe-west1 --network-tier=STANDARD

“尽量降低出站流量成本；用户不需要全局性能” → **Standard**。“带单个 anycast IP、全局 SLA 的全局 HTTP(S) 负载均衡器” → **Premium**。Standard 仅允许区域级负载均衡（据原始资料）；补充 各级别的 LB 能力已随时间扩展：请查阅当前文档。

### Service Directory

**唯一**的位置，用于以一致、可靠的方式**发布、发现并连接**服务，**与环境无关**。支持 **GCP、多云和本地**的服务，并可扩展到**单个项目内数千个服务和端点**。

📣

#### 发布

注册服务及其端点。

🔍

#### 发现

查询中央注册表，无论服务位于何处。

🔌

#### 连接

在 GCP、多云和本地之间进行一致的解析。

补充 资源模型：**namespace → service → endpoint**（带元数据），可通过 API 或 DNS 查询（由 Service Directory 支持的 Cloud DNS 区域）。未在 MCP 中验证。

### 何时选用什么？

| 题干需求 | 服务 | 要点 |
| --- | --- | --- |
| 加速全局静态内容，减轻源站负载 | Cloud CDN + 外部 Application LB | 缓存键、`Cache-Control`、失效 |
| CDN 后面的本地/其他云源站 | Internet NEG + 外部 Application LB | 仅限外部 Application LB |
| 带托管流量控制的微服务网格 | Cloud Service Mesh（前身为 Traffic Director） | 全局托管控制平面 |
| 需要访问 Internet、没有外部 IP 的虚拟机 | Cloud NAT（基于 Cloud Router） | 仅出站；TCP/UDP/ICMP |
| 多个 VPC 和站点，集中路由 | Network Connectivity Center | Hub 和辐射；不支持 IPv6 和 BGP 团体属性 |
| 使用 Google 网络在站点之间传输 | NCC site-to-site data transfer | 仅限受支持的区域 |
| 全局性能和全局 SLA / 成本最低 | Premium 级别 / Standard 级别 | 默认 Premium |
| 跨多环境的服务注册与发现 | Service Directory | 每个项目数千个端点 |

### 自测（网络工程场景）

**位于启用了 Cloud NAT 的子网中、没有外部 IP 的虚拟机，在高峰时段间歇性丢失出站数据包。您去哪里查看，怀疑什么问题？**

在 Logs Explorer 中启用/查看 **Error** 类型的 **Cloud NAT 日志**（资源 Cloud NAT Gateway）：当**没有可用端口**时数据包会被丢弃。怀疑是端口/NAT IP 耗尽；自动分配时 IP 数量会扩展，手动分配则需要添加 IP。（补充 也可以调整每台虚拟机的最小端口数，或使用动态端口分配。）
**某合作伙伴只允许来自已知 IP 的流量，而您的私有虚拟机通过自动分配 IP 的 Cloud NAT 出站。您要改什么？**

改用**手动分配 NAT IP**，使用预留的外部地址，并告知合作伙伴。之后如果要移除某个 IP，除非先将其**排空（drain）**，否则连接会立即中断。
**更新后，存储桶中后端的内容仍从缓存提供，而您不能等到 TTL（3600 s）到期。怎么办？**

在 url-map 上发起**缓存失效**：`gcloud compute url-maps invalidate-cdn-cache <lb> --path "/ruta/archivo"`（或 `/ruta/*` / `/*`）。今后请使用合适的 `Cache-Control` 或自定义缓存键。
**您的公司在不同组织中有三个 VPC、两条互连和一个 HA VPN，并希望集中交换路由。您会如何设计，并检查哪些限制？**

一个 **Network Connectivity Center hub**：VPC 使用 **VPC 辐射**，VLAN 连接和 HA VPN 隧道使用**混合辐射**。检查是否未使用 **IPv6**、**BGP 团体属性**、**经典 VPN** 或旧版网络（均不支持），并确认 site-to-site 位于**受支持的区域**。hub 的路由被视为动态路由。如果 hub 位于共享 VPC 中，请在**宿主项目**中创建。
**一个全局应用需要低延迟和全局 SLA；另一个低成本的内部应用只在单一区域运行。各分配哪个网络级别？**

第一个：**Premium**（Google 全球网络、全局负载均衡器、全局 SLA）。第二个：**Standard**（成本更低、通过 ISP 路由、区域 LB）。
**您想迁移 GKE 中使用 ISTIOD 的托管网格。应使用哪个控制平面？**

您想迁移 GKE 中使用 `ISTIOD` 的托管网格。应使用哪个控制平面？

**Cloud Service Mesh** 的 **TRAFFIC\_DIRECTOR** 实现：旧版托管 `ISTIOD` 控制平面和集群内控制平面自 2026 年 9 月 28 日起已弃用。

07

## Network Intelligence Center、监控与故障排查

用于在 Google Cloud 网络出现故障前后查看、测试和诊断网络的工具。这是 PNE 考试目标 5（管理、监控和排查网络问题）的核心。

对原始资料的更正：原文宣称“6 项功能”，但实际描述了 **5** 项（Network Topology、Connectivity Tests、Firewall Insights、Performance Dashboard、Network Analyzer）；此处讲解这 5 项。“Overly permissive _role_ insights”实际应为 _rule_ insights（规则，而非角色）。已更正小的笔误（“pro” → “por”、“revisado” → “revisando”）。

### Network Intelligence Center (NIC)

一个统一的控制台，用于**可视化**、**审计**、**监督**和**排查** GCP 网络问题，目标是**在中断和性能问题发生之前加以预防**。

*原始资料中描述的五个 NIC 模块及其与被分析网络的关系。*

🗺️

#### Network Topology

以**图形**方式查看网络。用于探索配置并快速解决问题。

-   选择 _network entities_ 并过滤
-   带有**带宽**信息的通信线路
-   展开/折叠层级
-   选择**时间范围**

限制 不显示与某些托管服务之间的流量：App Engine Memcache、Filestore、Memorystore、Cloud SQL，以及合作伙伴和 Marketplace 解决方案。

🧪

#### Connectivity Tests

诊断 **Google Cloud 内部**或 Google Cloud 与**外部 IP**（本地或其他云）之间的连接问题。有助于**确定问题出在 Google Cloud 内部还是外部**。

-   Google Cloud 支持团队使用的工具
-   原始资料中的示例：无法登录 Compute Engine Linux 虚拟机

upd 模拟数据包的路径，并在受支持的路径上进一步验证数据平面。

🔥

#### Firewall Insights

关于防火墙规则**使用情况**及其对 VPC 影响的报告。揭示配置错误，并找出可以更严格的规则。

-   识别规则配置错误
-   识别安全攻击
-   优化规则并加强安全边界

⏱️

#### Performance Dashboard

**实时**显示有虚拟机的**可用区**之间的**延迟**和**丢包**指标。可以了解在哪里丢包，以及问题是否出在网络。

-   _Worker_ 运行在托管 VM 的**物理主机**上
-   通过与真实流量相同的网络注入和接收**探测数据包**
-   不占用 VM 资源；VM 看不到这些流量

🔬

#### Network Analyzer

-   自动监控 VPC 配置，检测错误和**非最优**配置
-   提供拓扑、防火墙、路由、依赖关系以及服务/应用连接性的洞察
-   识别故障，给出**根本原因**并建议解决方案
-   **持续**运行，由实时配置变更触发

📊

#### Cloud Monitoring

使用 Google Cloud 的监控工具创建**指标和告警**，以便在发生故障时收到通知（VPN、Interconnect、负载均衡器、flow logs 等）。

#### Firewall Insights：没有显示结果时

#### 1 · 未启用日志

防火墙规则未启用**日志记录（logging）**；这是必需的。

#### 2 · 选项已关闭

未启用“**Overly permissive rule insights**”：该选项**默认处于停用状态**。

#### 3 · ICMP 流量

分析**不包含 ICMP** 流量：不会有任何记录。

**Overly permissive rule insights**：检测 _allow_ 规则中**未使用的**规则、_allow_ 规则中含有**未使用属性**的规则，以及 _allow_ 规则中属性可能**定义过于宽泛**的规则。

要查看详细信息，必须启用**防火墙规则日志**。如果想避免存储费用，可以在展开日志详情时**停用元数据字段**。

upd 在实践中，**VPC 防火墙规则**正逐步被 **Cloud NGFW 政策**取代（分层政策、全局/区域级网络政策）。Firewall Insights 仍是检测**被遮蔽规则**和过于宽松规则的工具。Network Analyzer 现被描述为持续检测配置错误，并提供根本原因和建议。

### 网络监控与故障排除

根据 **DORA**（_DevOps Research and Assessment_；原文写作“DevOps Resource and Assessment”），监控是“收集、分析和使用信息以跟踪应用和基础设施，从而指导业务决策的过程”。它是一项**关键能力**，因为能让人洞察系统和工作情况。

#### 分层故障排除流程 ampliación

自下而上排查，并用合适的工具排除各层。NIC 工具来自原文；分层顺序是实用的考试指南。

**1 · 是 Google Cloud 的问题还是外部问题？**对外部 IP 做 Connectivity Test。如果 GCP 中模拟的路径正确，则故障在外部（本地 / 其他云）。

**2 · 物理层 / 混合链路**VPN 隧道、VLAN 连接和 Interconnect 的状态；Cloud Router 的 BGP 会话（在 Cloud Monitoring 中告警）。用 Performance Dashboard 查看可用区之间的延迟/丢包。

**3 · 寻址与路由**子网正确、范围不重叠、路由表和_下一跳_（Network Analyzer 和 Connectivity Test 会指出所应用的路由）。

**4 · 防火墙**入站/出站规则是否阻断（Connectivity Test 会指出具体规则）。Firewall Insights + 规则日志，用于查看实际使用情况以及被遮蔽或过宽的规则。

**5 · 网络服务：DNS、NAT、负载均衡器**名称解析、Cloud NAT、_health checks_ 和后端状态；负载均衡器日志。

**6 · 应用与 VM**服务是否在端口上监听、客户机操作系统/防火墙、VM 的指标和日志。

#### 症状 → 工具

| 症状 / 需求 | 工具 | 原因 |
| --- | --- | --- |
| 无法通过 SSH 登录 Linux VM | **Connectivity Test** | 显示是路由还是防火墙规则丢弃了数据包。 |
| 故障出在 Google Cloud 还是本地？ | **Connectivity Test** | 隔离问题出在哪一侧。 |
| 想查看资源如何连接以及有多少流量 | **Network Topology** | 带有通信线路和带宽的拓扑图。 |
| 可用区之间的丢包或延迟 | **Performance Dashboard** | 在物理主机上探测；判断是否为网络问题。 |
| 未使用或过宽的防火墙规则 | **Firewall Insights** | 使用情况指标和 _overly permissive rule insights_。 |
| 持续检测配置错误及其根本原因 | **Network Analyzer** | 由配置变更触发的持续分析。 |
| 出现故障时通知我 | **Cloud Monitoring**（指标和告警） | 自动通知。 |

**考试规则。**“连接问题 / 判断是 GCP 还是外部” → **Connectivity Test**。“可用区之间丢包 / 延迟” → **Performance Dashboard**。“未使用或过于宽松的防火墙规则” → **Firewall Insights**（必须启用日志记录！）。“自动检测到错误配置并给出建议” → **Network Analyzer**。“看不到 Cloud SQL、Memorystore 或 Filestore 的流量” → 这是 **Network Topology 的限制**，不是网络故障。

### 何时用什么

| 我需要… | 使用 | 注意 |
| --- | --- | --- |
| 按需对某条路径做一次性测试 | Connectivity Tests | 模拟；也涵盖外部目标。 |
| 持续监视配置 | Network Analyzer | 自动运行并建议解决方案。 |
| 传输质量（延迟/丢包） | Performance Dashboard | 在有 VM 的可用区之间；不占用 VM 资源。 |
| 防火墙规范管理 | Firewall Insights | 需要日志并启用 overly permissive。 |
| 全局视图和带宽 | Network Topology | 不显示某些托管服务。 |
| 向团队告警 | Cloud Monitoring | 指标 + 告警政策。 |

### 自测

**管理员无法通过 SSH 登录 Compute Engine 的 Linux VM，而你不知道是规则、路由还是企业网络造成的阻断。你首先做什么？**

运行 **Connectivity Test**（源：管理员的 IP 或 VM；目标：该 VM；TCP/22）。它会指出数据包在哪一跳或哪条规则处被丢弃，有助于隔离问题出在 Google Cloud 内部还是外部（这正是原文自己的示例）。
**你已启用 Firewall Insights，但没有任何关于宽松规则的结果。列出三个最可能的原因。**

(1) 规则未启用**日志记录**；(2) 未启用 **Overly permissive rule insights** 选项（默认停用）；(3) 你查看的是 **ICMP** 流量，而分析不包含它。
**用户发现不同可用区的两台 VM 之间速度变慢。你需要确定原因是 Google 网络还是你的应用。使用哪个模块？**

**Performance Dashboard**：显示可用区之间的延迟和丢包，数据由物理主机上的探测器在与真实流量相同的网络中测得。如果指标正常，问题很可能出在应用或 VM 上。
**你希望在配置变更导致某服务失去连接时收到通知，并获知原因和解决办法。使用哪个工具？**

**Network Analyzer**：持续运行，实时响应配置变更，识别根本原因并推荐解决方案。基于指标的告警（例如隧道中断）通过 Cloud Monitoring 创建。
**在 Network Topology 中看不到集群与 Cloud SQL 之间的流量。这是网络故障吗？**

不一定：Network Topology **不显示进出某些托管服务的流量**（App Engine 的 Memcache、Filestore、Memorystore、Cloud SQL 以及合作伙伴/Marketplace 解决方案）。请用 Connectivity Test 验证连接性。

08

## GKE 中的网络

GKE 如何为节点、Pod 和 Service 分配 IP，如何保护控制平面，以及地址耗尽时会出什么问题。PNE 考试的常见问题。

对原文的更正：“使用自定义子网创建集群”一节**为空**；下文已补全并标记为 ampliación（本次修订中未对照官方文档验证）。已将“pro nodo”更正为“por nodo”，“alías”更正为“alias”，并统一 gcloud 标志的格式。原文中的“--create-subnetwork name=my-subnet-1”按原样有效。

### VPC 原生集群与基于路由的集群

区别在于**Pod 之间的流量如何路由**：使用**别名 IP** → **VPC 原生**（VPC-native）；使用 **Google Cloud 路由** → **基于路由**（route-based）。

*VPC 原生（次要范围 + 别名 IP）与基于路由（每节点一个 /24 和一条路由）对比。*

| 方面 | VPC 原生 别名 IP | 基于路由 route-based |
| --- | --- | --- |
| Pod ↔ Pod 路由 | 别名 IP | Google Cloud 路由 |
| 范围 | 一个范围用于 Pod，**另一个**用于 Service（子网的次要范围） | Pod 和 Service **共用一个**范围 |
| 每节点的 Pod IP | 可配置（_每节点最大 Pod 数_） | 每个节点分配一个 **/24** 供 Pod 使用 |
| 配置 | 更**灵活**、可调整 | 更死板 |
| 如何识别 | 子网中有别名 IP 范围 | 路由的 `next hop` = 集群中某个节点的名称 |

**考试规则。**“次要范围 / 别名 IP / 可配置的每节点最大 Pod 数” → **VPC-native**。“路由的_下一跳_是集群中的节点” → **基于路由**。要配置“每节点最大 Pod 数”，必须使用 **VPC-native**。ampliación 新集群默认以 VPC-native 方式创建，这也是推荐的模型。

### 可访问控制平面的 IP 范围

适用于两种不同情况：使用**自动**子网或**自定义**子网创建集群。

#### 情况 1 · GKE 自动创建子网

🌐

#### 节点子网

已启用**专用 Google 访问通道**。

🧩

#### 两个次要范围

一个用于 **Pod**，另一个用于 **Service**。

🎛️

#### 控制平面范围

一个内部 IP 范围（_在 Autopilot 中可选_）。它是**永久性的**，并且在 VPC 中必须**唯一**。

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

`--enable-master-authorized-networks` 将对**公共端点**的访问限制在已授权的范围内。只有以下范围可以访问控制平面：

新子网的**主要范围**（节点）

用于 Pod 的**次要范围**

**已授权范围**（例如 203.0.113.0/29）

#### 情况 2 · 自定义子网 ampliación

原文将此节留空。总体思路（本次修订中未验证）：先创建带有**次要范围**（Pod 和 Service）的子网，并在创建集群时指定它们；控制平面仍需要 `--master-ipv4-cidr` 范围，该范围在 VPC 中必须唯一；如果节点是私有的，还需在子网中启用专用 Google 访问通道。

\# Ampliación (no verificada): clúster VPC-native en subred existente
gcloud container clusters create my-cluster \\
  --enable-ip-alias \\
  --network my-vpc --subnetwork my-subnet \\
  --cluster-secondary-range-name pods-range \\
  --services-secondary-range-name services-range \\
  --enable-private-nodes --master-ipv4-cidr 172.16.0.16/28

### GKE 与 Cloud Armor

要用 Cloud Armor 保护部署在 GKE 上的应用，在选择**目标**时必须指明它是 **GKE Ingress**。然后创建一个引用该政策的 **BackendConfig** 对象：

apiVersion: cloud.google.com/v1
kind: BackendConfig
metadata:
  name: my-backendconfig
spec:
  securityPolicy:
    name: "cloud-armor-policy-name"

ampliación BackendConfig 通过注解 `cloud.google.com/backend-config` 与 Service 关联；GKE 外部 Ingress 会创建一个 Application Load Balancer，Cloud Armor 就应用在这里。

upd Cloud Armor 现在有两个层级：**Standard** 和 **Enterprise**（以前称为“Managed Protection Plus”；有 Annual 和 Paygo 两种模式）。

### 每节点最大 Pod 数（GKE Standard）

该值决定**分配给节点的 IP 地址范围的大小**。节点上的 Pod 从该节点的 CIDR 范围获取地址。GKE 用此数量判断是否有容量调度 Pod，并且只统计分配给该节点且尚未终止的 Pod。

#### 仅限 VPC-native

只有 VPC 原生集群才能配置每节点最大 Pod 数。

#### 受地址数量限制

创建节点受 Pod 范围内可用地址数量的限制。

#### 系统 Pod

降低上限时，统计的是工作负载的 Pod **以及系统 Pod**。

-   在**创建集群**或**节点池**时设置；之后**无法更改**。
-   如果 Pod IP 用完，可以通过**多个不连续的 Pod CIDR** 添加额外范围。
-   在 `gcloud` 中：`--default-max-pods-per-node`。**最大 256**；若省略，默认值为 **110**。

| 每节点最大 Pod 数 | 每节点预留的 Pod CIDR ampliación |
| --- | --- |
| 8 | /28 |
| 16 | /27 |
| 32 | /26 |
| 64 | /25 |
| 110（默认） | /24 |
| 256 | /23 |

本次修订中未验证的经验规则：GKE 预留的地址数大约是最大 Pod 数的**两倍**，以便 Pod 轮换。原文参考：cloud.google.com/kubernetes-engine 上的“flexible-pod-cidr”文档（集群的 CIDR 范围）。

规模估算：最大节点数 ≈ Pod 范围大小 ÷ 每节点 CIDR。减少每节点 Pod 数可在相同范围内容纳**更多节点**，但每个节点上的 Pod 更少（请记住系统 Pod）。

### GKE 故障排除

⏳

#### VPC-native 集群卡在“provisioning（正在配置）”

如果集群长时间处于配置状态，原因是 **Pod 范围内没有足够的 IP 地址**。

-   检查 Pod 次要范围的大小和每节点最大 Pod 数
-   通过额外的不连续 Pod CIDR 进行扩展

🛡️

#### 安全漏洞：限制 Pod 之间的通信

必须在 GKE 集群中配置**网络政策（NetworkPolicy）**。

-   ampliación 需要启用网络政策强制执行（Calico）或 Dataplane V2

### 何时用什么

| 需求 | 选择 |
| --- | --- |
| Pod 和 Service 使用独立范围，并可调整每节点 Pod 数 | **VPC-native** 集群（别名 IP） |
| 限制谁可以访问控制平面的公共端点 | `--enable-master-authorized-networks` + `--master-authorized-networks` |
| 节点无公共 IP，控制平面使用内部范围 | `--enable-private-nodes` + `--master-ipv4-cidr` |
| 对 GKE 服务应用 Cloud Armor | **Ingress** + **BackendConfig**（`securityPolicy`） |
| 安全事件后隔离 Pod | **NetworkPolicy** |
| 在相同 Pod 范围内容纳更多节点 | 减小 `--default-max-pods-per-node`（创建时）或添加不连续的 Pod CIDR |

**陷阱。**(1) 每节点最大 Pod 数：创建集群/节点池后**无法更改**；默认 **110**，最大 **256**。(2) 控制平面范围是**永久且唯一的**（在 VPC 中）。(3) 集群卡在 provisioning = **缺少 Pod IP**。(4) 基于路由：**每节点一个 /24**，Pod 和 Service 共用一个范围。

### 自测

**创建 VPC-native 集群时，它长时间停留在“provisioning（正在配置）”。最可能的原因是什么，如何缓解？**

**Pod 地址范围内的 IP 不足**。缓解办法：使用更大的 Pod 范围、创建时减少每节点最大 Pod 数，或通过多个不连续的 Pod CIDR 添加额外的 Pod 范围。
**节点池是用默认的每节点最大 Pod 数创建的，现在你想减小它。可以修改吗？**

不可以：创建集群或节点池后，该值**无法更改**。需要用所需的值创建新的节点池（`--default-max-pods-per-node`；默认 110，最大 256）。此外，它只能在 VPC-native 集群中配置。
**你需要用 Cloud Armor 保护 GKE 上的应用。要创建哪些资源？**

目标类型为 **GKE Ingress** 的 Cloud Armor 政策，以及一个 **BackendConfig** 对象，其 `spec.securityPolicy.name` 指向该政策。
**由于出现安全漏洞，你必须阻止 Pod 之间自由通信。你要配置什么？**

在 GKE 集群中配置**网络政策（NetworkPolicy）**，以限制 Pod 之间的通信。
**列出 VPC 路由时，你看到一些路由的下一跳是 GKE 集群中多个节点的名称。这是哪种集群，对 Pod 意味着什么？**

列出 VPC 路由时，你看到一些路由的_下一跳_是 GKE 集群中多个节点的名称。这是哪种集群，对 Pod 意味着什么？

这是**基于路由**的集群：每个节点为其 Pod 分配一个 **/24** 范围，集群为 Pod 和 Service 共用一个范围。VPC 原生集群则使用别名 IP，Pod 和 Service 各有一个范围。
**你的私有集群应当可以从办公室（203.0.113.0/29）管理，但不能从互联网管理。你怎么做？**

启用**控制平面授权网络**：`gcloud container clusters update … --enable-master-authorized-networks --master-authorized-networks 203.0.113.0/29`。只有子网的主要范围、Pod 次要范围和已授权范围才能访问控制平面。

09

## 附录：旧版网络、可观测性与词汇表

考试中用作干扰项或故障排除细节的零散知识点：legacy networks、IP forwarding、日志、健康检查范围、签名 URL、Golden Signals 以及缩略语词汇表。

**对原文的更正：**“PerKit” → **PerfKit** Benchmarker，“Jija2” → **Jinja2**，“dónd ey” → “dónde y”，“par ayudar” → “para ayudar”，“habilita” → “habilitar”，以及“los backends”中多余的空格。词汇表中的空白定义（MTU、WAN、SD-WAN、BGP、TLS、PoP）已在下文补全，并标记为 ampliación。

### 旧版网络（Legacy Network）

**已过时：**无法再创建，且许多 Google Cloud 新功能不支持它们。最佳实践：使用 **VPC 网络**。（本指南中未对照官方文档验证该信息：视为一般常识，“不要再创建此类新网络”。）

| 方面 | 旧版网络 ❌ | VPC 网络 ✅ |
| --- | --- | --- |
| 创建 | 无法再创建 | 可以创建 |
| IP 范围 | 单一全局范围，不可划分为子网 | 可划分为子网 |
| 子网 | 不存在区域级子网 | 每个区域有零个或多个子网 |
| 网络工具 | 某些功能不可用 | 所有 Google Cloud 网络工具 |

如果题干描述的是**只有一个全局范围、没有子网**的网络，并要求使用现代功能 → **迁移到 VPC**（没有“再创建一个 legacy”这个选项）。

### IP forwarding（IP 转发）

🔀

#### 默认：已停用

VM 会丢弃源/目标不是其自身 IP 的数据包。

⚙️

#### 实例级别

按 VM 配置；根据原文，创建后可通过编辑其属性来启用。

🧭

#### 典型用途

ampliación 作为路由下一跳的网络设备（NVA、防火墙、路由器）。

\# ampliación: habilitar al crear la VM
gcloud compute instances create nva-1 --zone=europe-west1-b --can-ip-forward

**未验证：**官方文档指出 `canIpForward` 通常在**创建**时设定；原文称之后可以编辑。在考试或生产环境中采信之前，请核实当前行为。

### Cloud Audit Logs 和 Cloud Logging

**Cloud Audit Logs**：针对 GCP 中所有用户活动，提供**谁在何时何地做了什么**的可见性。可与常用的 SIEM 工具集成。

#### Cloud Logging 的日志类别

☁️

#### Platform Logs

平台日志：由 Google Cloud 服务写入。

🧱

#### Component Logs

与平台日志类似，但由运行在你系统中的 Google 软件组件生成。

🔐

#### Security Logs

回答“谁在何时何地做了什么？”。

-   Cloud Audit Logs
-   Access Transparency

✍️

#### User-written Logs

由你的应用和服务写入。

-   Ops Agent / Agent Log
-   Cloud Logging API
-   Cloud Logging 和客户端库

🌍

#### Multicloud & Hybrid-cloud logs

来自其他云服务商和混合云的日志。

### Health checks（健康检查）

要使其正常工作，必须创建一条**入站（allow）**防火墙规则，允许 Google 探测系统的流量到达后端。没有它，后端会被标记为 **unhealthy**。

| 探测的源范围 |
| --- |
| `35.191.0.0/16` |
| `130.211.0.0/22` |
| `209.85.152.0/22` |
| `209.85.204.0/22` |

*没有入站规则时，即使应用正常运行，后端也会显示为不健康。*

**未验证：**原文将 4 个范围归为一组。根据负载均衡器类型，Google 记录的子集各不相同（例如大多数使用 `35.191.0.0/16` 和 `130.211.0.0/22`；外部 passthrough 使用 `209.85.*` 范围）。请在最新文档中确认你的负载均衡器的确切范围。

### 为存储桶创建签名 URL

**1 · 创建签名请求密钥**存储桶需要启用 Cloud CDN 访问（backend bucket）。

**2 · 添加密钥**将创建的密钥与存储桶关联。

**3 · 为 Cloud CDN 服务账号授权\***角色：`objectViewer`。

**4 · 生成签名 URL**只能使用 gcloud（控制台中没有此功能）：`gcloud compute sign-url`。

\# ampliación: ejemplo orientativo de los 4 pasos (sustituye valores)
head -c 16 /dev/urandom | base64 | tr +/ -\_ | tr -d '\\n' > key.txt
gcloud compute backend-buckets add-signed-url-key BACKEND\_BUCKET --key-name=KEY --key-file=key.txt
gcloud storage buckets add-iam-policy-binding gs://BUCKET \\
  --member=serviceAccount:service-PROJECT\_NUMBER@cloud-cdn-fill.iam.gserviceaccount.com \\
  --role=roles/storage.objectViewer
gcloud compute sign-url "https://DOMINIO/objeto" --key-name=KEY --key-file=key.txt --expires-in=30m

\*Cloud CDN 服务账号**不会出现**在项目的服务账号列表中：它归 Cloud CDN 所有，而不属于项目。参考：[cloud.google.com/cdn/docs/using-signed-urls](https://cloud.google.com/cdn/docs/using-signed-urls)。命令示例属于扩展内容，未对照当前版本的 CLI 验证。

### PerfKit Benchmarker

📊

#### PerfKit Benchmarker

由 Google 创建的**开源**工具，可简化并加速网络性能任务和基准测试（benchmarks）。请参阅其文档以及**VPC 网络设计最佳实践**。

### 可观测性信号：Four Golden Signals

衡量系统**性能和可靠性**的四个信号。

⏱️

#### 延迟（latency）

系统某部分返回结果所需的时间。直接影响用户体验；变化可能预示新出现的问题，或用于衡量改进效果。

**衡量方式：**

-   页面加载延迟
-   等待线程的请求数
-   查询时长（query duration）
-   首次响应时间
-   数据返回完成所需时间

🚦

#### 流量（traffic）

到达系统的请求数。历史趋势可用于**容量规划**和估算基础设施支出。

**衡量方式：**

-   HTTP/s 请求
-   静态与动态
-   网络 I/O
-   并发会话
-   每秒事务数和重试次数
-   活动请求和连接
-   写入/读取 IOPS

📈

#### 饱和度（saturation）

当前需求：服务有多满，重点关注**最受限的资源**。

**衡量方式：**

-   内存、线程池、缓存、磁盘和 CPU 的占用百分比
-   磁盘和内存配额
-   可用连接数
-   系统中的用户数

❌

#### 错误（errors）

衡量故障或其他异常的事件：错误结果或不期望的行为。可能表明存在配置、容量问题或 **SLO 违规**。

**衡量方式：**

-   错误的响应或内容
-   HTTP 400/500 状态码
-   失败的请求、异常、堆栈跟踪
-   未通过 health checks 的服务器
-   断开的连接

| 题干中的症状 | 信号 | 网络指标示例 |
| --- | --- | --- |
| “页面加载变慢” | 延迟 | 首次响应时间 |
| “规划容量 / 成本” | 流量 | 每秒请求数、活动连接数 |
| “资源（配额）几乎耗尽” | 饱和度 | CPU 占用 %、可用连接数 |
| “5xx 增多 / health checks 失败” | 错误 | 500 状态码、失败的请求 |

记住 **L-T-S-E**：Latency、Traffic、Saturation、Errors。失败的 health checks 算作**错误**；受限资源的使用率 % 属于**饱和度**。

### 词汇表（可视化）

📏

#### MTU

**Maximum Transmission Unit**（最大传输单元）。

ampliación 不分片的最大数据包大小；在 VPC 中默认值为 1460 字节，可配置。

📄

#### TFTP

**Trivial File Transfer Protocol**：FTP 的基础版本，用于传输小文件。使用 **UDP 端口 69**。在 Google Cloud 中，它部署在 **network load balancer** 之后使用。

🌐

#### WAN

**Wide Area Network**（广域网）。

ampliación 连接地理位置相距遥远的站点的网络（例如本地 ↔ 云）。

🛰️

#### SD-WAN

**Software-Defined Wide Area Network**（软件定义广域网）。

ampliación 由软件管理、可选择最佳链路的 WAN；在 GCP 中可与 NCC 的路由器设备等集成。

🧭

#### BGP

**Border Gateway Protocol**（边界网关协议）。

ampliación 动态路由协议，Cloud Router 用它与 Interconnect 和 VPN 交换路由。

🔒

#### TLS

**Transport Layer Security**（传输层安全）。

ampliación 传输加密；代理负载均衡器可以终止它（SSL 卸载）。

📍

#### PoP

**Point of Presence**（接入点）。

ampliación Google 在边缘的接入点，在此与服务提供商和 ISP 互连（peering、Interconnect、CDN）。

🧩

#### Deployment Manager

GCP 的服务，用于通过代码自动化部署基础设施。模板使用 **Jinja2** 和 **Python**。

actualizado 已于 2026 年 4 月 1 日终止支持；由 **Infrastructure Manager**（Terraform）取代。

Deployment Manager：数据来自姊妹指南（PCA），已在那里验证；本 PNE 指南未重新验证。在新的网络 IaC 练习中，请使用 **Terraform / Infrastructure Manager**。

### 何时用什么

| 需求 | 选择 |
| --- | --- |
| 谁在何时何地做了什么 | Cloud Audit Logs（Security Logs） |
| VM 上应用的日志 | Ops Agent（User-written Logs） |
| 创建负载均衡器后后端为“unhealthy” | 针对探测范围的 ingress allow 防火墙规则 |
| 通过 CDN 临时访问私有内容 | 签名 URL（`gcloud compute sign-url`） |
| 以可重复的方式衡量网络性能 | PerfKit Benchmarker |
| VM 必须转发不属于自己的流量（设备） | 在实例上启用 IP forwarding |
| 无子网、只有一个全局范围的网络 | Legacy：迁移到 VPC |

### 自测

**你刚创建了一个负载均衡器，所有后端都显示为 unhealthy，但应用通过内部 IP 响应正常。你首先检查什么？**

是否存在一条**入站（allow）**防火墙规则，允许 Google 探测范围（`35.191.0.0/16`、`130.211.0.0/22`；根据负载均衡器类型还包括 `209.85.*`）访问 health check 的端口。没有它，探测无法到达。
**某台 VM 充当防火墙设备并作为路由的下一跳，但它丢弃了过境流量。缺少什么？**

在实例上启用 **IP forwarding**（默认停用；在 VM 级别配置）。没有它，VM 会丢弃目标不是自身 IP 的数据包。
**客户有一个只有单一全局范围的旧版网络，想按区域进行划分。可以吗？**

不可以：旧版网络不支持区域级子网，且已无法再创建。必须迁移到 **VPC 网络**，它支持每个区域零个或多个子网。
**为 backend bucket 生成签名 URL 时，尽管签名正确，却得到 403。该流程中很可能缺少哪一步？**

为 **Cloud CDN 服务账号**授予该存储桶的 `objectViewer` 角色。该账号归 Cloud CDN 所有，不会出现在项目的服务账号列表中，因此必须通过其标识符来授权。
**用户反映速度变慢，你发现多台服务器的 health checks 失败，5xx 上升。这表明哪些 Golden Signals 出了问题？**

**错误**（5xx、未通过 health checks 的服务器），以及由此可能导致的**延迟**。还要检查**饱和度**（CPU、可用连接数）作为根本原因。
**你需要在 Google Cloud 控制台中生成签名 URL。怎么做？**

做不到：只能使用 `gcloud compute sign-url`（或客户端库/自行签名）。控制台不提供此选项。

10

## 最终速查表：快速网络决策

考前最后复习：题干关键词 → 网络决策。

### 关键词 → 服务

| 如果题干说…… | 想到… | 章 |
| --- | --- | --- |
| 从 VPC 解析本地名称 | Cloud DNS 转发区域 | 02 |
| 从本地解析 VPC 的名称 | 入站 DNS 服务器政策 | 02 |
| 多个 VPC 必须查询相同的本地服务器 | DNS peering 区域（无传递式转发） | 02 |
| 同一名称，内外返回不同的响应 | Split horizon DNS | 02 |
| 全局 HTTP/S，单一 anycast IP 和 URL map | 全局外部 Application Load Balancer | 03 |
| 在边缘终止 TCP 并进行 SSL 卸载 | Proxy Network Load Balancer | 03 |
| 保留源 IP、UDP 或非 TCP 协议 | Passthrough Network Load Balancer | 03 |
| 同一会话始终转发到同一后端 | 会话亲和性（Cookie / 客户端 IP） | 03 |
| 到本地的高带宽和可预测的延迟 | Dedicated Interconnect | 04 |
| 在 Google 的托管机房中没有接入点 | Partner Interconnect（L2 或 L3） | 04 |
| 通过互联网进行 IPsec 加密，SLA 为 99.99% | HA VPN（每个接口 2 条隧道） | 04 |
| VPC 与本地之间的动态路由 | Cloud Router (BGP) | 04 |
| 按 FQDN、地理位置或威胁过滤 | Cloud NGFW Standard | 05 |
| 入侵防御、URL 过滤、TLS 检查 | Cloud NGFW Enterprise | 05 |
| 仅检测威胁（不阻断） | Cloud IDS | 01 |
| 防止从托管服务中窃取数据 | VPC Service Controls | 05 |
| 边缘的 WAF 和 DDoS 缓解 | Cloud Armor（高级防护使用 Enterprise） | 05 |
| 无公共 IP 的 VM 访问互联网 | Cloud NAT | 06 |
| 以中心辐射型（hub-and-spoke）连接多个 VPC 和站点 | Network Connectivity Center | 06 |
| 在靠近用户处缓存静态内容 | Cloud CDN | 06 |
| 验证 A 能否到达 B 以及不通的原因 | Connectivity Tests (Network Intelligence Center) | 07 |
| 未使用或过于宽松的防火墙规则 | Firewall Insights | 07 |
| 使用 VPC 可路由 IP 的 Pod | VPC 原生 GKE 集群（别名 IP） | 08 |

### 分层诊断树

**1 · 有路由吗？**Connectivity Tests、路由表、Cloud Router 和 BGP 通告

**2 · 防火墙允许吗？**政策、隐式规则、Firewall Insights、规则日志

**3 · 能解析名称吗？**区域、转发、peering、元数据 169.254.169.254

**4 · 后端健康吗？**Health checks、负载均衡器日志、亲和性和容量

**5 · 是网络还是应用的问题？**Performance Dashboard、Monitoring、Trace、Golden Signals

### 黄金法则

#### 🛡️ 安全

-   优先使用防火墙政策而非 VPC 规则。
-   使用安全标记（Secure Tags），而不是固定 IP。
-   应用前先在 dry run 模式下测试 VPC-SC。

#### 🧱 可用性

-   HA VPN 中每个接口使用两条隧道。
-   Interconnect 要达到 99.99%，需要四条连接。
-   使用全局负载均衡器应对区域级故障。

#### 💰 成本与性能

-   使用 Premium Tier 获得最佳全局性能。
-   使用 Cloud CDN 减少出站流量和延迟。
-   为子网、Pod 和 NAT 的 IP 范围预留充足余量。

### 相对于原始笔记的变化

| 笔记 | 现在 |
| --- | --- |
| Cloud Armor Managed Protection Plus | Cloud Armor Enterprise（Annual 或 Paygo） |
| Traffic Director / Anthos Service Mesh | Cloud Service Mesh |
| VPC 防火墙规则 | Cloud NGFW（Essentials、Standard、Enterprise），含分层政策和网络政策 |
| HTTP(S) LB、TCP/SSL 代理、内部 LB | Application、Proxy Network 和 Passthrough Network Load Balancer |
| NCC 有两种辐条类型 | VPC 辐条、生产方 VPC、NCC Gateway 和混合辐条 |
| 亲和性：客户端 IP、生成的 Cookie 等 | 新增 STRONG\_COOKIE\_AFFINITY；经典负载均衡器仅支持三种选项 |
| Deployment Manager | Infrastructure Manager (Terraform) |

### 最终自测

**两个 VPC 需要解析本地 DNS 的名称，而本地 DNS 仅连接到第一个 VPC。该怎么做？**

在有连接的 VPC 中授权一个**转发**区域，并在第二个 VPC 中创建指向第一个的 **peering** 区域：Cloud DNS 不会向转发目标进行传递式路由。
**你需要在一个区域使用 Dedicated Interconnect 实现 99.99% 的可用性。最少部署什么？**

**四条连接**，分布在同一都会区内两个设施与边缘可用性域的组合中，并配有四个 VLAN 连接。
**Partner Interconnect 服务商替你管理 BGP。这是哪种类型，有什么限制？**

**第 3 层**。可以预先激活连接，但不会传递 MED 值，因此无法用它们来为路由设置优先级。
**你想在 VM 的出站流量中拦截恶意软件并过滤完整 URL。**

**Cloud NGFW Enterprise**（IDPS、反恶意软件沙盒、带 TLS 检查的 URL 过滤）。Cloud IDS 单独使用时只能检测。
**位于经典负载均衡器之后的应用需要基于标头的亲和性。可以实现吗？**

不可以：经典 Application LB 仅支持 **NONE、CLIENT\_IP 和 GENERATED\_COOKIE**。基于标头的亲和性需要较新的全局或区域级 Application LB。

### 资料来源与后续步骤

-   [PCNE 考试官方指南](https://cloud.google.com/learn/certification/guides/cloud-network-engineer)
-   [选择负载均衡器](https://docs.cloud.google.com/load-balancing/docs/choosing-load-balancer) · [Cloud NGFW](https://docs.cloud.google.com/firewall/docs/about-firewalls)
-   [Network Intelligence Center](https://docs.cloud.google.com/network-intelligence-center/docs/overview) · [Cloud Interconnect 的 SLA](https://docs.cloud.google.com/network-connectivity/docs/interconnect/sla)
