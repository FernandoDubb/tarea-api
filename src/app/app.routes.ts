import { Routes } from '@angular/router';
import { ListComponent } from './pages/list/list';
import { DetailComponent } from './pages/detail/detail';

export const routes: Routes = [
  { path: '', component: ListComponent },
  { path: 'detail/:id', component: DetailComponent }
];