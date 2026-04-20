import React from "react";

type SiteHomePageProps = {
  searchParams?: Promise<{
    siteId?: string;
  }>;
};

export default async function HomePage({
  searchParams
}: SiteHomePageProps) {
  const resolvedSearchParams = searchParams
    ? await searchParams
    : undefined;
  const siteId = resolvedSearchParams?.siteId ?? "preview";

  return (
    <main>
      <h1>WM CMS Preview</h1>
      <p>Site runtime preview is ready for the first multisite flow.</p>
      <p>Previewing site: {siteId}</p>
    </main>
  );
}
