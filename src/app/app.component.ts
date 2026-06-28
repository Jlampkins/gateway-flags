import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <nav class="navbar">
      <a routerLink="/" class="brand">🚩 Gateway Flags</a>
      <a routerLink="/create">+ New Flag</a>
    </nav>
    <div class="layout">
      <aside class="sidebar">
        <h4>Categories</h4>
        <ul>
          <li><a routerLink="/">All Flags</a></li>
          <li>Gameplay</li>
          <li>Content</li>
          <li>System</li>
          <li>Debug</li>
        </ul>
      </aside>
      <main>
        <router-outlet />
      </main>
    </div>
    <footer>Gateway Flags Dashboard — Learning Angular</footer>
  `,
  styles: [`
    .navbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0.75rem 1.5rem;
      background: #1e293b;
      color: #fff;
    }
    .navbar a { color: #fff; text-decoration: none; }
    .brand { font-weight: bold; font-size: 1.1rem; }
    .layout { display: flex; min-height: calc(100vh - 100px); }
    .sidebar {
      width: 180px;
      padding: 1rem;
      background: #f1f5f9;
      border-right: 1px solid #e2e8f0;
    }
    .sidebar ul { list-style: none; padding: 0; }
    .sidebar li { padding: 0.4rem 0; font-size: 0.9rem; color: #475569; }
    .sidebar a { color: #4f46e5; text-decoration: none; }
    main { flex: 1; padding: 1.5rem; }
    footer {
      text-align: center;
      padding: 0.75rem;
      background: #f8fafc;
      border-top: 1px solid #e2e8f0;
      font-size: 0.8rem;
      color: #64748b;
    }
  `]
})
export class AppComponent {}
