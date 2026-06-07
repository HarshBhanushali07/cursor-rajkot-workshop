export type MessageRole = "user" | "assistant";

export interface Message {
  id: string;
  role: MessageRole;
  content: string;
  createdAt: number;
}

export interface GenerationResult {
  raw: string;
  code: string | null;
  highlightedHtml: string | null;
  previewDoc: string | null;
}

export type TabView = "preview" | "code";

export interface StreamEvent {
  type: "delta" | "done" | "error";
  content?: string;
  error?: string;
}
