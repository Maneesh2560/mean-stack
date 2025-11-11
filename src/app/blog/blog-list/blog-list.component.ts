import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BlogService } from '../../services/blog.service';
import { Post } from '../../models/post.model';

@Component({
  selector: 'app-blog-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="blog-container">
      <div class="header-section">
        <h1>My Blog</h1>
        <a routerLink="/blog/new" class="new-post-btn">+ New Post</a>
      </div>

      <div *ngIf="loading" class="loading">Loading posts...</div>

      <div *ngIf="!loading && posts.length === 0" class="no-posts">
        <p>No posts yet. Create your first post!</p>
        <a routerLink="/blog/new" class="btn">Create Post</a>
      </div>

      <div class="posts-grid" *ngIf="!loading && posts.length > 0">
        <div *ngFor="let post of posts" class="post-card">
          <div class="post-header">
            <h2><a [routerLink]="['/blog', post.id]">{{ post.title }}</a></h2>
            <span class="category" *ngIf="post.category">{{ post.category }}</span>
          </div>
          <p class="post-content">{{ post.content.substring(0, 150) }}...</p>
          <div class="post-footer">
            <span class="author">By {{ post.author }}</span>
            <span class="date">{{ post.date }}</span>
            <div class="actions">
              <a [routerLink]="['/blog', post.id, 'edit']" class="edit-btn">Edit</a>
              <button (click)="deletePost(post.id)" class="delete-btn">Delete</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .blog-container {
      max-width: 900px;
      margin: 0 auto;
      padding: 20px;
    }

    .header-section {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 30px;
      padding-bottom: 15px;
      border-bottom: 2px solid #333;
    }

    h1 {
      margin: 0;
      font-size: 2.2em;
      color: #333;
    }

    .new-post-btn {
      background-color: #4CAF50;
      color: white;
      padding: 10px 20px;
      text-decoration: none;
      border-radius: 5px;
      font-weight: bold;
    }

    .new-post-btn:hover {
      background-color: #45a049;
    }

    .loading {
      text-align: center;
      padding: 40px;
      font-size: 1.2em;
    }

    .no-posts {
      text-align: center;
      padding: 60px 20px;
      background-color: #f5f5f5;
      border-radius: 8px;
    }

    .posts-grid {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .post-card {
      background-color: white;
      border: 1px solid #ddd;
      border-radius: 8px;
      padding: 20px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .post-header {
      display: flex;
      justify-content: space-between;
      align-items: start;
      margin-bottom: 10px;
    }

    .post-header h2 {
      margin: 0;
      font-size: 1.5em;
    }

    .post-header h2 a {
      color: #2196F3;
      text-decoration: none;
    }

    .post-header h2 a:hover {
      text-decoration: underline;
    }

    .category {
      background-color: #e0e0e0;
      padding: 5px 10px;
      border-radius: 3px;
      font-size: 0.85em;
    }

    .post-content {
      color: #666;
      line-height: 1.6;
      margin: 15px 0;
    }

    .post-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 15px;
      padding-top: 15px;
      border-top: 1px solid #eee;
      font-size: 0.9em;
    }

    .author {
      color: #888;
    }

    .date {
      color: #888;
    }

    .actions {
      display: flex;
      gap: 10px;
    }

    .edit-btn {
      background-color: #2196F3;
      color: white;
      padding: 5px 15px;
      text-decoration: none;
      border-radius: 4px;
      font-size: 0.9em;
    }

    .edit-btn:hover {
      background-color: #0b7dda;
    }

    .delete-btn {
      background-color: #f44336;
      color: white;
      padding: 5px 15px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 0.9em;
    }

    .delete-btn:hover {
      background-color: #da190b;
    }

    .btn {
      display: inline-block;
      background-color: #4CAF50;
      color: white;
      padding: 10px 20px;
      text-decoration: none;
      border-radius: 5px;
      margin-top: 15px;
    }
  `]
})
export class BlogListComponent implements OnInit {
  posts: Post[] = [];
  loading = true;

  constructor(private blogService: BlogService) {}

  ngOnInit() {
    this.loadPosts();
  }

  loadPosts() {
    this.loading = true;
    this.blogService.getPosts().subscribe({
      next: (posts) => {
        this.posts = posts;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  deletePost(id: number) {
    if (confirm('Are you sure you want to delete this post?')) {
      this.blogService.deletePost(id).subscribe({
        next: () => {
          this.loadPosts();
        }
      });
    }
  }
}

