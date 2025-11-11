import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { BlogService } from '../../services/blog.service';
import { Post } from '../../models/post.model';

@Component({
  selector: 'app-blog-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="blog-container">
      <a routerLink="/blog" class="back-link">← Back to Blog</a>

      <div *ngIf="loading" class="loading">Loading post...</div>

      <div *ngIf="!loading && !post" class="error">
        <p>Post not found!</p>
        <a routerLink="/blog" class="btn">Go Back</a>
      </div>

      <article *ngIf="!loading && post" class="post-detail">
        <div class="post-header">
          <h1>{{ post.title }}</h1>
          <div class="post-meta">
            <span class="category" *ngIf="post.category">{{ post.category }}</span>
            <span class="author">By {{ post.author }}</span>
            <span class="date">{{ post.date }}</span>
          </div>
        </div>
        <div class="post-content">
          <p>{{ post.content }}</p>
        </div>
        <div class="post-actions">
          <a [routerLink]="['/blog', post.id, 'edit']" class="edit-btn">Edit Post</a>
          <button (click)="deletePost()" class="delete-btn">Delete Post</button>
        </div>
      </article>
    </div>
  `,
  styles: [`
    .blog-container {
      max-width: 800px;
      margin: 0 auto;
      padding: 20px;
    }

    .back-link {
      display: inline-block;
      margin-bottom: 20px;
      color: #2196F3;
      text-decoration: none;
      font-weight: bold;
    }

    .back-link:hover {
      text-decoration: underline;
    }

    .loading {
      text-align: center;
      padding: 40px;
      font-size: 1.2em;
    }

    .error {
      text-align: center;
      padding: 40px;
      background-color: #ffebee;
      border-radius: 8px;
    }

    .post-detail {
      background-color: white;
      border: 1px solid #ddd;
      border-radius: 8px;
      padding: 30px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .post-header {
      margin-bottom: 25px;
      padding-bottom: 20px;
      border-bottom: 2px solid #eee;
    }

    .post-header h1 {
      margin: 0 0 15px 0;
      font-size: 2em;
      color: #333;
    }

    .post-meta {
      display: flex;
      gap: 15px;
      align-items: center;
      flex-wrap: wrap;
      font-size: 0.9em;
    }

    .category {
      background-color: #e0e0e0;
      padding: 5px 12px;
      border-radius: 4px;
    }

    .author {
      color: #666;
    }

    .date {
      color: #999;
    }

    .post-content {
      line-height: 1.8;
      font-size: 1.1em;
      color: #444;
      margin-bottom: 30px;
    }

    .post-content p {
      white-space: pre-wrap;
    }

    .post-actions {
      display: flex;
      gap: 15px;
      padding-top: 20px;
      border-top: 1px solid #eee;
    }

    .edit-btn {
      background-color: #2196F3;
      color: white;
      padding: 10px 20px;
      text-decoration: none;
      border-radius: 5px;
      font-weight: bold;
    }

    .edit-btn:hover {
      background-color: #0b7dda;
    }

    .delete-btn {
      background-color: #f44336;
      color: white;
      padding: 10px 20px;
      border: none;
      border-radius: 5px;
      cursor: pointer;
      font-weight: bold;
    }

    .delete-btn:hover {
      background-color: #da190b;
    }

    .btn {
      display: inline-block;
      background-color: #2196F3;
      color: white;
      padding: 10px 20px;
      text-decoration: none;
      border-radius: 5px;
      margin-top: 15px;
    }
  `]
})
export class BlogDetailComponent implements OnInit {
  post: Post | undefined;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private blogService: BlogService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loadPost(id);
  }

  loadPost(id: number) {
    this.loading = true;
    this.blogService.getPost(id).subscribe({
      next: (post) => {
        this.post = post;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  deletePost() {
    if (this.post && confirm('Are you sure you want to delete this post?')) {
      this.blogService.deletePost(this.post.id).subscribe({
        next: () => {
          this.router.navigate(['/blog']);
        }
      });
    }
  }
}

