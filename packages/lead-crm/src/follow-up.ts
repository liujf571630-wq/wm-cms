export function addFollowUp(note: string, nextActionAt?: string) {
  return {
    note,
    nextActionAt: nextActionAt ?? null,
    createdAt: new Date().toISOString()
  };
}
