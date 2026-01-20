# Serverless AWS Lambda/API Backend
This pnpm workspace is a TypeScript-first, serverless backend that showcases Node 20, Prisma, PostgreSQL, and AWS Lambda/API Gateway. It wires a rich domain model to a maintenance-friendly application layer and deploys via CDK into a VPC, making it an excellent reference when you want to demonstrate scalable, production-ready architecture.

## Architecture at a glance
- **Layered, hex-like organisation**: `packages/domain` holds entities, enums, and repository contracts; `packages/application` hosts DTOs and use cases that orchestrate business rules; `packages/infra-postgres` implements the repository contracts over Prisma/PostgreSQL; `apps/api-admin` exposes a Hono-based HTTP API wired through a DI container; `apps/api-get-script` hosts a concise Lambda that returns dynamic scripts via the `script-engine`.
- **Serverless deployment surface**: AWS CDK (`infra/cdk`) produces two NodejsFunction Lambdas inside an existing VPC, protects secrets with Secrets Manager, enforces request routing through HTTP API Gateway, and bundles Prisma assets so Lambda can run on `rhel-openssl-3.0.x`.
- **Recruiter-ready features**: strong typing via enums + DTOs, centralized use-case usage, validation with Zod, structured error handling, and automated bundling/parsing steps (see `infra/cdk/scripts/copy-prisma-assets.cjs`).

## Workspace layout
- `apps/api-admin`: Admin API Lambda powered by Hono, exposing a `/admin/*` REST surface with DTO validation, request logging, and a layered DI container.
- `apps/api-get-script`: Lightweight script lookup Lambda that composes the `script-engine` output via `@ext/core` helpers and serves `/script?url=...`.
- `packages/domain`: Domain primitives, enums, and repository interfaces that keep business rules explicit and technology agnostic.![alt text](image.png)
- `packages/application`: DTOs + use cases (per entity) that sequentially call repository contracts, keeping HTTP handlers thin.
- `packages/infra-postgres`: Prisma client initialization (cached globally) plus repositories that translate row models into domain entities.
- `packages/core` & `packages/script-engine`: Shared data types plus a placeholder script builder (normalize URL + emit JS/JSON payload) that can graduate into a feature-flagged script orchestration service.
- `infra/cdk`: AWS CDK stack defining functions, API Gateway routes, VPC/security context, and bundling helpers to include Prisma binaries + schema.
- `doc/`: Visual class diagrams (`ClassDiagram-extension.drawio` / `.pdf`) that complement the codebase when presenting the design.

## Key modules in detail
- **Admin API (`apps/api-admin`)**: `handler.ts` wires `hono/aws-lambda` to `createHttpApp()`, adds request logging middleware, and hooks each `/admin/<resource>` route to use-case families via the DI container (`buildContainer`). Each route file (e.g., `routes/address.routes.ts`) uses Zod schemas for validation, transforms enums, and returns structured responses. Errors bubble through `http/errors.ts`, sending consistent payloads for custom `HttpError`, Zod validation issues, or unexpected failures.
- **DI + Application layer**: `buildContainer()` instantiates Prisma-backed repositories and groups CRUD use cases per aggregate, making it easy to swap infra implementations later. Use cases (e.g., `CreateAddressUseCase`) accept an `I*Repository` and return minimal payloads, keeping controller logic devoted to mapping HTTP to DTOs.
- **Infrastructure layer**: Prisma schema (`packages/infra-postgres/prisma/schema.prisma`) maps the full relational model (logins, lotes, payments, donations, qualification flows, etc.). Each repository implementation (`*.pg.ts`) calls `prisma.<model>`, orders by creation time, and converts to domain objects to avoid leaking Prisma typings to upper layers.
- **Script engine**: `packages/script-engine` exports `generateScript()` that normalizes inbound URLs via `packages/core/normalizeUrl`, stamps a version, and emits placeholder JS/JSON snippets. The `apps/api-get-script` Lambda merely validates the query parameter and returns the script payload, proving how auxiliary services can share core packages without heavy overhead.
- **AWS deployment**: CDK defines `AdminApiFn` and `GetScriptFn` as `NodejsFunction`s with Node 20, bundling for Lambda. `AdminApiFn` runs inside a pre-existing VPC/subnets/security group, reads `essent-rpa/prod/DATABASE_URL` from Secrets Manager, and sets `PRISMA_QUERY_ENGINE_LIBRARY` plus connection reuse hints. `copy-prisma-assets.cjs` copies Prisma engines, runtime, and schema into the Lambda bundle.

## Technology highlights
- **Languages & tooling**: TypeScript 5.9 + pnpm workspace, esbuild bundling via CDK, ts-node for scripts, a shared `tsconfig.base.json`.
- **Backend stack**: Node 20, Hono for fast routing/middleware inside Lambda, Zod for request validation/transforms, Prisma + PostgreSQL for persistence with schema migrations (see `infra-postgres` scripts), and AWS Lambda/API Gateway for serverless APIs.
- **Design patterns**: Domain entities + enums, repository interfaces, use-case classes, DI containers, DTOs, error wrapping, shared core modules, and modular route files encourage maintainability and testability.
- **Deployment & ops**: AWS CDK orchestrates Secrets Manager, NodejsFunction bundling, API Gateway route registration, and outputs the API endpoint. Prisma assets are explicitly bundled with `copy-prisma-assets.cjs` so runtime errors on Linux are avoided.

## Running the project locally (before deploying)
1. `pnpm install`
2. `pnpm --filter @ext/infra-postgres prisma:generate` (ensures the Prisma client matches the schema)
3. `pnpm --filter @ext/application build` and `pnpm --filter @ext/infra-postgres build` (compile shared packages for local imports)
4. `pnpm --filter @ext/api-admin build` and `pnpm --filter @ext/api-get-script build` (placeholder scripts; the actual bundle happens in CDK but this keeps dependencies installed)
5. Seed the database or connect to your Postgres instance by setting `DATABASE_URL`. When deploying, CDK reads the managed secret `essent-rpa/prod/DATABASE_URL`.

## Deploying to AWS
- Run `pnpm deploy` (runs `pnpm --dir infra/cdk run deploy`). CDK will:
  - Look up an existing VPC/Subnets and Security Group to place the Lambda.
  - Attach API routes `/admin/*`, `/admin`, and `/script`.
  - Grant both Lambdas read access to the DB secret and set environment variables (`DATABASE_URL`, `PRISMA_QUERY_ENGINE_LIBRARY`, `AWS_NODEJS_CONNECTION_REUSE_ENABLED`).
  - Output the `HttpApi` endpoint for testing.
- Bundling is handled by `NodejsFunction` with `esbuild` plus `copy-prisma-assets.cjs` so runtime Prisma engines are in the bundle and the schema folder is available for reference or migrations.

## Why this code impresses
- **Full-stack service readiness**: Domain-driven design, exhaustive DTO/use-case coverage, Prisma migrations, and AWS CDK automation show you can deliver production-quality services end-to-end.
- **Operational discipline**: Secrets Manager usage, VPC placement, security groups, logging, error handling, and typed responses demonstrate awareness of reliability, security, and observability.
- **Extensible modules**: The shared `core`, `domain`, and `application` packages make adding new services (e.g., more Lambdas or CLI tools) trivial while keeping contracts explicit.
- **Documentation**: Supplementary class diagrams in `doc/` help technical audiences quickly grasp the domain relationships if you present this repo during interviews.
