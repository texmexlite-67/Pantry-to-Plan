export type Page = 'dashboard' | 'inventory' | 'suggestions' | 'menu' | 'reports' | 'settings';
export type Ingredient = { id: string; name: string; quantity: number; unit: string; unitCost: number; received: string; useBy: string; location: string; supplier: string; allergens: string; notes: string; kind: string; dismissed?: boolean };
export type RecipeEdits = Record<string, { name: string; description: string; portions: number }>;
export type RecipeIngredient = { id: string; name: string; quantity: number; unit: string };
export type Recipe = { id: string; name: string; description: string; image: string; category: string; portions: number; minutes: number; dietary: string[]; allergens: string; equipment: string; ingredients: RecipeIngredient[]; steps: string[]; price: number; };
export type MenuItem = { id: string; recipeId?: string; name: string; description: string; image: string; price: number; portions: number; status: 'Active' | 'Draft' | 'Archived'; allergens: string; sold: number; created: string };
export type Outcome = { id: string; type: 'used' | 'discarded' | 'sold'; item: string; quantity: number; unit: string; value: number; date: string; notes: string };
export type Business = { name: string; owner: string; email: string; type: string; location: string; currency: string; units: string; useSoonDays: number; dietary: string; prohibited: string; equipment: string; notifications: boolean; weeklyEmail: boolean; };
export const TODAY = '2026-12-21';
export function dayFromToday(offset: number) { const d = new Date(TODAY + 'T12:00:00'); d.setDate(d.getDate() + offset); return d.toISOString().slice(0, 10); }
export function daysUntil(date: string) { return Math.round((new Date(date + 'T12:00:00').getTime() - new Date(TODAY + 'T12:00:00').getTime()) / 86400000); }
export function dateLabel(date: string) { const days = daysUntil(date); return days === 0 ? 'Today' : days === 1 ? 'Tomorrow' : days < 0 ? `${Math.abs(days)}d past date` : days < 4 ? `In ${days} days` : new Date(date + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }); }
export function money(value: number, currency = 'GBP') { return new Intl.NumberFormat('en-GB', { style: 'currency', currency, maximumFractionDigits: 2 }).format(value); }
const ingredient = (id: string, name: string, quantity: number, unit: string, unitCost: number, expires: number, location: string, kind: string, allergens = ''): Ingredient => ({ id, name, quantity, unit, unitCost, useBy: dayFromToday(expires), received: dayFromToday(-3), location, kind, allergens, supplier: 'Local supplier', notes: '' });
export const seedInventory: Ingredient[] = [
  ingredient('tomato', 'Cherry tomatoes', 2.4, 'kg', 3.2, 0, 'Fridge 1', 'tomato'),
  ingredient('spinach', 'Baby spinach', 0.8, 'kg', 6, 0, 'Fridge 1', 'spinach'),
  ingredient('bread', 'Sourdough bread', 3, 'loaves', 2.4, 1, 'Dry store', 'bread', 'Wheat (gluten)'),
  ingredient('banana', 'Ripe bananas', 1.5, 'kg', 1.4, 1, 'Dry store', 'banana'),
  ingredient('mushroom', 'Chestnut mushrooms', 1.2, 'kg', 5.6, 2, 'Fridge 2', 'mushroom'),
  ingredient('cream', 'Double cream', 1.5, 'L', 4.6, 2, 'Fridge 2', 'cream', 'Milk'),
  ingredient('oats', 'Rolled oats', 4, 'kg', 1.6, 20, 'Dry store', 'flour', 'Oats (gluten)'),
  ingredient('eggs', 'Free-range eggs', 24, 'each', 0.28, 7, 'Fridge 2', 'egg', 'Egg'),
  ingredient('flour', 'Plain flour', 8, 'kg', 0.9, 40, 'Dry store', 'flour', 'Wheat (gluten)'),
  ingredient('feta', 'Feta cheese', 0.6, 'kg', 8.5, 6, 'Fridge 1', 'feta', 'Milk'),
  ingredient('basil', 'Fresh basil', 0.2, 'kg', 12, 5, 'Fridge 1', 'spinach'),
  ingredient('oil', 'Olive oil', 2.5, 'L', 5.2, 80, 'Dry store', 'oil'),
  ingredient('onion', 'Brown onions', 3, 'kg', 1.2, 12, 'Dry store', 'onion'),
  ingredient('stock', 'Vegetable stock', 4, 'L', 1, 12, 'Fridge 2', 'cream', 'Celery'),
  ingredient('sugar', 'Light brown sugar', 2, 'kg', 1.8, 60, 'Dry store', 'flour'),
];
export const recipes: Recipe[] = [
  { id: 'soup', name: 'Roasted tomato & basil soup', description: 'Slow-roasted tomatoes, fragrant basil, and golden sourdough croutons. A comforting café classic, made with what you already have.', image: '/images/tomato-soup.webp', category: 'Soup', portions: 12, minutes: 35, dietary: ['Vegan', 'Vegetarian'], allergens: 'Wheat (gluten), celery. Check your stock and bread labels; this list may not be exhaustive.', equipment: 'Oven, hob, blender', price: 6.5, ingredients: [ { id: 'tomato', name: 'Cherry tomatoes', quantity: 2, unit: 'kg' }, { id: 'bread', name: 'Sourdough bread', quantity: 1, unit: 'loaves' }, { id: 'basil', name: 'Fresh basil', quantity: .04, unit: 'kg' }, { id: 'onion', name: 'Brown onions', quantity: .4, unit: 'kg' }, { id: 'oil', name: 'Olive oil', quantity: .06, unit: 'L' }, { id: 'stock', name: 'Vegetable stock', quantity: 1, unit: 'L' } ], steps: ['Inspect all ingredients under your kitchen’s food-safety procedures before use.', 'Draft method: roast the tomatoes and onions with olive oil until softened and lightly caramelised.', 'Combine with vegetable stock and basil, then blend to your preferred texture. Adjust the consistency and seasoning.', 'Toast the sourdough into croutons. Portion and serve following your validated preparation, hot-holding, and allergen procedures.'] },
  { id: 'tart', name: 'Spinach & feta filo tart', description: 'Flaky golden filo filled with wilted baby spinach, tangy feta, and a little lemon. Lovely alongside a crisp seasonal salad.', image: '/images/spinach-tart.jpg', category: 'Special', portions: 8, minutes: 45, dietary: ['Vegetarian'], allergens: 'Wheat (gluten), milk, egg. Check the filo pastry label; other allergens may be present.', equipment: 'Oven, hob', price: 7.25, ingredients: [ { id: 'spinach', name: 'Baby spinach', quantity: .6, unit: 'kg' }, { id: 'feta', name: 'Feta cheese', quantity: .3, unit: 'kg' }, { id: 'eggs', name: 'Free-range eggs', quantity: 3, unit: 'each' }, { id: 'oil', name: 'Olive oil', quantity: .04, unit: 'L' }, { id: 'filo', name: 'Filo pastry', quantity: .25, unit: 'kg' }, { id: 'lemon', name: 'Lemon', quantity: 1, unit: 'each' } ], steps: ['Inspect ingredients and review allergen information before preparing.', 'Draft method: wilt the spinach and remove excess moisture. Mix with crumbled feta, egg, and lemon zest.', 'Layer a suitable tart tin with lightly oiled filo and add the filling.', 'Bake until set and golden using a validated recipe and your kitchen’s food-safety procedures. Divide into eight portions.'] },
  { id: 'loaf', name: 'Banana & oat breakfast loaf', description: 'A gently sweet banana loaf with a golden oat topping. Slice thickly and serve toasted for a little morning comfort.', image: '/images/banana-bread.jpg', category: 'Baked item', portions: 12, minutes: 60, dietary: ['Vegetarian'], allergens: 'Wheat (gluten), oats, egg. Verify all ingredient labels and cross-contact controls.', equipment: 'Oven', price: 3.5, ingredients: [ { id: 'banana', name: 'Ripe bananas', quantity: .6, unit: 'kg' }, { id: 'flour', name: 'Plain flour', quantity: .3, unit: 'kg' }, { id: 'oats', name: 'Rolled oats', quantity: .08, unit: 'kg' }, { id: 'eggs', name: 'Free-range eggs', quantity: 2, unit: 'each' }, { id: 'sugar', name: 'Light brown sugar', quantity: .12, unit: 'kg' }, { id: 'oil', name: 'Olive oil', quantity: .1, unit: 'L' }, { id: 'bakingpowder', name: 'Baking powder', quantity: .01, unit: 'kg' } ], steps: ['Inspect the fruit and all other ingredients under your kitchen procedures.', 'Draft method: mash the bananas. Combine with eggs, oil, and brown sugar.', 'Fold in flour, oats, and baking powder, then transfer to a prepared loaf tin.', 'Bake using a kitchen-validated recipe and check doneness. Cool, portion, and store under your local food-safety rules.'] },
];
export const seedMenu: MenuItem[] = [
  { id: 'menu1', recipeId: 'loaf', name: 'Banana & oat breakfast loaf', description: 'A gently sweet banana loaf, finished with toasted oats. Freshly baked and perfect with your morning coffee.', image: '/images/banana-bread.jpg', price: 3.5, portions: 12, status: 'Active', allergens: 'Wheat (gluten), oats, egg', sold: 18, created: dayFromToday(-2) },
  { id: 'menu2', recipeId: 'soup', name: 'Roasted tomato & basil soup', description: 'Slow-roasted tomatoes and fragrant basil, served with golden sourdough croutons.', image: '/images/tomato-soup.webp', price: 6.5, portions: 12, status: 'Active', allergens: 'Wheat (gluten), celery', sold: 12, created: dayFromToday(-1) },
  { id: 'menu3', recipeId: 'tart', name: 'Spinach & feta filo tart', description: 'Golden, flaky filo pastry with baby spinach and tangy feta. A little sunshine on a plate.', image: '/images/spinach-tart.jpg', price: 7.25, portions: 8, status: 'Draft', allergens: 'Wheat (gluten), milk, egg', sold: 0, created: TODAY },
  { id: 'menu4', recipeId: 'loaf', name: 'Toasted banana loaf & honey', description: 'A warm slice of banana loaf, finished with local honey. Simple, comforting, and made for slow mornings.', image: '/images/banana-bread.jpg', price: 4.25, portions: 10, status: 'Active', allergens: 'Wheat (gluten), oats, egg', sold: 8, created: dayFromToday(-4) },
  { id: 'menu5', recipeId: 'soup', name: 'Garden tomato soup', description: 'A simple, seasonal tomato soup with garden herbs.', image: '/images/tomato-soup.webp', price: 5.95, portions: 10, status: 'Active', allergens: 'Wheat (gluten), celery', sold: 4, created: dayFromToday(-5) },
];
export const seedOutcomes: Outcome[] = [
  { id: 'o1', type: 'used', item: 'Cherry tomatoes', quantity: 4.2, unit: 'kg', value: 13.44, date: dayFromToday(0), notes: 'Used in the soup special' },
  { id: 'o2', type: 'used', item: 'Ripe bananas', quantity: 3.6, unit: 'kg', value: 5.04, date: dayFromToday(-1), notes: 'Breakfast loaves' },
  { id: 'o3', type: 'discarded', item: 'Baby spinach', quantity: .6, unit: 'kg', value: 3.6, date: dayFromToday(-1), notes: 'Logged after kitchen inspection' },
  { id: 'o4', type: 'used', item: 'Baby spinach', quantity: 2.4, unit: 'kg', value: 14.4, date: dayFromToday(-2), notes: 'Filo tarts' },
  { id: 'o5', type: 'used', item: 'Chestnut mushrooms', quantity: 3.2, unit: 'kg', value: 17.92, date: dayFromToday(-3), notes: 'Weekend brunch' },
  { id: 'o6', type: 'used', item: 'Cherry tomatoes', quantity: 5, unit: 'kg', value: 16, date: dayFromToday(-5), notes: 'Soup and salad specials' },
  { id: 'o7', type: 'discarded', item: 'Ripe bananas', quantity: 1.5, unit: 'kg', value: 2.1, date: dayFromToday(-6), notes: '' },
];
export const defaultBusiness: Business = { name: 'The Little Fig', owner: 'Alex Morgan', email: 'alex@thelittlefig.example', type: 'Café', location: 'Bristol, United Kingdom', currency: 'GBP', units: 'Metric', useSoonDays: 3, dietary: 'Vegetarian-friendly', prohibited: '', equipment: 'Oven, hob, blender', notifications: true, weeklyEmail: true };
export function convertQuantity(quantity: number, from: string, to: string): number | undefined {
  const units: Record<string, { family: string; scale: number }> = { kg: { family: 'mass', scale: 1 }, g: { family: 'mass', scale: .001 }, lb: { family: 'mass', scale: .45359237 }, oz: { family: 'mass', scale: .028349523 }, l: { family: 'volume', scale: 1 }, ml: { family: 'volume', scale: .001 } };
  if (from.toLowerCase() === to.toLowerCase()) return quantity;
  const a = units[from.toLowerCase()], b = units[to.toLowerCase()];
  return a && b && a.family === b.family ? quantity * a.scale / b.scale : undefined;
}
const ingredientAliases: Record<string, string[]> = {
  tomato: ['tomato', 'tomatoes', 'cherrytomatoes'], spinach: ['spinach', 'babyspinach'], bread: ['bread', 'sourdough', 'sourdoughbread'], banana: ['banana', 'bananas', 'ripebananas'], mushroom: ['mushroom', 'mushrooms', 'chestnutmushrooms'], cream: ['cream', 'doublecream'], oats: ['oats', 'rolledoats'], eggs: ['egg', 'eggs', 'freerangeeggs'], flour: ['flour', 'plainflour'], feta: ['feta', 'fetacheese'], basil: ['basil', 'freshbasil'], oil: ['oil', 'oliveoil'], onion: ['onion', 'onions', 'brownonions'], stock: ['vegetablestock', 'stock'], sugar: ['sugar', 'brownsugar', 'lightbrownsugar'], filo: ['filo', 'filopastry'], lemon: ['lemon', 'lemons'], bakingpowder: ['bakingpowder']
};
const normaliseIngredientName = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, '');
export function inferIngredientKind(name: string) {
  const id = Object.keys(ingredientAliases).find(key => ingredientAliases[key].includes(normaliseIngredientName(name)));
  return seedInventory.find(i => i.id === id)?.kind ?? 'flour';
}
export function outcomeWeightKg(outcome: Outcome) { return convertQuantity(outcome.quantity, outcome.unit, 'kg') ?? 0; }
export function stockForRecipeIngredient(ingredient: RecipeIngredient, inventory: Ingredient[]): Ingredient | undefined {
  return inventory.find(i => i.id === ingredient.id) ?? inventory.find(i => normaliseIngredientName(i.name) === normaliseIngredientName(ingredient.name) || ingredientAliases[ingredient.id]?.includes(normaliseIngredientName(i.name)));
}
export function recipeAllowed(recipe: Recipe, business: Business) {
  const terms = business.prohibited.toLowerCase().split(',').map(t => t.trim()).filter(Boolean);
  const text = `${recipe.ingredients.map(i => i.name).join(' ')} ${recipe.allergens}`.toLowerCase();
  const dietOkay = business.dietary === 'Vegan only' ? recipe.dietary.includes('Vegan') : business.dietary === 'Vegetarian only' ? recipe.dietary.includes('Vegetarian') : true;
  const equipment = business.equipment.toLowerCase().split(',').map(t => t.trim()).filter(Boolean);
  return dietOkay && (!equipment.length || recipe.equipment.toLowerCase().split(',').every(e => equipment.includes(e.trim()))) && !terms.some(t => text.includes(t));
}
export function recipeCost(recipe: Recipe, inventory: Ingredient[], portions = recipe.portions) {
  return recipe.ingredients.reduce((sum, ri) => { const stock = stockForRecipeIngredient(ri, inventory); const amount = stock ? convertQuantity(ri.quantity * portions / recipe.portions, ri.unit, stock.unit) : undefined; return sum + (amount !== undefined && stock ? stock.unitCost * amount : 0); }, 0);
}
export function recipeMissing(recipe: Recipe, inventory: Ingredient[], portions = recipe.portions) {
  return recipe.ingredients.filter(ri => { const stock = stockForRecipeIngredient(ri, inventory); const amount = stock ? convertQuantity(ri.quantity * portions / recipe.portions, ri.unit, stock.unit) : undefined; return !stock || amount === undefined || stock.quantity < amount; });
}
export function downloadFile(name: string, data: string, type = 'text/csv;charset=utf-8;') { const url = URL.createObjectURL(new Blob([data], { type })); const link = document.createElement('a'); link.href = url; link.download = name; document.body.appendChild(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 500); }
export const csvCell = (value: string | number) => { const text = typeof value === 'string' && /^[=+@\-\t\r]/.test(value) ? `‘${value}` : String(value); return `"${text.replace(/"/g, '""')}"`; };
export function exportInventory(inventory: Ingredient[]) { const cols: (keyof Ingredient)[] = ['name', 'quantity', 'unit', 'unitCost', 'received', 'useBy', 'location', 'supplier', 'allergens', 'notes']; downloadFile('pantry-to-plan-inventory.csv', [cols.join(','), ...inventory.map(i => cols.map(c => csvCell(String(i[c] ?? ''))).join(','))].join('\n')); }
export function parseCSV(text: string): string[][] { const rows: string[][] = []; let row: string[] = [], field = '', quoted = false; for (let i = 0; i < text.length; i++) { const c = text[i]; if (c === '"') { if (quoted && text[i + 1] === '"') { field += '"'; i++; } else quoted = !quoted; } else if (c === ',' && !quoted) { row.push(field); field = ''; } else if ((c === '\n' || c === '\r') && !quoted) { if (c === '\r' && text[i + 1] === '\n') i++; row.push(field); if (row.some(Boolean)) rows.push(row); row = []; field = ''; } else field += c; } if (quoted) throw new Error('The CSV contains an unclosed quoted field.'); row.push(field); if (row.some(Boolean)) rows.push(row); return rows; }
