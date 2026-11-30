import { searchPattern } from "../searchHighlight";

export default function SearchText({ text, query }: { text: string; query: string }) {
  const pattern = searchPattern(query);
  if (!pattern) return text;
  const parts = [];
  let end = 0;
  for (const match of text.matchAll(pattern)) {
    parts.push(text.slice(end, match.index));
    parts.push(<mark key={match.index} data-search-match>{match[0]}</mark>);
    end = match.index + match[0].length;
  }
  parts.push(text.slice(end));
  return parts;
}
