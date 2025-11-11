import { Injectable } from '@angular/core';
import { Post } from '../models/post.model';
import { Observable, of, delay } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BlogService {
  private posts: Post[] = [
    {
      id: 1,
      title: 'My First Blog Post',
      content: 'This is my first blog post! I\'m really excited to start blogging. I hope you enjoy reading my thoughts and experiences. This is just a test post to see how everything works.',
      author: 'John Doe',
      date: '2024-01-15',
      category: 'Personal'
    },
    {
      id: 2,
      title: 'Learning Angular',
      content: 'Today I started learning Angular. It\'s a bit confusing at first but I think I\'m getting the hang of it. The components are really cool and I like how everything is organized. Still have a lot to learn though!',
      author: 'Jane Smith',
      date: '2024-01-20',
      category: 'Tech'
    },
    {
      id: 3,
      title: 'Weekend Trip',
      content: 'Went on an amazing trip this weekend! The weather was perfect and we had so much fun. Took lots of photos and made great memories. Can\'t wait to go back again soon.',
      author: 'Mike Johnson',
      date: '2024-01-25',
      category: 'Travel'
    }
  ];

  private nextId = 4;

  // Get all posts
  getPosts(): Observable<Post[]> {
    return of([...this.posts]).pipe(delay(300));
  }

  // Get single post by ID
  getPost(id: number): Observable<Post | undefined> {
    const post = this.posts.find(p => p.id === id);
    return of(post).pipe(delay(200));
  }

  // Create new post
  createPost(post: Omit<Post, 'id'>): Observable<Post> {
    const newPost: Post = {
      ...post,
      id: this.nextId++,
      date: new Date().toISOString().split('T')[0]
    };
    this.posts.push(newPost);
    return of(newPost).pipe(delay(300));
  }

  // Update existing post
  updatePost(id: number, post: Partial<Post>): Observable<Post> {
    const index = this.posts.findIndex(p => p.id === id);
    if (index !== -1) {
      this.posts[index] = { ...this.posts[index], ...post };
      return of(this.posts[index]).pipe(delay(300));
    }
    throw new Error('Post not found');
  }

  // Delete post
  deletePost(id: number): Observable<boolean> {
    const index = this.posts.findIndex(p => p.id === id);
    if (index !== -1) {
      this.posts.splice(index, 1);
      return of(true).pipe(delay(200));
    }
    return of(false).pipe(delay(200));
  }
}

