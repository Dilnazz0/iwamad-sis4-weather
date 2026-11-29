const MAX_RECENT = 5;

export function addRecent(list: string[], city: string): string[] {
  const trimmed = city.trim();
  if (trimmed === '') {
    return list;
  }
  const key = trimmed.toLowerCase();
  const withoutDuplicate = list.filter((item) => item.toLowerCase() !== key);
  return [trimmed, ...withoutDuplicate].slice(0, MAX_RECENT);
}

export function removeRecent(list: string[], city: string): string[] {
  const key = city.trim().toLowerCase();
  return list.filter((item) => item.toLowerCase() !== key);
}