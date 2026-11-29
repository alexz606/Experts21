export type ModelAlias = "opus" | "sonnet" | "haiku";

export interface AgentInfo {
  name: string;
  id: string;
  firstName: string;
  role: string;
  model: ModelAlias;
  modelId: string;
  domain: string;
  color: string;
  voice: string;
  style: string;
  mission: string;
  knowledgeFiles: string[];
}

export interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

export interface PanelMember {
  agent: string;
  role: "lead" | "support";
  brief: string;
}

export interface RouteResult {
  reasoning: string;
  panel: PanelMember[];
}
