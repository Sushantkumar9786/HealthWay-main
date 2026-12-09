---
name: java-clean-architecture
description: >-
  Use whenever creating, refactoring, or reviewing Java backend classes (Servlets/JSP/JDBC or Spring Boot) to enforce layered architecture, safe database access, externalized configuration, centralized error handling, and Javadoc standards.
---

# Java Clean Architecture

Apply these rules whenever creating, editing, or reviewing Java backend code, whether the module uses **Servlets/JSP/JDBC** or **Spring Boot**.

## 1. Strict Layer Separation

Keep responsibilities cleanly separated across four layers:

| Layer | Servlets / JSP / JDBC | Spring Boot | Allowed Responsibilities |
|---|---|---|---|
| **Presentation / Web** | `@WebServlet`, Filters, JSP | `@RestController`, `@Controller` | Parse/validate request parameters, invoke Service, map responses/views |
| **Service** | `*Service` POJOs | `@Service` classes | Business rules, validation, transaction orchestration |
| **Data Access** | `*DAO` classes (JDBC) | `@Repository` (Spring Data / `JdbcTemplate`) | SQL queries, `ResultSet` / entity mapping, persistence only |
| **Model / DTO** | Domain POJOs & request/response DTOs | `@Entity`, records, DTOs | Data representation and validation annotations only |

### Prohibited Anti-Patterns
- **Never** put business logic or raw SQL inside Servlets, Controllers, or `.jsp` / `.html` templates.
- **Never** let a Servlet/Controller call a DAO/Repository directly; always route through a Service.
- **Never** use JSP scriptlets (`<% ... %>`) for database calls or business decisions; use JSTL/EL and forward prepared attributes from the Servlet/Controller.

## 2. Safe Database & Resource Access

- **Parameterized queries only**: Always use `PreparedStatement` with `?` placeholders (JDBC) or bound parameters (`@Param` / `JdbcTemplate` args in Spring). Never concatenate user input into SQL strings.
- **Automatic resource cleanup**: Wrap every JDBC `Connection`, `PreparedStatement`, and `ResultSet` in `try-with-resources`:
  ```java
  String sql = "SELECT id, name, email FROM users WHERE id = ?";
  try (Connection conn = dataSource.getConnection();
       PreparedStatement ps = conn.prepareStatement(sql)) {
      ps.setLong(1, userId);
      try (ResultSet rs = ps.executeQuery()) {
          // map row to Model/DTO
      }
  }
  ```
- **No hardcoded credentials**: Load DB URLs, usernames, and passwords from environment variables (`System.getenv(...)`), `.properties` / `application.yml` placeholders (`${DB_PASSWORD}`), JNDI `DataSource`, or `ServletContext` config. Never commit plaintext secrets.

## 3. Centralized Error Handling

- **Servlets / JSP**: Throw typed domain/data exceptions from Service/DAO layers and handle them centrally via a front-controller/servlet `Filter` or `<error-page>` mappings in `web.xml`, returning safe user messages or structured JSON without leaking stack traces.
- **Spring Boot**: Handle exceptions in a `@RestControllerAdvice` / `@ControllerAdvice` class using `@ExceptionHandler` methods that return consistent status codes and error DTOs (e.g., `ProblemDetail` or a standard `{ error, message, timestamp }` payload).

## 4. Documentation Standards

- Add concise **Javadoc** comments (`/** ... */`) on all `public` classes and `public` Service methods describing their purpose, parameters (`@param`), return value (`@return`), and thrown exceptions (`@throws`).

## 5. Review Checklist

Before finishing any Java backend change, verify:
1. No SQL strings or business rules appear in Controllers, Servlets, or JSP/HTML files.
2. Every JDBC query uses `PreparedStatement` and `try-with-resources`.
3. Zero hardcoded DB passwords, API keys, or connection strings remain.
4. Errors flow through a centralized handler rather than ad-hoc `e.printStackTrace()` blocks.
5. Public classes and service methods have concise Javadocs and compile cleanly (`mvn compile` or `./gradlew classes`).
