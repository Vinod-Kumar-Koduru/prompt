import { Routes } from '@angular/router';

import { PromptDetailComponent } from './components/prompt-detail/prompt-detail.component';
import { PromptFormComponent } from './components/prompt-form/prompt-form.component';
import { PromptListComponent } from './components/prompt-list/prompt-list.component';


export const appRoutes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'prompts' },
  { path: 'prompts', component: PromptListComponent },
  { path: 'prompts/new', component: PromptFormComponent },
  { path: 'prompts/:id', component: PromptDetailComponent },
  { path: '**', redirectTo: 'prompts' },
];
