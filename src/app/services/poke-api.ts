import { inject, Injectable } from "@angular/core";
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PokemonListResponse } from '../models/pokemon';

@Injectable({
  providedIn: 'root'
})
export class PokeApiService {
  private apiUrl = 'https://pokeapi.co/api/v2/pokemon?limit=151&offset=0';

  private readonly http = inject(HttpClient);

  getPokemon(): Observable<PokemonListResponse> {
    return this.http.get<PokemonListResponse>(this.apiUrl);
  }
}