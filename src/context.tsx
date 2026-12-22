import { createContext, useContext, type Dispatch, type SetStateAction } from 'react';
import type { Business, Ingredient, MenuItem, Outcome, Page, Recipe, RecipeEdits } from './data';
export type AuditEntry = { id: string; date: string; message: string };
export type AppContextValue = {
  inventory: Ingredient[]; setInventory: Dispatch<SetStateAction<Ingredient[]>>;
  menu: MenuItem[]; setMenu: Dispatch<SetStateAction<MenuItem[]>>;
  outcomes: Outcome[]; setOutcomes: Dispatch<SetStateAction<Outcome[]>>;
  business: Business; setBusiness: Dispatch<SetStateAction<Business>>;
  recipeEdits: RecipeEdits; setRecipeEdits: Dispatch<SetStateAction<RecipeEdits>>;
  saved: string[]; setSaved: Dispatch<SetStateAction<string[]>>;
  selected: string[]; setSelected: Dispatch<SetStateAction<string[]>>;
  audit: AuditEntry[]; addAudit: (message: string) => void;
  navigate: (page: Page) => void;
  notify: (message: string) => void;
  openIngredient: (ingredient?: Ingredient, name?: string) => void;
  openRecipe: (recipe: Recipe, portions?: number) => void;
  publishRecipe: (recipe: Recipe, portions: number, name: string, description: string) => void;
  openMenuItem: (item?: MenuItem) => void;
  openLog: (type?: Outcome['type'], item?: string) => void;
  confirm: (title: string, description: string, action: () => void) => void;
  printMenu: (items: MenuItem[]) => void;
  showMarketing: () => void;
  showHelp: () => void;
  showPrivacy: () => void;
  resetWorkspace: () => void;
  deleteWorkspace: () => void;
};
export const AppContext = createContext<AppContextValue | null>(null);
export function useApp() { const value = useContext(AppContext); if (!value) throw new Error('App context is unavailable'); return value; }
