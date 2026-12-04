export type LearningMode = 'beginner' | 'engineer';
export type InspectorTab = 'analogy' | 'raw' | 'timeline';
export type GlowColor = 'cyan' | 'emerald' | 'amber' | 'rose';
export type PipeColor = GlowColor;

export interface LabState {
  urlProtocol: 'https' | 'http';
  urlDomain: string;
  productId: string;
  dnsCached: boolean;
  handshakeDone: boolean;
  cacheHit: boolean;
  responseCode: 200 | 404 | 500;
}

export interface StoryBlock {
  title: string;
  body: string;
  takeaway: string;
  envelopeStatus: string;
  analogyFields: { label: string; value: string }[];
}

export interface Chapter {
  id: number;
  shortName: string;
  node: string;
  pipe: [string, string] | null;
  pipeColor: PipeColor;
  glowColor: GlowColor;
  durationMs: number;
  protocolTag: string;
  headline: string;
  beginner: StoryBlock;
  engineer: StoryBlock;
  rawCode: string;
}