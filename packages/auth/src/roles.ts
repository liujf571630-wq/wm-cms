const permissions = {
  org_owner: ["site.manage", "template.import", "member.manage", "lead.view"],
  site_admin: ["site.publish", "page.edit", "seo.edit", "lead.view"],
  content_editor: ["page.edit", "content.edit"],
  marketer: ["page.edit", "seo.edit", "lead.view", "lead.assign"],
  sales: ["lead.view", "lead.followup", "quote.manage"]
} as const;

export type Role = keyof typeof permissions;
export type Permission = (typeof permissions)[Role][number];

export function can(role: Role, permission: Permission) {
  return (permissions[role] as readonly string[]).includes(permission);
}
