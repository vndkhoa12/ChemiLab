export type ChemicalCategory = 'metal' | 'non-metal' | 'oxide' | 'acid' | 'base' | 'salt' | 'catalyst' | 'liquid' | 'gas';

export interface User {
  _id: string;
  username: string;
  email: string;
}

export interface Chemical {
  id: string;
  name: string;
  symbol: string;
  color: string;
  formula: string; 
  category: ChemicalCategory;
  state: 'solid' | 'liquid' | 'gas';
  canConcentrate?: boolean; 
}

export interface PlacedChemical extends Chemical {
  instanceId: string;
  x: number;
  y: number;
  isConcentrated?: boolean; 
}

export interface ReactionContainer {
  id: string;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  contents: PlacedChemical[];
  conditions: {
    heat: boolean;
    cool: boolean;
    catalyst: string | null;
  };
}

export interface LogEntry {
  id: string;
  timestamp: number;
  message: string;
  type: 'success' | 'failure' | 'info';
  details?: string; 
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

export interface ReactionConditions {
  heat?: boolean;
  cool?: boolean;
  catalyst?: string;
}

export interface ReactionRule {
  inputs: { id: string; conc?: boolean; count?: number }[]; 
  conditions: ReactionConditions;
  outputs: string[];
  log: string;
}

export type ToolMode = 'select' | 'draw';