// Pure blog formatting helpers, kept apart from lib/blog (which imports the Sanity client)
// so client components can use them without shipping Sanity to the browser.

export function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  const day = d.getDate();
  const month = d.toLocaleString("en-GB", { month: "long" });
  const year = d.getFullYear();
  const suffix =
    day % 10 === 1 && day !== 11
      ? "st"
      : day % 10 === 2 && day !== 12
        ? "nd"
        : day % 10 === 3 && day !== 13
          ? "rd"
          : "th";
  return `${day}${suffix} ${month} ${year}`;
}
export function formatDateNumeric(dateStr: string) {
  const d = new Date(dateStr);
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = d.getFullYear();
  return `${day}.${month}.${year}`;
}
export function getReadingTime(text: string) {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const mins = Math.max(1, Math.round(words / 200));
  return `${String(mins).padStart(2, "0")} Mins Read`;
}
export function getExcerpt(text: string, maxLen = 200) {
  const normalized = text.replace(/\s+/g, " ").trim();
  return normalized.length > maxLen ? normalized.slice(0, maxLen).trimEnd() + "…" : normalized;
}