import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { BlogService } from '../../services/blog.service';
import { Post } from '../../models/post.model';

@Component({
  selector: 'app-blog-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="blog-container">
      <a routerLink="/blog" class="back-link">← Back to Blog</a>

      <div class="form-container">
        <h1>{{ isEditMode ? 'Edit Post' : 'Create New Post' }}</h1>

        <form [formGroup]="postForm" (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label for="title">Title *</label>
            <input 
              type="text" 
              id="title" 
              formControlName="title"
              class="form-input"
              placeholder="Enter post title"
            />
            <div *ngIf="postForm.get('title')?.invalid && postForm.get('title')?.touched" class="error-msg">
              Title is required
            </div>
          </div>

          <div class="form-group">
            <label for="author">Author *</label>
            <input 
              type="text" 
              id="author" 
              formControlName="author"
              class="form-input"
              placeholder="Your name"
            />
            <div *ngIf="postForm.get('author')?.invalid && postForm.get('author')?.touched" class="error-msg">
              Author is required
            </div>
          </div>

          <div class="form-group">
            <label for="category">Category</label>
            <input 
              type="text" 
              id="category" 
              formControlName="category"
              class="form-input"
              placeholder="e.g., Tech, Personal, Travel"
            />
          </div>

          <div class="form-group">
            <label for="content">Content *</label>
            <textarea 
              id="content" 
              formControlName="content"
              class="form-textarea"
              rows="10"
              placeholder="Write your post content here..."
            ></textarea>
            <div *ngIf="postForm.get('content')?.invalid && postForm.get('content')?.touched" class="error-msg">
              Content is required
            </div>
          </div>

          <div class="form-actions">
            <button type="submit" [disabled]="postForm.invalid" class="submit-btn">
              {{ isEditMode ? 'Update Post' : 'Create Post' }}
            </button>
            <a routerLink="/blog" class="cancel-btn">Cancel</a>
          </div>
        </form>
      </div>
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

    .form-container {
      background-color: white;
      border: 1px solid #ddd;
      border-radius: 8px;
      padding: 30px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    h1 {
      margin: 0 0 25px 0;
      color: #333;
    }

    .form-group {
      margin-bottom: 20px;
    }

    label {
      display: block;
      margin-bottom: 8px;
      font-weight: bold;
      color: #555;
    }

    .form-input,
    .form-textarea {
      width: 100%;
      padding: 12px;
      border: 1px solid #ddd;
      border-radius: 5px;
      font-size: 1em;
      font-family: inherit;
    }

    .form-input:focus,
    .form-textarea:focus {
      outline: none;
      border-color: #2196F3;
      box-shadow: 0 0 0 2px rgba(33, 150, 243, 0.2);
    }

    .form-textarea {
      resize: vertical;
      min-height: 200px;
    }

    .error-msg {
      color: #f44336;
      font-size: 0.9em;
      margin-top: 5px;
    }

    .form-actions {
      display: flex;
      gap: 15px;
      margin-top: 25px;
    }

    .submit-btn {
      background-color: #4CAF50;
      color: white;
      padding: 12px 30px;
      border: none;
      border-radius: 5px;
      font-size: 1em;
      font-weight: bold;
      cursor: pointer;
    }

    .submit-btn:hover:not(:disabled) {
      background-color: #45a049;
    }

    .submit-btn:disabled {
      background-color: #ccc;
      cursor: not-allowed;
    }

    .cancel-btn {
      background-color: #9e9e9e;
      color: white;
      padding: 12px 30px;
      text-decoration: none;
      border-radius: 5px;
      font-weight: bold;
      display: inline-block;
    }

    .cancel-btn:hover {
      background-color: #757575;
    }
  `]
})
export class BlogFormComponent implements OnInit {
  postForm: FormGroup;
  isEditMode = false;
  postId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private blogService: BlogService
  ) {
    this.postForm = this.fb.group({
      title: ['', Validators.required],
      author: ['', Validators.required],
      category: [''],
      content: ['', Validators.required]
    });
  }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.postId = Number(id);
      this.loadPost(this.postId);
    }
  }

  loadPost(id: number) {
    this.blogService.getPost(id).subscribe({
      next: (post) => {
        if (post) {
          this.postForm.patchValue({
            title: post.title,
            author: post.author,
            category: post.category || '',
            content: post.content
          });
        }
      }
    });
  }

  onSubmit() {
    if (this.postForm.valid) {
      const formValue = this.postForm.value;
      
      if (this.isEditMode && this.postId) {
        this.blogService.updatePost(this.postId, formValue).subscribe({
          next: () => {
            this.router.navigate(['/blog', this.postId]);
          }
        });
      } else {
        this.blogService.createPost(formValue).subscribe({
          next: (post) => {
            this.router.navigate(['/blog', post.id]);
          }
        });
      }
    }
  }
}

