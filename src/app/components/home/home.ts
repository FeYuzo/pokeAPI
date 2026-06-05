import { Component, inject, OnInit } from '@angular/core';
import { PokeApiService } from '../../services/poke-api';
import { CommonModule } from '@angular/common';
import { Pokemon } from '../../models/pokemon';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  private allPokemons: Pokemon[] = [];
  filteredPokemons: Pokemon[] = [];
  searchTerm: string = '';

  private readonly pokeApiService = inject(PokeApiService);

  ngOnInit(): void {
    this.getPokemons();
  }

  getPokemons(): void {
    this.pokeApiService.getPokemon().subscribe(response => {
      this.allPokemons = response.results.map((pokemon) => {
        const urlParts = pokemon.url.split('/');
        const id = parseInt(urlParts[urlParts.length - 2], 10);
        return {
          ...pokemon,
          id,
          imageUrl: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`
        };
      });
      this.filteredPokemons = [...this.allPokemons];
    });
  }

  onSearch(): void {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) {
      this.filteredPokemons = [...this.allPokemons];
    } else {
      this.filteredPokemons = this.allPokemons.filter(pokemon => 
        pokemon.name.toLowerCase().includes(term) || 
        pokemon.id.toString() === term
      );
    }
  }
}
