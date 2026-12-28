export function limitItems<T>(items: readonly T[], limit = 0): T[] {
  return limit > 0 ? items.slice(0, limit) : [...items]
}
