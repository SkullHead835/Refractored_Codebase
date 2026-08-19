# Refactoring Changes

## Section 1 - Variable Renames

| Old Name | New Name | Why |
|---|---|---|
| `x` | `nextConfessionId` | Identifies the ID counter. |
| `d` | `confessionData` | Identifies request body data. |
| `i` | `confessionId` | Identifies the parsed route ID. |
| `tmp` | `confession` | Identifies the object being stored. |
| `arr` | `sortedConfessions` | Describes the collection and ordering. |
| `stuff` | `filteredConfessions` | Describes the filtered collection. |
| `handler` | `confessionIndex` | Describes the index returned by `findIndex`. |
| `res2` | `deletedConfessions` | Describes the array returned by `splice`. |

## Section 2 - Function Splits

### `handleAll()` split into:
- `validateConfessionInput()` - validates required confession fields.
- `saveConfession()` - creates and stores one confession.
- `createConfession()` - coordinates creation.
- `getAllConfessions()` - returns all confessions.
- `getConfessionById()` - retrieves one confession.
- `getConfessionsByCategory()` - validates and filters by category.
- `deleteConfession()` - authorizes and removes one confession.

Why: the original function had multiple responsibilities mixed together. Splitting them makes each responsibility easier to understand and test.

## MVC Structure
- `routes/` maps HTTP methods and paths to controllers.
- `controllers/` handles HTTP request/response concerns.
- `services/` contains business logic and the in-memory store.

## Environment Variables
- `PORT` replaces the hardcoded port.
- `DELETE_TOKEN` replaces the hardcoded delete secret.
- `.env` is ignored by Git.
- `.env.example` documents configuration without exposing a secret.

## Comments
Comments explain why compatibility-sensitive ordering is preserved rather than restating obvious operations.

## Compatibility
Existing endpoint paths, methods, response shapes, status codes, category names, validation messages, and delete-header name were retained wherever the original implementation defined them.
