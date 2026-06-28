import { Component } from '@angular/core';
import { FlagService } from '../../services/flag.service';
import { FlagCardComponent } from '../flag-card/flag-card.component';

@Component({
  selector: 'app-flag-list',
  standalone: true,
  imports: [FlagCardComponent],
  templateUrl: './flag-list.component.html',
  styleUrl: './flag-list.component.css'
})
export class FlagListComponent {
  flags;          // this is now a signal
  enabledCount;   // this is a computed signal

  constructor(private flagService: FlagService) {
    this.flags = this.flagService.allFlags;
    this.enabledCount = this.flagService.enabledCount;
  }

  toggle(id: string): void {
    this.flagService.toggle(id);
  }
}
