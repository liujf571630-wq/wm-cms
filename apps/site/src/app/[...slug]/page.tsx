import React from "react";
import { headers } from "next/headers";

import { renderPage } from "@wm/template-runtime";

import { loadSiteSnapshot } from "../../lib/load-site-snapshot";

type SiteRuntimePageProps = {
  params: Promise<{
    slug: string[];
  }>;
};

export default async function SiteRuntimePage({
  params
}: SiteRuntimePageProps) {
  const [{ slug }, requestHeaders] = await Promise.all([params, headers()]);
  const host =
    requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "";
  const snapshot = await loadSiteSnapshot(host, slug);

  return <main>{renderPage(snapshot)}</main>;
}
