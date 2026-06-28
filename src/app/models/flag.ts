export interface Flag {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  category: 'gameplay' | 'debug' | 'content' | 'system';
}
