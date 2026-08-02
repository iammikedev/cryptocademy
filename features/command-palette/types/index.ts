export type CommandItemKind = "lesson" | "glossary" | "scenario" | "tool";

export interface CommandItem {
  id: string;
  kind: CommandItemKind;
  title: string;
  subtitle: string;
  href: string;
}
