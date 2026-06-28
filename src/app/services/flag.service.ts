import { Injectable, signal, computed } from '@angular/core';
import { Flag } from '../models/flag';

@Injectable({ providedIn: 'root' })
export class FlagService {
  private flags = signal<Flag[]>([
    { id: 'enable_battle_system', name: 'Battle System', description: 'Enable turn-based battle encounters', enabled: true, category: 'gameplay' },
    { id: 'enable_membership_flow', name: 'Membership Flow', description: 'Allow Librarian to offer membership after defeating Student', enabled: false, category: 'system' },
    { id: 'enable_secretwander', name: 'SecretWander', description: 'Show SecretWander in Librarian map select', enabled: true, category: 'content' },
    { id: 'enable_ai_chat', name: 'AI Chat', description: 'Toggle ChatHandler Lambda integration', enabled: false, category: 'system' },
    { id: 'debug_npc_boundaries', name: 'NPC Boundaries', description: 'Render NPC wander areas visually', enabled: false, category: 'debug' },
    { id: 'force_map_unlock_all', name: 'Unlock All Maps', description: 'Skip progression requirements for map access', enabled: false, category: 'debug' },
    { id: 'enable_inventory', name: 'Inventory System', description: 'Enable item pickup and inventory UI', enabled: true, category: 'gameplay' },
    { id: 'enable_fullstack_quest', name: 'FullStack Quest', description: 'Show FullStack Quest in Librarian map select', enabled: true, category: 'content' },
  ]);

  // Public read-only access to the signal
  allFlags = this.flags.asReadonly();

  // Derived state — auto-updates when flags change
  enabledCount = computed(() => this.flags().filter(f => f.enabled).length);

  getFlag(id: string): Flag | undefined {
    return this.flags().find(f => f.id === id);
  }

  toggle(id: string): void {
    this.flags.update(flags =>
      flags.map(f => f.id === id ? { ...f, enabled: !f.enabled } : f)
    );
  }

  addFlag(flag: Flag): void {
    this.flags.update(flags => [...flags, flag]);
  }

  updateFlag(id: string, changes: Partial<Flag>): void {
    this.flags.update(flags =>
      flags.map(f => f.id === id ? { ...f, ...changes } : f)
    );
  }
}
