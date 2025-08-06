export interface Ingredient {
  Name: string;
  Amount: string;
}

export interface Recipe {
  Id: string | number;
  Name: string;
  CategoryName: string;
  Ingredients: Ingredient[];
  Instructions: string;
  Source?: string;
  Description?: string;
  Visible?: boolean;
  Favorite?: boolean;
}

export interface RecipeCategory {
  name: string;
  count: number;
} 