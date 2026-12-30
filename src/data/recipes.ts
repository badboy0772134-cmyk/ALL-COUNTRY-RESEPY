import { RECIPES_PART_1 } from './recipesPart1';
import { RECIPES_PART_2 } from './recipesPart2';
import type { Recipe } from '../types/recipe';

export const INITIAL_RECIPES: Recipe[] = [...RECIPES_PART_1, ...RECIPES_PART_2];
