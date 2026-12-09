---
name: repo-team-hygiene
description: >-
  Use whenever updating documentation, preparing commits or pull requests, or reviewing repository structure to enforce clean .gitignore rules, structured README.md docs, Conventional Commits, CONTRIBUTING.md, and PR templates.
---

# Repository & Team Hygiene

Apply this checklist whenever updating project documentation, auditing repository hygiene, or preparing commits and pull requests.

## 1. `.gitignore` Audit

Ensure `.gitignore` excludes all compiled output, IDE files, OS artifacts, and local secrets before staging any files:
- Build & compiled artifacts: `target/`, `build/`, `out/`, `*.class`, `*.jar`, `*.war`, `*.ear`
- IDE & editor metadata: `.idea/`, `*.iml`, `.vscode/`, `.settings/`, `.project`, `.classpath`
- Environment & secrets: `.env`, `.env.*`, `*.local.properties`, `*.pem`, `*.key`
- Logs & OS files: `*.log`, `.DS_Store`, `Thumbs.db`

Run `git status` before committing to confirm no ignored or generated files are tracked.

## 2. `README.md` Completeness

Keep `README.md` current whenever architecture, setup, or endpoints change. Verify it contains:
1. **Architecture Overview**: Clear summary of layers (Controller/Servlet -> Service -> DAO/Repository -> DB) and tech stack (Java version, Servlets/JSP/JDBC or Spring Boot, frontend, DB).
2. **Local Setup Steps**: Prerequisites (JDK, Maven/Gradle, DB engine), environment variable / config instructions (referencing `.env.example` or `application-example.properties`), build command, and local run command.
3. **Endpoint / Flow Summary**: Table or list of core routes/endpoints, HTTP methods, and primary user flows (including `/health`).
4. **Team Contributions Table**: Up-to-date Markdown table listing team members, roles, owned modules, and key contributions:
   ```markdown
   | Member | Role | Owned Modules | Key Contributions |
   |---|---|---|---|
   | Name | Backend | Service / DAO | Auth & DB layer |
   ```

## 3. Conventional Commits

Format every commit message using Conventional Commits:
- `feat:` — new feature or endpoint
- `fix:` — bug fix
- `test:` — adding or updating JUnit/Mockito/integration tests
- `docs:` — documentation-only changes (`README.md`, `CONTRIBUTING.md`, Javadocs)
- `refactor:` — code restructuring without changing external behavior
- `chore:` — build, `.gitignore`, or dependency maintenance

Example: `feat(auth): add PreparedStatement login validation in UserDAO`

## 4. Collaboration Templates

Ensure the repository includes and maintains:
- **`.github/pull_request_template.md`**: Summary of changes, linked issue, checklist covering clean architecture, tests passing (`mvn test` / `./gradlew test`), no secrets committed, and UI/screenshot verification where applicable.
- **`CONTRIBUTING.md`**: Branching strategy, local setup & test commands, code style/architecture expectations, and commit message rules.
