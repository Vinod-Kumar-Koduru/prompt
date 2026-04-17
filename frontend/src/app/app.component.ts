import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="page-shell">
      <header class="topbar">
        <a routerLink="/prompts" class="brand">PromptShelf</a>
        <nav>
          <a routerLink="/prompts" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Library</a>
          <a routerLink="/prompts/new" routerLinkActive="active">Add Prompt</a>
        </nav>
      </header>

      <main>
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    .page-shell {
      min-height: 100vh;
      padding: 28px;
    }

    .topbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 16px;
      margin: 0 auto 28px;
      max-width: 1100px;
      padding: 18px 22px;
      border-radius: 24px;
      background: rgba(255, 250, 242, 0.8);
      border: 1px solid var(--card-border);
      box-shadow: var(--shadow);
      backdrop-filter: blur(8px);
    }

    .brand {
      text-decoration: none;
      color: var(--text-main);
      font-family: Georgia, "Times New Roman", serif;
      font-size: 1.7rem;
      font-weight: 700;
    }

    nav {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
    }

    nav a {
      padding: 10px 14px;
      border-radius: 999px;
      text-decoration: none;
      color: var(--text-soft);
      font-weight: 700;
    }

    nav a.active {
      background: rgba(189, 93, 56, 0.12);
      color: var(--accent-dark);
    }

    main {
      max-width: 1100px;
      margin: 0 auto;
    }

    @media (max-width: 720px) {
      .page-shell {
        padding: 16px;
      }

      .topbar {
        flex-direction: column;
        align-items: start;
      }
    }
  `],
})
export class AppComponent {}
