# QA Dashboard Revamp Plan

## 1) Goal and Scope

This document converts the revamp request into an implementation-ready plan for the existing `qa-dashboard` repository.

Primary goals:
- Evolve the current app into a modular, scalable QA platform.
- Introduce secure enterprise auth (Azure AD), AI-assisted test generation, and Azure DevOps sync.
- Support reporting, analytics, Playwright automation generation, and CI/CD visibility.
- Deliver incrementally so the product remains usable while features are added.

Out of scope for the first delivery wave:
- Full enterprise multi-tenancy.
- Complete migration to microservices.
- Non-essential UI polish before core flows are production-ready.

---

## 2) Current State Snapshot (from repository)

### Frontend today
- React + Vite frontend with page-oriented components and widget components.
- Existing pages include analytics, execution, test cases, and settings.
- API layer exists but is lightweight.

### Backend today
- Node/Express backend in `server/`.
- Route/controller/service layering exists for metrics and execution.
- Basic tests already exist.

### Implication
A full rewrite is unnecessary. The best approach is a **progressive modularization**:
1. Keep working features intact.
2. Introduce module boundaries and contract-driven APIs.
3. Add new domains in small slices.

---

## 3) Target Architecture

## 3.1 Frontend target structure

```text
frontend/
  src/
    app/
    routes/
    pages/
    modules/
      dashboard/
      requirements/
      testcases/
      settings/
      automation/
      auth/
    components/
    services/
    hooks/
    store/
    types/
    utils/
    styles/
```

### Frontend architecture decisions
- React + TypeScript migration in phases (JS/TS coexistence allowed initially).
- React Router for route-level module loading.
- Redux Toolkit (or Zustand) for global state where needed.
- React Query for server state, caching, retries, and loading/error states.
- Centralized API client with interceptors for auth/session handling.
- Shared design system primitives for cards, tables, forms, modals, badges.

## 3.2 Backend target structure

```text
backend/
  src/
    app/
    config/
    modules/
      auth/
      dashboard/
      requirements/
      testcases/
      ai/
      playwright/
      azure-devops/
      settings/
    middlewares/
    shared/
      dto/
      enums/
      errors/
      interfaces/
      utils/
    infra/
      keyvault/
      storage/
      http/
```

### Backend architecture decisions
- Node.js + Express + TypeScript.
- Module-first organization with controller/service/repository pattern.
- Central error middleware and request validation (zod/joi).
- Persistence abstraction to enable easy DB replacement.
- DTO contracts versioned and validated.
- Observability: request IDs, structured logging, audit logs for sensitive actions.

---

## 4) Delivery Phases and Milestones

## Phase 0 — Foundation & Safety Rails (Week 1–2)

### Objectives
- Establish project structure and coding standards.
- Create migration-safe scaffolding without breaking existing flows.

### Deliverables
- Frontend TypeScript bootstrap and module folders.
- Backend TypeScript bootstrap (can run parallel to existing JS server initially).
- ESLint + Prettier + Husky + lint-staged.
- Environment config templates for frontend/backend.
- Shared API client and error handling baseline.
- Base UI component foundation.

### Exit criteria
- Lint/test/format checks green in CI.
- Existing pages still render.
- New module scaffolds compile and are importable.

## Phase 1 — Authentication & App Shell (Week 2–4)

### Objectives
- Secure access and establish role-aware shell navigation.

### Frontend scope
- Login page.
- Unauthorized page.
- Session-expired modal.
- User profile menu and logout flow.
- Route protection + role-based UI visibility.

### Backend scope
- Azure AD OAuth flow endpoints:
  - `GET /auth/login`
  - `GET /auth/callback`
  - `POST /auth/logout`
  - `GET /auth/me`
- Token/session validation.
- Role extraction middleware.
- Login/logout audit logs.

### Exit criteria
- Only authenticated users can access app routes.
- Role-restricted pages enforce backend and frontend checks.

## Phase 2 — Dashboard Core (Week 4–6)

### Objectives
- Build reliable quality visibility: totals, execution status, and requirement coverage.

### Frontend scope
- Dashboard landing page.
- KPI cards and summary widgets.
- Trend charts with filter bar.
- Loading/error/empty states.

### Backend scope
- Summary and trend aggregation endpoints:
  - `GET /api/dashboard/summary`
  - `GET /api/dashboard/trends`
  - `GET /api/dashboard/coverage`
  - `GET /api/dashboard/executions`
- Date/project filter support.
- Optional caching for heavy aggregations.

### Exit criteria
- Dashboard reflects API data with filterable trends and consistent DTOs.

## Phase 3 — Requirements + Test Case Management (Week 6–10)

### Objectives
- Enable complete manual QA workflow before AI/automation layers.

### Requirements scope
- Requirement CRUD and history/search/filter.
- Requirement-to-test mapping with duplicate protection.
- Coverage status and completeness indicators.

### Test case scope
- Test case CRUD with pagination/filtering.
- Source tracking (`Manual`, `AI`, `Imported`).
- Review workflow (approve/reject, notes, revision history).

### APIs
- Requirements:
  - `POST /api/requirements`
  - `GET /api/requirements`
  - `GET /api/requirements/:id`
  - `PUT /api/requirements/:id`
  - `POST /api/requirements/:id/link-testcase`
  - `DELETE /api/requirements/:id/link-testcase/:testCaseId`
  - `GET /api/requirements/:id/mappings`
- Test cases:
  - `POST /api/testcases`
  - `GET /api/testcases`
  - `GET /api/testcases/:id`
  - `PUT /api/testcases/:id`
  - `DELETE /api/testcases/:id`
  - `POST /api/testcases/:id/review`
  - `GET /api/testcases/:id/history`

### Exit criteria
- Teams can create requirements, map cases, review and approve test assets end-to-end.

## Phase 4 — AI Provider + Generation (Week 10–13)

### Objectives
- Introduce controlled AI generation with review-first save flow.

### Scope
- AI provider settings with secret references (Key Vault integration).
- Provider adapters (OpenAI/Claude) behind a common interface.
- Prompt template management + versioning.
- Test case generation and generation history.
- Editable generated-case save flow with validation.

### APIs
- Settings:
  - `GET /api/settings/ai`
  - `PUT /api/settings/ai`
  - `POST /api/settings/ai/test-connection`
- AI generation:
  - `POST /api/ai/generate-testcases`
  - `GET /api/ai/generations/:id`
  - `POST /api/ai/generated-testcases/save`
- Prompts:
  - `GET /api/ai/prompts`
  - `PUT /api/ai/prompts/:id`

### Exit criteria
- Users can generate, edit, approve, and persist AI-generated cases safely.

## Phase 5 — Azure DevOps + Playwright Generation (Week 13–17)

### Objectives
- Connect test assets to enterprise delivery tooling.

### Azure DevOps scope
- Project/test plan/test suite connectivity.
- Test case sync/resync with status logs.
- Test run publish flow.

### Playwright scope
- Generate automation artifacts from approved cases.
- POM/spec/fixture/utils generation.
- Smart locator quality scoring.
- 3A (Arrange-Act-Assert) structured output.
- Preview + downloadable bundle.

### APIs
- Azure:
  - `GET /api/azure/projects`
  - `GET /api/azure/testplans`
  - `GET /api/azure/testsuites`
  - `POST /api/azure/testcases/sync`
  - `POST /api/azure/testcases/:id/resync`
  - `POST /api/azure/testruns/publish`
- Playwright:
  - `POST /api/playwright/generate`
  - `GET /api/playwright/generated/:id`
  - `GET /api/playwright/generated/:id/download`

### Exit criteria
- Approved cases can be synced to ADO and transformed into previewable automation bundles.

## Phase 6 — CI/CD, Advanced Analytics, and Docs (Week 17–20)

### Objectives
- Complete platform loop: execution intelligence + operational documentation.

### Scope
- Pipeline script generation and run visibility.
- Flaky test detection and coverage heatmap analytics.
- OpenAPI + Swagger UI.
- Developer setup guide and runbooks.

### APIs
- Pipelines:
  - `GET /api/pipelines/runs`
  - `GET /api/pipelines/runs/:id`
- Analytics:
  - `GET /api/dashboard/flaky-tests`
  - `GET /api/dashboard/coverage-heatmap`

### Exit criteria
- Engineers can run, observe, and troubleshoot the full QA lifecycle using documented APIs.

---

## 5) Cross-Cutting Engineering Standards

- **Security**: Secrets never stored in plaintext; use Key Vault references.
- **Validation**: Strict schema validation for all external inputs.
- **Error model**: Standard error envelope across all APIs.
- **Auditability**: Login/logout, review approvals, ADO publishes are auditable.
- **Testing pyramid**:
  - Unit tests for services/utilities.
  - Integration tests for route+service+repository behavior.
  - UI tests for critical workflows (auth, create/edit, generate/save).
- **Performance**:
  - Paginated list endpoints.
  - Query-level filtering and indexing.
  - Caching for expensive dashboards.

---

## 6) Suggested Work Breakdown (Epics → Stories)

1. **Epic: Platform Foundation**
   - Story: TS frontend skeleton.
   - Story: TS backend skeleton.
   - Story: Lint/format/hooks + CI baseline.
2. **Epic: AuthN/AuthZ**
   - Story: Azure AD login/callback/logout/me.
   - Story: Protected routes + role visibility.
3. **Epic: Dashboard**
   - Story: Summary DTO + KPI widgets.
   - Story: Trend APIs + chart widgets + filters.
4. **Epic: Requirements**
   - Story: Requirement CRUD/search/history.
   - Story: Requirement-test mapping endpoints/UI.
5. **Epic: Test Cases**
   - Story: CRUD/filter/pagination.
   - Story: Review workflow + history.
6. **Epic: AI**
   - Story: Provider settings + connectivity test.
   - Story: Generation orchestration + editable save.
7. **Epic: ADO Integration**
   - Story: Project/plan/suite lookup.
   - Story: Sync/resync + publish run results.
8. **Epic: Playwright Generation**
   - Story: Generator templates.
   - Story: Preview tree + download bundle.
9. **Epic: Pipeline + Analytics + Docs**
   - Story: Pipeline status integration.
   - Story: Flaky/heatmap APIs + widgets.
   - Story: OpenAPI + setup guides.

---

## 7) Risks and Mitigations

- **Risk: Scope overload**
  - Mitigation: Enforce phase gates and MVP acceptance criteria.
- **Risk: AI output quality variance**
  - Mitigation: Strong schema validation + mandatory human review workflow.
- **Risk: External integration instability (ADO/Azure AD)**
  - Mitigation: Adapter abstraction, retries, and fault-tolerant UI states.
- **Risk: Migration disruption**
  - Mitigation: Parallel-run strategy, feature flags, and incremental module adoption.

---

## 8) Immediate Next Steps (Recommended)

1. Approve this phased plan and timeline.
2. Confirm priority modules for MVP (suggested: Auth, Dashboard, Requirements, Test Cases).
3. Freeze API DTO contracts for Phase 1–3.
4. Start Phase 0 branch with scaffolding and CI quality gates.
5. Run weekly architecture checkpoints and demo end-to-end slices.
