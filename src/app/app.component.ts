import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
  template: `
    <div class="container">
      <nav>
        <ul>
          <li><a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Index</a></li>
          <li><a routerLink="/home" routerLinkActive="active">Home</a></li>
          <li><a routerLink="/blog" routerLinkActive="active">Blog</a></li>
        </ul>
      </nav>
      <router-outlet></router-outlet>
    </div>
  `,
  styles: [`
    .active {
      background-color: #2196F3 !important;
      color: white !important;
    }
  `]
})
export class AppComponent {
  title = 'Angular App';
}

