type ClassValue = string | number | null | undefined | false;

/** Small class-name joiner — avoids pulling in a dependency. */
export function cn(...values: ClassValue[]) {
  return values.filter(Boolean).join(" ");
}
