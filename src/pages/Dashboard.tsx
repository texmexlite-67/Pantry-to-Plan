import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Bookmark, CalendarDays, Check, ChevronLeft, ChevronRight, CircleHelp, Clock3, Leaf, Plus, Sparkles, Sprout, Sun, Utensils, Wallet } from 'lucide-react';
import { useApp } from '../context';
import { dateLabel, daysUntil, money, recipeCost, recipeMissing, recipeAllowed, outcomeWeightKg, TODAY, recipes } from '../data';
import { Badge, Button, IconButton, PageHeader, StatCard, TextLink, EmptyState } from '../components/ui';
import { IngredientArt, Sprig } from '../components/Illustrations';
export default function Dashboard() {
  const { inventory, menu, outcomes, business, navigate, openIngredient, openRecipe, saved, setSaved, recipeEdits, selected, setSelected, openLog } = useApp();
  const [inspiration, setInspiration] = useState(0);
  const [windowDays, setWindowDays] = useState('3');
  const soon = inventory.filter(i => !i.dismissed && i.quantity > 0 && daysUntil(i.useBy) < business.useSoonDays).sort((a, b) => a.useBy.localeCompare(b.useBy));
  const visible = soon.filter(i => daysUntil(i.useBy) < Number(windowDays));
  const risk = soon.reduce((sum, i) => sum + i.quantity * i.unitCost, 0);
  const used = outcomes.filter(o => o.type === 'used' && o.date.startsWith(TODAY.slice(0, 7))).reduce((sum, o) => sum + outcomeWeightKg(o), 0);
  const inspirationRecipes = recipes.filter(r => recipeAllowed(r, business));
  const hasIdeas = inspirationRecipes.length > 0;
  const displayedIndex = inspiration % Math.max(1, inspirationRecipes.length);
  const baseRecipe = (hasIdeas ? inspirationRecipes : recipes)[displayedIndex];
  const recipe = { ...baseRecipe, name: recipeEdits[baseRecipe.id]?.name ?? baseRecipe.name, description: recipeEdits[baseRecipe.id]?.description ?? baseRecipe.description };
  const missing = recipeMissing(recipe, inventory);
  const toggleSelected = (id: string) => setSelected(s => s.includes(id) ? s.filter(v => v !== id) : [...s, id]);
  const toggleSave = () => setSaved(s => s.includes(recipe.id) ? s.filter(v => v !== recipe.id) : [...s, recipe.id]);
  return <div className="dashboard page-enter">
    <PageHeader title={<>Good morning, {business.owner.split(' ')[0]} <Sun className="greeting-sun" size={29} strokeWidth={1.5}/></>} description="A little planning today. Something delicious tomorrow." actions={<><Button variant="secondary" onClick={() => openIngredient()}><Plus size={17}/>Add ingredients</Button><Button onClick={() => navigate('suggestions')}><Sparkles size={17}/>Generate ideas</Button></>}/>
    <div className="stats-grid">
      <StatCard icon={CalendarDays} label="Ingredients to use soon" value={soon.length} tone="orange" foot={<><span className="mini-dot orange"/>{soon.filter(i => daysUntil(i.useBy) <= 0).length} need attention today</>}/>
      <StatCard icon={Wallet} label="Ingredient value at risk" value={money(risk, business.currency)} tag="Estimated" tone="sand" foot={<>Based on your entered costs <CircleHelp size={12}/></>}/>
      <StatCard icon={Utensils} label="Specials on the menu" value={menu.filter(m => m.status === 'Active').length} foot={<><span className="mini-trend"><Check size={13}/></span> Ready for your next service</>}/>
      <StatCard icon={Sprout} label="Ingredients put to use" value={<>{used.toFixed(1)}<span className="value-unit">kg</span></>} tone="sage" foot={<><Check size={13}/> Recorded this month</>}/>
    </div>
    <div className="dashboard-main-grid">
      <section className="panel use-soon-panel">
        <header className="panel-heading"><div><div className="section-title"><span className="attention-mark"/><h2>Use soon</h2><span className="count-pill">{soon.length}</span></div><p>Good ingredients. A little short on time.</p></div><select aria-label="Use-soon date range" className="compact-select" value={windowDays} onChange={e => setWindowDays(e.target.value)}><option value="3">Next 3 days</option><option value="1">Today</option><option value="2">Next 2 days</option></select></header>
        <div className="use-soon-table"><div className="ingredient-table-head"><span>INGREDIENT</span><span>QUANTITY</span><span>USE BY</span></div>
          {visible.slice(0, 4).map(item => <div className="ingredient-row" key={item.id}><div className="ingredient-cell"><input aria-label={`Select ${item.name}`} type="checkbox" checked={selected.includes(item.id)} onChange={() => toggleSelected(item.id)}/><span className={`ingredient-art ${item.kind}`}><IngredientArt kind={item.kind}/></span><button className="ingredient-name" onClick={() => openIngredient(item)}><strong>{item.name}</strong><span>{item.location}</span></button></div><span className="ingredient-quantity">{item.quantity} <span>{item.unit}</span></span><Badge tone={daysUntil(item.useBy) <= 0 ? 'red' : 'orange'} dot>{dateLabel(item.useBy)}</Badge></div>)}
          {visible.length === 0 && <div className="table-empty"><Leaf size={26}/><p>A little breathing room. No ingredients due in this window.</p></div>}
        </div>
        <footer className="use-soon-footer"><span>{selected.length > 0 ? `${selected.length} ingredient${selected.length > 1 ? 's' : ''} selected` : `Showing ${Math.min(visible.length, 4)} of ${soon.length} ingredients`}</span><TextLink onClick={() => navigate(selected.length > 0 ? 'suggestions' : 'inventory')}>{selected.length > 0 ? 'Find ideas for these' : 'View inventory'}</TextLink></footer>
      </section>
      <section className="inspiration-panel"><div className="inspiration-heading"><div><Sparkles size={17}/><h2>A little inspiration</h2></div><div className="carousel-controls"><span>{hasIdeas ? displayedIndex + 1 : 0} / {inspirationRecipes.length}</span><IconButton label="Previous suggestion" disabled={inspirationRecipes.length < 2} onClick={() => setInspiration(v => (v + inspirationRecipes.length - 1) % inspirationRecipes.length)}><ChevronLeft size={16}/></IconButton><IconButton label="Next suggestion" disabled={inspirationRecipes.length < 2} onClick={() => setInspiration(v => (v + 1) % inspirationRecipes.length)}><ChevronRight size={16}/></IconButton></div></div>
        {hasIdeas ? <article className="recipe-feature"><button className="recipe-photo-button" onClick={() => openRecipe(recipe)} aria-label={`View ${recipe.name}`}><img className="recipe-photo" src={recipe.image} alt={recipe.name}/><span className="photo-label"><Leaf size={12}/>{missing.length === recipe.ingredients.length ? 'A LITTLE FOOD FOR THOUGHT' : 'FROM YOUR PANTRY'}</span></button><IconButton label={saved.includes(recipe.id) ? 'Unsave suggestion' : 'Save suggestion'} className={`photo-save ${saved.includes(recipe.id) ? 'is-saved' : ''}`} onClick={toggleSave}><Bookmark size={17} fill={saved.includes(recipe.id) ? 'currentColor' : 'none'}/></IconButton><div className="recipe-feature-body"><div className="recipe-kicker"><span className="mini-dot green"/>{missing.length === 0 ? 'You have all the ingredients' : `${missing.length} extra ingredient${missing.length > 1 ? 's' : ''} needed`}</div><button className="recipe-title-button" onClick={() => openRecipe(recipe)}><h3>{recipe.name}</h3></button><p className="recipe-short-description">{recipe.description}</p><div className="recipe-meta"><span><Utensils size={13}/>{recipe.portions} portions</span><span><Clock3 size={13}/>{recipe.minutes} min</span><span>{money(recipeCost(recipe, inventory) / recipe.portions, business.currency)} / portion<span className="tiny-est">est.</span></span></div><button className="recipe-feature-link" onClick={() => openRecipe(recipe)}>Let’s make something good<ArrowRight size={17}/></button></div></article> : <div className="panel inspiration-empty"><EmptyState title="Your kitchen. Your rules." description="None of the demo recipe templates match your current dietary, ingredient, and equipment preferences." action={<Button variant="secondary" onClick={() => navigate('settings')}>Review kitchen preferences</Button>}/></div>}
      </section>
    </div>
    <div className="dashboard-bottom-grid">
      <section className="panel recent-menu"><header className="panel-heading"><div><h2>Fresh on the menu</h2><p>Good ideas, out in the world.</p></div><TextLink onClick={() => navigate('menu')}>View menu</TextLink></header><div className="recent-menu-items">{menu.slice(0, 3).map(item => <button key={item.id} className="recent-menu-row" onClick={() => navigate('menu')}><img src={item.image} alt=""/><span className="recent-menu-name"><strong>{item.name}</strong><span>{money(item.price, business.currency)} <span className="dot-separator">·</span> {item.sold > 0 ? `${item.sold} portions sold` : 'Not published yet'}</span></span><Badge tone={item.status === 'Active' ? 'green' : 'neutral'} dot>{item.status}</Badge><ChevronRight size={15}/></button>)}</div></section>
      <section className="impact-card"><div className="impact-eyebrow"><Leaf size={14}/>THE BIGGER PICTURE</div><h2>A little less waste.<br/>A lot more possibility.</h2><p>Every ingredient put to good use is<br className="desktop-break"/> a small step worth celebrating.</p><button onClick={() => navigate('reports')} className="impact-link">See your kitchen’s impact<ArrowUpRight size={17}/></button><Sprig className="impact-sprig"/></section>
    </div>
    <div className="dashboard-footnote"><span><Leaf size={13}/> Thoughtful ideas. Your kitchen’s expertise.</span><button onClick={() => openLog()}>Log what you used today <ArrowRight size={13}/></button></div>
  </div>;
}
