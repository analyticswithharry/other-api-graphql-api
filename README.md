# GraphQL API Lab

Build a client-driven API using schema-first design, resolvers, and query-based data shaping.

## Why this lab matters

GraphQL is ideal when frontend clients need flexible data composition across many entities without repeatedly creating new REST endpoints.

## Core concepts to master

- Graph schema, types, and field contracts
- Query, mutation, and subscription operation models
- Resolver execution and field-level authorization
- Pagination and filtering patterns
- Query complexity, depth limiting, and performance safeguards

## Suggested Stack

- Node.js + Apollo Server (or Mercurius)
- PostgreSQL (or SQLite for local)
- DataLoader for batching related queries

## Practical endpoints for this lab

- `GET /api/health` (starter)
- `GET /api/lesson` (starter)
- `POST /api/demo` (starter)
- `POST /graphql` (main target endpoint)

## Learning roadmap

1. Define schema and root operations
2. Build query resolvers and data access layer
3. Add mutations with validation and business rules
4. Add auth context and role-aware field guards
5. Implement pagination (`cursor` or `limit/offset`)
6. Add complexity controls and resolver performance checks

## Suggested mini implementation

- Entities: users, products, reviews
- Query examples: `products`, `product(id)`, `me`
- Mutation examples: `register`, `login`, `createProduct`, `addReview`
- Optional subscription: `productStockChanged`

## Common pitfalls

- N+1 resolver query issues
- Missing auth checks at field level
- Unbounded nested queries causing heavy DB load
- Returning inconsistent error formats

## Validation checklist

- [ ] Schema compiles and introspection works
- [ ] At least 3 useful queries + 2 mutations
- [ ] Pagination implemented and tested
- [ ] Resolver auth enforced for protected fields
- [ ] Complexity/depth limits enabled
