Based on the PRD, a scalable Node.js backend (preferably NestJS) should be designed using a modular, domain-driven architecture with event-driven workflows, RBAC, SLA management, notifications, audit logging, and multi-department support.

Below is implementation-oriented pseudo-code that covers the major backend controllers, services, routes, workflows, and automation engines.

# 1. High-Level Architecture

```text
Client Apps
    |
API Routes
    |
--------------------------------------------------
| Auth          | User                   |
| Ticket        | Workflow               |
| SLA           | Notification           |
| Audit         | Analytics              |
| Knowledge     | Department             |
--------------------------------------------------
    |
Event Bus (RabbitMQ)
    |
--------------------------------------------------
| SLA Worker       | Escalation Worker           |
| Notification Worker                           |
| Reporting Worker                              |
--------------------------------------------------
    |
PostgreSQL
Redis Cache
Object Storage (R2)
```

---

# 2. Core Database Models

## User

```pseudo
TABLE users
{
    id UUID PK
    staffId STRING
    firstName STRING
    lastName STRING
    email STRING UNIQUE
    passwordHash STRING

    roleId UUID
    departmentId UUID

    isActive BOOLEAN

    createdAt DATETIME
    updatedAt DATETIME
}
```

---

## Role

```pseudo
TABLE roles
{
    id UUID
    name ENUM
    description STRING
}
```

Examples:

```text
SUPER_ADMIN
DEPARTMENT_ADMIN
MANAGER
AGENT
EMPLOYEE
AUDITOR
```

---

## Permission

```pseudo
TABLE permissions
{
    id UUID
    code STRING
    description STRING
}
```

Examples:

```text
CREATE_TICKET
VIEW_TICKET
DELETE_TICKET
MANAGE_USERS
VIEW_ANALYTICS
CONFIGURE_WORKFLOW
```

---

## Ticket

```pseudo
TABLE tickets
{
    id UUID

    ticketNumber STRING UNIQUE

    title STRING

    description TEXT

    categoryId UUID

    departmentId UUID

    priority ENUM
    status ENUM

    createdBy UUID

    assignedTo UUID

    workflowId UUID

    slaPolicyId UUID

    dueAt DATETIME

    resolvedAt DATETIME

    closedAt DATETIME

    createdAt DATETIME
    updatedAt DATETIME
}
```

---

## Ticket Comment

```pseudo
TABLE ticket_comments
{
    id UUID

    ticketId UUID

    authorId UUID

    comment TEXT

    isInternal BOOLEAN

    createdAt DATETIME
}
```

---

## Ticket Attachment

```pseudo
TABLE ticket_attachments
{
    id UUID

    ticketId UUID

    fileName STRING

    fileUrl STRING

    uploadedBy UUID

    createdAt DATETIME
}
```

---

## Workflow

```pseudo
TABLE workflows
{
    id UUID

    departmentId UUID

    name STRING

    definition JSON

    isActive BOOLEAN
}
```

---

## SLA Policy

```pseudo
TABLE sla_policies
{
    id UUID

    departmentId UUID

    priority ENUM

    responseTimeHours INT

    resolutionTimeHours INT

    escalationAfterHours INT
}
```

---

## Audit Log

```pseudo
TABLE audit_logs
{
    id UUID

    actorId UUID

    action STRING

    entityType STRING

    entityId UUID

    metadata JSON

    createdAt DATETIME
}
```

---

# 3. Authentication Module

## Login

```pseudo
POST /auth/login

INPUT:
{
    email,
    password
}

user = UserService.findByEmail(email)

IF password invalid
    THROW Unauthorized

token = JwtService.generate(user)

RETURN
{
    accessToken,
    refreshToken
}
```

---

## RBAC Guard

```pseudo
FUNCTION canAccess(user, permission)

rolePermissions =
    PermissionService.getRolePermissions(user.role)

RETURN permission IN rolePermissions
```

---

# 4. Ticket Management Module

## Create Ticket

```pseudo
POST /tickets
```

```pseudo
FUNCTION createTicket(user, payload)

validate(payload)

ticket = Ticket.create()

ticket.ticketNumber =
    generateTicketNumber()

ticket.title =
    payload.title

ticket.description =
    payload.description

ticket.departmentId =
    payload.departmentId

ticket.priority =
    payload.priority

ticket.status = OPEN

ticket.createdBy = user.id

save(ticket)

EventBus.publish(
    TicketCreatedEvent(ticket.id)
)

Audit.log(
    user.id,
    "CREATE_TICKET",
    ticket.id
)

RETURN ticket
```

---

## Auto Assignment

```pseudo
ON TicketCreatedEvent

workflow =
    WorkflowService.getDepartmentWorkflow(
        ticket.departmentId
    )

agent =
    AssignmentEngine.selectAgent(
        workflow.assignmentRule
    )

ticket.assignedTo = agent.id

save(ticket)

publish TicketAssignedEvent
```

---

## Update Ticket Status

```pseudo
PATCH /tickets/:id/status
```

```pseudo
FUNCTION updateStatus(ticketId, status)

ticket = Ticket.find(ticketId)

ticket.status = status

IF status == RESOLVED
    ticket.resolvedAt = NOW

IF status == CLOSED
    ticket.closedAt = NOW

save(ticket)

publish TicketStatusChangedEvent
```

---

# 5. Workflow Engine

Department-specific routing and approvals.

```pseudo
FUNCTION executeWorkflow(ticket)

workflow =
    WorkflowRepository.find(
        ticket.workflowId
    )

FOR each step IN workflow.steps

    IF step.type == APPROVAL

        createApprovalRequest()

        WAIT approval

    IF step.type == AUTO_ASSIGN

        assignAgent()

    IF step.type == STATUS_CHANGE

        updateStatus()

    IF step.type == NOTIFY

        sendNotification()
```

---

# 6. SLA Engine

Runs continuously.

```pseudo
CRON every 5 minutes

tickets =
    TicketRepository.findOpenTickets()

FOR EACH ticket

    policy =
        SLAService.getPolicy(
            ticket.priority,
            ticket.departmentId
        )

    elapsed =
        NOW - ticket.createdAt

    IF elapsed > policy.escalationAfterHours

        publish SLAEscalationEvent

    IF elapsed > policy.resolutionTimeHours

        publish SLABreachEvent
```

---

# 7. Escalation Engine

```pseudo
ON SLAEscalationEvent

manager =
    DepartmentService
      .getManager(ticket.departmentId)

ticket.status = ESCALATED

save(ticket)

NotificationService.notify(
    manager,
    "Ticket Escalated"
)

Audit.log(
    SYSTEM,
    "ESCALATION",
    ticket.id
)
```

---

# 8. Notification Module

Supports:

```text
Email
SMS
Push
Slack
Teams
```

---

## Unified Notification Service

```pseudo
FUNCTION send(event)

channels =
    NotificationRuleEngine
        .getChannels(event)

FOR channel IN channels

    SWITCH channel

        EMAIL:
            EmailProvider.send()

        SMS:
            SmsProvider.send()

        PUSH:
            PushProvider.send()

        SLACK:
            SlackProvider.send()

        TEAMS:
            TeamsProvider.send()
```

---

## Examples

```pseudo
ON TicketCreatedEvent

send(
    recipient = ticket.assignedTo,
    message = "New Ticket Assigned"
)
```

---

# 9. Approval Module

Used by HR, Procurement, Finance.

```pseudo
TABLE approvals
{
    id UUID

    ticketId UUID

    approverId UUID

    status

    comments

    approvedAt
}
```

---

## Request Approval

```pseudo
FUNCTION requestApproval(ticket)

approval =
    Approval.create()

approval.ticketId = ticket.id

approval.approverId =
    WorkflowEngine.getApprover()

save(approval)

notify(approver)
```

---

## Approve Request

```pseudo
FUNCTION approve(approvalId)

approval.status = APPROVED

save()

WorkflowEngine.continue()
```

---

# 10. Audit Logging

Every action emits audit events.

```pseudo
FUNCTION audit(
    actor,
    action,
    entity
)

AuditLog.create({
    actor,
    action,
    entity
})
```

Examples:

```text
LOGIN
CREATE_TICKET
UPDATE_STATUS
DELETE_USER
CHANGE_PERMISSION
CREATE_WORKFLOW
```

---

# 11. Search & Filtering

```pseudo
GET /tickets
```

```pseudo
FUNCTION search(filters)

query = Ticket.query()

IF filters.status
    query.where(status)

IF filters.priority
    query.where(priority)

IF filters.department
    query.where(department)

IF filters.assignee
    query.where(assignedTo)

IF filters.dateRange
    query.where(createdAt)

RETURN query.paginate()
```

---

# 12. Analytics Module

## Dashboard Metrics

```pseudo
FUNCTION getDashboard()

RETURN
{
    totalTickets,

    openTickets,

    resolvedTickets,

    avgResolutionTime,

    slaCompliance,

    escalatedTickets
}
```

---

## SLA Compliance

```pseudo
FUNCTION calculateSLACompliance()

total =
    countResolvedTickets()

withinSLA =
    countResolvedWithinSLA()

RETURN
(
    withinSLA / total
) * 100
```

---

# 13. Knowledge Base Module

```pseudo
TABLE kb_articles
{
    id UUID

    title STRING

    content TEXT

    categoryId UUID

    createdBy UUID

    published BOOLEAN
}
```

---

## Search Article

```pseudo
GET /knowledge/search?q=...

articles =
    FullTextSearch(query)

RETURN articles
```

---

# 14. File Upload Service

```pseudo
POST /attachments
```

```pseudo
FUNCTION upload(file)

url =
    S3.upload(file)

RETURN
{
    url
}
```

---

# 15. Event-Driven Architecture

```pseudo
TicketCreated
TicketAssigned
TicketUpdated
TicketResolved
TicketClosed

ApprovalRequested
ApprovalGranted

SLAWarning
SLABreach

EscalationTriggered

NotificationRequested
```

---

# 16. Background Workers

## Notification Worker

```pseudo
WHILE TRUE

message =
    NotificationQueue.consume()

sendNotification(message)
```

---

## Report Worker

```pseudo
CRON daily

generateDepartmentReports()

emailManagers()
```

---

## SLA Worker

```pseudo
CRON every 5 minutes

runSLAChecks()
```

---

# 17. NestJS Folder Structure

```text
src/

├── auth/
├── users/
├── roles/
├── permissions/

├── tickets/
│   ├── controllers/
│   ├── services/
│   ├── entities/
│   ├── events/
│   └── repositories/

├── workflows/
├── sla/
├── approvals/
├── notifications/
├── analytics/
├── audit/
├── departments/
├── knowledgebase/

├── integrations/
│   ├── ldap/
│   ├── active-directory/
│   ├── slack/
│   ├── teams/
│   └── jira/

├── common/
│   ├── guards/
│   ├── interceptors/
│   ├── decorators/
│   └── middleware/

├── jobs/
│   ├── sla.worker
│   ├── notification.worker
│   └── reporting.worker

└── main.ts
```

---

If you're using **Express.js instead of NestJS**, I'd recommend organizing the backend around **feature modules + services + repositories + event handlers**. Express doesn't enforce architecture, so you'll want a clean structure from the start because EITS will grow into a large enterprise application.

## Recommended Express Structure

```text
src/
│
├── app.js
├── server.js
│
├── config/
│   ├── database.js
│   ├── redis.js
│   ├── rabbitmq.js
│   └── env.js
│
├── modules/
│
│   ├── auth/
│   │   ├── auth.routes.js
│   │   ├── auth.controller.js
│   │   ├── auth.service.js
│   │   └── auth.validation.js
│   │
│   ├── users/
│   ├── departments/
│   ├── tickets/
│   ├── workflows/
│   ├── approvals/
│   ├── sla/
│   ├── notifications/
│   ├── analytics/
│   ├── audit/
│   └── knowledgebase/
│
├── middleware/
│   ├── auth.middleware.js
│   ├── rbac.middleware.js
│   ├── error.middleware.js
│   └── validation.middleware.js
│
├── events/
│   ├── eventBus.js
│   ├── ticket.events.js
│   ├── sla.events.js
│   └── notification.events.js
│
├── jobs/
│   ├── sla.job.js
│   ├── escalation.job.js
│   └── report.job.js
│
├── repositories/
│
├── services/
│
├── utils/
│
└── database/
    ├── migrations/
    └── seeders/
```

---

# Ticket Creation Flow

## Route

```pseudo
POST /api/tickets
```

## Controller

```pseudo
FUNCTION createTicket(req,res)

    user = req.user

    ticket =
        TicketService.create(
            user,
            req.body
        )

    RETURN ticket
```

---

## Service

```pseudo
FUNCTION create(user,data)

    validate(data)

    sla =
        SLAService.getPolicy(
            data.departmentId,
            data.priority
        )

    ticket = TicketRepository.create({

        title:data.title,

        description:data.description,

        departmentId:data.departmentId,

        priority:data.priority,

        status:"OPEN",

        createdBy:user.id,

        dueAt:
            now +
            sla.resolutionHours
    })

    EventBus.emit(
        "TICKET_CREATED",
        ticket
    )

    RETURN ticket
```

---

# Auto Assignment

```pseudo
EVENT TICKET_CREATED

    workflow =
       WorkflowService.getWorkflow(
           ticket.departmentId
       )

    assignee =
       AssignmentEngine.pickAgent(
           workflow
       )

    TicketRepository.update(
       ticket.id,
       assignedTo = assignee.id
    )

    EventBus.emit(
       "TICKET_ASSIGNED"
    )
```

---

# Workflow Engine

For this PRD, the workflow engine becomes one of the most important components.

Example workflow stored in database:

```json
{
  "department": "IT",
  "steps": [
    {
      "type": "AUTO_ASSIGN"
    },
    {
      "type": "APPROVAL",
      "role": "MANAGER"
    },
    {
      "type": "STATUS_CHANGE",
      "value": "IN_PROGRESS"
    }
  ]
}
```

Execution:

```pseudo
FUNCTION executeWorkflow(ticket)

    workflow =
       WorkflowRepository.findByDepartment(
          ticket.departmentId
       )

    FOR step IN workflow.steps

        SWITCH step.type

            AUTO_ASSIGN

            APPROVAL

            NOTIFY

            ESCALATE

            STATUS_CHANGE
```

---

# SLA Scheduler

Using node-cron:

```pseudo
EVERY 5 MINUTES

    tickets =
        TicketRepository.findOpen()

    FOR ticket IN tickets

        policy =
           SLARepository.getPolicy(
               ticket.priority
           )

        IF now > ticket.dueAt

            EventBus.emit(
               "SLA_BREACH",
               ticket
            )

        IF now >
           ticket.createdAt +
           policy.escalationHours

            EventBus.emit(
               "AUTO_ESCALATE",
               ticket
            )
```

---

# RBAC Middleware

```pseudo
FUNCTION authorize(permission)

    RETURN middleware

        user = req.user

        permissions =
            PermissionService.getPermissions(
                user.roleId
            )

        IF permission NOT IN permissions

            RETURN 403

        NEXT()
```

Usage:

```pseudo
router.post(
   "/tickets",
   authenticate,
   authorize("CREATE_TICKET"),
   controller.createTicket
)
```

---

# Event Bus

For enterprise systems, don't directly call services.

Instead:

```pseudo
Ticket Created
      ↓
Event Bus
      ↓
----------------------
Assign Agent
Notify User
Create Audit Log
Start SLA Timer
----------------------
```

Pseudo-code:

```pseudo
EVENT TICKET_CREATED

    AssignAgent()

EVENT TICKET_CREATED

    NotificationService.send()

EVENT TICKET_CREATED

    AuditService.log()

EVENT TICKET_CREATED

    SLAService.initialize()
```

This makes the system much easier to extend later when you add:

- Microsoft Teams integration
- Slack integration
- SAP integration
- Oracle integration
- AI classification
- Predictive escalation

without modifying ticket creation logic.

---

# Recommended Phase 1 Express Modules

For the MVP described in the PRD, I would implement these first:

```text
Auth Module
User Module
Department Module
Ticket Module
RBAC Module
Notification Module
Workflow Module
Audit Module
Dashboard Module
```

Database tables:

```text
users
roles
permissions
role_permissions

departments

tickets
ticket_comments
ticket_attachments

workflows

notifications

audit_logs
```

Then Phase 2:

```text
sla_policies
approvals
reports
automation_rules
escalations
```

This approach stays lightweight for Express while still supporting the enterprise-scale requirements in the PRD.
