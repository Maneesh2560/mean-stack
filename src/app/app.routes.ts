import { Routes } from '@angular/router';
import { IndexComponent } from './index/index.component';
import { HomeComponent } from './home/home.component';
import { BlogListComponent } from './blog/blog-list/blog-list.component';
import { BlogDetailComponent } from './blog/blog-detail/blog-detail.component';
import { BlogFormComponent } from './blog/blog-form/blog-form.component';

export const routes: Routes = [
  { path: '', component: IndexComponent },
  { path: 'home', component: HomeComponent },
  { path: 'blog', component: BlogListComponent },
  { path: 'blog/new', component: BlogFormComponent },
  { path: 'blog/:id', component: BlogDetailComponent },
  { path: 'blog/:id/edit', component: BlogFormComponent },
  { path: '**', redirectTo: '' }
];

