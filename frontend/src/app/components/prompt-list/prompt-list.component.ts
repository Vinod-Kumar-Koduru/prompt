import { CommonModule, DatePipe } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Prompt } from '../../models/prompt.model';
import { PromptService } from '../../services/prompt.service';


@Component({
  selector: 'app-prompt-list',
  standalone: true,
  imports: [CommonModule, RouterLink, DatePipe],
  template: `
    <section class="hero">
      <div>
        <p class="eyebrow">Prompt Library</p>
        <h1>Browse saved image prompts</h1>
        <p class="subtitle">
          A simple library to track prompt ideas, compare complexity, and open full content in one click.
        </p>
      </div>
      <a routerLink="/prompts/new" class="primary-link">Add New Prompt</a>
    </section>

    <section *ngIf="loading" class="state-card">Loading prompts...</section>
    <section *ngIf="errorMessage" class="state-card error">{{ errorMessage }}</section>

    <section class="grid" *ngIf="!loading && !errorMessage">
      <article class="prompt-card" *ngFor="let prompt of prompts">
        <div class="card-top">
          <span class="badge">Complexity {{ prompt.complexity }}/10</span>
          <span class="date">{{ prompt.created_at | date: 'mediumDate' }}</span>
        </div>
        <h2>{{ prompt.title }}</h2>
        <p>{{ prompt.content | slice: 0 : 120 }}<span *ngIf="prompt.content.length > 120">...</span></p>
        <a [routerLink]="['/prompts', prompt.id]" class="details-link">View details</a>
      </article>
    </section>

    <section class="state-card" *ngIf="!loading && !errorMessage && prompts.length === 0">
      No prompts yet. Add the first one from the form page.
    </section>
  `,
  styles: [`
    :host {
      display: block;
    }

    .hero {
      display: flex;
      justify-content: space-between;
      gap: 20px;
      align-items: end;
      padding: 28px;
      margin-bottom: 24px;
      border-radius: 28px;
      background: linear-gradient(135deg, rgba(255, 244, 226, 0.96), rgba(255, 230, 213, 0.82));
      box-shadow: var(--shadow);
      border: 1px solid var(--card-border);
    }

    .eyebrow {
      margin: 0 0 8px;
      text-transform: uppercase;
      letter-spacing: 0.16em;
      font-size: 0.75rem;
      color: var(--accent-dark);
    }

    h1 {
      margin: 0;
      font-family: Georgia, "Times New Roman", serif;
      font-size: clamp(2rem, 4vw, 3.1rem);
    }

    .subtitle {
      max-width: 640px;
      margin: 12px 0 0;
      color: var(--text-soft);
      line-height: 1.6;
    }

    .primary-link,
    .details-link {
      text-decoration: none;
      transition: transform 0.2s ease, opacity 0.2s ease;
    }

    .primary-link {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 170px;
      padding: 14px 18px;
      border-radius: 999px;
      background: var(--accent);
      color: white;
      font-weight: 700;
    }

    .details-link {
      color: var(--accent-dark);
      font-weight: 700;
    }

    .primary-link:hover,
    .details-link:hover {
      transform: translateY(-1px);
      opacity: 0.9;
    }

    .grid {
      display: grid;
      gap: 18px;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    }

    .prompt-card,
    .state-card {
      padding: 22px;
      border-radius: 24px;
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      box-shadow: var(--shadow);
      backdrop-filter: blur(10px);
    }

    .card-top {
      display: flex;
      justify-content: space-between;
      gap: 10px;
      align-items: center;
      margin-bottom: 14px;
      color: var(--text-soft);
      font-size: 0.9rem;
    }

    .badge {
      padding: 6px 10px;
      border-radius: 999px;
      background: rgba(189, 93, 56, 0.12);
      color: var(--accent-dark);
      font-weight: 700;
    }

    h2 {
      margin: 0 0 12px;
      font-size: 1.3rem;
    }

    p {
      margin: 0 0 18px;
      line-height: 1.6;
      color: var(--text-soft);
    }

    .error {
      color: var(--danger);
    }

    @media (max-width: 720px) {
      .hero {
        flex-direction: column;
        align-items: start;
      }
    }
  `],
})
export class PromptListComponent implements OnInit {
  private readonly promptService = inject(PromptService);

  prompts: Prompt[] = [];
  loading = true;
  errorMessage = '';

  ngOnInit(): void {
    this.promptService.getPrompts().subscribe({
      next: (prompts) => {
        this.prompts = prompts;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Could not load prompts right now.';
        this.loading = false;
      },
    });
  }
}
