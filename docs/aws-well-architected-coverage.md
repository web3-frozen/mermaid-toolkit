# AWS Well-Architected Coverage

Original Mermaid reference architectures derived from public AWS Well-Architected guidance.
These diagrams are not official AWS artwork and do not replace the official documentation.

- Framework snapshot: **AWS Well-Architected Framework, last updated 2026-11-16**
  (https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html)
- Lens catalog: https://docs.aws.amazon.com/wellarchitected/latest/userguide/lens-catalog.html
- Generated into the Mermaid Architecture Toolkit gallery with per-diagram Chinese explanations.

## Phase 1 — Framework overview + six pillar reference architectures (7 diagrams)

| Diagram | Scope |
|---------|-------|
| `phase1/00-framework-overview` | Cloud Foundations, six pillars, lenses, review and mechanisms |
| `phase1/01-operational-excellence` | Change flow, observability, incident response, learning |
| `phase1/02-security` | Governance, identity/permissions, protection, detection/response |
| `phase1/03-reliability` | Multi-AZ, resilient data, backup/DR, monitoring/testing |
| `phase1/04-performance-efficiency` | Edge, compute/data selection, async decoupling, testing |
| `phase1/05-cost-optimization` | FinOps visibility, governance, optimization, lifecycle |
| `phase1/06-sustainability` | Region selection, demand shaping, efficiency, data lifecycle, measurement |

## Phase 2 — Cloud Foundations + Workload pillar questions (57 diagrams)

Official framework question pages: `https://docs.aws.amazon.com/wellarchitected/latest/framework/<page>.html`.

### Cloud Foundations (7)
- FND01 Multi-account environment
- FND02 Identity and access management
- FND03 Central observability management
- FND04 Resource and inventory management
- FND05 Security and compliance
- FND06 Cloud financial management
- FND07 Networking and connectivity

### Operational Excellence (7)
- OPS01 Observe from multiple perspectives
- OPS02 Derive essential insights
- OPS03 Adopt change flow processes with quality gates
- OPS04 Mitigate deployment risks
- OPS05 Establish workload supportability for production
- OPS06 Create an effective event response
- OPS07 Learn and evolve from events

### Security (11)
- SEC01 Securely operate your workload
- SEC02 Identity management
- SEC03 Permissions management
- SEC04 Detection
- SEC05 Protecting networks
- SEC06 Protecting compute
- SEC07 Data classification
- SEC08 Protecting data at rest
- SEC09 Protecting data in transit
- SEC10 Incident response
- SEC11 Application security

### Reliability (13)
- REL01 Manage service quotas and constraints
- REL02 Plan your network topology
- REL03 Design your workload service architecture
- REL04 Design interactions in a distributed system to prevent failures
- REL05 Design interactions in a distributed system to mitigate or withstand failures
- REL06 Monitor workload resources
- REL07 Design your workload to adapt to changes in demand
- REL08 Implement change
- REL09 Back up data
- REL10 Use fault isolation to protect your workload
- REL11 Design your workload to withstand component failures
- REL12 Test reliability
- REL13 Plan for Disaster Recovery (DR)

### Performance Efficiency (5)
- PERF01 Validate workload performance requirements
- PERF02 Compute and hardware
- PERF03 Data management
- PERF04 Networking and content delivery
- PERF05 Monitor, test, and improve workload performance

### Cost Optimization (10)
- COST01 Practice cloud financial management
- COST02 Monitor cost and usage
- COST03 Manage the lifecycle of resources
- COST04 Plan for data transfer
- COST05 Evaluate cost when selecting services
- COST06 Select the correct resource type, size, and number
- COST07 Select the best pricing model
- COST08 Manage demand and supply resources
- COST09 Optimize over time
- COST10 Automate operations

### Sustainability (4)
- SUS01 Measure and monitor sustainability
- SUS02 Optimize resource provisioning
- SUS03 Enhance workload efficiency
- SUS04 Optimize data and processing

## Phase 3 — Official Well-Architected Lenses (15 reference architectures)

One reference-architecture overview diagram per lens currently listed in the AWS Well-Architected
Tool Lens Catalog:

1. Serverless Applications — https://docs.aws.amazon.com/wellarchitected/latest/serverless-applications-lens/
2. SaaS — https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/
3. Container Build — https://docs.aws.amazon.com/wellarchitected/latest/container-build-lens/
4. DevOps — https://docs.aws.amazon.com/wellarchitected/latest/devops-guidance/devops-guidance.html
5. Data Analytics — https://docs.aws.amazon.com/wellarchitected/latest/analytics-lens/
6. Machine Learning — https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/
7. Generative AI — https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/
8. Financial Services Industry — https://docs.aws.amazon.com/wellarchitected/latest/financial-services-industry-lens/
9. Healthcare Industry — https://docs.aws.amazon.com/wellarchitected/latest/healthcare-industry-lens/
10. Government — https://docs.aws.amazon.com/wellarchitected/latest/government-lens/
11. IoT — https://docs.aws.amazon.com/wellarchitected/latest/iot-lens/
12. Migration — https://docs.aws.amazon.com/wellarchitected/latest/migration-lens/
13. Mergers and Acquisitions — https://docs.aws.amazon.com/wellarchitected/latest/mergers-and-acquisitions-lens/
14. Connected Mobility — https://docs.aws.amazon.com/wellarchitected/latest/connected-mobility-lens/
15. SAP — https://docs.aws.amazon.com/wellarchitected/latest/sap-lens/

Total: **79 Well-Architected diagrams** (7 + 57 + 15), each with a companion `.md`
architecture explanation page in the gallery.
