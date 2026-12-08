const OPEN = /^- \[ \] /;

export function add(content: string, item: string): string {
  const text = item.replace(/\s+/g, " ").trim();
  if (!text) throw new Error("Texto vazio.");
  const eol = content.includes("\r\n") ? "\r\n" : "\n";
  const gap = content && !content.endsWith("\n") ? eol : "";
  return `${content}${gap}- [ ] ${text}${eol}`;
}

export function list(content: string): string[] {
  return content
    .split("\n")
    .filter((line) => OPEN.test(line))
    .map((line) => line.replace(OPEN, "").trimEnd());
}

export function done(content: string, n: number): string {
  const lines = content.split("\n");
  const open = lines.flatMap((line, i) => (OPEN.test(line) ? [i] : []));
  const index = open[n - 1];
  if (index === undefined) throw new Error(`Não há pendência aberta ${n}.`);
  lines[index] = lines[index]!.replace(OPEN, "- [x] ");
  return lines.join("\n");
}
