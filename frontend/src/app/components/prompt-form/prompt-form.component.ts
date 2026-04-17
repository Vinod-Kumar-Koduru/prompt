import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { PromptService } from '../../services/prompt.service';


@Component({
  selector: 'app-prompt-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <section class="form-card">
      <div class="intro">
        <div>
          <p class="eyebrow">New Prompt</p>
          <h1>Add a prompt to the library</h1>
          <p class="subtitle">
            Keep the form simple: a clear title, enough prompt detail, and a realistic complexity score.
          </p>
        </div>
        <a routerLink="/prompts" class="back-link">Back to list</a>
      </div>

      <form [formGroup]="promptForm" (ngSubmit)="submit()" novalidate>
        <label>
          <span>Title</span>
          <input type="text" formControlName="title" placeholder="Cyberpunk City" />
          <small *ngIf="showError('title', 'required')">Title is required.</small>
          <small *ngIf="showError('title', 'minlength')">Title must be at least 3 characters.</small>
        </label>

        <label>
          <span>Content</span>
          <textarea rows="7" formControlName="content" placeholder="Describe the full image prompt here..."></textarea>
          <small *ngIf="showError('content', 'required')">Content is required.</small>
          <small *ngIf="showError('content', 'minlength')">Content must be at least 20 characters.</small>
        </label>

        <label>
          <span>Complexity</span>
          <input type="number" min="1" max="10" formControlName="complexity" />
          <small *ngIf="showError('complexity', 'required')">Complexity is required.</small>
          <small *ngIf="showError('complexity', 'min') || showError('complexity', 'max')">
            Complexity must stay between 1 and 10.
          </small>
        </label>

        <p class="submit-error" *ngIf="submitError">{{ submitError }}</p>

        <button type="submit" [disabled]="submitting">
          {{ submitting ? 'Saving...' : 'Save Prompt' }}
        </button>
      </form>
    </section>
  `,
  styles: [`
    :host {
      display: block;
    }

    .form-card {
      padding: 28px;
      border-radius: 28px;
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      box-shadow: var(--shadow);
    }

    .intro {
      display: flex;
      justify-content: space-between;
      gap: 20px;
      align-items: start;
      margin-bottom: 24px;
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
      font-size: clamp(2rem, 4vw, 2.8rem);
    }

    .subtitle {
      margin: 12px 0 0;
      color: var(--text-soft);
      line-height: 1.6;
      max-width: 620px;
    }

    .back-link {
      text-decoration: none;
      color: var(--accent-dark);
      font-weight: 700;
    }

    form {
      display: grid;
      gap: 18px;
    }

    label {
      display: grid;
      gap: 8px;
      color: var(--text-main);
      font-weight: 700;
    }

    input,
    textarea {
      width: 100%;
      padding: 14px 16px;
      border-radius: 18px;
      border: 1px solid rgba(63, 47, 29, 0.14);
      background: rgba(255, 255, 255, 0.72);
      color: var(--text-main);
      outline: none;
      transition: border-color 0.2s ease, transform 0.2s ease;
    }

    input:focus,
    textarea:focus {
      border-color: rgba(189, 93, 56, 0.5);
      transform: translateY(-1px);
    }

    textarea {
      resize: vertical;
      min-height: 180px;
    }

    small,
    .submit-error {
      color: var(--danger);
      font-weight: 400;
    }

    button {
      width: fit-content;
      padding: 14px 20px;
      border: none;
      border-radius: 999px;
      background: var(--accent);
      color: white;
      font-weight: 700;
      cursor: pointer;
      transition: opacity 0.2s ease, transform 0.2s ease;
    }

    button:hover:enabled {
      opacity: 0.92;
      transform: translateY(-1px);
    }

    button:disabled {
      opacity: 0.7;
      cursor: wait;
    }

    @media (max-width: 720px) {
      .intro {
        flex-direction: column;
      }
    }
  `],
})
export class PromptFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly promptService = inject(PromptService);
  private readonly router = inject(Router);

  promptForm = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    content: ['', [Validators.required, Validators.minLength(20)]],
    complexity: [1, [Validators.required, Validators.min(1), Validators.max(10)]],
  });

  submitting = false;
  submitError = '';

  showError(controlName: 'title' | 'content' | 'complexity', errorName: string): boolean {
    const control = this.promptForm.get(controlName);
    return !!control && control.touched && control.hasError(errorName);
  }

  submit(): void {
    if (this.promptForm.invalid) {
      this.promptForm.markAllAsTouched();
      return;
    }

    this.submitting = true;
    this.submitError = '';

    this.promptService.addPrompt(this.promptForm.getRawValue()).subscribe({
      next: (prompt) => {
        this.router.navigate(['/prompts', prompt.id]);
      },
      error: () => {
        this.submitError = 'Could not save the prompt. Please try again.';
        this.submitting = false;
      },
    });
  }
}
