import { Component, OnInit } from '@angular/core';
import { CharacterService } from '../services/character.service';
import { Character, CharacterResponse } from '../interfaces/character.interface';

@Component({
  selector: 'app-character-page',
  templateUrl: './character-page.page.html',
  styleUrls: ['./character-page.page.scss'],
})
export class CharacterPagePage implements OnInit {

  characters: Character[] = [];

  constructor(private characterService: CharacterService) {}

  ngOnInit() {
    this.characterService.getCharacters()
      .subscribe((response: CharacterResponse) => {
        this.characters = response.results;
      });
  }
}
