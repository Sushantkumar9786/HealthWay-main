---
name: ui-innovation-polish
description: >-
  Use whenever building or upgrading frontend pages, dashboards, JSP views, or utility endpoints to deliver responsive layouts, client/server form validation, feedback toasts/alerts, and high-utility features like search/filter, pagination, CSV export, and /health checks.
---

# UI Innovation & Polish

Follow this skill whenever creating or upgrading web pages, JSP/Thymeleaf templates, React/HTML views, dashboards, or user-facing utility endpoints.

## 1. Responsive Layout & Visual Consistency

- Design mobile-first using responsive grid/flex utilities so layouts adapt cleanly across mobile (`375px–390px`), tablet (`768px`), and desktop (`1280px–1440px`) with **zero horizontal overflow**.
- Prevent header/navbar wrapping or clipping (`whitespace-nowrap`, `shrink-0` on brand emblems and action buttons).
- Maintain consistent typography hierarchy, spacing scale, button variants, and accessible color contrast across all pages.
- Avoid duplicate identical action buttons or redundant controls within the same view.

## 2. Form Validation & User Feedback

- **Dual validation**: Pair clear HTML5/client-side validation (required fields, format/length hints, inline field error messages) with server-side validation that preserves entered values on error.
- **Actionable feedback**: Display visible, dismissible alerts or toast notifications for success, warning, and error states (save, delete, export, login, network failure). Never fail silently or rely on blocking browser `alert()` / `prompt()` dialogs.
- **Loading & empty states**: Show clear loading indicators during async requests and helpful empty-state messages with a clear next action when lists are empty.

## 3. High-Utility Features

When building dashboards, tables, or operational tools, include practical features that elevate usability:
1. **Search & Filtering**: Instant or debounced search by keyword plus status/category filters that work cleanly with URL/query parameters.
2. **Pagination**: Page size controls, page navigation, and total-count summary (`Showing X–Y of Z`) for list/table endpoints and views.
3. **CSV Data Export**: Provide a `Download CSV` action (escaping commas/quotes properly and setting `Content-Type: text/csv; charset=UTF-8` and `Content-Disposition: attachment; filename="..."` on backend endpoints or safe client export).
4. **`/health` Status Endpoint**: Expose a lightweight `GET /health` (or `/api/health`) endpoint returning HTTP `200 OK` with JSON status, uptime/timestamp, and DB connectivity check (`Servlet` writing JSON or Spring Boot Actuator / `@RestController` health endpoint).

## 4. Verification Before Done

1. Verify desktop (`1280px+`) and mobile (`390px`) layouts for zero overlapping text, clipped buttons, or horizontal scrollbars.
2. Test form validation errors, toast/alert feedback, search/filter + pagination behavior, CSV export output, and `GET /health` response (`200 OK`).
3. Confirm zero browser console errors and zero failed asset/API requests.
