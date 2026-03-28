import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService } from '../../services/api';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <a routerLink="/">← Volver</a>

    <div *ngIf="loading">Cargando detalle...</div>
    <div *ngIf="errorMsg" style="color:red;">{{ errorMsg }}</div>

    <div *ngIf="movie">
      <h2>{{ movie.title }}</h2>
      <img *ngIf="movie.poster_path"
           [src]="'https://image.tmdb.org/t/p/w300' + movie.poster_path"
           alt="{{ movie.title }}">
      <p>{{ movie.overview }}</p>
      <p>Fecha de estreno: {{ movie.release_date }}</p>
      <p>Rating: {{ movie.vote_average }}</p>
    </div>
  `
})
export class DetailComponent implements OnInit {
  movie: any = null;
  loading = true;
  errorMsg = '';

  constructor(private route: ActivatedRoute, private api: ApiService) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.api.getMovieDetail(id).subscribe({
      next: res => {
        this.movie = res;
        this.loading = false;
      },
      error: err => {
        this.errorMsg = 'Error al cargar detalle: ' + err.message;
        this.loading = false;
        console.error(err);
      }
    });
  }
}