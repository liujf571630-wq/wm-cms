import React from "react";

type SitePagesPageProps = {
  params: Promise<{
    siteId: string;
  }>;
};

export default async function SitePagesPage({
  params
}: SitePagesPageProps) {
  const { siteId } = await params;

  return (
    <main>
      <h1>Pages</h1>
      <p>Manage modular and CMS-driven pages for the selected site.</p>
      <p>Current site: {siteId}</p>
      <a href={`http://localhost:3001/?siteId=${siteId}`}>Open preview</a>
    </main>
  );
}
