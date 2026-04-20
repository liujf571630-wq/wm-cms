import React from "react";

type SiteLocalesPageProps = {
  params: Promise<{
    siteId: string;
  }>;
};

const supportedLocales = [
  { code: "en", label: "English", status: "Default" },
  { code: "de", label: "Deutsch", status: "Active" }
] as const;

export default async function SiteLocalesPage({
  params
}: SiteLocalesPageProps) {
  const { siteId } = await params;

  return (
    <main>
      <h1>Site locales</h1>
      <p>Manage localized overrides and publishing locales for site {siteId}.</p>
      <ul>
        {supportedLocales.map((locale) => (
          <li key={locale.code}>
            {locale.label} ({locale.code}) - {locale.status}
          </li>
        ))}
      </ul>
    </main>
  );
}
