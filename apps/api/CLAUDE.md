@AGENTS.md

## REST conventions

Every HTTP endpoint must follow REST principles. Treat these as rules, not suggestions.

### Resources and URIs

- URIs name **resources**, never actions: `/posts`, `/posts/:id`, `/posts/:id/comments`. No verbs in paths (`/getPosts`, `/createPost`, `/posts/:id/delete` are forbidden).
- Collections are **plural nouns** in **kebab-case**: `/user-profiles`, not `/userProfile` or `/user_profiles`.
- Nest at most one level for owned sub-resources (`/posts/:id/comments`); otherwise use a top-level resource with query filters (`/comments?postId=...`).
- No trailing slashes and no file extensions (`.json`) in paths.
- Filtering, sorting, pagination and search go in the **query string**: `?status=published&sort=-createdAt&page=2&limit=20`.
- Version the API in the path prefix (`/v1/...`) through Nest's versioning, not per route.

### HTTP methods

Use each method only for its meaning and respect its safety and idempotency:

| Method   | Use                                   | Safe | Idempotent |
| -------- | ------------------------------------- | ---- | ---------- |
| `GET`    | Read a resource or collection         | yes  | yes        |
| `POST`   | Create a resource in a collection     | no   | no         |
| `PUT`    | Replace a resource entirely           | no   | yes        |
| `PATCH`  | Partially update a resource           | no   | no\*       |
| `DELETE` | Remove a resource                     | no   | yes        |

- `GET` never changes state and never takes a body.
- A state transition that is not plain CRUD is modelled as a resource or a field (`PATCH /orders/:id` with `{ "status": "cancelled" }`, or `POST /orders/:id/cancellations`), not as a verb in the URI.
- \*Make `PATCH`/`POST` idempotent where retries matter (`@nestjs/idempotency`).

### Status codes

Return the most specific correct code; never `200` with an error in the body.

- `200 OK` — successful `GET`, `PUT`, `PATCH` returning a body.
- `201 Created` — successful `POST` that created a resource; set the `Location` header to the new resource's URI and return it in the body.
- `202 Accepted` — work accepted for asynchronous processing.
- `204 No Content` — success with no body (typically `DELETE`).
- `400 Bad Request` — malformed request or validation failure.
- `401 Unauthorized` — missing or invalid credentials. `403 Forbidden` — authenticated but not allowed.
- `404 Not Found` — resource does not exist. `405 Method Not Allowed` — method not supported on the resource.
- `409 Conflict` — state conflict (duplicate, version mismatch). `415 Unsupported Media Type`. `422 Unprocessable Entity` — syntactically valid but semantically invalid.
- `429 Too Many Requests` — rate limited (`@nestjs/throttler`).
- `500` is only for unexpected failures; never throw it on purpose.

Use Nest's built-in exceptions (`NotFoundException`, `ConflictException`, …) and `@HttpCode()` / `@Header()` rather than writing to the raw response.

### Representations

- JSON in and out (`Content-Type: application/json`); property names in **camelCase**.
- Dates as ISO 8601 strings in UTC.
- Errors use one consistent shape across the API — RFC 9457 Problem Details (`application/problem+json`: `type`, `title`, `status`, `detail`, `instance`, plus `errors` for field validation), produced by a global exception filter.
- Collections are paginated and return metadata alongside the items (e.g. `{ "data": [...], "meta": { "page", "limit", "total" } }`); never return an unbounded list.
- Validate every input (`@Body({ schema })`, `@Param('id', { schema })`, `@Query({ schema })`) and never expose internal fields (password hashes, internal ids) in responses — map entities to response DTOs.

### Statelessness and caching

- Each request carries everything needed to process it (e.g. a bearer token); no server-side session state.
- Set cache headers (`Cache-Control`, `ETag`/`Last-Modified`) on cacheable `GET` responses; support conditional requests where useful.

### Documentation and tests

- Every endpoint is documented with `@nestjs/swagger` (summary, params, request/response schemas, and every status code it can return).
- Each endpoint has tests asserting the status code, the response shape, and the relevant headers (e.g. `Location` on `201`).
