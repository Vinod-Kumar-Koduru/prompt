import { CommonModule, DatePipe } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { Prompt } from '../../models/prompt.model';
import { PromptService } from '../../services/prompt.service';


@Component({
  selector: 'app-prompt-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, DatePipe],
  template: `
    <section *ngIf="loading" class="state-card">Loading prompt...</section>
    <section *ngIf="errorMessage" class="state-card error">{{ errorMessage }}</section>

    <article class="detail-card" *ngIf="prompt && !loading">
      <a routerLink="/prompts" class="back-link">Back to list</a>
      <div class="top-row">
        <div>
          <p class="eyebrow">Prompt Details</p>
          <h1>{{ prompt.title }}</h1>
        </div>
        <div class="stats">
          <span>Complexity {{ prompt.complexity }}/10</span>
          <span>{{ prompt.created_at | date: 'medium' }}</span>
        </div>
      </div>

      <section class="content-box">
        <h2>Prompt Content</h2>
        <p>{{ prompt.content }}</p>
      </section>

      <section class="view-box">
        <span class="label">Current view count</span>
        <strong>{{ prompt.view_count }}</strong>
      </section>
    </article>
  `,
  styles: [`
    :host {
      display: block;
    }

    .detail-card,
    .state-card {
      padding: 28px;
      border-radius: 28px;
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      box-shadow: var(--shadow);
    }

    .back-link {
      display: inline-block;
      margin-bottom: 18px;
      text-decoration: none;
      color: var(--accent-dark);
      font-weight: 700;
    }

    .top-row {
      display: flex;
      justify-content: space-between;
      gap: 24px;
      align-items: start;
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
      font-size: clamp(2rem, 4vw, 3rem);
    }

    .stats {
      display: grid;
      gap: 10px;
      padding: 16px;
      min-width: 210px;
      border-radius: 22px;
      background: rgba(189, 93, 56, 0.08);
      color: var(--text-soft);
    }

    .content-box,
    .view-box {
      margin-top: 24px;
      padding: 22px;
      border-radius: 22px;
      background: rgba(255, 255, 255, 0.6);
    }

    h2 {
      margin-top: 0;
      margin-bottom: 12px;
    }

    p {
      margin: 0;
      line-height: 1.8;
      color: var(--text-soft);
      white-space: pre-line;
    }

    .view-box {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .label {
      color: var(--text-soft);
    }

    strong {
      font-size: 2rem;
      color: var(--accent-dark);
    }

    .error {
      color: var(--danger);
    }

    @media (max-width: 720px) {
      .top-row,
      .view-box {
        flex-direction: column;
        align-items: start;
      }
    }
  `],
})
export class PromptDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly promptService = inject(PromptService);

  prompt: Prompt | null = null;
  loading = true;
  errorMessage = '';

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!id) {
      this.errorMessage = 'Invalid prompt id.';
      this.loading = false;
      return;
    }

    this.promptService.getPrompt(id).subscribe({
      next: (prompt) => {
        this.prompt = prompt;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Prompt not found.';
        this.loading = false;
      },
    });
  }
}
