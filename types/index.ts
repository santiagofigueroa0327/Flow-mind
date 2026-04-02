export type Context = 'viva' | 'karatchash' | 'nubo' | 'korflow' | 'personal';

export type EntryType = 'idea' | 'task' | 'note' | 'instruction' | 'reference';

export type EntryStatus = 'raw' | 'processed' | 'routed' | 'archived';

export interface Entry {
  id: string;
  user_id: string;
  content: string;
  audio_url: string | null;
  transcript: string | null;
  context: Context;
  entry_type: EntryType | null;
  status: EntryStatus;
  ai_summary: string | null;
  routed_to: Record<string, unknown> | null;
  metadata: Record<string, unknown> | null;
  created_at: string;
  processed_at: string | null;
}

export interface ProcessingSession {
  id: string;
  user_id: string;
  entries_count: number;
  actions_generated: ProcessingAction[];
  briefing: string;
  created_at: string;
}

export interface ProcessingAction {
  entry_id: string;
  action_type: 'clickup_task' | 'apple_note' | 'nubo_instruction' | 'reference';
  title: string;
  content: string;
  priority: 'urgent' | 'high' | 'normal' | 'low';
  context: Context;
  clickup_list?: string;
}

export interface ContextDetectionResult {
  context: Context;
  entryType: EntryType;
  confidence: number;
}

export const CONTEXTS: { value: Context; label: string; color: string; icon: string }[] = [
  { value: 'viva', label: 'Viva', color: '#22C55E', icon: 'Leaf' },
  { value: 'karatchash', label: 'KaratCash', color: '#F59E0B', icon: 'Gem' },
  { value: 'nubo', label: 'Nubo', color: '#3B82F6', icon: 'Cloud' },
  { value: 'korflow', label: 'korFlow', color: '#8B5CF6', icon: 'Workflow' },
  { value: 'personal', label: 'Personal', color: '#64748B', icon: 'User' },
];

export const ENTRY_TYPE_LABELS: Record<EntryType, string> = {
  idea: 'Idea',
  task: 'Task',
  note: 'Note',
  instruction: 'Instruction',
  reference: 'Reference',
};

export const STATUS_COLORS: Record<EntryStatus, string> = {
  raw: '#64748B',
  processed: '#4F8EF7',
  routed: '#22C55E',
  archived: '#6B7A99',
};
