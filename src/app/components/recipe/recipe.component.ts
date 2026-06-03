import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Recipe } from '../../models/recipe.model';

@Component({
  selector: 'app-recipe',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './recipe.component.html'
})
export class RecipeComponent implements OnInit {
  @Input() recipe!: Recipe;

  ngOnInit(): void {}
}