# Pre-Refactor Audit

## Variable and naming problems
- `x` was an unclear ID counter.
- `d`, `r`, `i`, `arr`, `stuff`, `tmp`, `handler`, and `res2` were vague names.
- `categories`/`cats` duplicated the same category values.

## Function and responsibility problems
- `handleAll()` handled five different API operations.
- It mixed validation, persistence, business logic, logging, filtering, sorting, and HTTP responses.
- Deeply nested conditionals made the create flow hard to maintain.
- String flags such as `create`, `getAll`, and `del` selected unrelated behaviors.

## Architecture problems
- Routes, controllers, and business logic were all inside `app.js`.
- There was no service layer.

## Configuration problems
- Port `3000` was hardcoded.
- Delete token `supersecret123` was hardcoded.
- No `.env.example` documented required configuration.

## Documentation problems
- Non-obvious behavior had no explanatory comments.
- No `CHANGES.md` documented refactoring decisions.
- README did not document environment configuration.

## Other code-quality problems
- `var` was used throughout.
- The `confessions.length > 500` check was outside request handling and did not enforce a useful rule.
