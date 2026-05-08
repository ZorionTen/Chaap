# Chaap

Monorepo with two independent subprojects (no workspace linking). Each has its own `package.json`, `node_modules`, and commands. Use **npm** (no yarn/pnpm lockfiles).

## Project structure

| Directory | What | Framework |
|---|---|---|
| `backend/` | REST API on port 3000 | NestJS 11 |
| `fronetned/` | React Native app | Expo SDK 55 + expo-router |
| `docs/` | API documentation | |

MongoDB is **external** (Atlas). It is NOT containerized in docker-compose.

Root `.env` is hidden from git via **skip-worktree** (not `.gitignore`). No root `.gitignore` exists. The backend subproject has its own `.gitignore` that excludes `.env` normally.

## Commands (run from subproject root)

### Backend (`backend/`)

```
npm start              # Production: node index.js (Babel register + NestJS)
npm run start:dev      # NestJS with hot reload ← default dev
npm run start:debug    # NestJS with debug + watch
npm run start:prod     # node dist/main (compiled output)
npm run test           # Jest (tests: src/**/*.spec.js)
npm run test:cov       # Jest with coverage
npm run test:e2e       # Jest --config ./test/jest-e2e.json (tests: test/**/*.e2e-spec.js)
npm run format         # Prettier — formats all .js files in backend/ (not just src/)
```

Jest config is in `package.json` (rootDir: `src`, testRegex: `.spec.js$`).

`node index.js` uses Babel register with decorator plugin to load `src/main.js` at runtime.

### Frontend (`fronetned/`)

```
npm start   # expo start (Metro + Expo dev server)
npm run android / ios / web  # platform-specific Expo starts
```

**No test or lint commands are defined for the frontend.**

## Backend architecture

- **NestJS 11** with modules, dependency injection, and decorators. Entry: `src/main.js` → `app.module.js` (AuthModule + UsersModule).
- MongoDB via native `MongoClient` in `users.service.js`. No Mongoose schemas — the service owns the connection and queries inline.
- Validation: `common/pipes/validation.pipe.js` (password min 8, uppercase+lowercase+number, NestJS `ValidationPipe`).
- Password hashing: bcrypt 12 rounds in `users.service.js`.
- Error handling: NestJS exception filters — no internal error leakage.
- Config loaded from `.env` via `config/configuration.js`. The backend `.env` has two extra vars (`MONGODB_REPLICA_SET`, `MONGODB_AUTH_SOURCE`) not in the root `.env`. The `backend/.env.example` also omits these vars — add them manually if copying from example.
- NestJS CLI config (`nest-cli.json`): language `"js"`, sourceRoot `"src"`.

**Warning:** `docs/API_DOCUMENTATION.md` was written for a previous Express implementation and describes different password rules (min 6, double hashing bcrypt+SHA256). The NestJS implementation takes priority.

## Frontend architecture

- **Expo SDK 55** with `expo-router` (file-based routing). Entry: `App.js` → `app/_layout.jsx` (Stack navigator).
- **NativeWind 2** (Tailwind CSS for RN). Tailwind config: `tailwind.config.js`.
- Custom font: `VT323-Regular` — use class `font-vt323`.
- API base URL: set via `EXPO_PUBLIC_API_URL` env var (defaults to `http://localhost:3000`). Configured in `app/config.js`.
- Glass morphism UI: shared components prefixed `Glass` (`GlassCard`, `GlassInput`, `GlassButton`) in `app/components/`.
- Auth state: `app/context/AuthContext.js` persists to AsyncStorage. Service context: `app/services/ServiceContext.js`.
- All React components **must** set `Component.displayName = 'ComponentName'` for dev tools.

## Docker

```
docker-compose up -d       # Start both backend + frontend
docker-compose down        # Stop
docker-compose up -d --build backend  # Rebuild backend only
docker-compose logs -f backend        # Tail backend logs
```

Backend hot-reloads via volume mount. Frontend container includes Android SDK. MongoDB stays external — it is NOT in compose.

## API (port 3000)

| Method | Endpoint | Auth |
|---|---|---|
| GET | `/` | none |
| POST | `/auth/register` | none |
| POST | `/auth/login` | none |
| GET | `/auth/users` | none |

Full request/response schemas: `docs/API_DOCUMENTATION.md`.
