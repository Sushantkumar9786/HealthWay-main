---
name: junit-test-suite
description: >-
  Use whenever adding features, fixing bugs, or auditing Java test coverage to write fast, isolated JUnit 5 and Mockito tests under src/test/java/ and verify all tests pass with Maven or Gradle.
---

# JUnit 5 & Mockito Test Suite

Follow this workflow whenever implementing a feature, fixing a bug, or auditing test coverage in a Java project (Servlets/JSP/JDBC or Spring Boot).

## 1. Test Location & Stack

- Place all unit and slice tests under `src/test/java/` mirroring the production package structure (`*Test.java`).
- Use **JUnit 5** (`org.junit.jupiter.api.Test`, `Assertions.*`, `@BeforeEach`, `@ParameterizedTest`) and **Mockito** (`@ExtendWith(MockitoExtension.class)`, `@Mock`, `@InjectMocks`, `when(...).thenReturn(...)`, `verify(...)`).
- Do **not** use JUnit 4 (`org.junit.Test`) unless maintaining legacy compatibility.

## 2. Required Coverage Per Component

For every new or modified Service, Controller/Servlet, or DAO/Repository method, cover:
1. **Happy paths**: Valid inputs produce the expected return value/DTO, HTTP status, or forwarded view, and interact with collaborators as expected.
2. **Null, empty, & boundary inputs**: Blank strings, `null` arguments, negative/zero IDs, and out-of-range values trigger validation errors or safe defaults without `NullPointerException`.
3. **Exception & failure cases**: Simulated DB/SQL exceptions (`SQLException`, `DataAccessException`), missing records, and unauthorized states propagate or map to the expected error response.

## 3. Mocking Databases & Web Boundaries

Keep tests fast and self-contained with **zero dependency on a live production database**:

- **Servlets / JDBC**:
  - Mock `DataSource`, `Connection`, `PreparedStatement`, and `ResultSet` with Mockito to test DAO mapping and SQL parameter binding without a running DB.
  - Mock `HttpServletRequest`, `HttpServletResponse`, and `RequestDispatcher` (or use Spring Test's `MockHttpServletRequest` / `MockHttpServletResponse`) to test Servlet `doGet`/`doPost` behavior.
- **Spring Boot**:
  - Test Services as plain JUnit 5 + Mockito unit tests (`@ExtendWith(MockitoExtension.class)` with `@Mock` repositories).
  - Test Controllers using `@WebMvcTest` + `MockMvc` with `@MockitoBean` (or `@MockBean`) services.

## 4. Execution & Failure Resolution

1. Run the project's test suite immediately after writing or updating tests:
   - Maven: `mvn test`
   - Gradle: `./gradlew test` (Windows: `gradlew.bat test`)
2. Never ignore, skip (`@Disabled`), or weaken failing assertions to force a pass. Fix the underlying bug or test setup immediately and re-run until 100% of tests pass.
3. Report the exact command run and observed pass/fail counts.
