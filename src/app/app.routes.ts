import { Routes } from '@angular/router';
import { FlagListComponent } from './components/flag-list/flag-list.component';
import { FlagFormComponent } from './components/flag-form/flag-form.component';

export const routes: Routes = [
  { path: '', component: FlagListComponent },
  { path: 'create', component: FlagFormComponent },
  { path: 'edit/:id', component: FlagFormComponent },
];
