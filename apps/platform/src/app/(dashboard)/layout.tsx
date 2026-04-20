import React, { type ReactNode } from "react";

import type { SessionUser } from "@wm/auth/session";
import type { Role } from "@wm/auth/roles";

import { requireRole } from "../../lib/require-role";

type DashboardLayoutProps = {
  children: ReactNode;
};

function getDevSessionRole(): Role | null {
  const role = process.env.WM_DEV_ROLE;

  switch (role) {
    case "org_owner":
    case "site_admin":
    case "content_editor":
    case "marketer":
    case "sales":
      return role;
    default:
      return null;
  }
}

function getDashboardSession(): SessionUser {
  if (process.env.WM_ENABLE_DEV_SESSION !== "true") {
    throw new Error("Unauthorized: no dashboard session");
  }

  const role = getDevSessionRole();

  if (!role) {
    throw new Error("Unauthorized: invalid dashboard session");
  }

  return {
    id: "dev-user",
    organizationId: "dev-org",
    siteIds: [],
    role
  };
}

export default function DashboardLayout({
  children
}: DashboardLayoutProps) {
  const session = getDashboardSession();

  requireRole(session.role, "page.edit");

  return (
    <section data-organization-id={session.organizationId}>{children}</section>
  );
}
