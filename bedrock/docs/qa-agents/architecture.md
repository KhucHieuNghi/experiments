# QA-Agents AWS After-Proposal Architecture

Updated: 2026-07-23  
Status: Implementation architecture draft  
Source of truth: This Markdown file defines the post-proposal architecture. `qa-agents-aws-business-proposal.html` renders the same architecture for human review.

Related documents:

- [RFC](01-rfc-qa-agents.md)
- [Business proposal (HTML)](01-rfc-qa-agents-proposal.html)
- [AWS AI ecosystem stack guide](04-guide-aws-ai-stack.md)
- [AWS AI project stack map](04-guide-aws-ai-stack-map.html)
- [Bedrock/AgentCore research](03-research-bedrock-ecosystem.md)

## 1. Architecture Decision

Use a production-shaped hybrid architecture.

ETUS remains the local execution and evidence harness for browser, API, mobile and device-specific testing. AWS provides the governed control plane for intake, retrieval, model invocation, structured synthesis, durable records, identity, observability and evaluation.

The architecture is progressive:

- MVP: read-oriented QA assistant, approved source retrieval, Bedrock inference, Guardrails, structured records and human approval.
- Phase 2: AgentCore Runtime, Gateway, Identity, Policy, read-only third-party tools, managed Memory and private connectivity.
- Later: approved write-back, bounded execution orchestration and automated evaluation gates.

The ticket is an intent artifact, not the complete business truth. Every important claim must be labeled as source-backed, inferred or unknown.

## 2. Boundary Legend

| Boundary | Ownership | Examples | Allowed responsibility |
|---|---|---|---|
| Human | QA, Product, Engineer, Security | User workstation, approval UI | Decide business expectation, implementation interpretation, risk and sign-off |
| User machine | QA / automation owner | ETUS CLI, dashboard, browser/device adapters, local artifacts | Execute bounded tests and capture evidence; keep local-only device access local |
| AWS account and region | Cloud / platform owner | AgentCore, Bedrock, S3, DynamoDB, CloudWatch | Govern sessions, retrieval, model calls, state, traces and evaluation |
| AWS VPC | Cloud / network owner | Private subnets, security groups, VPC endpoints, VPC Lattice | Reach private test services without making them public |
| Third party | System owner | ClickUp, GitHub, CI, source docs, external device farm | Provide source or evidence through approved read-only boundaries |
| Target environment | Product / engineering owner | Staging, QA, sandbox, device target | System under test; never assume production access |

## 3. AWS Service Map

| Layer | Service or capability | Responsibility | Phase |
|---|---|---|---|
| Edge and identity | CloudFront, AWS WAF, Amazon Cognito or enterprise OIDC | Protect the public UI/API and establish user identity before application ingress | MVP for internet-facing deployment |
| Ingress | API Gateway or authenticated application endpoint | Accept ticket context and return a session/job reference | MVP |
| Adapter compute | AWS Lambda | Validate payloads, publish events, start workflows and implement thin integration adapters | MVP |
| Runtime | Amazon Bedrock AgentCore Runtime | Host a production-shaped QA assistant session | MVP when service endpoint is introduced |
| Model | Amazon Bedrock Converse API | Generate structured verification context from grounded input | MVP |
| Safety | Amazon Bedrock Guardrails | Filter sensitive content and apply model input/output controls | MVP |
| Retrieval | Amazon Bedrock Knowledge Bases or controlled retrieval service | Search approved sources and return citations | MVP before broad pilot |
| Source store | Amazon S3 | Store source snapshots, exported artifacts and evaluation fixtures | MVP |
| Record store | Amazon DynamoDB | Store context records, job state, source metadata and idempotency keys | MVP |
| Work queue | Amazon SQS, visibility timeout and dead-letter queue | Buffer work, isolate retries and prevent burst traffic from overwhelming workers | MVP for asynchronous work |
| Event routing | Amazon EventBridge | Publish domain events and route them to workflows, queues, notifications or integrations | MVP for event-driven scale |
| Orchestration | AWS Step Functions | Coordinate ingestion, synthesis, human review, evidence and retryable workflow states | Phase 2 |
| Notification | Amazon SNS | Fan out clarification, review, failure and sign-off notifications | Phase 2 |
| Tool boundary | AgentCore Gateway | Expose governed MCP, API and Lambda tools | Phase 2 |
| Identity | IAM, AgentCore Identity and workload identity | Separate user, runtime and downstream credentials | MVP for protected integrations |
| Policy | AgentCore Policy with Cedar | Enforce tool and input-level allow/deny decisions | Phase 2 before tools |
| Memory | AgentCore Memory plus promotion rules | Store approved session and long-term QA knowledge | Phase 2 |
| Observability | CloudWatch, OpenTelemetry/OpenInference and CloudTrail | Trace calls, policy decisions, latency, failures and audit events | MVP |
| Evaluation | AgentCore Evaluations and golden dataset | Measure grounding, task completion, tool behavior and regressions | Before rollout changes |
| Protection and secrets | AWS WAF, AWS KMS and AWS Secrets Manager | Protect ingress, encrypt records/artifacts and keep credentials outside prompts | MVP for production data |

## 4. AWS Deployment and Network Boundary

The target deployment is one AWS account and region for the MVP, with an explicit path to separate accounts or environments later. The Cloud team must replace placeholders such as `<aws-region>`, `<vpc-id>` and `<private-subnet-ids>` with approved environment values.

```mermaid
flowchart LR
  subgraph HUMAN[Human and user machine]
    QA[QA / Product / Engineer]
    ETUS[ETUS local runner\nCLI + dashboard + adapters]
    LOCAL[Local evidence\nlogs screenshots video device data]
    QA -->|HTTPS authenticated| INGRESS
    ETUS -->|local-only execution| LOCAL
  end

  subgraph THIRD[Third-party systems]
    TICKETS[ClickUp / Jira]
    CODE[GitHub / Git provider]
    CI[CI and test reports]
    DOCS[Approved source documents]
  end

  subgraph ACCOUNT[AWS account: <account-id> / region: <aws-region>]
    INGRESS[API Gateway or app endpoint\nMVP: authenticated ingress]
    subgraph VPC[VPC: <vpc-id>]
      RUNTIME[AgentCore Runtime\nMVP: session boundary]
      SG[Private subnets + security groups\n<private-subnet-ids>]
      PRIVATE[Optional VPC endpoints / VPC Lattice\nprivate test APIs and MCP services]
      RUNTIME --- SG
      SG --- PRIVATE
    end
    BEDROCK[Amazon Bedrock\nConverse + Guardrails]
    KB[Knowledge Bases\napproved source retrieval]
    S3[S3\nsource snapshots + artifacts]
    DDB[DynamoDB\nrecords + job state]
    CW[CloudWatch\nlogs metrics traces]
    GW[AgentCore Gateway\nPhase 2 read-only tools]
  end

  TICKETS -->|approved read path| GW
  CODE -->|approved read path| GW
  CI -->|evidence link or export| GW
  DOCS -->|ingestion path| S3
  INGRESS -->|AWS service API| RUNTIME
  RUNTIME -->|AWS service API| BEDROCK
  RUNTIME -->|retrieval API| KB
  KB --> S3
  RUNTIME -->|record API| DDB
  RUNTIME -->|trace and logs| CW
  RUNTIME -.->|Phase 2 governed tools| GW
  ETUS -.->|authorized bounded request| INGRESS
  ETUS -.->|upload or link-back| S3
  ETUS -->|local-only adapter path| PRIVATE

  classDef human fill:#f8eded,stroke:#cb222a,color:#313331;
  classDef local fill:#f3f3f3,stroke:#777,color:#313331;
  classDef aws fill:#fff4df,stroke:#ff9900,color:#313331;
  classDef third fill:#fff0f0,stroke:#b91c1c,color:#313331;
  class QA human;
  class ETUS,LOCAL local;
  class TICKETS,CODE,CI,DOCS third;
  class INGRESS,RUNTIME,SG,PRIVATE,BEDROCK,KB,S3,DDB,CW,GW aws;
```

Network path rules:

- `ETUS -> local evidence` is local-only and must not require cloud availability to execute a local test.
- `User -> ingress` is authenticated HTTPS and must carry `project_id`, `actor_id`, `ticket_id` and `schema_version`.
- `Runtime -> Bedrock`, `Runtime -> Knowledge Bases`, `Runtime -> S3`, `Runtime -> DynamoDB` and `Runtime -> CloudWatch` are AWS service paths controlled by IAM.
- `Runtime -> private services` is optional and must use approved VPC connectivity, private subnets and least-privilege security groups.
- Third-party write-back is not part of MVP. Phase 2 tools are read-only until approval, audit and rollback are implemented.

## 5. Component and Container Boundary

```mermaid
flowchart TB
  subgraph HUMAN[Human responsibility]
    QAUSER[QA workbench user]
    APPROVE[Human review and approval\nProduct / Engineer clarification]
  end

  subgraph AWS[AWS control plane]
    API[QA Workbench API\nAPI Gateway or app endpoint]
    PRECHECK[Policy precheck + redaction\nproject authorization + PII/secrets]
    ORCH[AgentCore Runtime session\nQA assistant orchestration]
    RETRIEVE[Retrieval service\nsource registry + citation filter]
    PROMPT[Prompt and output contract validator\nstructured JSON + unknown handling]
    MODEL[Bedrock Converse + Guardrails]
    RECORD[Verification Context Record\nDynamoDB]
    SOURCE[Approved source and artifact store\nS3 + Knowledge Bases]
    GATEWAY[AgentCore Gateway\nPhase 2 MCP/API/Lambda tools]
    POLICY[Identity + Cedar policy\nPhase 2 tool boundary]
    OBS[CloudWatch + CloudTrail\nOTel/OpenInference traces]
    EVAL[Evaluation pipeline\ngolden cases + AgentCore Evaluations]
  end

  subgraph LOCAL[User machine]
    ETUS[ETUS execution/evidence bridge]
  end

  subgraph THIRD[Third-party and target systems]
    SYSTEMS[Ticket / code / CI / docs]
    TARGET[Approved QA or staging target]
  end

  QAUSER --> API --> PRECHECK --> ORCH
  ORCH --> RETRIEVE --> SOURCE
  ORCH --> PROMPT --> MODEL --> PROMPT
  PROMPT --> RECORD
  RECORD --> APPROVE
  APPROVE --> ETUS --> TARGET
  ETUS --> RECORD
  ORCH -.-> GATEWAY --> POLICY --> SYSTEMS
  ORCH --> OBS
  OBS --> EVAL
  EVAL --> PROMPT

  classDef human fill:#f8eded,stroke:#cb222a,color:#313331;
  classDef aws fill:#fff4df,stroke:#ff9900,color:#313331;
  classDef local fill:#f3f3f3,stroke:#777,color:#313331;
  classDef third fill:#fff0f0,stroke:#b91c1c,color:#313331;
  class QAUSER,APPROVE human;
  class API,PRECHECK,ORCH,RETRIEVE,PROMPT,MODEL,RECORD,SOURCE,GATEWAY,POLICY,OBS,EVAL aws;
  class ETUS local;
  class SYSTEMS,TARGET third;
```

Owner mapping:

| Container | Primary owner | Required behavior |
|---|---|---|
| API and precheck | Software + Security | Authenticate, authorize project, redact or reject sensitive data, create idempotent session |
| Runtime and orchestration | AI + Software | Call tools only through approved boundaries and preserve trace context |
| Retrieval and source registry | AI + QA | Retrieve only approved, fresh, project-scoped sources and return citations |
| Prompt/output validator | AI + QA | Enforce schema, distinguish inference from source-backed claims and reject unsupported output |
| Record/evidence store | Software + QA | Persist replayable context and evidence links with retention metadata |
| ETUS bridge | QA automation + Software | Send bounded intent and return evidence; never transfer unrestricted local authority |
| Gateway and policy | Cloud + Security | Authenticate and authorize every tool invocation; log allow/deny decisions |
| Observability/evaluation | Cloud + AI + QA Lead | Capture traces and enforce quality gates before prompt/model/source changes |

## 6. Ticket-to-Final-QA-Note Flow

```mermaid
sequenceDiagram
  autonumber
  actor QA as QA user
  participant API as API ingress
  participant PRE as Precheck
  participant RT as AgentCore Runtime
  participant KB as Knowledge Base
  participant BR as Bedrock Converse + Guardrails
  participant REC as Record store
  participant ETUS as ETUS local runner
  participant TARGET as QA/staging target
  participant OBS as CloudWatch / evaluation

  QA->>API: Submit Ticket Intake Contract
  API->>PRE: Authenticate, authorize project, redact secrets
  alt rejected input
    PRE-->>QA: Block with actionable reason
  else accepted input
    PRE->>RT: Start session with trace_id
    RT->>KB: Retrieve approved sources with source_set_id
    alt no approved source
      KB-->>RT: Missing context
      RT-->>QA: Clarification required; no test plan
    else sources found
      KB-->>RT: Chunks and citations
      RT->>BR: Grounded prompt + guardrail config
      alt guardrail blocks
        BR-->>RT: Blocked content and trace
        RT-->>QA: Redact or correct input
      else model response
        BR-->>RT: Structured Verification Context Record
        RT->>REC: Validate schema, claims and citations
        alt unsupported claim or contradiction
          REC-->>QA: Mark unknown or clarification required
        else ready for review
          REC-->>QA: Draft record with risks and evidence checklist
          QA->>REC: Approve or request Product/Engineer clarification
          QA->>ETUS: Run bounded test intent
          ETUS->>TARGET: Execute manual or automated test
          TARGET-->>ETUS: Result and artifacts
          ETUS->>REC: Attach Evidence Record
          QA->>REC: Approve final QA note
          REC->>OBS: Trace, metrics, evaluation sample
        end
      end
    end
  end
```

Required failure behavior:

- Missing approved source: stop synthesis and create a clarification request.
- Unsupported claim: label as unknown, do not convert it to expected behavior.
- Conflicting sources: preserve both citations and route conflict to the source owner.
- Denied tool action: return a policy decision, never retry with a different credential or bypass path.
- Incomplete evidence: keep the record in `needs_evidence`; do not draft a release approval.
- Runtime or model failure: preserve the session and trace id, allow safe retry with idempotency.

## 7. Knowledge Base and Memory Lifecycle

```mermaid
flowchart LR
  subgraph INGEST[Source ingestion]
    DOC[Source document / ticket / evidence]
    REG[Source Registry Contract\nowner + trust + freshness + scope]
    SNAP[S3 versioned snapshot]
    DOC --> REG --> SNAP
  end

  subgraph RETRIEVAL[Grounded session]
    QUERY[Retrieval Request Contract]
    KB[Knowledge Bases or controlled retriever]
    CIT[Citation set + source_set_id]
    QUERY --> KB --> CIT
  end

  subgraph MEMORY[Memory lifecycle]
    SESSION[Session context\ncurrent ticket and trace]
    CANDIDATE[Candidate memory\nnot authoritative]
    CONFIRMED[Confirmed memory\nevidence-backed and approved]
    EXPIRED[Expired or contradicted\nexcluded from retrieval]
    SESSION --> CANDIDATE
    CANDIDATE -->|human confirmation or execution evidence| CONFIRMED
    CANDIDATE -->|rejected or unsupported| EXPIRED
    CONFIRMED -->|freshness/contradiction check fails| EXPIRED
  end

  REG --> QUERY
  CIT --> SESSION
  CONFIRMED --> KB
  classDef store fill:#fff4df,stroke:#ff9900,color:#313331;
  classDef control fill:#f8eded,stroke:#cb222a,color:#313331;
  class DOC,REG,SNAP,KB,CIT store;
  class QUERY,SESSION,CANDIDATE,CONFIRMED,EXPIRED control;
```

Memory rules:

- Model output alone never promotes memory.
- Each memory entry needs scope, evidence, trust, confirmation state, freshness and contradiction status.
- Business rule memory requires Product or Business owner confirmation.
- Implementation memory requires Engineer or Tech Lead confirmation.
- Execution memory requires an Evidence Record with environment, run id and timestamp.
- Expired or contradicted memory remains auditable but is excluded from default retrieval.

## 8. ETUS Execution and Evidence Flow

```mermaid
flowchart LR
  subgraph CLOUD[AWS control plane]
    INTENT[Test Intent\nproject + ticket + bounded actions]
    AUTH[Authorization and approval\nidentity + policy + expiry]
    EVIDENCE[Evidence Record\nlinks, checksums, environment, result]
    INTENT --> AUTH
  end

  subgraph MACHINE[User machine]
    RUNNER[ETUS runner]
    ADAPTERS[Browser / API / mobile / device adapters]
    ART[Local artifacts\nlogs screenshots video result metadata]
    RUNNER --> ADAPTERS --> ART
  end

  subgraph TARGET[Approved target environment]
    APP[QA or staging application]
    DEVICE[Local device or device farm]
  end

  AUTH -->|bounded request only| RUNNER
  ADAPTERS --> APP
  ADAPTERS --> DEVICE
  ART -->|upload or signed link| EVIDENCE
  EVIDENCE -->|human interpretation| QA[QA final note]

  classDef aws fill:#fff4df,stroke:#ff9900,color:#313331;
  classDef local fill:#f3f3f3,stroke:#777,color:#313331;
  classDef target fill:#fff0f0,stroke:#b91c1c,color:#313331;
  classDef human fill:#f8eded,stroke:#cb222a,color:#313331;
  class INTENT,AUTH,EVIDENCE aws;
  class RUNNER,ADAPTERS,ART local;
  class APP,DEVICE target;
  class QA human;
```

ETUS must receive a bounded request containing the allowed test intent, target environment, expiry and trace id. It must not receive unrestricted AWS credentials or an unrestricted instruction to browse, shell or write to third-party systems.

## 9. Security, Observability and Evaluation Flow

```mermaid
flowchart TB
  USER[IAM user or federated identity]
  WORKLOAD[AgentCore Runtime workload identity]
  GATEWAY[AgentCore Gateway authentication]
  CEDAR[AgentCore Policy / Cedar decision]
  TOOL[Read-only tool or private service]
  GUARD[Bedrock Guardrails decision]
  MODEL[Bedrock model response]
  TRACE[CloudWatch traces and metrics\nOTel/OpenInference]
  AUDIT[CloudTrail and policy audit events]
  DATA[S3/DynamoDB records\nwith retention and KMS policy]
  GOLDEN[Golden tickets and expected claims]
  EVAL[AgentCore Evaluations\ngrounding + task + tool quality]
  GATE[Release gate\nprompt/model/source/tool version]

  USER --> WORKLOAD --> GATEWAY --> CEDAR
  CEDAR -->|allow| TOOL
  CEDAR -->|deny + reason| AUDIT
  WORKLOAD --> GUARD --> MODEL
  GUARD --> AUDIT
  MODEL --> TRACE
  WORKLOAD --> TRACE
  WORKLOAD --> DATA
  TOOL --> AUDIT
  TRACE --> EVAL
  GOLDEN --> EVAL
  EVAL --> GATE
  GATE -->|pass only| WORKLOAD

  classDef identity fill:#f8eded,stroke:#cb222a,color:#313331;
  classDef aws fill:#fff4df,stroke:#ff9900,color:#313331;
  classDef audit fill:#f3f3f3,stroke:#777,color:#313331;
  class USER,WORKLOAD identity;
  class GATEWAY,CEDAR,TOOL,GUARD,MODEL,DATA,GOLDEN,EVAL,GATE aws;
  class TRACE,AUDIT audit;
```

Security requirements:

- Separate human, Runtime and downstream tool roles.
- Store secrets in Secrets Manager or an approved identity exchange path, never in prompts or artifacts.
- Apply resource-based and identity-based policies together where supported.
- Use private connectivity for internal services and databases.
- Apply least-privilege security groups to AgentCore VPC connectivity.
- Keep third-party integrations read-only until approval, audit and rollback exist.
- Record model, prompt, guardrail, source set, policy decision and approval versions for replay.
- Treat CloudWatch logs, traces, artifacts and tickets as potentially sensitive data with retention controls.

## 10. Event-Driven AWS Workflow

Use synchronous invocation only for short interactive actions such as intake validation, retrieval and draft generation. Use an event-driven path for source ingestion, long-running agent tasks, ETUS execution requests, evidence processing, human approval and notifications.

```mermaid
flowchart LR
  USER[QA workbench / ETUS]
  EDGE[CloudFront + WAF + Cognito/OIDC]
  API[API Gateway]
  VALIDATE[Lambda\nvalidate + idempotency]
  EVENTS[EventBridge\nQA domain event bus]
  QUEUE[SQS work queue\nvisibility timeout]
  DLQ[SQS dead-letter queue]
  WORKER[Lambda worker or AgentCore Runtime]
  SFN[Step Functions\nworkflow + human approval]
  BEDROCK[Bedrock + Knowledge Bases\nGuardrails + citations]
  ETUS[ETUS local runner]
  S3[S3\nsource snapshots + artifacts]
  DDB[DynamoDB\njob state + records]
  SNS[SNS\nnotification fan-out]
  OPS[CloudWatch + CloudTrail\nmetrics, logs, audit]

  USER --> EDGE --> API --> VALIDATE
  VALIDATE -->|accepted| EVENTS
  VALIDATE -->|sync response| USER
  EVENTS -->|source.updated| SFN
  EVENTS -->|verification.requested| QUEUE
  QUEUE --> WORKER
  WORKER -->|retryable failure| QUEUE
  QUEUE -->|max receives| DLQ
  WORKER --> SFN
  SFN --> BEDROCK
  SFN -->|bounded execution request| ETUS
  ETUS -->|evidence upload| S3
  SFN --> S3
  SFN --> DDB
  SFN -->|clarification / sign-off| SNS
  EVENTS -->|audit and lifecycle events| OPS
  WORKER --> OPS
  SFN --> OPS

  classDef human fill:#f8eded,stroke:#cb222a,color:#313331;
  classDef edge fill:#f3f3f3,stroke:#777,color:#313331;
  classDef aws fill:#fff4df,stroke:#ff9900,color:#313331;
  classDef local fill:#f3f3f3,stroke:#777,color:#313331;
  classDef failure fill:#fff0f0,stroke:#b91c1c,color:#313331;
  class USER human;
  class EDGE,API,VALIDATE,EVENTS,QUEUE,WORKER,SFN,BEDROCK,S3,DDB,SNS,OPS aws;
  class ETUS local;
  class DLQ failure;
```

Service selection rules:

| Need | Preferred service | Why | Do not use it for |
|---|---|---|---|
| Public API and authentication | API Gateway + Cognito/OIDC + WAF | Authenticated ingress, throttling and edge protection | Long-running workflow execution |
| Short stateless adapter | Lambda | Low-ops validation, transformation, event publication and integration glue | Long-running browser/device execution or heavy agent state |
| Durable work buffer | SQS Standard + DLQ | Backpressure, at-least-once processing, retry isolation and failure recovery | Fan-out domain notification semantics |
| Domain event routing | EventBridge | Content-based routing, cross-service and cross-account event delivery | Strict ordering or durable work ownership |
| Ordered durable work | SQS FIFO | Idempotent ordered processing for a workflow partition | General-purpose event bus routing |
| Multi-step workflow | Step Functions | Explicit retries, waits, human approval and state transitions | Replacing a simple one-step Lambda call |
| Notification fan-out | SNS | Send one event to email, webhook, Lambda or multiple SQS subscribers | Durable workflow state |
| Source and evidence objects | S3 | Versioned, encrypted, durable artifacts and source snapshots | Transactional job state |
| Job state and idempotency | DynamoDB | Conditional writes, TTL, status transitions and lookup by ticket/session | Large binary artifacts |

Event and reliability rules:

- Every event carries `event_id`, `event_type`, `event_version`, `project_id`, `ticket_id`, `session_id`, `trace_id`, `actor_id` and `occurred_at`.
- Consumers must be idempotent because EventBridge, SNS and SQS use at-least-once delivery patterns.
- SQS consumers must define visibility timeout, maximum receives, backoff and DLQ ownership.
- A DLQ is an operational state requiring alerting and replay tooling, not a silent discard bucket.
- Step Functions owns workflow state; DynamoDB owns queryable business/job state; S3 owns large immutable artifacts.
- SNS is for notifications and fan-out. It must not be treated as the system of record.
- Use EventBridge for lifecycle events such as `verification.requested`, `context.ready`, `clarification.required`, `evidence.attached`, `signoff.ready` and `evaluation.failed`.
- Use Step Functions for the long-running path where the system may wait for Product/Engineer clarification or QA approval.

## 11. Cross-Boundary Contracts

| Contract | Required fields | Owner |
|---|---|---|
| Ticket Intake Contract | `project_id`, `ticket_id`, intent, acceptance criteria, environment, actor, links, risk | QA + Product |
| Source Registry Contract | `source_id`, type, owner, trust, freshness, scope, citation path, expiry | QA + AI |
| Retrieval and Citation Contract | query intent, source filters, `source_set_id`, citations, conflicts, missing-context result | AI |
| Verification Context Record | business intent, current behavior, impacted flows, risk, test matrix, unknowns, citations | QA + AI |
| Evidence Record | evidence id, run id, type, environment, timestamp, path/link, checksum, result, owner | QA automation |
| Memory Entry | scope, statement, evidence, trust, confirmation, contradiction, expiry, last confirmed | QA + Product/Engineer |
| Tool Invocation and Approval | tool, mode, actor, input, policy decision, approval, expiry, audit id, rollback path | Cloud + Security |
| Evaluation Case and Result | input, expected claims, required citations, blocked actions, score, evaluator version | AI + QA Lead |

Cross-boundary records should carry `session_id`, `trace_id`, `source_set_id`, `created_at`, `actor_id` and `schema_version` where applicable.

## 12. MVP and Enhancement Gates

| Layer | Capability | Gate before enabling |
|---|---|---|
| MVP | Read-oriented synthesis with structured output | Schema validation, citations, human review and no auto-write |
| MVP | Approved source retrieval | Source owner, trust level, freshness and project scope |
| MVP | Bedrock Guardrails | PII/secrets policy and blocked-content handling |
| MVP | Durable records and traces | Replay fields, retention and access policy |
| MVP | Async work queue | SQS visibility timeout, DLQ, idempotency key and replay owner |
| Phase 2 | Event-driven orchestration | EventBridge schema, Step Functions state machine and human approval callback |
| Phase 2 | Notification fan-out | SNS subscriptions, preference/PII policy and delivery audit |
| Phase 2 | AgentCore Gateway read-only tools | Identity, tool schema, Cedar policy, audit and timeout |
| Phase 2 | AgentCore Memory | Promotion, contradiction, expiry and retrieval tests |
| Phase 2 | Private VPC access | Approved subnets, security groups, endpoints and test target classification |
| Later | Draft or approved write-back | Human approval, idempotency, audit and rollback |
| Later | Semi-automated execution | Bounded actions, sandbox target, evidence completeness and release gate |

## 13. Acceptance Criteria

- Cloud can identify account, region, VPC, subnet, security group, endpoint and service boundary from the deployment diagram.
- QA can follow ticket-to-evidence flow and see every human approval point.
- AI engineering can identify retrieval, prompt, output validation, Guardrails and evaluation boundaries.
- Software engineering can identify contracts and durable records required for implementation.
- Security can identify identity, secret, private-network, policy and audit controls.
- Every diagram labels MVP and Phase 2 capability.
- Cloud can distinguish synchronous request flow from asynchronous queue, event bus and workflow paths.
- SQS retry and DLQ ownership, EventBridge event contracts and Step Functions state ownership are explicit.
- HTML diagrams are readable on desktop and horizontally scrollable on narrow screens.
- No diagram implies autonomous release approval or unrestricted production access.

## 14. Research Basis

- [Amazon Bedrock AgentCore overview](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/)
- [AgentCore Gateway](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway.html)
- [AgentCore Policy and Cedar](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/policy.html)
- [AgentCore VPC connectivity](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agentcore-vpc.html)
- [Private connectivity with VPC Lattice](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/vpc-egress-private-endpoints.html)
- [AgentCore resource-based policies](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/resource-based-policies.html)
- [AgentCore observability](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability-configure.html)
- [Bedrock Guardrails with Converse](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-use-converse-api.html)
- [AWS event-driven architecture for serverless AI](https://docs.aws.amazon.com/prescriptive-guidance/latest/agentic-ai-serverless/event-driven-architecture.html)
- [Choosing SQS, SNS or EventBridge](https://docs.aws.amazon.com/decision-guides/latest/sns-or-sqs-or-eventbridge/sns-or-sqs-or-eventbridge.html)
- [Lambda event-driven architectures](https://docs.aws.amazon.com/lambda/latest/dg/concepts-event-driven-architectures.html)
- [Invoke AgentCore Harness with Step Functions](https://docs.aws.amazon.com/step-functions/latest/dg/connect-bedrockagentcore.html)
- [AgentCore long-running tasks](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-long-run.html)
- [Knowledge Base direct ingestion](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-direct-ingestion.html)
- [AWS Architecture Icons](https://aws.amazon.com/architecture/icons/)

## 8. Required Diagrams Specification

The architecture package should include seven diagrams with labeled frames and legends.

### Diagram 1: AWS deployment and network boundary

Show human/user machine outside AWS, ETUS local runner, third-party systems, AWS account/region frame, public ingress, AgentCore Runtime, VPC/private subnets/security groups/VPC endpoints, S3/DynamoDB/CloudWatch/Bedrock/Knowledge Bases/Gateway. Mark paths as internet-facing, service-to-service, private VPC, or local-only.

### Diagram 2: Component and container boundary

Show logical containers: QA workbench/API, policy precheck/redaction, retrieval/source registry, prompt/output validator, Bedrock invocation, Verification Context Record store, ETUS adapter/evidence bridge, tool gateway/approval, observability/evaluation pipeline. Map each to owner and AWS implementation.

### Diagram 3: Ticket-to-final-QA-note sequence

Show: QA submits → auth → PII precheck → source retrieval → Bedrock inference + Guardrails → structured output + grounding → QA review → ETUS/manual execution → evidence → final QA note + memory promotion. Include failure branches.

### Diagram 4: Knowledge Base and memory lifecycle

Separate: source ingestion/registry, approved retrieval context, session context, candidate memory, confirmed memory, expired/contradicted memory. Model output alone cannot promote memory — requires human confirmation or execution evidence.

### Diagram 5: ETUS execution and evidence flow

Show: cloud control plane → bounded request → local ETUS runner → adapters → target environment → local artifacts → upload/link-back to AWS. Distinguish local-only device access from cloud-accessible targets.

### Diagram 6: Security, observability and evaluation flow

Show: IAM/user identity, workload identity, Gateway auth, Cedar policy, Guardrails, CloudTrail audit, CloudWatch traces, evaluation dataset/result, release gate.

### Diagram 7: Event-driven AWS workflow

Show async control plane: CloudFront/WAF/Cognito → API Gateway → Lambda validation → EventBridge → SQS + DLQ → Step Functions (retries, waits, human approval) → Bedrock/KB synthesis → S3/DynamoDB/SNS → CloudWatch/CloudTrail. Note: at-least-once delivery, idempotent consumers, DLQ replay owner.

## 9. Data Contracts in Diagrams

Named contracts that diagrams must reference:

- Ticket Intake Contract
- Source Registry Contract
- Retrieval Request and Citation Contract
- Verification Context Record
- Evidence Record
- Memory Entry and Promotion Decision
- Tool Invocation and Approval Record
- Evaluation Case and Evaluation Result

Every cross-boundary record must carry: `project_id`, `ticket_id`, `session_id`, `trace_id`, `source_set_id`, `created_at`, `actor_id`, `schema_version`.

## 10. Security and Cloud Configuration Requirements

- Separate IAM roles for human invocation, AgentCore Runtime, and downstream integrations.
- Secrets in Secrets Manager only; never in prompts, records, or artifacts.
- Resource policies for Runtime, Gateway, and Memory.
- Private connectivity for internal services; no private test infra on public endpoints.
- Least-privilege security groups for VPC connectivity.
- Third-party tools read-only until approval + audit + rollback exist.
- Enforce source/project boundaries before retrieval and tool invocation.
- Redact sensitive ticket content before model context.
- Record all versions (model, prompt, guardrail, source set, policy, approval) for replay.

## 11. Non-Goals

- No autonomous release approval.
- No unrestricted browser/shell/production access.
- No assumption ticket is business truth.
- No managed Memory before promotion/contradiction/expiry rules are evaluated.
- Not every AWS service shown is required in MVP.

## 12. Acceptance Criteria

- Cloud engineer can identify account, region, VPC, subnet, SG, endpoint boundaries.
- QA engineer can follow ticket-to-evidence flow with human approval points.
- AI engineer can identify retrieval, prompt, guardrail, and evaluation boundaries.
- Software engineer can identify contracts and durable records.
- Security engineer can identify identity, policy, secrets, network, and audit controls.
- Every diagram labels MVP vs Phase 2.
