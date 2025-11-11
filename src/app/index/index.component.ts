import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-index',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="card">
      <h1>Welcome to Angular App</h1>
      <p>This is the index/landing page of your Angular application.</p>
      <p>This page serves as the entry point and provides an overview of what the application offers.</p>
      
      <div class="features">
        <div class="feature-card">
          <h3>🚀 Fast</h3>
          <p>Built with Angular for optimal performance</p>
        </div>
        <div class="feature-card">
          <h3>💎 Modern</h3>
          <p>Using the latest Angular features and best practices</p>
        </div>
        <div class="feature-card">
          <h3>✨ Beautiful</h3>
          <p>Clean and modern UI design</p>
        </div>
      </div>
      
      <a routerLink="/home" class="btn">Go to Home Page</a>
    </div>
  `,
  styles: [`
    .card {
      text-align: center;
    }
  `]
})
export class IndexComponent {
}

