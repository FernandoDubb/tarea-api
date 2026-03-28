import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiKey = 'a622c990f0ab5d0cc38a3eca3e7fc6dc';
  private baseUrl = 'https://api.themoviedb.org/3';

  constructor(private http: HttpClient) {}

  getPopularMovies() {
    return this.http.get<any>(`${this.baseUrl}/movie/popular?api_key=${this.apiKey}&language=es-ES&page=1`);
  }

  getMovieDetail(id: number) {
    return this.http.get<any>(`${this.baseUrl}/movie/${id}?api_key=${this.apiKey}&language=es-ES`);
  }
}