export type Block =
  | { type: "p"; text: string }
  | { type: "ul" | "ol"; items: string[] }
  /** A sentence taken from the article itself. */
  | { type: "quote"; text: string };

export type Section = { id: string; title: string; blocks: Block[] };

export const p = (text: string): Block => ({ type: "p", text });
export const ul = (...items: string[]): Block => ({ type: "ul", items });
export const ol = (...items: string[]): Block => ({ type: "ol", items });
export const quote = (text: string): Block => ({ type: "quote", text });
