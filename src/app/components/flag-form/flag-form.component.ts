import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FlagService } from '../../services/flag.service';
import { Flag } from '../../models/flag';

@Component({
  selector: 'app-flag-form',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './flag-form.component.html',
  styleUrl: './flag-form.component.css'
})
export class FlagFormComponent implements OnInit {
  isEdit = false;
  flag: Flag = { id: '', name: '', description: '', enabled: false, category: 'gameplay' };

  constructor(
    private flagService: FlagService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      const existing = this.flagService.getFlag(id);
      if (existing) {
        this.isEdit = true;
        this.flag = { ...existing };
      }
    }
  }

  save(): void {
    if (this.isEdit) {
      this.flagService.updateFlag(this.flag.id, this.flag);
    } else {
      this.flagService.addFlag(this.flag);
    }
    this.router.navigate(['/']);
  }
}
