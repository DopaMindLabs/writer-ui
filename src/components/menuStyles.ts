import { eyebrowRecipe } from '@/elements/Eyebrow.recipe.js';
import { menuItemRecipe } from './MenuItem.recipe.js';
import { overlayZoomClass } from './overlayStyles.js';

export const menuPanelClass = `writer-menu-panel ${overlayZoomClass}`;
export const menuItemClass = menuItemRecipe();
export const menuLabelClass = `${eyebrowRecipe()} writer-menu-inset pb-1 pt-2`;
