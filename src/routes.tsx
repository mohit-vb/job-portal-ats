import { createBrowserRouter, Navigate, type RouteObject } from "react-router";

import { AuthPlaceholder } from "./features/auth/AuthPlaceholder";
import { AuthPage } from "./features/auth/AuthPage";
import { ScreenPlaceholder } from "./components/common";
import RoleLayout from "./components/layout/RoleLayout";
import { NotFound } from "./features/NotFound";

/**
 * Every route points at a placeholder for now. As each screen is built, swap its
 * placeholder for the real page component (one line per screen).
 * `design` names the Stitch export the screen is built from; routes without it
 * are navigation targets that have no supplied design yet.
 */
const candidateRoutes: RouteObject[] = [
  {
    index: true,
    element: (
      <ScreenPlaceholder title="Dashboard" design="02-candidate_dashboard" />
    ),
  },
  {
    path: "jobs",
    element: (
      <ScreenPlaceholder
        title="Open positions"
        design="03-job_listing_search"
      />
    ),
  },
  {
    path: "jobs/:jobId",
    element: <ScreenPlaceholder title="Job details" design="04-job_details" />,
  },
  {
    path: "applications",
    element: (
      <ScreenPlaceholder
        title="Application tracking"
        design="05-application_tracking"
      />
    ),
  },
  { path: "saved", element: <ScreenPlaceholder title="Saved roles" /> },
  { path: "interviews", element: <ScreenPlaceholder title="Interviews" /> },
  { path: "profile", element: <ScreenPlaceholder title="Profile & resume" /> },
  { path: "settings", element: <ScreenPlaceholder title="Settings" /> },
];

const employerRoutes: RouteObject[] = [
  {
    index: true,
    element: (
      <ScreenPlaceholder
        title="Hiring overview"
        design="06-employer_dashboard"
      />
    ),
  },
  { path: "jobs", element: <ScreenPlaceholder title="Job postings" /> },
  {
    path: "jobs/new",
    element: (
      <ScreenPlaceholder
        title="Create job posting"
        design="07-job_posting_form"
      />
    ),
  },
  {
    path: "applicants",
    element: (
      <ScreenPlaceholder
        title="Applicant pipeline"
        design="08-applicant_management_dashboard"
      />
    ),
  },
  { path: "interviews", element: <ScreenPlaceholder title="Interviews" /> },
  { path: "analytics", element: <ScreenPlaceholder title="Analytics" /> },
  { path: "settings", element: <ScreenPlaceholder title="Team & billing" /> },
];

const adminRoutes: RouteObject[] = [
  {
    index: true,
    element: (
      <ScreenPlaceholder
        title="Platform administration"
        design="09-admin_dashboard"
      />
    ),
  },
  {
    path: "organizations",
    element: <ScreenPlaceholder title="Organizations" />,
  },
  { path: "moderation", element: <ScreenPlaceholder title="Job moderation" /> },
  { path: "users", element: <ScreenPlaceholder title="Users & roles" /> },
  { path: "audit", element: <ScreenPlaceholder title="Audit logs" /> },
];

export const router = createBrowserRouter([
  { path: "/", element: <Navigate to="/login" replace /> },
  { path: "/login", element: <AuthPage /> },
  {
    path: "/candidate",
    element: <RoleLayout role="candidate" />,
    children: candidateRoutes,
  },
  {
    path: "/employer",
    element: <RoleLayout role="employer" />,
    children: employerRoutes,
  },
  {
    path: "/admin",
    element: <RoleLayout role="admin" />,
    children: adminRoutes,
  },
  { path: "*", element: <NotFound /> },
]);
