import { Fragment, type ReactElement } from "react";

interface HighlightMatchProps {
  text: string;
  /** What the person typed; matched case-insensitively and trimmed, as the list was filtered. */
  query: string;
}

// The part of a name or address a search matched, set off with a soft fill rather than a colour,
// so the line still reads as one piece of text.
export function HighlightMatch({ text, query }: HighlightMatchProps): ReactElement {
  const needle = query.trim().toLowerCase();
  if (!needle) return <>{text}</>;

  const haystack = text.toLowerCase();
  const sourceRanges: Array<{ start: number; end: number }> = [];
  if (haystack.length !== text.length) {
    // Search the lowercase string, then map each matched unit back to the original character.
    let start = 0;
    for (const character of text) {
      const end = start + character.length;
      const lowercaseLength = character.toLowerCase().length;
      for (let unit = 0; unit < lowercaseLength; unit++) {
        sourceRanges.push({ start, end });
      }
      start = end;
    }
  }

  const parts: ReactElement[] = [];
  let from = 0;
  let key = 0;
  for (
    let at = haystack.indexOf(needle);
    at !== -1;
    at = haystack.indexOf(needle, at + needle.length)
  ) {
    const foldedEnd = at + needle.length;
    const start = Math.max(from, sourceRanges[at]?.start ?? at);
    const end = sourceRanges[foldedEnd - 1]?.end ?? foldedEnd;
    if (start >= end) continue;

    if (start > from) parts.push(<Fragment key={key++}>{text.slice(from, start)}</Fragment>);
    parts.push(
      <mark key={key++} className="rounded-[3px] bg-foreground/10 text-inherit">
        {text.slice(start, end)}
      </mark>
    );
    from = end;
  }
  if (from < text.length) parts.push(<Fragment key={key++}>{text.slice(from)}</Fragment>);
  return <>{parts}</>;
}
