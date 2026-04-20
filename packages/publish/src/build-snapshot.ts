type SnapshotInput = {
  site: {
    slug: string;
    defaultLocale: string;
    activeLocales: string[];
  };
  locale: string;
  page: {
    slug: string;
    seo: {
      title: string;
    };
    blocks: unknown[];
  };
};

export function buildSnapshot(input: SnapshotInput) {
  const hreflang = Object.fromEntries(
    input.site.activeLocales.map((locale) => [
      locale,
      locale === input.site.defaultLocale
        ? `https://${input.site.slug}.example.com${input.page.slug}`
        : `https://${input.site.slug}.example.com/${locale}${input.page.slug}`
    ])
  );

  return {
    locale: input.locale,
    seo: input.page.seo,
    hreflang,
    blocks: input.page.blocks
  };
}
