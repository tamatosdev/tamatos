// Kept apart from lib/home (which imports the Sanity client) so the client-side ScrollTextReveal stays light.
export function scrollRevealHighlightsToMap(
  highlights?: { word?: string; color?: string }[]
): Record<string, string> {
  if (!highlights?.length) return { grow: "#9DF560" };

  return highlights.reduce<Record<string, string>>((acc, item) => {
    if (item.word) acc[item.word] = item.color || "#9DF560";
    return acc;
  }, {});
}
