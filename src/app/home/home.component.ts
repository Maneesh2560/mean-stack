import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="card">
      <h1>Home Page</h1>
      <p>Welcome to the home page! This is where you can add your main content.</p>
      
      <h2>About This Application</h2>
      <p>This Angular application demonstrates a simple routing setup with:</p>
      <ul style="text-align: left; max-width: 600px; margin: 1rem auto; font-size: 1.1rem;">
        <li>Index/Landing page</li>
        <li>Home page</li>
        <li>Navigation between pages</li>
        <li>Modern, responsive design</li>
      </ul>
      
      <h2>Getting Started</h2>
      <p>You can customize these pages to fit your needs. Add more components, services, and features as required.</p>
      
      <a routerLink="/" class="btn">Back to Index</a>
    </div>
  `,
  styles: [`
    ul {
      list-style-position: inside;
    }
    ul li {
      margin: 0.5rem 0;
      padding-left: 1rem;
    }
  `]
})
export class HomeComponent {
}

