# 外贸独立站系统 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 搭建一个可上线的 B2B 外贸独立站平台，首期支持多站点、多语言、模板切换、模板包导入、模块化页面搭建、传统 CMS 内容管理，以及询盘到轻 CRM 的业务闭环。

**Architecture:** 采用 monorepo 组织方式，将系统拆分为平台核心层与站点渲染层两部分。平台层负责组织、站点、模板、内容、发布、线索与轻 CRM；渲染层只消费已发布快照，通过模板运行时输出多语言前台页面。

**Tech Stack:** TypeScript, Node.js, pnpm workspace, Turborepo, Next.js App Router, React, Tailwind CSS, PostgreSQL, Prisma, Zod, NextAuth/Auth.js, React Hook Form, TanStack Table, Playwright, Vitest

---

## File Structure

建议先建立以下目录结构，并在实现过程中保持边界清晰：

- `package.json`
  - workspace 根配置与统一脚本入口
- `pnpm-workspace.yaml`
  - workspace 包发现配置
- `turbo.json`
  - monorepo 任务编排
- `apps/platform/`
  - 平台后台，承载组织、站点、模板、内容、线索与发布中心
- `apps/site/`
  - 站点渲染层，按域名/语言/路由读取已发布快照并渲染模板
- `packages/db/`
  - Prisma schema、迁移、数据库 client、种子脚本
- `packages/auth/`
  - 登录、会话、RBAC、站点访问控制
- `packages/core/`
  - 核心领域模型、服务接口、schema 常量、共享类型
- `packages/template-sdk/`
  - 模板协议、区块协议、模板清单解析与校验工具
- `packages/template-runtime/`
  - 模板注册、模板解析、页面渲染适配
- `packages/i18n/`
  - 多语言继承与覆盖逻辑、hreflang 生成
- `packages/publish/`
  - 发布快照生成、预览快照、回滚逻辑
- `packages/lead-crm/`
  - 线索、跟进、报价记录领域逻辑
- `packages/ui/`
  - 后台共享 UI 组件
- `tests/e2e/`
  - Playwright 端到端场景
- `docs/superpowers/specs/`
  - 设计规格文档
- `docs/superpowers/plans/`
  - 实施计划文档

---

### Task 1: 初始化 Monorepo 与基础应用骨架

**Files:**
- Create: `package.json`
- Create: `pnpm-workspace.yaml`
- Create: `turbo.json`
- Create: `tsconfig.json`
- Create: `apps/platform/package.json`
- Create: `apps/platform/src/app/page.tsx`
- Create: `apps/site/package.json`
- Create: `apps/site/src/app/page.tsx`
- Create: `packages/core/package.json`
- Test: `apps/platform/src/app/page.tsx`
- Test: `apps/site/src/app/page.tsx`

- [ ] **Step 1: 写根工作区配置**

```json
{
  "name": "wm-cms",
  "private": true,
  "packageManager": "pnpm@10.0.0",
  "scripts": {
    "dev": "turbo run dev --parallel",
    "build": "turbo run build",
    "lint": "turbo run lint",
    "test": "turbo run test",
    "test:e2e": "playwright test"
  },
  "devDependencies": {
    "turbo": "^2.0.0",
    "typescript": "^5.7.0"
  }
}
```

- [ ] **Step 2: 写 workspace 发现配置**

```yaml
packages:
  - apps/*
  - packages/*
  - tests/*
```

- [ ] **Step 3: 写 turbo 任务编排**

```json
{
  "$schema": "https://turbo.build/schema.json",
  "tasks": {
    "dev": {
      "cache": false,
      "persistent": true
    },
    "build": {
      "dependsOn": ["^build"],
      "outputs": [".next/**", "dist/**"]
    },
    "lint": {
      "dependsOn": ["^lint"]
    },
    "test": {
      "dependsOn": ["^test"],
      "outputs": ["coverage/**"]
    }
  }
}
```

- [ ] **Step 4: 初始化两个 Next.js 应用占位首页**

```tsx
export default function HomePage() {
  return (
    <main>
      <h1>WM CMS Platform</h1>
      <p>Platform app scaffold is ready.</p>
    </main>
  );
}
```

```tsx
export default function HomePage() {
  return (
    <main>
      <h1>WM CMS Site Runtime</h1>
      <p>Site runtime scaffold is ready.</p>
    </main>
  );
}
```

- [ ] **Step 5: 安装依赖并验证应用可启动**

Run: `pnpm install`
Expected: install 成功，无 workspace 解析错误

Run: `pnpm dev`
Expected: `apps/platform` 与 `apps/site` 都能成功启动开发服务器

- [ ] **Step 6: 提交**

```bash
git add package.json pnpm-workspace.yaml turbo.json tsconfig.json apps packages
git commit -m "chore: bootstrap monorepo apps and packages"
```

### Task 2: 建立数据库包与核心数据模型

**Files:**
- Create: `packages/db/package.json`
- Create: `packages/db/prisma/schema.prisma`
- Create: `packages/db/src/client.ts`
- Create: `packages/db/prisma/seed.ts`
- Test: `packages/db/prisma/schema.prisma`

- [ ] **Step 1: 先写最小 Prisma schema 的失败校验目标**

```prisma
model Organization {
  id        String  @id @default(cuid())
  name      String
  sites     Site[]
  members   OrganizationMember[]
  createdAt DateTime @default(now())
}

model Site {
  id              String   @id @default(cuid())
  organizationId  String
  name            String
  slug            String   @unique
  siteType        String
  defaultLocale   String
  activeLocales   Json
  currentTemplateId String?
  organization    Organization @relation(fields: [organizationId], references: [id])
  pages           Page[]
  products        Product[]
  createdAt       DateTime @default(now())
}
```

- [ ] **Step 2: 运行 Prisma 校验，确认 schema 当前缺失完整实体**

Run: `pnpm --filter @wm/db prisma validate`
Expected: FAIL，提示缺失 `Page`、`Product`、`OrganizationMember` 等模型

- [ ] **Step 3: 补齐首期核心模型**

```prisma
model OrganizationMember {
  id             String @id @default(cuid())
  organizationId String
  email          String
  role           String
  organization   Organization @relation(fields: [organizationId], references: [id])
}

model Template {
  id          String @id @default(cuid())
  key         String @unique
  name        String
  version     String
  siteTypes   Json
  manifest    Json
  createdAt   DateTime @default(now())
}

model Page {
  id          String @id @default(cuid())
  siteId      String
  pageType    String
  slug        String
  seo         Json
  status      String
  blocks      Json
  site        Site @relation(fields: [siteId], references: [id])
}

model Product {
  id          String @id @default(cuid())
  siteId      String
  sku         String?
  status      String
  baseLocale  String
  content     Json
  site        Site @relation(fields: [siteId], references: [id])
}

model LocaleVariant {
  id          String @id @default(cuid())
  entityType  String
  entityId    String
  locale      String
  status      String
  overrides   Json
  @@unique([entityType, entityId, locale])
}

model PublishSnapshot {
  id          String @id @default(cuid())
  siteId      String
  locale      String
  version     Int
  status      String
  payload     Json
  createdAt   DateTime @default(now())
}

model Lead {
  id          String @id @default(cuid())
  siteId      String
  sourceType  String
  sourcePage  String?
  locale      String
  payload     Json
  status      String
  createdAt   DateTime @default(now())
}
```

- [ ] **Step 4: 写数据库 client 导出**

```ts
import { PrismaClient } from "../generated/prisma";

const globalForPrisma = globalThis as typeof globalThis & {
  prisma?: PrismaClient;
};

export const prisma =
  globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
```

- [ ] **Step 5: 运行 schema 校验和首次迁移**

Run: `pnpm --filter @wm/db prisma validate`
Expected: PASS

Run: `pnpm --filter @wm/db prisma migrate dev --name init-core-models`
Expected: PASS，生成首个 migration

- [ ] **Step 6: 提交**

```bash
git add packages/db
git commit -m "feat: add core database schema for multisite platform"
```

### Task 3: 建立认证、组织上下文与基础权限控制

**Files:**
- Create: `packages/auth/package.json`
- Create: `packages/auth/src/roles.ts`
- Create: `packages/auth/src/session.ts`
- Create: `apps/platform/src/lib/require-role.ts`
- Create: `apps/platform/src/app/(dashboard)/layout.tsx`
- Test: `packages/auth/src/roles.test.ts`

- [ ] **Step 1: 先写 RBAC 权限矩阵测试**

```ts
import { describe, expect, it } from "vitest";
import { can } from "./roles";

describe("role permissions", () => {
  it("allows site admin to publish site", () => {
    expect(can("site_admin", "site.publish")).toBe(true);
  });

  it("prevents editor from importing template", () => {
    expect(can("content_editor", "template.import")).toBe(false);
  });
});
```

- [ ] **Step 2: 运行测试确认失败**

Run: `pnpm --filter @wm/auth test roles.test.ts`
Expected: FAIL，提示 `can` 未定义

- [ ] **Step 3: 实现角色与权限映射**

```ts
const permissions = {
  org_owner: ["site.manage", "template.import", "member.manage", "lead.view"],
  site_admin: ["site.publish", "page.edit", "seo.edit", "lead.view"],
  content_editor: ["page.edit", "content.edit"],
  marketer: ["page.edit", "seo.edit", "lead.view", "lead.assign"],
  sales: ["lead.view", "lead.followup", "quote.manage"]
} as const;

export type Role = keyof typeof permissions;
export type Permission = (typeof permissions)[Role][number];

export function can(role: Role, permission: string) {
  return permissions[role].includes(permission as Permission);
}
```

- [ ] **Step 4: 补 session 与平台布局守卫**

```ts
export type SessionUser = {
  id: string;
  organizationId: string;
  siteIds: string[];
  role: "org_owner" | "site_admin" | "content_editor" | "marketer" | "sales";
};
```

```ts
import { can } from "@wm/auth/roles";

export function requireRole(role: Parameters<typeof can>[0], permission: string) {
  if (!can(role, permission)) {
    throw new Error(`Forbidden: missing ${permission}`);
  }
}
```

- [ ] **Step 5: 运行单测**

Run: `pnpm --filter @wm/auth test`
Expected: PASS

- [ ] **Step 6: 提交**

```bash
git add packages/auth apps/platform/src/lib apps/platform/src/app/'(dashboard)'
git commit -m "feat: add auth roles and dashboard access guards"
```

### Task 4: 定义模板协议与模板 SDK

**Files:**
- Create: `packages/template-sdk/src/manifest.ts`
- Create: `packages/template-sdk/src/block-schema.ts`
- Create: `packages/template-sdk/src/validate-manifest.ts`
- Create: `packages/template-sdk/src/validate-manifest.test.ts`
- Test: `packages/template-sdk/src/validate-manifest.test.ts`

- [ ] **Step 1: 写模板清单校验测试**

```ts
import { describe, expect, it } from "vitest";
import { validateTemplateManifest } from "./validate-manifest";

describe("validateTemplateManifest", () => {
  it("accepts a valid b2b template manifest", () => {
    const result = validateTemplateManifest({
      key: "b2b-classic",
      version: "1.0.0",
      siteTypes: ["b2b_brand"],
      pageTypes: ["home", "about", "product_detail"],
      blocks: [{ type: "hero", schema: { title: "string" } }]
    });

    expect(result.success).toBe(true);
  });
});
```

- [ ] **Step 2: 运行测试确认失败**

Run: `pnpm --filter @wm/template-sdk test validate-manifest.test.ts`
Expected: FAIL，提示 `validateTemplateManifest` 不存在

- [ ] **Step 3: 定义模板协议 schema**

```ts
import { z } from "zod";

export const blockSchema = z.object({
  type: z.string(),
  schema: z.record(z.string(), z.string()),
  repeatable: z.boolean().default(false)
});

export const templateManifestSchema = z.object({
  key: z.string(),
  version: z.string(),
  siteTypes: z.array(z.string()),
  pageTypes: z.array(z.string()),
  blocks: z.array(blockSchema),
  themeTokens: z.record(z.string(), z.string()).optional()
});
```

- [ ] **Step 4: 实现清单校验工具**

```ts
import { templateManifestSchema } from "./manifest";

export function validateTemplateManifest(input: unknown) {
  return templateManifestSchema.safeParse(input);
}
```

- [ ] **Step 5: 运行测试**

Run: `pnpm --filter @wm/template-sdk test`
Expected: PASS

- [ ] **Step 6: 提交**

```bash
git add packages/template-sdk
git commit -m "feat: add template manifest sdk and validators"
```

### Task 5: 建立内容模型与页面搭建服务

**Files:**
- Create: `packages/core/src/pages/page-schema.ts`
- Create: `packages/core/src/pages/page-service.ts`
- Create: `packages/core/src/pages/page-service.test.ts`
- Create: `packages/core/src/content/product-schema.ts`
- Create: `apps/platform/src/app/(dashboard)/sites/[siteId]/pages/page.tsx`
- Test: `packages/core/src/pages/page-service.test.ts`

- [ ] **Step 1: 先写页面区块组合服务测试**

```ts
import { describe, expect, it } from "vitest";
import { createPageDraft } from "./page-service";

describe("createPageDraft", () => {
  it("creates a page draft with ordered blocks", () => {
    const page = createPageDraft({
      pageType: "home",
      slug: "/",
      blocks: [
        { type: "hero", order: 1, config: { title: "Hello" } },
        { type: "featured_products", order: 2, config: { categoryId: "cat_1" } }
      ]
    });

    expect(page.blocks[0].type).toBe("hero");
    expect(page.status).toBe("draft");
  });
});
```

- [ ] **Step 2: 运行测试确认失败**

Run: `pnpm --filter @wm/core test page-service.test.ts`
Expected: FAIL，提示 `createPageDraft` 未定义

- [ ] **Step 3: 实现页面 schema 与草稿创建逻辑**

```ts
import { z } from "zod";

export const blockInstanceSchema = z.object({
  type: z.string(),
  order: z.number(),
  config: z.record(z.string(), z.unknown())
});

export const pageDraftSchema = z.object({
  pageType: z.string(),
  slug: z.string(),
  blocks: z.array(blockInstanceSchema)
});
```

```ts
import { pageDraftSchema } from "./page-schema";

export function createPageDraft(input: unknown) {
  const parsed = pageDraftSchema.parse(input);

  return {
    ...parsed,
    status: "draft" as const,
    blocks: [...parsed.blocks].sort((a, b) => a.order - b.order)
  };
}
```

- [ ] **Step 4: 建产品结构化内容 schema**

```ts
import { z } from "zod";

export const productSchema = z.object({
  sku: z.string().optional(),
  name: z.string(),
  summary: z.string(),
  specs: z.array(
    z.object({
      label: z.string(),
      value: z.string()
    })
  ),
  assets: z.array(z.string()).default([])
});
```

- [ ] **Step 5: 运行测试**

Run: `pnpm --filter @wm/core test`
Expected: PASS

- [ ] **Step 6: 提交**

```bash
git add packages/core apps/platform/src/app/'(dashboard)'/sites
git commit -m "feat: add page builder and structured content schemas"
```

### Task 6: 实现模板运行时与站点渲染闭环

**Files:**
- Create: `packages/template-runtime/src/registry.ts`
- Create: `packages/template-runtime/src/render-page.tsx`
- Create: `packages/template-runtime/src/render-page.test.tsx`
- Create: `apps/site/src/lib/load-site-snapshot.ts`
- Create: `apps/site/src/app/[...slug]/page.tsx`
- Test: `packages/template-runtime/src/render-page.test.tsx`

- [ ] **Step 1: 写渲染器测试**

```tsx
import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { renderPage } from "./render-page";

describe("renderPage", () => {
  it("renders hero block from snapshot data", () => {
    const html = renderToStaticMarkup(
      renderPage({
        templateKey: "b2b-classic",
        page: {
          blocks: [{ type: "hero", config: { title: "Export Better" } }]
        }
      })
    );

    expect(html).toContain("Export Better");
  });
});
```

- [ ] **Step 2: 运行测试确认失败**

Run: `pnpm --filter @wm/template-runtime test render-page.test.tsx`
Expected: FAIL，提示 `renderPage` 未定义

- [ ] **Step 3: 实现模板注册表与基础渲染**

```tsx
const registry = {
  "b2b-classic": {
    hero: ({ title }: { title: string }) => <section><h1>{title}</h1></section>
  }
};

export function getTemplateBlock(templateKey: keyof typeof registry, blockType: string) {
  return registry[templateKey]?.[blockType as keyof (typeof registry)[typeof templateKey]];
}
```

```tsx
import { Fragment } from "react";
import { getTemplateBlock } from "./registry";

export function renderPage(input: {
  templateKey: "b2b-classic";
  page: { blocks: Array<{ type: string; config: Record<string, unknown> }> };
}) {
  return (
    <Fragment>
      {input.page.blocks.map((block, index) => {
        const Component = getTemplateBlock(input.templateKey, block.type);
        if (!Component) {
          return <div key={index}>Unsupported block: {block.type}</div>;
        }

        return <Component key={index} {...block.config} />;
      })}
    </Fragment>
  );
}
```

- [ ] **Step 4: 接入站点路由读取快照**

```ts
export async function loadSiteSnapshot(host: string, slug: string[]) {
  return {
    site: { host, locale: "en" },
    templateKey: "b2b-classic" as const,
    page: {
      slug,
      blocks: [{ type: "hero", config: { title: "WM CMS Preview" } }]
    }
  };
}
```

- [ ] **Step 5: 运行单测与手工验证**

Run: `pnpm --filter @wm/template-runtime test`
Expected: PASS

Run: `pnpm dev`
Expected: 打开站点应用动态路由页面时可看到快照渲染内容

- [ ] **Step 6: 提交**

```bash
git add packages/template-runtime apps/site/src
git commit -m "feat: add template runtime and site rendering flow"
```

### Task 7: 实现多语言继承、SEO 与发布快照生成

**Files:**
- Create: `packages/i18n/src/resolve-localized-content.ts`
- Create: `packages/i18n/src/resolve-localized-content.test.ts`
- Create: `packages/publish/src/build-snapshot.ts`
- Create: `packages/publish/src/build-snapshot.test.ts`
- Create: `apps/platform/src/app/(dashboard)/sites/[siteId]/locales/page.tsx`
- Test: `packages/i18n/src/resolve-localized-content.test.ts`
- Test: `packages/publish/src/build-snapshot.test.ts`

- [ ] **Step 1: 写多语言覆盖解析测试**

```ts
import { describe, expect, it } from "vitest";
import { resolveLocalizedContent } from "./resolve-localized-content";

describe("resolveLocalizedContent", () => {
  it("merges base content with locale overrides", () => {
    const content = resolveLocalizedContent(
      { title: "Hello", summary: "Base" },
      { title: "Hallo" }
    );

    expect(content).toEqual({ title: "Hallo", summary: "Base" });
  });
});
```

- [ ] **Step 2: 写发布快照测试**

```ts
import { describe, expect, it } from "vitest";
import { buildSnapshot } from "./build-snapshot";

describe("buildSnapshot", () => {
  it("creates locale snapshot payload with seo and hreflang", () => {
    const snapshot = buildSnapshot({
      site: { slug: "demo", defaultLocale: "en", activeLocales: ["en", "de"] },
      page: { slug: "/", seo: { title: "Home" }, blocks: [] }
    });

    expect(snapshot.locale).toBe("en");
    expect(snapshot.hreflang.de).toContain("/de");
  });
});
```

- [ ] **Step 3: 运行测试确认失败**

Run: `pnpm --filter @wm/i18n test && pnpm --filter @wm/publish test`
Expected: FAIL，两个核心函数尚未实现

- [ ] **Step 4: 实现多语言覆盖与 hreflang 生成**

```ts
export function resolveLocalizedContent<T extends Record<string, unknown>>(
  base: T,
  overrides: Partial<T>
) {
  return { ...base, ...overrides };
}
```

```ts
export function buildSnapshot(input: {
  site: { slug: string; defaultLocale: string; activeLocales: string[] };
  page: { slug: string; seo: { title: string }; blocks: unknown[] };
}) {
  const hreflang = Object.fromEntries(
    input.site.activeLocales.map((locale) => [
      locale,
      locale === input.site.defaultLocale
        ? `https://${input.site.slug}.example.com${input.page.slug}`
        : `https://${input.site.slug}.example.com/${locale}${input.page.slug}`
    ])
  );

  return {
    locale: input.site.defaultLocale,
    seo: input.page.seo,
    hreflang,
    blocks: input.page.blocks
  };
}
```

- [ ] **Step 5: 运行测试**

Run: `pnpm --filter @wm/i18n test && pnpm --filter @wm/publish test`
Expected: PASS

- [ ] **Step 6: 提交**

```bash
git add packages/i18n packages/publish apps/platform/src/app/'(dashboard)'/sites
git commit -m "feat: add locale inheritance and publish snapshot builders"
```

### Task 8: 实现模板导入与模板切换预检

**Files:**
- Create: `apps/platform/src/app/(dashboard)/templates/import/page.tsx`
- Create: `packages/core/src/templates/import-template.ts`
- Create: `packages/core/src/templates/switch-template.ts`
- Create: `packages/core/src/templates/switch-template.test.ts`
- Test: `packages/core/src/templates/switch-template.test.ts`

- [ ] **Step 1: 写模板切换预检测试**

```ts
import { describe, expect, it } from "vitest";
import { createTemplateSwitchPlan } from "./switch-template";

describe("createTemplateSwitchPlan", () => {
  it("marks unsupported blocks as manual actions", () => {
    const plan = createTemplateSwitchPlan({
      currentBlocks: ["hero", "featured_products", "faq"],
      nextBlocks: ["hero", "faq"]
    });

    expect(plan.manualActions).toContain("featured_products");
  });
});
```

- [ ] **Step 2: 运行测试确认失败**

Run: `pnpm --filter @wm/core test switch-template.test.ts`
Expected: FAIL，切换规划函数未实现

- [ ] **Step 3: 实现模板导入服务**

```ts
import { validateTemplateManifest } from "@wm/template-sdk/validate-manifest";

export function importTemplate(manifest: unknown) {
  const result = validateTemplateManifest(manifest);
  if (!result.success) {
    throw new Error("Invalid template manifest");
  }

  return {
    key: result.data.key,
    version: result.data.version,
    status: "installed" as const
  };
}
```

- [ ] **Step 4: 实现模板切换预检**

```ts
export function createTemplateSwitchPlan(input: {
  currentBlocks: string[];
  nextBlocks: string[];
}) {
  const transferable = input.currentBlocks.filter((block) => input.nextBlocks.includes(block));
  const manualActions = input.currentBlocks.filter((block) => !input.nextBlocks.includes(block));

  return {
    transferable,
    manualActions
  };
}
```

- [ ] **Step 5: 运行测试**

Run: `pnpm --filter @wm/core test switch-template.test.ts`
Expected: PASS

- [ ] **Step 6: 提交**

```bash
git add apps/platform/src/app/'(dashboard)'/templates packages/core/src/templates
git commit -m "feat: add template import and switching precheck flow"
```

### Task 9: 实现询盘、线索池与轻 CRM

**Files:**
- Create: `packages/lead-crm/src/create-lead.ts`
- Create: `packages/lead-crm/src/follow-up.ts`
- Create: `packages/lead-crm/src/quote-record.ts`
- Create: `packages/lead-crm/src/create-lead.test.ts`
- Create: `apps/platform/src/app/(dashboard)/sites/[siteId]/leads/page.tsx`
- Test: `packages/lead-crm/src/create-lead.test.ts`

- [ ] **Step 1: 写线索创建测试**

```ts
import { describe, expect, it } from "vitest";
import { createLead } from "./create-lead";

describe("createLead", () => {
  it("captures page source, locale, and contact payload", () => {
    const lead = createLead({
      sourceType: "product_inquiry",
      sourcePage: "/products/widget-a",
      locale: "en",
      payload: { name: "Anna", email: "anna@example.com" }
    });

    expect(lead.status).toBe("new");
    expect(lead.sourcePage).toBe("/products/widget-a");
  });
});
```

- [ ] **Step 2: 运行测试确认失败**

Run: `pnpm --filter @wm/lead-crm test create-lead.test.ts`
Expected: FAIL，线索服务未实现

- [ ] **Step 3: 实现线索、跟进、报价服务**

```ts
export function createLead(input: {
  sourceType: string;
  sourcePage?: string;
  locale: string;
  payload: Record<string, unknown>;
}) {
  return {
    ...input,
    status: "new" as const,
    createdAt: new Date().toISOString()
  };
}
```

```ts
export function addFollowUp(note: string, nextActionAt?: string) {
  return {
    note,
    nextActionAt: nextActionAt ?? null,
    createdAt: new Date().toISOString()
  };
}
```

```ts
export function createQuoteRecord(currency: string, amount: number) {
  return {
    currency,
    amount,
    status: "draft" as const
  };
}
```

- [ ] **Step 4: 运行测试**

Run: `pnpm --filter @wm/lead-crm test`
Expected: PASS

- [ ] **Step 5: 连通后台线索列表页**

```tsx
export default function LeadsPage() {
  return (
    <main>
      <h1>Leads</h1>
      <p>Track inquiry submissions, follow-ups, and quotes.</p>
    </main>
  );
}
```

- [ ] **Step 6: 提交**

```bash
git add packages/lead-crm apps/platform/src/app/'(dashboard)'/sites
git commit -m "feat: add leads and lightweight crm services"
```

### Task 10: 打通首个端到端场景并补验证

**Files:**
- Create: `tests/e2e/b2b-platform.spec.ts`
- Modify: `apps/platform/src/app/(dashboard)/sites/[siteId]/pages/page.tsx`
- Modify: `apps/site/src/app/[...slug]/page.tsx`
- Test: `tests/e2e/b2b-platform.spec.ts`

- [ ] **Step 1: 写首个 B2B 站点端到端测试**

```ts
import { test, expect } from "@playwright/test";

test("create site draft and preview site runtime", async ({ page }) => {
  await page.goto("http://localhost:3000/sites/demo/pages");
  await expect(page.getByText("Pages")).toBeVisible();

  await page.goto("http://localhost:3001/");
  await expect(page.getByText("WM CMS Preview")).toBeVisible();
});
```

- [ ] **Step 2: 运行测试确认失败**

Run: `pnpm test:e2e`
Expected: FAIL，后台页面与路由占位未准备齐全

- [ ] **Step 3: 补齐后台页面入口与站点首页路由**

```tsx
export default function PagesPage() {
  return (
    <main>
      <h1>Pages</h1>
      <p>Manage modular and CMS-driven pages for the selected site.</p>
    </main>
  );
}
```

- [ ] **Step 4: 再次运行端到端测试**

Run: `pnpm test:e2e`
Expected: PASS，后台站点页面与前台运行时首页都可访问

- [ ] **Step 5: 运行完整验证集**

Run: `pnpm lint && pnpm test && pnpm test:e2e`
Expected: 全部 PASS

- [ ] **Step 6: 提交**

```bash
git add tests/e2e apps/platform/src/app/'(dashboard)'/sites apps/site/src/app
git commit -m "test: add end-to-end verification for first multisite flow"
```

## Self-Review

### Spec coverage

- 多站点：Task 2、Task 3、Task 10 覆盖基础模型、权限与首个站点流
- 模板体系：Task 4、Task 6、Task 8 覆盖协议、渲染与切换预检
- 多语言：Task 2、Task 7 覆盖模型、继承覆盖与发布
- 模块化页面 + 传统 CMS：Task 5 覆盖页面区块与产品结构化内容
- SEO / 发布 / 渲染：Task 6、Task 7 覆盖运行时与快照
- 轻 CRM：Task 9 覆盖线索、跟进与报价

### Placeholder scan

已避免 `TODO`、`TBD`、`后续实现` 等占位表达；每个任务都给出目标文件、最小代码和验证命令。

### Type consistency

- 站点类型统一使用 `b2b_brand`
- 模板 key 统一以 `"b2b-classic"` 作为首个实现模板
- 发布结构统一围绕 `snapshot`
- 角色命名统一使用 `org_owner`、`site_admin`、`content_editor`、`marketer`、`sales`

