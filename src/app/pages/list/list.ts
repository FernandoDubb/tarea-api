import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>Películas Populares</h2>

    <p *ngIf="loading" style="color:blue;"> Cargando películas...</p>
    <p *ngIf="errorMsg" style="color:red;"> {{ errorMsg }}</p>
    <p *ngIf="!loading && movies.length === 0">No hay películas.</p>

    <div *ngFor="let movie of movies"
         (click)="goDetail(movie.id)"
         style="cursor:pointer; border:1px solid #ccc; margin:5px; padding:5px; display:inline-block; width:200px; vertical-align:top;">
      <img *ngIf="movie.poster_path"
           [src]="'https://image.tmdb.org/t/p/w200' + movie.poster_path"
           [alt]="movie.title"
           style="width:100%;">
      <h3 style="font-size:14px;">{{ movie.title }}</h3>
      <p> {{ movie.vote_average }}</p>
      <p> {{ movie.release_date }}</p>
    </div>
  `
})
export class ListComponent implements OnInit {
  movies: any[] = [];
  loading = true;
  errorMsg = '';

  private apiKey = 'a622c990f0ab5d0cc38a3eca3e7fc6dc';

  constructor(
    private http: HttpClient,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const url = `https://api.themoviedb.org/3/movie/popular?api_key=${this.apiKey}&language=es-ES&page=1`;
    this.http.get<any>(url).subscribe({
      next: res => {
        this.movies = res.results || [];
        this.loading = false;
        this.cdr.detectChanges(); 
      },
      error: err => {
        this.errorMsg = 'Error: ' + err.message;
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  goDetail(id: number) {
    this.router.navigate(['/detail', id]);
  }
}