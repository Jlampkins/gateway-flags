import { Component, Input, Output, EventEmitter } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Flag } from '../../models/flag';

@Component({
  selector: 'app-flag-card',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './flag-card.component.html',
  styleUrl: './flag-card.component.css'
})
export class FlagCardComponent {
  @Input() flag!: Flag;              // ← data comes IN from parent
  @Output() toggled = new EventEmitter<string>();  // ← events go OUT to parent

  onToggle(): void {
    this.toggled.emit(this.flag.id);
  }
}
