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
