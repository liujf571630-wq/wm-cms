import React from "react";

type LeadsPageProps = {
  params: Promise<{
    siteId: string;
  }>;
};

export default async function LeadsPage({ params }: LeadsPageProps) {
  const { siteId } = await params;

  return (
    <main>
      <h1>Leads</h1>
      <p>Track inquiry submissions, follow-ups, and quotes.</p>
      <p>Current site: {siteId}</p>
    </main>
  );
}
