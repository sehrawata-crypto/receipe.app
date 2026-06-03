import { Injectable } from '@angular/core';
import { Recipe } from '../models/recipe.model';

@Injectable({ providedIn: 'root' })
export class RecipeService {

  private recipes: Recipe[] = [
    {
      id: 1,
      name: 'Classic Margherita Pizza',
      ingredients: ['Pizza dough', 'Tomato sauce', 'Mozzarella', 'Fresh basil'],
      instructions: ['Preheat oven to 475°F', 'Spread sauce on dough', 'Add cheese', 'Bake 10-12 min', 'Top with basil'],
      prepTimeMinutes: 20,
      cookTimeMinutes: 12,
      servings: 4,
      difficulty: 'Easy',
      cuisine: 'Italian',
      caloriesPerServing: 300,
      image: 'https://cdn.dummyjson.com/recipe-images/1.webp',
      rating: 4.6,
      tags: ['pizza', 'vegetarian'],
      reviewCount: 98,
      mealType: ['Dinner']
    },
    {
      id: 2,
      name: 'Spaghetti Carbonara',
      ingredients: ['Spaghetti', 'Eggs', 'Pancetta', 'Parmesan cheese', 'Black pepper'],
      instructions: ['Boil spaghetti until al dente', 'Fry pancetta until crispy', 'Whisk eggs and parmesan', 'Combine pasta with pancetta off heat', 'Add egg mixture and toss quickly', 'Season with black pepper'],
      prepTimeMinutes: 10,
      cookTimeMinutes: 20,
      servings: 2,
      difficulty: 'Medium',
      cuisine: 'Italian',
      caloriesPerServing: 520,
      image: 'https://cdn.dummyjson.com/recipe-images/2.webp',
      rating: 4.8,
      tags: ['pasta', 'quick'],
      reviewCount: 210,
      mealType: ['Dinner']
    },
    {
      id: 3,
      name: 'Banana Pancakes',
      ingredients: ['2 Bananas', 'Eggs', 'Flour', 'Milk', 'Baking powder', 'Butter'],
      instructions: ['Mash bananas in a bowl', 'Mix in eggs and milk', 'Fold in flour and baking powder', 'Heat butter in pan', 'Cook 2-3 min per side until golden'],
      prepTimeMinutes: 10,
      cookTimeMinutes: 15,
      servings: 2,
      difficulty: 'Easy',
      cuisine: 'American',
      caloriesPerServing: 280,
      image: 'https://cdn.dummyjson.com/recipe-images/3.webp',
      rating: 4.5,
      tags: ['breakfast', 'sweet'],
      reviewCount: 134,
      mealType: ['Breakfast']
    },
    {
      id: 4,
      name: 'Chicken Stir Fry',
      ingredients: ['Chicken breast', 'Bell peppers', 'Broccoli', 'Soy sauce', 'Garlic', 'Ginger', 'Sesame oil'],
      instructions: ['Slice chicken into strips', 'Chop vegetables', 'Heat oil in wok on high', 'Cook chicken 5 min', 'Add vegetables and garlic', 'Add soy sauce and ginger', 'Stir fry 3 more min'],
      prepTimeMinutes: 15,
      cookTimeMinutes: 10,
      servings: 3,
      difficulty: 'Medium',
      cuisine: 'Asian',
      caloriesPerServing: 350,
      image: 'https://cdn.dummyjson.com/recipe-images/4.webp',
      rating: 4.4,
      tags: ['chicken', 'healthy'],
      reviewCount: 88,
      mealType: ['Lunch', 'Dinner']
    },
    {
      id: 5,
      name: 'Beef Tacos',
      ingredients: ['Ground beef', 'Taco shells', 'Cheddar cheese', 'Lettuce', 'Tomato', 'Salsa', 'Sour cream'],
      instructions: ['Brown ground beef in pan', 'Season with cumin, chili powder, salt', 'Warm taco shells in oven', 'Fill shells with beef', 'Top with cheese, lettuce, tomato', 'Serve with salsa and sour cream'],
      prepTimeMinutes: 10,
      cookTimeMinutes: 15,
      servings: 4,
      difficulty: 'Easy',
      cuisine: 'Mexican',
      caloriesPerServing: 420,
      image: 'https://cdn.dummyjson.com/recipe-images/5.webp',
      rating: 4.7,
      tags: ['beef', 'tacos'],
      reviewCount: 175,
      mealType: ['Dinner']
    }
  ];

  getRecipes(): Recipe[] {
    return this.recipes;
  }

  getRecipeById(id: number): Recipe | undefined {
    return this.recipes.find(r => r.id === id);
  }
}